# Recipe App (Vite + React)

Quick demo recipe app with list, detail, and search using mock data.

How to run:

```bash
npm install
npm run dev
```

Key files:
- [package.json](package.json)
- [src/App.jsx](src/App.jsx)
- [src/data/recipes.js](src/data/recipes.js)
- [src/components/RecipeList.jsx](src/components/RecipeList.jsx)
- [src/components/RecipeDetail.jsx](src/components/RecipeDetail.jsx)

New features:
- Category chips at the top of the list — click a category to view related recipes (`/category/:category`).
- Recipe items use sample Unsplash images instead of placeholders.
- My Pantry: enter your available ingredients to filter matching recipes (in Home).
- Trending recipes and home search input on Home.
- Meal Planner: add recipes to a 7-day plan and persist in `localStorage`.

React Native skeleton:
- `rn-recipe-app/` contains a minimal React Native (Expo) skeleton with `App.js`, components, and `data/recipes.json`.
