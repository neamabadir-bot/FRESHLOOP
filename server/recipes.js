// Recipe suggestions (spec sections 7 and 8), based only on what is in the user's inventory:
//  - products close to their date come first
//  - a product past its "use by" date is never suggested
//  - ingredients the user doesn't have are listed as missing
import { INGREDIENTS, NOT_INGREDIENTS, RECIPES } from './recipeData.js';

const words = (s) =>
  String(s)
    .toLowerCase()
    .replace(/['’׳"״`]/g, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

const PHRASES = [
  ...Object.entries(INGREDIENTS).flatMap(([key, i]) => i.words.map((w) => ({ key, words: words(w) }))),
  ...NOT_INGREDIENTS.map((w) => ({ key: null, words: words(w) })),
];

/**
 * The recipe ingredient a product name stands for, or null. The longest matching phrase wins. When two are equally
 * long, the main noun decides: it comes last in English ("milk chocolate") and first in Hebrew ("שוקולד חלב").
 */
export function matchIngredient(name) {
  const tokens = words(name);
  let best = null;
  for (const phrase of PHRASES) {
    const n = phrase.words.length;
    for (let at = 0; at + n <= tokens.length; at++) {
      if (!phrase.words.every((w, i) => w === tokens[at + i])) continue;
      const hebrew = /[א-ת]/.test(phrase.words[0]);
      const rank = hebrew ? -at : at;
      if (!best || n > best.n || (n === best.n && rank > best.rank)) best = { key: phrase.key, n, rank };
    }
  }
  return best?.key ?? null;
}

/** "Use by" is about safety, so a product past that date is left out. "Best before" is about quality. */
export const isPastUseBy = (item) => item.expiry_type === 'use_by' && item.days_left !== null && item.days_left < 0;

const isDueSoon = (item) => item.status === 'expiring' || item.status === 'needs_check';
const daysOrLast = (item) => item.days_left ?? Infinity;

// 1 day left or less: 4 points, 2 days: 3, 3 days: 2, anything later: 0.
const urgency = (item) => (isDueSoon(item) ? 5 - Math.max(1, item.days_left) : 0);

const publicItem = ({ id, name, quantity, unit, status, days_left, expiry_type }) => ({
  id, name, quantity, unit, status, days_left, expiry_type,
});

function buildRecipe(recipe, stock) {
  const ingredients = recipe.ingredients.map(([key, en, he, optional]) => {
    const item = stock.get(key);
    return {
      key,
      name: { en: INGREDIENTS[key].en, he: INGREDIENTS[key].he },
      amount: { en, he },
      optional: optional === 'optional',
      staple: !!INGREDIENTS[key].staple,
      item: item ? publicItem(item) : null,
    };
  });
  const required = ingredients.filter((i) => !i.staple && !i.optional);
  const have = ingredients.filter((i) => !i.staple && i.item);
  const missing = required.filter((i) => !i.item);
  const dueSoon = have.map((i) => i.item).filter(isDueSoon).sort((a, b) => a.days_left - b.days_left);
  const { id, title, minutes, servings, steps } = recipe;
  return {
    id, title, minutes, servings, steps, ingredients,
    have_count: have.length,
    missing: missing.map((i) => i.name),
    uses_soon: dueSoon,
    score: dueSoon.reduce((sum, i) => sum + urgency(i), 0) + (4 * (required.length - missing.length)) / required.length - missing.length,
  };
}

/**
 * @param {Array} items active inventory items including `status` and `days_left`
 * @returns every recipe that uses at least one product the user has, best match first
 */
export function suggestRecipes(items) {
  const usable = items.filter((i) => i.quantity > 0 && !isPastUseBy(i));
  // When several products are the same ingredient, use the one with the closest date.
  const stock = new Map();
  for (const item of [...usable].sort((a, b) => daysOrLast(a) - daysOrLast(b))) {
    const key = matchIngredient(item.name);
    if (key && !stock.has(key)) stock.set(key, item);
  }
  const recipes = RECIPES.map((r) => buildRecipe(r, stock))
    .filter((r) => r.have_count > 0)
    .sort((a, b) => b.score - a.score || a.missing.length - b.missing.length || a.minutes - b.minutes);

  return { recipes, past_use_by: items.filter((i) => i.quantity > 0 && isPastUseBy(i)).map(publicItem) };
}
