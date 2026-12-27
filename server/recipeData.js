// The recipe collection and the ingredients it uses, in English and Hebrew.
//
// INGREDIENTS: `words` are the ways a product can be named on a receipt or by the user. They are matched as whole
// words, and the longest match wins ("sweet potato" before "potato").
export const INGREDIENTS = {
  egg: { en: 'Eggs', he: 'ביצים', words: ['egg', 'eggs', 'ביצה', 'ביצים', 'ביצי'] },
  milk: { en: 'Milk', he: 'חלב', words: ['milk', 'חלב'] },
  yogurt: { en: 'Yogurt', he: 'יוגורט', words: ['yogurt', 'yoghurt', 'יוגורט'] },
  cheese: { en: 'Yellow cheese', he: 'גבינה צהובה', words: ['cheese', 'yellow cheese', 'cheddar', 'gouda', 'mozzarella', 'גבינה צהובה', 'גבינה', 'גאודה', 'צ׳דר', 'מוצרלה', 'עמק'] },
  feta: { en: 'Feta / Bulgarian cheese', he: 'גבינה בולגרית / פטה', words: ['feta', 'feta cheese', 'bulgarian cheese', 'בולגרית', 'גבינה בולגרית', 'פטה', 'גבינת פטה'] },
  cottage: { en: 'Cottage cheese', he: 'קוטג׳', words: ['cottage', 'cottage cheese', 'קוטג', 'קוטג׳', 'גבינת קוטג׳'] },
  cream_cheese: { en: 'Cream cheese', he: 'גבינת שמנת', words: ['cream cheese', 'white cheese', 'גבינת שמנת', 'גבינה לבנה'] },
  cream: { en: 'Cooking cream', he: 'שמנת לבישול', words: ['cream', 'cooking cream', 'שמנת', 'שמנת לבישול', 'שמנת מתוקה'] },
  butter: { en: 'Butter', he: 'חמאה', words: ['butter', 'חמאה'] },
  bread: { en: 'Bread', he: 'לחם', words: ['bread', 'toast', 'baguette', 'challah', 'לחם', 'חלה', 'בגט', 'לחמניות', 'לחמניה', 'לחמנייה'] },
  pita: { en: 'Pita', he: 'פיתה', words: ['pita', 'pitas', 'פיתה', 'פיתות'] },
  tortilla: { en: 'Tortillas', he: 'טורטיות', words: ['tortilla', 'tortillas', 'wraps', 'טורטיה', 'טורטייה', 'טורטיות'] },
  pasta: { en: 'Pasta', he: 'פסטה', words: ['pasta', 'spaghetti', 'penne', 'fusilli', 'macaroni', 'פסטה', 'ספגטי', 'פנה', 'פוזילי', 'מקרוני'] },
  rice: { en: 'Rice', he: 'אורז', words: ['rice', 'אורז'] },
  couscous: { en: 'Couscous', he: 'קוסקוס', words: ['couscous', 'קוסקוס'] },
  oats: { en: 'Oats', he: 'שיבולת שועל', words: ['oats', 'oatmeal', 'שיבולת שועל', 'קוואקר'] },
  flour: { en: 'Flour', he: 'קמח', words: ['flour', 'קמח'] },
  sugar: { en: 'Sugar', he: 'סוכר', words: ['sugar', 'סוכר'] },
  honey: { en: 'Honey', he: 'דבש', words: ['honey', 'דבש'] },
  potato: { en: 'Potatoes', he: 'תפוחי אדמה', words: ['potato', 'potatoes', 'תפוח אדמה', 'תפוחי אדמה', 'תפו״א'] },
  sweet_potato: { en: 'Sweet potatoes', he: 'בטטות', words: ['sweet potato', 'sweet potatoes', 'בטטה', 'בטטות'] },
  onion: { en: 'Onion', he: 'בצל', words: ['onion', 'onions', 'בצל', 'בצלים'] },
  green_onion: { en: 'Green onion', he: 'בצל ירוק', words: ['green onion', 'green onions', 'spring onion', 'spring onions', 'scallions', 'בצל ירוק'] },
  garlic: { en: 'Garlic', he: 'שום', words: ['garlic', 'שום'] },
  tomato: { en: 'Tomatoes', he: 'עגבניות', words: ['tomato', 'tomatoes', 'עגבניה', 'עגבנייה', 'עגבניות', 'עגבניות שרי'] },
  tomato_paste: { en: 'Tomato paste', he: 'רסק עגבניות', words: ['tomato paste', 'רסק עגבניות', 'רסק'] },
  cucumber: { en: 'Cucumbers', he: 'מלפפונים', words: ['cucumber', 'cucumbers', 'מלפפון', 'מלפפונים'] },
  bell_pepper: { en: 'Bell pepper', he: 'פלפל', words: ['pepper', 'peppers', 'bell pepper', 'bell peppers', 'red pepper', 'גמבה', 'פלפל', 'פלפלים'] },
  carrot: { en: 'Carrots', he: 'גזר', words: ['carrot', 'carrots', 'גזר', 'גזרים'] },
  zucchini: { en: 'Zucchini', he: 'קישואים', words: ['zucchini', 'courgette', 'קישוא', 'קישואים', 'זוקיני'] },
  eggplant: { en: 'Eggplant', he: 'חציל', words: ['eggplant', 'eggplants', 'aubergine', 'חציל', 'חצילים'] },
  mushroom: { en: 'Mushrooms', he: 'פטריות', words: ['mushroom', 'mushrooms', 'פטריות', 'פטריה', 'שמפיניון'] },
  broccoli: { en: 'Broccoli', he: 'ברוקולי', words: ['broccoli', 'ברוקולי'] },
  spinach: { en: 'Spinach', he: 'תרד', words: ['spinach', 'תרד'] },
  lettuce: { en: 'Lettuce', he: 'חסה', words: ['lettuce', 'חסה'] },
  cabbage: { en: 'Cabbage', he: 'כרוב', words: ['cabbage', 'כרוב'] },
  parsley: { en: 'Parsley', he: 'פטרוזיליה', words: ['parsley', 'פטרוזיליה'] },
  corn: { en: 'Corn', he: 'תירס', words: ['corn', 'תירס'] },
  chickpeas: { en: 'Chickpeas', he: 'גרגירי חומוס', words: ['chickpeas', 'chickpea', 'גרגירי חומוס', 'גרגרי חומוס'] },
  beans: { en: 'Beans', he: 'שעועית', words: ['beans', 'שעועית'] },
  lentils: { en: 'Lentils', he: 'עדשים', words: ['lentils', 'lentil', 'עדשים'] },
  tuna: { en: 'Canned tuna', he: 'טונה בקופסה', words: ['tuna', 'טונה'] },
  chicken: { en: 'Chicken', he: 'עוף', words: ['chicken', 'chicken breast', 'עוף', 'פרגיות', 'פרגית', 'חזה עוף'] },
  ground_beef: { en: 'Ground beef', he: 'בשר טחון', words: ['ground beef', 'minced beef', 'minced meat', 'בשר טחון', 'בקר טחון'] },
  tofu: { en: 'Tofu', he: 'טופו', words: ['tofu', 'טופו'] },
  hummus: { en: 'Hummus spread', he: 'ממרח חומוס', words: ['hummus', 'חומוס', 'סלט חומוס'] },
  tahini: { en: 'Tahini', he: 'טחינה', words: ['tahini', 'tahina', 'טחינה'] },
  avocado: { en: 'Avocado', he: 'אבוקדו', words: ['avocado', 'avocados', 'אבוקדו'] },
  lemon: { en: 'Lemon', he: 'לימון', words: ['lemon', 'lemons', 'לימון', 'לימונים'] },
  apple: { en: 'Apples', he: 'תפוחים', words: ['apple', 'apples', 'תפוח', 'תפוחים', 'תפוח עץ', 'תפוחי עץ'] },
  banana: { en: 'Bananas', he: 'בננות', words: ['banana', 'bananas', 'בננה', 'בננות'] },
  strawberry: { en: 'Strawberries', he: 'תותים', words: ['strawberry', 'strawberries', 'תות', 'תותים', 'תות שדה'] },
  // Kitchen basics: shown in the recipe, but not reported as missing.
  oil: { en: 'Oil', he: 'שמן', staple: true, words: ['oil', 'olive oil', 'canola oil', 'שמן', 'שמן זית', 'שמן קנולה'] },
  salt: { en: 'Salt', he: 'מלח', staple: true, words: ['salt', 'מלח'] },
  black_pepper: { en: 'Black pepper', he: 'פלפל שחור', staple: true, words: ['black pepper', 'פלפל שחור'] },
  water: { en: 'Water', he: 'מים', staple: true, words: [] },
};

// Products whose name contains an ingredient but that can't replace it ("tomato soup", "chocolate milk").
export const NOT_INGREDIENTS = [
  'juice', 'soup', 'sauce', 'ketchup', 'chips', 'crisps', 'snack', 'snacks', 'cookies', 'crackers', 'cake', 'cakes', 'chocolate',
  'candy', 'pudding', 'ice cream', 'sour cream', 'vinegar', 'powder', 'noodles', 'crumbs', 'breadcrumbs', 'spray', 'soap', 'shampoo',
  'coconut milk', 'coconut cream', 'coconut oil', 'soy milk', 'almond milk', 'oat milk', 'rice milk', 'chocolate milk', 'peanut butter',
  'almond butter', 'coffee beans', 'baby food', 'cat food', 'dog food', 'salad', 'tea', 'pie', 'jam',
  'מיץ', 'מרק', 'רוטב', 'קטשופ', 'צ׳יפס', 'חטיף', 'עוגיות', 'קרקר', 'קרקרים', 'עוגה', 'עוגת', 'שוקולד', 'שוקו', 'סוכריות', 'מעדן',
  'גלידה', 'גלידת', 'חומץ', 'אבקת', 'אטריות', 'פירורי', 'פריכיות', 'סבון', 'שמפו', 'משקה', 'ריבה', 'ריבת', 'סלט', 'תה', 'פאי',
  'חמאת', 'חלב קוקוס', 'חלב סויה', 'חלב שקדים', 'חלב אורז', 'קרם', 'שמנת חמוצה', 'מזון', 'ביצי שוקולד', 'תבלין',
];

// ingredients: [ingredient, amount in English, amount in Hebrew, 'optional'?]
export const RECIPES = [
  {
    id: 'shakshuka', minutes: 25, servings: 2,
    title: { en: 'Shakshuka', he: 'שקשוקה' },
    ingredients: [
      ['egg', '4', '4'], ['tomato', '5, chopped', '5, קצוצות'], ['onion', '1, chopped', '1, קצוץ'], ['garlic', '2 cloves, sliced', '2 שיניים, פרוסות'],
      ['bell_pepper', '1, diced', '1, חתוך לקוביות', 'optional'], ['parsley', 'a handful', 'חופן', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', 'to taste', 'לפי הטעם'], ['black_pepper', 'to taste', 'לפי הטעם'],
    ],
    steps: {
      en: ['Heat the oil in a wide pan and fry the onion (and pepper) for 5 minutes until soft.', 'Add the garlic and stir for 30 seconds.', 'Add the tomatoes, salt and pepper. Cook for 10 minutes until the sauce thickens.', 'Make 4 wells and break an egg into each one.', 'Cover and cook on low heat for 5–7 minutes, until the whites and yolks are set.'],
      he: ['מחממים שמן במחבת רחבה ומטגנים את הבצל (והפלפל) כ-5 דקות עד לריכוך.', 'מוסיפים את השום ומערבבים חצי דקה.', 'מוסיפים עגבניות, מלח ופלפל ומבשלים 10 דקות עד שהרוטב מסמיך.', 'יוצרים 4 גומות ושוברים ביצה לתוך כל אחת.', 'מכסים ומבשלים על אש נמוכה 5–7 דקות, עד שהחלבון והחלמון מתייצבים.'],
    },
  },
  {
    id: 'vegetable-omelette', minutes: 15, servings: 1,
    title: { en: 'Vegetable omelette', he: 'חביתת ירקות' },
    ingredients: [
      ['egg', '2–3', '2–3'], ['onion', '½, chopped', '½, קצוץ'], ['tomato', '1, diced', '1, חתוכה לקוביות'], ['mushroom', 'a handful, sliced', 'חופן, פרוסות', 'optional'],
      ['spinach', 'a handful', 'חופן', 'optional'], ['cheese', '2 tbsp, grated', '2 כפות, מגוררת', 'optional'], ['oil', '1 tbsp', '1 כף'], ['salt', 'a pinch', 'קורט'],
    ],
    steps: {
      en: ['Beat the eggs with the salt.', 'Heat the oil and fry the onion and the other vegetables for 4–5 minutes.', 'Pour in the eggs and cook on medium heat for 3 minutes.', 'Add the cheese if you have it, fold, and cook until the egg is fully set.'],
      he: ['טורפים את הביצים עם המלח.', 'מחממים שמן ומטגנים את הבצל ושאר הירקות 4–5 דקות.', 'יוצקים את הביצים ומבשלים על אש בינונית 3 דקות.', 'מוסיפים גבינה אם יש, מקפלים, וממשיכים עד שהביצה מוכנה לגמרי.'],
    },
  },
  {
    id: 'french-toast', minutes: 15, servings: 2,
    title: { en: 'French toast', he: 'פרנץ׳ טוסט' },
    ingredients: [
      ['bread', '4 slices (day-old is best)', '4 פרוסות (עדיף מאתמול)'], ['egg', '2', '2'], ['milk', '½ cup', '½ כוס'], ['sugar', '1 tbsp', '1 כף', 'optional'],
      ['butter', '1 tbsp, for frying', '1 כף, לטיגון'], ['banana', '1, sliced, to serve', '1, פרוסה, להגשה', 'optional'], ['honey', 'to serve', 'להגשה', 'optional'],
    ],
    steps: {
      en: ['Whisk the eggs, milk and sugar in a shallow bowl.', 'Soak each slice of bread for about 20 seconds on each side.', 'Melt the butter in a pan over medium heat.', 'Fry for 3 minutes on each side until golden and cooked through.', 'Serve with fruit or honey.'],
      he: ['טורפים ביצים, חלב וסוכר בקערה שטוחה.', 'טובלים כל פרוסת לחם כ-20 שניות מכל צד.', 'ממיסים חמאה במחבת על אש בינונית.', 'מטגנים 3 דקות מכל צד עד להזהבה ועד שהביצה מוכנה.', 'מגישים עם פרי או דבש.'],
    },
  },
  {
    id: 'pancakes', minutes: 25, servings: 2,
    title: { en: 'Pancakes', he: 'פנקייקים' },
    ingredients: [
      ['flour', '1 cup, self-rising', '1 כוס, תופח'], ['milk', '¾ cup', '¾ כוס'], ['egg', '1', '1'], ['sugar', '2 tbsp', '2 כפות'], ['butter', '1 tbsp, for frying', '1 כף, לטיגון', 'optional'],
      ['strawberry', 'a handful, to serve', 'חופן, להגשה', 'optional'], ['honey', 'to serve', 'להגשה', 'optional'], ['salt', 'a pinch', 'קורט'],
    ],
    steps: {
      en: ['Mix the flour, sugar and salt.', 'Add the egg and milk and stir until just combined. A few lumps are fine.', 'Heat a lightly greased pan over medium heat.', 'Pour in small ladles of batter and flip when bubbles appear.', 'Cook for another 1–2 minutes until cooked through, and serve.'],
      he: ['מערבבים קמח, סוכר ומלח.', 'מוסיפים ביצה וחלב ומערבבים רק עד לאיחוד. לא נורא אם יש גושים קטנים.', 'מחממים מחבת משומנת קלות על אש בינונית.', 'יוצקים מצקות קטנות של בלילה והופכים כשמופיעות בועות.', 'מבשלים עוד 1–2 דקות עד שהפנקייק מוכן ומגישים.'],
    },
  },
  {
    id: 'banana-oat-pancakes', minutes: 15, servings: 1,
    title: { en: 'Banana oat pancakes', he: 'פנקייק בננה ושיבולת שועל' },
    ingredients: [
      ['banana', '1, ripe', '1, בשלה'], ['egg', '1', '1'], ['oats', '4 tbsp', '4 כפות'], ['yogurt', 'to serve', 'להגשה', 'optional'], ['oil', '1 tsp', '1 כפית'],
    ],
    steps: {
      en: ['Mash the banana with a fork.', 'Mix in the egg and oats and rest for 5 minutes.', 'Fry small pancakes in a little oil, 2–3 minutes on each side, until set in the middle.', 'Serve with yogurt.'],
      he: ['מועכים את הבננה במזלג.', 'מוסיפים ביצה ושיבולת שועל, מערבבים ומניחים ל-5 דקות.', 'מטגנים פנקייקים קטנים במעט שמן, 2–3 דקות מכל צד, עד שהמרכז מתייצב.', 'מגישים עם יוגורט.'],
    },
  },
  {
    id: 'overnight-oats', minutes: 5, servings: 1,
    title: { en: 'Overnight oats with fruit', he: 'שיבולת שועל לילית עם פרי' },
    ingredients: [
      ['oats', '½ cup', '½ כוס'], ['milk', '½ cup', '½ כוס'], ['yogurt', '3 tbsp', '3 כפות'], ['banana', '½, sliced', '½, פרוסה', 'optional'], ['apple', '½, grated', '½, מגורר', 'optional'],
      ['strawberry', 'a few', 'כמה', 'optional'], ['honey', '1 tsp', '1 כפית', 'optional'],
    ],
    steps: {
      en: ['Mix the oats, milk and yogurt in a jar.', 'Close and leave in the fridge overnight, or for at least 4 hours.', 'Add the fruit and honey before eating.'],
      he: ['מערבבים בצנצנת שיבולת שועל, חלב ויוגורט.', 'סוגרים ומשאירים במקרר ללילה, או לפחות ל-4 שעות.', 'מוסיפים פרי ודבש לפני האכילה.'],
    },
  },
  {
    id: 'fruit-smoothie', minutes: 5, servings: 2,
    title: { en: 'Fruit and yogurt smoothie', he: 'שייק פירות ויוגורט' },
    ingredients: [
      ['banana', '1–2', '1–2'], ['yogurt', '1 cup', '1 כוס'], ['milk', '½ cup', '½ כוס'], ['strawberry', 'a handful', 'חופן', 'optional'], ['honey', '1 tsp', '1 כפית', 'optional'],
    ],
    steps: {
      en: ['Wash and cut the fruit.', 'Blend everything until smooth.', 'Add more milk if it is too thick, and drink right away.'],
      he: ['שוטפים וחותכים את הפירות.', 'טוחנים הכול בבלנדר עד למרקם חלק.', 'אם יוצא סמיך מדי מוסיפים חלב, ושותים מיד.'],
    },
  },
  {
    id: 'baked-apples', minutes: 35, servings: 2,
    title: { en: 'Baked apples with oats', he: 'תפוחים אפויים עם שיבולת שועל' },
    ingredients: [
      ['apple', '3, sliced', '3, פרוסים'], ['oats', '½ cup', '½ כוס'], ['butter', '2 tbsp, soft', '2 כפות, רכה'], ['sugar', '2 tbsp', '2 כפות'], ['yogurt', 'to serve', 'להגשה', 'optional'],
    ],
    steps: {
      en: ['Heat the oven to 180°C.', 'Put the apples in a baking dish.', 'Rub the oats, butter and sugar together into crumbs and scatter over the apples.', 'Bake for 25–30 minutes until the apples are soft and the top is golden.'],
      he: ['מחממים תנור ל-180 מעלות.', 'מסדרים את התפוחים בתבנית.', 'מפוררים יחד שיבולת שועל, חמאה וסוכר ומפזרים על התפוחים.', 'אופים 25–30 דקות עד שהתפוחים רכים והציפוי זהוב.'],
    },
  },
  {
    id: 'pasta-tomato', minutes: 25, servings: 2,
    title: { en: 'Pasta with fresh tomato sauce', he: 'פסטה ברוטב עגבניות טריות' },
    ingredients: [
      ['pasta', '200 g', '200 גרם'], ['tomato', '4, chopped', '4, קצוצות'], ['garlic', '3 cloves, sliced', '3 שיניים, פרוסות'], ['onion', '1, chopped', '1, קצוץ', 'optional'],
      ['cheese', 'grated, to serve', 'מגוררת, להגשה', 'optional'], ['oil', '3 tbsp', '3 כפות'], ['salt', 'to taste', 'לפי הטעם'], ['water', 'for the pasta', 'לבישול הפסטה'],
    ],
    steps: {
      en: ['Cook the pasta in salted water as written on the package. Keep half a cup of the water.', 'Meanwhile, fry the onion and garlic in the oil for 3 minutes.', 'Add the tomatoes and salt and cook for 10–12 minutes.', 'Mix in the pasta with a little of the cooking water, and serve with cheese.'],
      he: ['מבשלים את הפסטה במים מומלחים לפי ההוראות על האריזה, ושומרים חצי כוס ממי הבישול.', 'בינתיים מטגנים את הבצל והשום בשמן 3 דקות.', 'מוסיפים עגבניות ומלח ומבשלים 10–12 דקות.', 'מערבבים פנימה את הפסטה עם מעט ממי הבישול ומגישים עם גבינה.'],
    },
  },
  {
    id: 'mushroom-cream-pasta', minutes: 25, servings: 2,
    title: { en: 'Creamy mushroom pasta', he: 'פסטה בשמנת ופטריות' },
    ingredients: [
      ['pasta', '200 g', '200 גרם'], ['mushroom', '250 g, sliced', '250 גרם, פרוסות'], ['cream', '1 container (250 ml)', 'מכל אחד (250 מ״ל)'], ['onion', '1, chopped', '1, קצוץ'], ['garlic', '2 cloves', '2 שיניים', 'optional'],
      ['spinach', 'a handful', 'חופן', 'optional'], ['cheese', 'grated, to serve', 'מגוררת, להגשה', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', 'to taste', 'לפי הטעם'], ['water', 'for the pasta', 'לבישול הפסטה'],
    ],
    steps: {
      en: ['Cook the pasta in salted water as written on the package.', 'Fry the onion in the oil for 4 minutes, add the mushrooms and fry until golden.', 'Add the garlic and spinach and stir for 1 minute.', 'Pour in the cream and simmer for 4–5 minutes. Season.', 'Mix with the drained pasta and serve.'],
      he: ['מבשלים את הפסטה במים מומלחים לפי ההוראות על האריזה.', 'מטגנים את הבצל בשמן 4 דקות, מוסיפים פטריות ומטגנים עד להזהבה.', 'מוסיפים שום ותרד ומערבבים דקה.', 'יוצקים את השמנת ומבשלים 4–5 דקות על אש נמוכה. מתבלים.', 'מערבבים עם הפסטה המסוננת ומגישים.'],
    },
  },
  {
    id: 'tuna-pasta', minutes: 20, servings: 2,
    title: { en: 'Tuna and corn pasta', he: 'פסטה עם טונה ותירס' },
    ingredients: [
      ['pasta', '200 g', '200 גרם'], ['tuna', '1 can, drained', 'קופסה אחת, מסוננת'], ['corn', '½ cup', '½ כוס'], ['tomato', '1–2, diced', '1–2, חתוכות לקוביות', 'optional'], ['lemon', 'juice of ½', 'מיץ מחצי'],
      ['parsley', 'chopped', 'קצוצה', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', 'to taste', 'לפי הטעם'], ['water', 'for the pasta', 'לבישול הפסטה'],
    ],
    steps: {
      en: ['Cook the pasta in salted water as written on the package, and drain.', 'Mix with the tuna, corn and tomatoes.', 'Dress with the lemon juice, oil and salt. Eat warm or cold.'],
      he: ['מבשלים את הפסטה במים מומלחים לפי ההוראות על האריזה ומסננים.', 'מערבבים עם הטונה, התירס והעגבניות.', 'מתבלים במיץ לימון, שמן ומלח. אפשר לאכול חם או קר.'],
    },
  },
  {
    id: 'vegetable-fried-rice', minutes: 25, servings: 2,
    title: { en: 'Fried rice with vegetables and egg', he: 'אורז מוקפץ עם ירקות וביצה' },
    ingredients: [
      ['rice', '1 cup', '1 כוס'], ['egg', '2', '2'], ['carrot', '1, diced', '1, חתוך לקוביות'], ['onion', '1, chopped', '1, קצוץ'], ['bell_pepper', '1, diced', '1, חתוך לקוביות', 'optional'], ['corn', '½ cup', '½ כוס', 'optional'],
      ['green_onion', 'to serve', 'להגשה', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', 'to taste', 'לפי הטעם'], ['water', 'for the rice', 'לבישול האורז'],
    ],
    steps: {
      en: ['Cook the rice as written on the package.', 'Heat the oil in a wide pan and stir-fry the onion, carrot and other vegetables for 6 minutes.', 'Push the vegetables aside, break in the eggs and scramble until fully set.', 'Add the rice, season, and stir-fry for 3 minutes until hot.'],
      he: ['מבשלים את האורז לפי ההוראות על האריזה.', 'מחממים שמן במחבת רחבה ומקפיצים את הבצל, הגזר ושאר הירקות 6 דקות.', 'מזיזים את הירקות הצידה, שוברים פנימה את הביצים ומערבבים עד שהן מוכנות לגמרי.', 'מוסיפים את האורז, מתבלים ומקפיצים 3 דקות עד שהכול חם.'],
    },
  },
  {
    id: 'chicken-vegetable-stir-fry', minutes: 30, servings: 2,
    title: { en: 'Chicken and vegetable stir-fry', he: 'מוקפץ עוף וירקות' },
    ingredients: [
      ['chicken', '300 g, in strips', '300 גרם, חתוך לרצועות'], ['onion', '1, sliced', '1, פרוס'], ['bell_pepper', '1, sliced', '1, פרוס'], ['carrot', '1, in thin strips', '1, חתוך לרצועות דקות', 'optional'], ['broccoli', 'a few florets', 'כמה פרחים', 'optional'],
      ['cabbage', 'a handful, sliced', 'חופן, פרוס', 'optional'], ['garlic', '2 cloves', '2 שיניים'], ['rice', 'to serve', 'להגשה', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', 'to taste', 'לפי הטעם'], ['black_pepper', 'to taste', 'לפי הטעם'],
    ],
    steps: {
      en: ['Heat half the oil and fry the chicken for 6–8 minutes, until no pink is left inside. Take it out.', 'Heat the rest of the oil and stir-fry the vegetables for 5 minutes.', 'Add the garlic, salt and pepper and stir for 1 minute.', 'Return the chicken, mix until hot, and serve with rice.'],
      he: ['מחממים מחצית מהשמן ומטגנים את העוף 6–8 דקות, עד שלא נשאר ורוד בפנים. מוציאים.', 'מחממים את שאר השמן ומקפיצים את הירקות 5 דקות.', 'מוסיפים שום, מלח ופלפל ומערבבים דקה.', 'מחזירים את העוף, מערבבים עד שהכול חם ומגישים עם אורז.'],
    },
  },
  {
    id: 'roast-chicken-potatoes', minutes: 60, servings: 2,
    title: { en: 'Roast chicken with potatoes', he: 'עוף בתנור עם תפוחי אדמה' },
    ingredients: [
      ['chicken', '500 g, in pieces', '500 גרם, חתוך לחלקים'], ['potato', '4, in wedges', '4, חתוכים לפלחים'], ['onion', '1, in wedges', '1, חתוך לפלחים'], ['garlic', '4 cloves', '4 שיניים', 'optional'], ['carrot', '2, in chunks', '2, חתוכים לחתיכות', 'optional'],
      ['lemon', '½', 'חצי', 'optional'], ['oil', '3 tbsp', '3 כפות'], ['salt', '1 tsp', '1 כפית'], ['black_pepper', 'to taste', 'לפי הטעם'],
    ],
    steps: {
      en: ['Heat the oven to 200°C.', 'Put the vegetables in a baking tray with half the oil and the salt, and mix.', 'Place the chicken on top and brush with the rest of the oil, pepper and lemon juice.', 'Roast for 45–50 minutes, until the chicken is cooked through and its juices run clear.'],
      he: ['מחממים תנור ל-200 מעלות.', 'שמים את הירקות בתבנית עם מחצית מהשמן והמלח ומערבבים.', 'מניחים מעל את העוף ומורחים בשאר השמן, פלפל ומיץ לימון.', 'צולים 45–50 דקות, עד שהעוף מוכן לגמרי והנוזלים שיוצאים ממנו שקופים.'],
    },
  },
  {
    id: 'bolognese', minutes: 40, servings: 3,
    title: { en: 'Pasta bolognese', he: 'פסטה בולונז' },
    ingredients: [
      ['ground_beef', '300 g', '300 גרם'], ['pasta', '250 g', '250 גרם'], ['onion', '1, chopped', '1, קצוץ'], ['tomato', '3, chopped', '3, קצוצות'], ['tomato_paste', '2 tbsp', '2 כפות'], ['garlic', '2 cloves', '2 שיניים', 'optional'],
      ['carrot', '1, grated', '1, מגורר', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', 'to taste', 'לפי הטעם'], ['water', '½ cup, and for the pasta', '½ כוס, ולבישול הפסטה'],
    ],
    steps: {
      en: ['Fry the onion and carrot in the oil for 5 minutes.', 'Add the beef and break it up until it is browned all over.', 'Add the garlic, tomatoes, tomato paste, salt and half a cup of water. Simmer for 25 minutes.', 'Cook the pasta as written on the package, drain, and serve with the sauce.'],
      he: ['מטגנים את הבצל והגזר בשמן 5 דקות.', 'מוסיפים את הבשר ומפוררים עד שהוא משחים לגמרי.', 'מוסיפים שום, עגבניות, רסק, מלח וחצי כוס מים ומבשלים 25 דקות על אש נמוכה.', 'מבשלים את הפסטה לפי ההוראות על האריזה, מסננים ומגישים עם הרוטב.'],
    },
  },
  {
    id: 'lentil-soup', minutes: 40, servings: 3,
    title: { en: 'Lentil and vegetable soup', he: 'מרק עדשים וירקות' },
    ingredients: [
      ['lentils', '1 cup, rinsed', '1 כוס, שטופות'], ['onion', '1, chopped', '1, קצוץ'], ['carrot', '2, diced', '2, חתוכים לקוביות'], ['potato', '1, diced', '1, חתוך לקוביות', 'optional'], ['garlic', '2 cloves', '2 שיניים', 'optional'],
      ['tomato_paste', '1 tbsp', '1 כף', 'optional'], ['lemon', 'to serve', 'להגשה', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', '1 tsp', '1 כפית'], ['water', '6 cups', '6 כוסות'],
    ],
    steps: {
      en: ['Fry the onion and carrot in the oil for 5 minutes.', 'Add the garlic, lentils and potato and stir.', 'Add the water and bring to a boil.', 'Simmer for 25–30 minutes until the lentils are soft. Add the salt and a squeeze of lemon.'],
      he: ['מטגנים את הבצל והגזר בשמן 5 דקות.', 'מוסיפים שום, עדשים ותפוח אדמה ומערבבים.', 'מוסיפים מים ומביאים לרתיחה.', 'מבשלים 25–30 דקות על אש נמוכה עד שהעדשים רכות. מוסיפים מלח ומעט לימון.'],
    },
  },
  {
    id: 'vegetable-soup', minutes: 40, servings: 4,
    title: { en: 'Use-it-up vegetable soup', he: 'מרק ירקות מכל מה שיש' },
    ingredients: [
      ['onion', '1, chopped', '1, קצוץ'], ['carrot', '2, sliced', '2, פרוסים'], ['potato', '2, diced', '2, חתוכים לקוביות'], ['zucchini', '2, diced', '2, חתוכים לקוביות', 'optional'], ['cabbage', 'a handful', 'חופן', 'optional'],
      ['broccoli', 'a few florets', 'כמה פרחים', 'optional'], ['tomato', '1–2, chopped', '1–2, קצוצות', 'optional'], ['parsley', 'a handful', 'חופן', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', '1 tsp', '1 כפית'], ['water', '6 cups', '6 כוסות'],
    ],
    steps: {
      en: ['Fry the onion in the oil for 5 minutes.', 'Add the carrots and potatoes, cover with the water and bring to a boil.', 'Simmer for 15 minutes, then add the softer vegetables.', 'Cook for another 10–15 minutes until everything is soft. Season, and blend if you like.'],
      he: ['מטגנים את הבצל בשמן 5 דקות.', 'מוסיפים גזר ותפוחי אדמה, מכסים במים ומביאים לרתיחה.', 'מבשלים 15 דקות על אש נמוכה ומוסיפים את הירקות הרכים יותר.', 'מבשלים עוד 10–15 דקות עד שהכול רך. מתבלים, ואם רוצים טוחנים.'],
    },
  },
  {
    id: 'israeli-salad', minutes: 10, servings: 2,
    title: { en: 'Chopped vegetable salad', he: 'סלט ירקות קצוץ' },
    ingredients: [
      ['tomato', '2, diced', '2, חתוכות לקוביות'], ['cucumber', '2, diced', '2, חתוכים לקוביות'], ['onion', '½, chopped', '½, קצוץ', 'optional'], ['bell_pepper', '1, diced', '1, חתוך לקוביות', 'optional'], ['parsley', 'chopped', 'קצוצה', 'optional'],
      ['feta', 'crumbled', 'מפוררת', 'optional'], ['lemon', 'juice of ½', 'מיץ מחצי'], ['oil', '2 tbsp', '2 כפות'], ['salt', 'to taste', 'לפי הטעם'],
    ],
    steps: {
      en: ['Wash and dice all the vegetables.', 'Mix with the lemon juice, oil and salt.', 'Add the cheese if you have it, and serve right away.'],
      he: ['שוטפים וחותכים את כל הירקות לקוביות קטנות.', 'מתבלים במיץ לימון, שמן ומלח ומערבבים.', 'מוסיפים גבינה אם יש ומגישים מיד.'],
    },
  },
  {
    id: 'chickpea-salad', minutes: 10, servings: 2,
    title: { en: 'Chickpea salad', he: 'סלט חומוס וירקות' },
    ingredients: [
      ['chickpeas', '1 can, drained', 'קופסה אחת, מסוננת'], ['cucumber', '2, diced', '2, חתוכים לקוביות'], ['tomato', '2, diced', '2, חתוכות לקוביות'], ['onion', '½, chopped', '½, קצוץ', 'optional'], ['parsley', 'chopped', 'קצוצה', 'optional'],
      ['lemon', 'juice of 1', 'מיץ מאחד'], ['tahini', '2 tbsp', '2 כפות', 'optional'], ['oil', '2 tbsp', '2 כפות'], ['salt', 'to taste', 'לפי הטעם'],
    ],
    steps: {
      en: ['Rinse the chickpeas.', 'Mix with the vegetables.', 'Dress with the lemon juice, oil, salt and tahini.'],
      he: ['שוטפים את גרגירי החומוס.', 'מערבבים עם הירקות.', 'מתבלים במיץ לימון, שמן, מלח וטחינה.'],
    },
  },
  {
    id: 'cheese-toast', minutes: 10, servings: 1,
    title: { en: 'Cheese and tomato toast', he: 'טוסט גבינה ועגבנייה' },
    ingredients: [
      ['bread', '2 slices', '2 פרוסות'], ['cheese', '2 slices', '2 פרוסות'], ['tomato', '½, sliced', '½, פרוסה'], ['butter', 'a little, for the pan', 'מעט, למחבת', 'optional'], ['mushroom', 'a few, sliced', 'כמה, פרוסות', 'optional'],
    ],
    steps: {
      en: ['Put the cheese and tomato between the slices of bread.', 'Toast in a pan or toaster for 3–4 minutes on each side, until the cheese melts.'],
      he: ['מניחים את הגבינה והעגבנייה בין פרוסות הלחם.', 'קולים במחבת או בטוסטר 3–4 דקות מכל צד, עד שהגבינה נמסה.'],
    },
  },
  {
    id: 'pita-pizza', minutes: 15, servings: 2,
    title: { en: 'Pita pizza', he: 'פיצה על פיתה' },
    ingredients: [
      ['pita', '2', '2'], ['tomato_paste', '3 tbsp', '3 כפות'], ['cheese', '1 cup, grated', '1 כוס, מגוררת'], ['mushroom', 'sliced', 'פרוסות', 'optional'], ['bell_pepper', 'sliced', 'פרוס', 'optional'], ['corn', '2 tbsp', '2 כפות', 'optional'], ['tomato', 'sliced', 'פרוסה', 'optional'],
    ],
    steps: {
      en: ['Heat the oven to 200°C.', 'Spread the tomato paste, thinned with a spoon of water, on the pitas.', 'Scatter over the cheese and vegetables.', 'Bake for 8–10 minutes until the cheese melts and turns golden.'],
      he: ['מחממים תנור ל-200 מעלות.', 'מדללים את הרסק בכף מים ומורחים על הפיתות.', 'מפזרים גבינה וירקות.', 'אופים 8–10 דקות עד שהגבינה נמסה ומזהיבה.'],
    },
  },
  {
    id: 'avocado-egg-toast', minutes: 10, servings: 1,
    title: { en: 'Avocado and egg toast', he: 'טוסט אבוקדו וביצה' },
    ingredients: [
      ['bread', '2 slices', '2 פרוסות'], ['avocado', '1, ripe', '1, בשל'], ['egg', '1–2', '1–2'], ['lemon', 'a squeeze', 'כמה טיפות', 'optional'], ['tomato', 'sliced', 'פרוסה', 'optional'], ['salt', 'a pinch', 'קורט'], ['water', 'for the egg', 'לבישול הביצה'],
    ],
    steps: {
      en: ['Boil the eggs for 9–10 minutes until hard, cool and peel.', 'Toast the bread.', 'Mash the avocado with the lemon and salt and spread it on the toast.', 'Slice the egg on top.'],
      he: ['מבשלים את הביצים 9–10 דקות עד שהן קשות, מצננים ומקלפים.', 'קולים את הלחם.', 'מועכים את האבוקדו עם לימון ומלח ומורחים על הלחם.', 'פורסים את הביצה מעל.'],
    },
  },
  {
    id: 'vegetable-wrap', minutes: 10, servings: 2,
    title: { en: 'Hummus and vegetable wrap', he: 'טורטייה עם חומוס וירקות' },
    ingredients: [
      ['tortilla', '2', '2'], ['hummus', '4 tbsp', '4 כפות'], ['cucumber', '1, in strips', '1, חתוך לרצועות'], ['tomato', '1, sliced', '1, פרוסה', 'optional'], ['lettuce', 'a few leaves', 'כמה עלים', 'optional'], ['carrot', '1, grated', '1, מגורר', 'optional'], ['avocado', '½', 'חצי', 'optional'],
    ],
    steps: {
      en: ['Warm the tortillas in a dry pan for 30 seconds on each side.', 'Spread with hummus.', 'Add the vegetables, roll up tightly and cut in half.'],
      he: ['מחממים את הטורטיות במחבת יבשה חצי דקה מכל צד.', 'מורחים חומוס.', 'מוסיפים את הירקות, מגלגלים היטב וחוצים.'],
    },
  },
  {
    id: 'roasted-vegetables', minutes: 45, servings: 2,
    title: { en: 'Oven-roasted vegetables with tahini', he: 'ירקות בתנור עם טחינה' },
    ingredients: [
      ['sweet_potato', '1, in cubes', '1, חתוכה לקוביות'], ['zucchini', '2, sliced', '2, פרוסים'], ['onion', '1, in wedges', '1, חתוך לפלחים'], ['eggplant', '1, in cubes', '1, חתוך לקוביות', 'optional'], ['bell_pepper', '1, in chunks', '1, חתוך לחתיכות', 'optional'],
      ['broccoli', 'a few florets', 'כמה פרחים', 'optional'], ['tahini', '3 tbsp, to serve', '3 כפות, להגשה', 'optional'], ['oil', '3 tbsp', '3 כפות'], ['salt', '1 tsp', '1 כפית'],
    ],
    steps: {
      en: ['Heat the oven to 200°C.', 'Mix the vegetables with the oil and salt on a baking tray, in one layer.', 'Roast for 30–35 minutes, turning once, until soft and golden.', 'Serve with tahini.'],
      he: ['מחממים תנור ל-200 מעלות.', 'מערבבים את הירקות עם שמן ומלח בתבנית, בשכבה אחת.', 'צולים 30–35 דקות, מערבבים פעם אחת, עד שהירקות רכים וזהובים.', 'מגישים עם טחינה.'],
    },
  },
  {
    id: 'mashed-potatoes', minutes: 30, servings: 2,
    title: { en: 'Mashed potatoes', he: 'פירה' },
    ingredients: [
      ['potato', '4, peeled and cubed', '4, קלופים וחתוכים לקוביות'], ['milk', '⅓ cup, warm', '⅓ כוס, חם'], ['butter', '2 tbsp', '2 כפות'], ['green_onion', 'chopped', 'קצוץ', 'optional'], ['salt', 'to taste', 'לפי הטעם'], ['water', 'for boiling', 'לבישול'],
    ],
    steps: {
      en: ['Boil the potatoes in salted water for 15–20 minutes until very soft, and drain.', 'Mash with the butter.', 'Stir in the milk gradually until smooth. Season.'],
      he: ['מבשלים את תפוחי האדמה במים מומלחים 15–20 דקות עד שהם רכים מאוד, ומסננים.', 'מועכים עם החמאה.', 'מוסיפים את החלב בהדרגה ומערבבים עד למרקם חלק. מתבלים.'],
    },
  },
  {
    id: 'spinach-feta-frittata', minutes: 30, servings: 2,
    title: { en: 'Spinach and cheese frittata', he: 'פריטטה עם תרד וגבינה' },
    ingredients: [
      ['egg', '5', '5'], ['spinach', '2 handfuls', '2 חופנים'], ['feta', '100 g, crumbled', '100 גרם, מפוררת'], ['onion', '1, chopped', '1, קצוץ'], ['milk', '3 tbsp', '3 כפות', 'optional'], ['cottage', '2 tbsp', '2 כפות', 'optional'], ['tomato', 'a few slices', 'כמה פרוסות', 'optional'],
      ['oil', '1 tbsp', '1 כף'], ['black_pepper', 'to taste', 'לפי הטעם'],
    ],
    steps: {
      en: ['Heat the oven to 180°C.', 'Fry the onion in the oil, add the spinach and stir until it wilts.', 'Beat the eggs with the milk and pepper and mix in the cheese and vegetables.', 'Pour into a greased baking dish and bake for 20 minutes, until the middle is set.'],
      he: ['מחממים תנור ל-180 מעלות.', 'מטגנים את הבצל בשמן, מוסיפים תרד ומערבבים עד שהוא מתכווץ.', 'טורפים את הביצים עם החלב והפלפל ומוסיפים את הגבינה והירקות.', 'יוצקים לתבנית משומנת ואופים 20 דקות, עד שהמרכז יציב.'],
    },
  },
  {
    id: 'couscous-vegetables', minutes: 30, servings: 2,
    title: { en: 'Couscous with vegetables and chickpeas', he: 'קוסקוס עם ירקות וחומוס' },
    ingredients: [
      ['couscous', '1 cup', '1 כוס'], ['zucchini', '2, in chunks', '2, חתוכים לחתיכות'], ['carrot', '2, in chunks', '2, חתוכים לחתיכות'], ['onion', '1, chopped', '1, קצוץ'], ['chickpeas', '½ can', 'חצי קופסה', 'optional'], ['tomato_paste', '1 tbsp', '1 כף', 'optional'],
      ['oil', '2 tbsp', '2 כפות'], ['salt', '1 tsp', '1 כפית'], ['water', '4 cups', '4 כוסות'],
    ],
    steps: {
      en: ['Fry the onion in the oil for 5 minutes. Add the carrots, tomato paste, salt and 3 cups of water.', 'Cook for 15 minutes, then add the zucchini and chickpeas for another 10 minutes.', 'Prepare the couscous with boiling water as written on the package.', 'Serve the vegetables and their broth over the couscous.'],
      he: ['מטגנים את הבצל בשמן 5 דקות. מוסיפים גזר, רסק, מלח ו-3 כוסות מים.', 'מבשלים 15 דקות, מוסיפים קישואים וחומוס ומבשלים עוד 10 דקות.', 'מכינים את הקוסקוס עם מים רותחים לפי ההוראות על האריזה.', 'מגישים את הירקות והציר על הקוסקוס.'],
    },
  },
  {
    id: 'bean-rice', minutes: 30, servings: 2,
    title: { en: 'Rice and beans', he: 'אורז ושעועית' },
    ingredients: [
      ['rice', '1 cup', '1 כוס'], ['beans', '1 can, drained', 'קופסה אחת, מסוננת'], ['onion', '1, chopped', '1, קצוץ'], ['tomato_paste', '2 tbsp', '2 כפות'], ['garlic', '2 cloves', '2 שיניים', 'optional'], ['corn', '½ cup', '½ כוס', 'optional'],
      ['oil', '2 tbsp', '2 כפות'], ['salt', '1 tsp', '1 כפית'], ['water', '2 cups', '2 כוסות'],
    ],
    steps: {
      en: ['Cook the rice as written on the package.', 'Fry the onion and garlic in the oil for 5 minutes.', 'Add the tomato paste, beans, salt and half a cup of water, and simmer for 10 minutes.', 'Serve the beans over the rice.'],
      he: ['מבשלים את האורז לפי ההוראות על האריזה.', 'מטגנים את הבצל והשום בשמן 5 דקות.', 'מוסיפים רסק, שעועית, מלח וחצי כוס מים ומבשלים 10 דקות על אש נמוכה.', 'מגישים את השעועית על האורז.'],
    },
  },
  {
    id: 'tofu-stir-fry', minutes: 25, servings: 2,
    title: { en: 'Tofu and vegetable stir-fry', he: 'מוקפץ טופו וירקות' },
    ingredients: [
      ['tofu', '300 g, in cubes', '300 גרם, חתוך לקוביות'], ['bell_pepper', '1, sliced', '1, פרוס'], ['carrot', '1, in thin strips', '1, חתוך לרצועות דקות'], ['broccoli', 'a few florets', 'כמה פרחים', 'optional'], ['mushroom', 'a handful', 'חופן', 'optional'], ['cabbage', 'a handful', 'חופן', 'optional'],
      ['garlic', '2 cloves', '2 שיניים', 'optional'], ['rice', 'to serve', 'להגשה', 'optional'], ['oil', '3 tbsp', '3 כפות'], ['salt', 'to taste', 'לפי הטעם'],
    ],
    steps: {
      en: ['Pat the tofu dry and fry it in the oil until golden on all sides. Take it out.', 'Stir-fry the vegetables in the same pan for 5–6 minutes.', 'Add the garlic and salt and stir for 1 minute.', 'Return the tofu, mix, and serve with rice.'],
      he: ['מייבשים את הטופו ומטגנים בשמן עד להזהבה מכל הצדדים. מוציאים.', 'מקפיצים את הירקות באותה מחבת 5–6 דקות.', 'מוסיפים שום ומלח ומערבבים דקה.', 'מחזירים את הטופו, מערבבים ומגישים עם אורז.'],
    },
  },
  {
    id: 'cream-cheese-cucumber-sandwich', minutes: 5, servings: 1,
    title: { en: 'Cream cheese and cucumber sandwich', he: 'כריך גבינה ומלפפון' },
    ingredients: [
      ['bread', '2 slices', '2 פרוסות'], ['cream_cheese', '2 tbsp', '2 כפות'], ['cucumber', '½, sliced', '½, פרוס'], ['lettuce', 'a leaf', 'עלה', 'optional'], ['tomato', 'sliced', 'פרוסה', 'optional'], ['black_pepper', 'a pinch', 'קורט'],
    ],
    steps: {
      en: ['Spread the cream cheese on the bread.', 'Add the vegetables and a little pepper, and close the sandwich.'],
      he: ['מורחים את הגבינה על הלחם.', 'מוסיפים את הירקות ומעט פלפל וסוגרים את הכריך.'],
    },
  },
];
