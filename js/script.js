const recipes = [
  {
    id: "pad-thai",
    title: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    image: "images/pad-thai.jpg",
    rating: "4.8",
    reviews: 445,
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "2 people",
    difficulty: "Intermediate",
    cuisine: "Asian",
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled and deveined",
      "2 large eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "1 cup fresh bean sprouts",
      "1/4 cup crushed roasted peanuts",
      "Lime wedges and fresh cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes until pliable, then drain thoroughly.",
      "Whisk together tamarind paste, fish sauce, and palm sugar in a small bowl to make the sauce.",
      "Heat a wok over high heat, scramble the eggs briefly, and set them aside.",
      "Stir-fry the shrimp until pink, then add noodles and sauce, tossing constantly for 2–3 minutes.",
      "Fold in the scrambled eggs and bean sprouts, toss once more, and serve topped with peanuts and lime.",
    ],
    nutrition: [
      {
        label: "Calories",
        value: "540 kcal",
        bg: "#ffedd5",
        color: "#ea580c",
        icon: "flame",
      },
      {
        label: "Protein",
        value: "32g",
        bg: "#dbeafe",
        color: "#2563eb",
        icon: "dumbbell",
      },
      {
        label: "Carbs",
        value: "62g",
        bg: "#fef3c7",
        color: "#d97706",
        icon: "wheat",
      },
      {
        label: "Fat",
        value: "16g",
        bg: "#fee2e2",
        color: "#dc2626",
        icon: "droplet",
      },
      {
        label: "Fiber",
        value: "4g",
        bg: "#dcfce7",
        color: "#16a34a",
        icon: "leaf",
      },
      {
        label: "Sodium",
        value: "1120mg",
        bg: "#f3e8ff",
        color: "#9333ea",
        icon: "sparkles",
      },
    ],
    tips: [
      "Do not oversoak the rice noodles, or they will turn mushy in the hot wok.",
      "Cook over high heat for authentic smoky wok flavor without steaming the ingredients.",
      "Taste and balance the sweet, sour, and salty notes before plating.",
      "Prep and measure all ingredients beforehand since stir-frying moves very fast.",
    ],
  },
  {
    id: "honey-garlic-salmon",
    title: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    image: "images/honey-garlic-salmon.jpg",
    rating: "4.9",
    reviews: 187,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    difficulty: "Easy",
    cuisine: "Seafood",
    ingredients: [
      "2 salmon fillets (180g each), skin-on or skinless",
      "3 tablespoons pure honey",
      "2 tablespoons low-sodium soy sauce",
      "4 cloves garlic, finely minced",
      "1 tablespoon fresh lemon juice",
      "1 tablespoon olive oil",
      "1 bunch fresh asparagus, trimmed",
      "Toasted sesame seeds and chopped green onions",
    ],
    instructions: [
      "Pat the salmon fillets dry with paper towels and season lightly with salt and black pepper.",
      "Whisk honey, soy sauce, minced garlic, and lemon juice in a small bowl until smooth.",
      "Heat olive oil in a cast-iron skillet over medium-high heat and sear salmon for 4 minutes per side.",
      "Add asparagus spears around the salmon and pour the honey garlic glaze into the skillet.",
      "Simmer for 2 minutes, spooning the bubbling glaze over the salmon, then garnish with sesame seeds.",
    ],
    nutrition: [
      {
        label: "Calories",
        value: "485 kcal",
        bg: "#ffedd5",
        color: "#ea580c",
        icon: "flame",
      },
      {
        label: "Protein",
        value: "38g",
        bg: "#dbeafe",
        color: "#2563eb",
        icon: "dumbbell",
      },
      {
        label: "Carbs",
        value: "28g",
        bg: "#fef3c7",
        color: "#d97706",
        icon: "wheat",
      },
      {
        label: "Fat",
        value: "23g",
        bg: "#fee2e2",
        color: "#dc2626",
        icon: "droplet",
      },
      {
        label: "Fiber",
        value: "3g",
        bg: "#dcfce7",
        color: "#16a34a",
        icon: "leaf",
      },
      {
        label: "Sodium",
        value: "690mg",
        bg: "#f3e8ff",
        color: "#9333ea",
        icon: "sparkles",
      },
    ],
    tips: [
      "Dry the salmon thoroughly before searing to achieve a crisp, golden crust.",
      "Avoid burning the honey glaze by lowering the heat slightly once you pour the sauce in.",
      "Use fresh garlic instead of garlic powder for a brighter, caramelized aroma.",
      "Serve immediately with steamed jasmine rice or crusty bread to soak up extra sauce.",
    ],
  },
  {
    id: "creamy-tuscan-chicken",
    title: "Creamy Tuscan Chicken",
    description:
      "Pan-seared chicken breasts in a rich garlic parmesan spinach sauce",
    image: "images/creamy-tuscan-chicken.jpg",
    rating: "4.7",
    reviews: 312,
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "4 boneless, skinless chicken breasts",
      "1 cup heavy cream",
      "1/2 cup chicken broth",
      "1/2 cup freshly grated Parmesan cheese",
      "1/2 cup sun-dried tomatoes, sliced",
      "2 cups fresh baby spinach",
      "4 cloves garlic, minced",
      "1 teaspoon Italian seasoning and 2 tbsp olive oil",
    ],
    instructions: [
      "Season chicken breasts with salt, pepper, and Italian seasoning on both sides.",
      "Sear chicken in olive oil over medium-high heat for 5–6 minutes per side until golden, then set aside.",
      "Sauté minced garlic and sun-dried tomatoes in the same skillet for 1 minute until fragrant.",
      "Pour in chicken broth and heavy cream, bring to a gentle simmer, and whisk in Parmesan cheese.",
      "Stir in baby spinach until wilted, return chicken to the skillet, and simmer for 3 minutes.",
    ],
    nutrition: [
      {
        label: "Calories",
        value: "560 kcal",
        bg: "#ffedd5",
        color: "#ea580c",
        icon: "flame",
      },
      {
        label: "Protein",
        value: "44g",
        bg: "#dbeafe",
        color: "#2563eb",
        icon: "dumbbell",
      },
      {
        label: "Carbs",
        value: "11g",
        bg: "#fef3c7",
        color: "#d97706",
        icon: "wheat",
      },
      {
        label: "Fat",
        value: "38g",
        bg: "#fee2e2",
        color: "#dc2626",
        icon: "droplet",
      },
      {
        label: "Fiber",
        value: "2g",
        bg: "#dcfce7",
        color: "#16a34a",
        icon: "leaf",
      },
      {
        label: "Sodium",
        value: "740mg",
        bg: "#f3e8ff",
        color: "#9333ea",
        icon: "sparkles",
      },
    ],
    tips: [
      "Slice thick chicken breasts horizontally so they cook evenly and stay juicy.",
      "Use oil-packed sun-dried tomatoes for deeper flavor and tender texture.",
      "Grate fresh Parmesan off the block so it melts smoothly without clumping.",
      "Pair with fettuccine, mashed potatoes, or warm toasted baguette slices.",
    ],
  },
  {
    id: "classic-beef-tacos",
    title: "Classic Beef Tacos",
    description:
      "Spiced braised beef in warm corn tortillas with fresh avocado and lime",
    image: "images/classic-beef-tacos.jpg",
    rating: "4.8",
    reviews: 520,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g shredded or ground beef",
      "8 small soft corn tortillas",
      "1 teaspoon ground cumin",
      "1 teaspoon smoked paprika",
      "1/2 cup diced white onion",
      "1 ripe avocado, sliced",
      "1/2 cup fresh cilantro, chopped",
      "2 limes, cut into wedges, plus salsa",
    ],
    instructions: [
      "Cook beef in a hot skillet with cumin, smoked paprika, garlic powder, salt, and a splash of broth.",
      "Simmer for 6–8 minutes until the spices coat the meat and excess liquid reduces.",
      "Warm corn tortillas in a dry skillet for 30 seconds per side until pliable and lightly charred.",
      "Spoon the seasoned beef into each tortilla and top with diced onion, avocado, and cilantro.",
      "Serve immediately with lime wedges and your favorite roasted salsa on the side.",
    ],
    nutrition: [
      {
        label: "Calories",
        value: "470 kcal",
        bg: "#ffedd5",
        color: "#ea580c",
        icon: "flame",
      },
      {
        label: "Protein",
        value: "31g",
        bg: "#dbeafe",
        color: "#2563eb",
        icon: "dumbbell",
      },
      {
        label: "Carbs",
        value: "36g",
        bg: "#fef3c7",
        color: "#d97706",
        icon: "wheat",
      },
      {
        label: "Fat",
        value: "22g",
        bg: "#fee2e2",
        color: "#dc2626",
        icon: "droplet",
      },
      {
        label: "Fiber",
        value: "7g",
        bg: "#dcfce7",
        color: "#16a34a",
        icon: "leaf",
      },
      {
        label: "Sodium",
        value: "580mg",
        bg: "#f3e8ff",
        color: "#9333ea",
        icon: "sparkles",
      },
    ],
    tips: [
      "Keep warmed tortillas wrapped in a clean kitchen towel so they stay soft and steamy.",
      "Squeeze fresh lime juice right before eating to brighten the savory beef.",
      "Toast whole cumin seeds briefly if you want an extra layer of smoky aroma.",
      "Double up corn tortillas if loading them heavily with juicy toppings.",
    ],
  },
  {
    id: "mediterranean-quinoa-bowl",
    title: "Mediterranean Quinoa Bowl",
    description:
      "Grilled herb chicken over fluffy quinoa with feta, olives, and crisp veggies",
    image: "images/mediterranean-quinoa-bowl.jpg",
    rating: "4.6",
    reviews: 230,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "2 people",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    ingredients: [
      "1 cup uncooked quinoa, rinsed",
      "2 grilled chicken breasts, sliced",
      "1 cup cherry tomatoes, halved",
      "1/2 English cucumber, diced",
      "1/3 cup Kalamata olives",
      "1/3 cup crumbled feta cheese",
      "1/4 red onion, thinly sliced",
      "3 tablespoons lemon-oregano olive oil dressing",
    ],
    instructions: [
      "Simmer rinsed quinoa in 2 cups of water for 15 minutes until tender, then fluff with a fork.",
      "Season chicken with oregano, lemon zest, salt, and olive oil, then grill 5 minutes per side.",
      "Divide the warm quinoa evenly between two wide serving bowls.",
      "Arrange sliced grilled chicken, cucumbers, cherry tomatoes, olives, red onion, and feta on top.",
      "Drizzle generously with lemon-oregano dressing and finish with fresh parsley.",
    ],
    nutrition: [
      {
        label: "Calories",
        value: "510 kcal",
        bg: "#ffedd5",
        color: "#ea580c",
        icon: "flame",
      },
      {
        label: "Protein",
        value: "36g",
        bg: "#dbeafe",
        color: "#2563eb",
        icon: "dumbbell",
      },
      {
        label: "Carbs",
        value: "44g",
        bg: "#fef3c7",
        color: "#d97706",
        icon: "wheat",
      },
      {
        label: "Fat",
        value: "21g",
        bg: "#fee2e2",
        color: "#dc2626",
        icon: "droplet",
      },
      {
        label: "Fiber",
        value: "8g",
        bg: "#dcfce7",
        color: "#16a34a",
        icon: "leaf",
      },
      {
        label: "Sodium",
        value: "640mg",
        bg: "#f3e8ff",
        color: "#9333ea",
        icon: "sparkles",
      },
    ],
    tips: [
      "Rinse quinoa under cold water before cooking to remove any natural bitterness.",
      "Let the grilled chicken rest for 5 minutes before slicing so the juices stay inside.",
      "Cook quinoa in vegetable or chicken broth instead of water for extra depth.",
      "Pack the dressing separately if prepping this bowl for weekday lunches.",
    ],
  },
  {
    id: "butter-chicken",
    title: "Butter Chicken",
    description:
      "Tender spiced chicken simmered in velvety tomato-butter curry with garlic naan",
    image: "images/butter-chicken.jpg",
    rating: "4.9",
    reviews: 610,
    prepTime: "25 min",
    cookTime: "30 min",
    servings: "4 people",
    difficulty: "Intermediate",
    cuisine: "Indian",
    ingredients: [
      "600g boneless chicken thighs, cubed",
      "1/2 cup plain yogurt",
      "1 can (400g) crushed tomatoes",
      "3 tablespoons unsalted butter",
      "1/2 cup heavy cream",
      "2 teaspoons garam masala",
      "1 tablespoon ginger-garlic paste",
      "Fresh cilantro and warm garlic naan for serving",
    ],
    instructions: [
      "Marinate chicken cubes in yogurt, lemon juice, turmeric, and garam masala for at least 20 minutes.",
      "Sear the marinated chicken in a hot pan until lightly charred around the edges, then set aside.",
      "Melt butter in a deep pan, sauté ginger-garlic paste, and add crushed tomatoes with Kashmiri chili.",
      "Simmer the tomato base for 12 minutes, blend until silky smooth, and stir in heavy cream.",
      "Return the chicken to the velvety sauce, simmer for 8 minutes, and serve with warm garlic naan.",
    ],
    nutrition: [
      {
        label: "Calories",
        value: "615 kcal",
        bg: "#ffedd5",
        color: "#ea580c",
        icon: "flame",
      },
      {
        label: "Protein",
        value: "39g",
        bg: "#dbeafe",
        color: "#2563eb",
        icon: "dumbbell",
      },
      {
        label: "Carbs",
        value: "24g",
        bg: "#fef3c7",
        color: "#d97706",
        icon: "wheat",
      },
      {
        label: "Fat",
        value: "41g",
        bg: "#fee2e2",
        color: "#dc2626",
        icon: "droplet",
      },
      {
        label: "Fiber",
        value: "4g",
        bg: "#dcfce7",
        color: "#16a34a",
        icon: "leaf",
      },
      {
        label: "Sodium",
        value: "780mg",
        bg: "#f3e8ff",
        color: "#9333ea",
        icon: "sparkles",
      },
    ],
    tips: [
      "Chicken thighs stay noticeably more tender and flavorful than breasts in simmered curries.",
      "Blend the tomato sauce thoroughly for that signature restaurant-style velvet texture.",
      "Crush dried fenugreek leaves (kasuri methi) between your palms at the end for authentic aroma.",
      "Serve with warm buttered garlic naan or fragrant basmati rice.",
    ],
  },
];

let currentIndex = 0;
let activeTab = "ingredients";
let savedIds = [];
let historyIds = [];
let cuisineFilter = "All";
let difficultyFilter = "All";

try {
  const storedSaved = localStorage.getItem("wfd_saved");
  if (storedSaved) savedIds = JSON.parse(storedSaved);
  const storedFilter = localStorage.getItem("wfd_cuisine");
  if (storedFilter) cuisineFilter = storedFilter;
  const storedDiff = localStorage.getItem("wfd_difficulty");
  if (storedDiff) difficultyFilter = storedDiff;
} catch (e) {}

const recipeImage = document.getElementById("recipeImage");
const recipeRating = document.getElementById("recipeRating");
const recipeReviews = document.getElementById("recipeReviews");
const prepTimeEl = document.getElementById("prepTime");
const cookTimeEl = document.getElementById("cookTime");
const servingsEl = document.getElementById("servings");
const difficultyBadge = document.getElementById("difficultyBadge");
const cuisineBadge = document.getElementById("cuisineBadge");
const recipeTitle = document.getElementById("recipeTitle");
const recipeDesc = document.getElementById("recipeDesc");
const tabPanel = document.getElementById("tabPanel");
const saveRecipeBtn = document.getElementById("saveRecipeBtn");
const saveRecipeIcon = document.getElementById("saveRecipeIcon");
const shareRecipeBtn = document.getElementById("shareRecipeBtn");
const tryAnotherBtn = document.getElementById("tryAnotherBtn");
const savedBadge = document.getElementById("savedBadge");
const filterSummary = document.getElementById("filterSummary");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function persistState() {
  try {
    localStorage.setItem("wfd_saved", JSON.stringify(savedIds));
    localStorage.setItem("wfd_cuisine", cuisineFilter);
    localStorage.setItem("wfd_difficulty", difficultyFilter);
  } catch (e) {}
}

function getNutriSvg(type) {
  const icons = {
    flame:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    dumbbell:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></svg>',
    wheat:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/></svg>',
    droplet:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
    leaf: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    sparkles:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
  };
  return icons[type] || icons.flame;
}

function renderTabContent(recipe) {
  if (activeTab === "ingredients") {
    const itemsHtml = recipe.ingredients
      .map(
        (item, idx) => `
        <div class="ing-item">
          <span class="ing-num">${idx + 1}</span>
          <span>${item}</span>
        </div>
      `,
      )
      .join("");
    tabPanel.innerHTML = `<div class="ingredients-box">${itemsHtml}</div>`;
  } else if (activeTab === "instructions") {
    const stepsHtml = recipe.instructions
      .map(
        (step, idx) => `
        <div class="step-item">
          <span class="step-num">${idx + 1}</span>
          <span>${step}</span>
        </div>
      `,
      )
      .join("");
    tabPanel.innerHTML = `<div class="steps-list">${stepsHtml}</div>`;
  } else if (activeTab === "nutrition") {
    const nutriHtml = recipe.nutrition
      .map(
        (n) => `
        <div class="nutri-card">
          <div class="nutri-left">
            <div class="nutri-icon" style="background:${n.bg}; color:${n.color};">
              ${getNutriSvg(n.icon)}
            </div>
            <span class="nutri-label">${n.label}</span>
          </div>
          <span class="nutri-val">${n.value}</span>
        </div>
      `,
      )
      .join("");
    tabPanel.innerHTML = `<div class="nutrition-grid">${nutriHtml}</div>`;
  } else if (activeTab === "tips") {
    const tipsHtml = recipe.tips
      .map(
        (tip) => `
        <div class="tip-card">
          <svg class="tip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>${tip}</span>
        </div>
      `,
      )
      .join("");
    tabPanel.innerHTML = `<div class="tips-list">${tipsHtml}</div>`;
  }
  tabPanel.scrollTop = 0;
}

function updateSavedUI() {
  const current = recipes[currentIndex];
  const isSaved = savedIds.includes(current.id);
  saveRecipeBtn.classList.toggle("saved", isSaved);
  saveRecipeIcon.setAttribute("fill", isSaved ? "currentColor" : "none");

  if (savedIds.length > 0) {
    savedBadge.textContent = savedIds.length;
    savedBadge.classList.remove("hidden");
  } else {
    savedBadge.classList.add("hidden");
  }
}

function updateFilterSummary() {
  const parts = [];
  if (cuisineFilter !== "All") parts.push(cuisineFilter);
  if (difficultyFilter !== "All") parts.push(difficultyFilter);
  filterSummary.textContent = parts.length
    ? `Filter: ${parts.join(" · ")}`
    : "Showing all cuisines";
}

function renderRecipe(index, pushHistory = true) {
  currentIndex = index;
  const r = recipes[currentIndex];

  recipeImage.src = r.image;
  recipeImage.alt = r.title;
  recipeRating.textContent = r.rating;
  recipeReviews.textContent = `(${r.reviews} reviews)`;
  prepTimeEl.textContent = r.prepTime;
  cookTimeEl.textContent = r.cookTime;
  servingsEl.textContent = r.servings;

  difficultyBadge.textContent = r.difficulty;
  difficultyBadge.className =
    "badge " +
    (r.difficulty === "Easy"
      ? "badge-easy"
      : r.difficulty === "Intermediate"
        ? "badge-intermediate"
        : "badge-hard");
  cuisineBadge.textContent = r.cuisine;

  recipeTitle.textContent = r.title;
  recipeDesc.textContent = r.description;

  if (pushHistory) {
    historyIds = [r.id, ...historyIds.filter((id) => id !== r.id)].slice(0, 10);
  }

  renderTabContent(r);
  updateSavedUI();
  updateFilterSummary();
}

function getFilteredIndices() {
  return recipes
    .map((r, idx) => ({ r, idx }))
    .filter(({ r }) => {
      const matchCuisine =
        cuisineFilter === "All" || r.cuisine === cuisineFilter;
      const matchDiff =
        difficultyFilter === "All" || r.difficulty === difficultyFilter;
      return matchCuisine && matchDiff;
    })
    .map(({ idx }) => idx);
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeTab = btn.dataset.tab;
    renderTabContent(recipes[currentIndex]);
  });
});

tryAnotherBtn.addEventListener("click", () => {
  let pool = getFilteredIndices().filter((idx) => idx !== currentIndex);
  if (pool.length === 0) {
    pool = getFilteredIndices();
  }
  if (pool.length === 0) {
    showToast("No recipes match your current filter.");
    return;
  }
  const nextIdx = pool[Math.floor(Math.random() * pool.length)];
  renderRecipe(nextIdx, true);
});

saveRecipeBtn.addEventListener("click", () => {
  const r = recipes[currentIndex];
  if (savedIds.includes(r.id)) {
    savedIds = savedIds.filter((id) => id !== r.id);
    showToast(`Removed "${r.title}" from saved`);
  } else {
    savedIds.push(r.id);
    showToast(`Saved "${r.title}"!`);
  }
  persistState();
  updateSavedUI();
});

shareRecipeBtn.addEventListener("click", async () => {
  const r = recipes[currentIndex];
  const text = `${r.title} (${r.cuisine} · ${r.prepTime} prep, ${r.cookTime} cook)\n${r.description}`;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast("Recipe copied to clipboard!");
  } catch (e) {
    showToast("Ready to share: " + r.title);
  }
});

function openModal(title, htmlContent) {
  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;
  modalBackdrop.classList.add("open");
}

function closeModal() {
  modalBackdrop.classList.remove("open");
}

closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

function renderSavedModal() {
  const savedList = recipes.filter((r) => savedIds.includes(r.id));
  if (!savedList.length) {
    openModal(
      "Saved Recipes",
      '<p class="empty-msg">No saved recipes yet. Tap the bookmark icon on any dish to save it here.</p>',
    );
    return;
  }
  const html = savedList
    .map(
      (r) => `
    <div class="list-item-card" data-open-id="${r.id}">
      <div class="list-item-left">
        <img class="list-thumb" src="${r.image}" alt="${r.title}" />
        <div class="list-meta">
          <h4>${r.title}</h4>
          <p>${r.cuisine} · ${r.prepTime} prep · ${r.rating} ★</p>
        </div>
      </div>
      <button class="remove-small" data-remove-id="${r.id}">Remove</button>
    </div>
  `,
    )
    .join("");
  openModal("Saved Recipes", html);

  modalBody.querySelectorAll("[data-open-id]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-remove-id]")) return;
      const idx = recipes.findIndex((r) => r.id === el.dataset.openId);
      if (idx !== -1) {
        renderRecipe(idx, true);
        closeModal();
      }
    });
  });

  modalBody.querySelectorAll("[data-remove-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      savedIds = savedIds.filter((id) => id !== btn.dataset.removeId);
      persistState();
      updateSavedUI();
      renderSavedModal();
    });
  });
}

document
  .getElementById("openSavedBtn")
  .addEventListener("click", renderSavedModal);

document.getElementById("openHistoryBtn").addEventListener("click", () => {
  const items = historyIds
    .map((id) => recipes.find((r) => r.id === id))
    .filter(Boolean);
  if (!items.length) {
    openModal(
      "Recent History",
      '<p class="empty-msg">Your viewed recipes will appear here.</p>',
    );
    return;
  }
  const html = items
    .map(
      (r) => `
    <div class="list-item-card" data-hist-id="${r.id}">
      <div class="list-item-left">
        <img class="list-thumb" src="${r.image}" alt="${r.title}" />
        <div class="list-meta">
          <h4>${r.title}</h4>
          <p>${r.cuisine} · ${r.difficulty} · ${r.servings}</p>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
  openModal("Recent History", html);

  modalBody.querySelectorAll("[data-hist-id]").forEach((el) => {
    el.addEventListener("click", () => {
      const idx = recipes.findIndex((r) => r.id === el.dataset.histId);
      if (idx !== -1) {
        renderRecipe(idx, true);
        closeModal();
      }
    });
  });
});

function openSettingsModal() {
  const cuisines = ["All", ...new Set(recipes.map((r) => r.cuisine))];
  const difficulties = ["All", "Easy", "Intermediate"];
  const html = `
    <div class="setting-group">
      <label for="cuisineSelect">Preferred Cuisine</label>
      <select id="cuisineSelect" class="setting-select">
        ${cuisines.map((c) => `<option value="${c}" ${c === cuisineFilter ? "selected" : ""}>${c}</option>`).join("")}
      </select>
    </div>
    <div class="setting-group">
      <label for="difficultySelect">Difficulty Level</label>
      <select id="difficultySelect" class="setting-select">
        ${difficulties.map((d) => `<option value="${d}" ${d === difficultyFilter ? "selected" : ""}>${d}</option>`).join("")}
      </select>
    </div>
    <button class="try-btn" id="applySettingsBtn" style="width:100%; margin-top:0.5rem;">Apply Preferences</button>
  `;
  openModal("Meal Preferences", html);

  document.getElementById("applySettingsBtn").addEventListener("click", () => {
    cuisineFilter = document.getElementById("cuisineSelect").value;
    difficultyFilter = document.getElementById("difficultySelect").value;
    persistState();
    updateFilterSummary();
    const filtered = getFilteredIndices();
    if (filtered.length && !filtered.includes(currentIndex)) {
      renderRecipe(filtered[0], true);
    } else if (!filtered.length) {
      cuisineFilter = "All";
      difficultyFilter = "All";
      persistState();
      updateFilterSummary();
      showToast("No exact match—reset filters to All.");
    } else {
      showToast("Preferences updated!");
    }
    closeModal();
  });
}

document
  .getElementById("openSettingsBtn")
  .addEventListener("click", openSettingsModal);
document.getElementById("avatarBtn").addEventListener("click", () => {
  openModal(
    "Chef Profile",
    `
    <div style="text-align:center; padding:0.5rem 0;">
      <div style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#f97316,#ef4444);color:#fff;font-weight:800;font-size:1.3rem;display:flex;align-items:center;justify-content:center;margin:0 auto 0.85rem;">MA</div>
      <h4 style="font-size:1.05rem;font-weight:700;margin-bottom:0.25rem;">Home Chef</h4>
      <p style="font-size:0.85rem;color:#64748b;margin-bottom:1rem;">${savedIds.length} saved recipes · ${historyIds.length} viewed this session</p>
      <button class="try-btn" id="profilePrefsBtn" style="width:100%;">Edit Meal Preferences</button>
    </div>
  `,
  );
  document
    .getElementById("profilePrefsBtn")
    .addEventListener("click", openSettingsModal);
});

renderRecipe(0, true);
