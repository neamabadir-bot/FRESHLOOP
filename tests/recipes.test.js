import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { openTestDb } from '../server/db.js';
import { createApp } from '../server/app.js';
import { itemStatus } from '../server/expiry.js';
import { INGREDIENTS, RECIPES } from '../server/recipeData.js';
import { matchIngredient, suggestRecipes } from '../server/recipes.js';

const TODAY = '2026-11-22';
let nextId = 1;
const item = (name, expiry_date = null, expiry_type = 'use_by', quantity = 1) => {
  const i = { id: nextId++, name, quantity, unit: 'pcs', expiry_date, expiry_type };
  return { ...i, ...itemStatus(i, TODAY) };
};

describe('recipe collection', () => {
  it('is complete in both languages and uses only known ingredients', () => {
    expect(new Set(RECIPES.map((r) => r.id)).size).toBe(RECIPES.length);
    for (const r of RECIPES) {
      expect(r.title.en && r.title.he, r.id).toBeTruthy();
      expect(r.steps.en.length, r.id).toBe(r.steps.he.length);
      expect(r.ingredients.some(([key, , , optional]) => !optional && !INGREDIENTS[key].staple), r.id).toBe(true);
      for (const [key, en, he] of r.ingredients) expect(INGREDIENTS[key] && en && he, `${r.id}: ${key}`).toBeTruthy();
    }
  });

  it('recognises every ingredient by all of its names', () => {
    for (const [key, i] of Object.entries(INGREDIENTS)) for (const w of i.words) expect(matchIngredient(w), w).toBe(key);
  });
});

describe('matching product names', () => {
  it.each([
    ['Milk 3% 1L', 'milk'], ['חלב תנובה 3%', 'milk'], ['Cherry Tomatoes', 'tomato'], ['תפוחי אדמה ארוז', 'potato'], ['תפוח עץ גרני', 'apple'],
    ['Sweet potato', 'sweet_potato'], ['Cottage cheese 5%', 'cottage'], ["קוטג' 5%", 'cottage'], ['ביצים L 12 יח', 'egg'], ['בצל ירוק', 'green_onion'],
    ['Chocolate milk', null], ['Milk chocolate', null], ['שוקולד חלב', null], ['Tomato soup', null], ['מיץ תפוחים', null], ['Coconut milk', null],
    ['Peanut butter', null], ['פירורי לחם', null], ['Eggplant', 'eggplant'], ['Dish soap', null], ['', null],
  ])('%s -> %s', (name, key) => expect(matchIngredient(name)).toBe(key));
});

describe('suggestions', () => {
  it('puts recipes that use products close to their date first', () => {
    // Everything for a cheese toast is at home, but the mushrooms and cream expire tomorrow.
    const { recipes } = suggestRecipes([
      item('Bread', '2026-12-20'), item('Yellow cheese', '2026-12-20'), item('Tomatoes', '2026-12-20'),
      item('Mushrooms', '2026-11-23'), item('Cooking cream', '2026-11-23'), item('Pasta'),
    ]);
    expect(recipes[0].id).toBe('mushroom-cream-pasta');
    expect(recipes[0].uses_soon.map((i) => i.name).sort()).toEqual(['Cooking cream', 'Mushrooms']);
  });

  it('lists the missing ingredients, without optional ones and kitchen basics', () => {
    const shakshuka = suggestRecipes([item('Eggs'), item('Onion')]).recipes.find((r) => r.id === 'shakshuka');
    expect(shakshuka.missing.map((m) => m.en)).toEqual(['Tomatoes', 'Garlic']);
    expect(shakshuka.steps.en.length).toBeGreaterThan(0);
  });

  it('never uses a product past its "use by" date, but does use one past "best before" or due today', () => {
    const past = suggestRecipes([item('Chicken', '2026-11-21', 'use_by')]);
    expect(past.recipes).toEqual([]);
    expect(past.past_use_by.map((i) => i.name)).toEqual(['Chicken']);
    expect(suggestRecipes([item('Pasta', '2026-11-20', 'best_before')]).recipes.length).toBeGreaterThan(0);
    expect(suggestRecipes([item('Chicken', TODAY, 'use_by')]).recipes.length).toBeGreaterThan(0);
  });

  it('ignores finished products and suggests nothing for an empty inventory', () => {
    expect(suggestRecipes([item('Eggs', null, 'use_by', 0)]).recipes).toEqual([]);
    expect(suggestRecipes([])).toEqual({ recipes: [], past_use_by: [] });
  });

  it('uses the package with the closest date', () => {
    const { recipes } = suggestRecipes([item('Milk B', '2026-12-10'), item('Milk A', '2026-11-24')]);
    expect(recipes[0].ingredients.find((i) => i.key === 'milk').item.name).toBe('Milk A');
  });
});

describe('recipes API', () => {
  let app;
  const as = (sub) => ({ Authorization: `Bearer ${sub}` });
  const add = (sub, body) => request(app).post('/api/items').set(as(sub)).send(body);

  beforeEach(async () => {
    app = createApp(await openTestDb(), {
      today: () => TODAY,
      verifyToken: async (sub) => ({ sub, email: `${sub}@example.com`, name: sub }),
    });
  });

  it("uses only the signed-in user's own active products", async () => {
    expect((await request(app).get('/api/recipes')).status).toBe(401);
    const { body } = await add('dana', { name: 'ביצים', quantity: 6, expiry_date: '2026-11-24' });
    await add('dana', { name: 'Bread' });
    expect((await request(app).get('/api/recipes').set(as('omar'))).body.recipes).toEqual([]);

    const mine = (await request(app).get('/api/recipes').set(as('dana'))).body.recipes;
    expect(mine[0].uses_soon[0]).toMatchObject({ name: 'ביצים', days_left: 2 });

    await request(app).post(`/api/items/${body.item.id}/remove`).set(as('dana')).send({ type: 'consumed' });
    const after = (await request(app).get('/api/recipes').set(as('dana'))).body.recipes;
    expect(after.some((r) => r.ingredients.some((i) => i.key === 'egg' && i.item))).toBe(false);
  });

  it('filters by product and returns a single recipe', async () => {
    const milk = (await add('dana', { name: 'Milk', expiry_date: '2026-11-23' })).body.item;
    await add('dana', { name: 'Tomatoes' });
    const res = await request(app).get(`/api/recipes?item=${milk.id}`).set(as('dana'));
    expect(res.body.recipes.length).toBeGreaterThan(0);
    expect(res.body.recipes.every((r) => r.ingredients.some((i) => i.item?.id === milk.id))).toBe(true);
    expect((await request(app).get(`/api/recipes?item=${milk.id}`).set(as('omar'))).status).toBe(404);

    const one = await request(app).get('/api/recipes/pancakes').set(as('dana'));
    expect(one.body.recipe).toMatchObject({ id: 'pancakes', title: { en: 'Pancakes' } });
    expect((await request(app).get('/api/recipes/unknown').set(as('dana'))).status).toBe(404);
  });
});
