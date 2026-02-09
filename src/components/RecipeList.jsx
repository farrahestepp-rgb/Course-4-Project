import React, { useMemo } from 'react'
import RecipeCard from './RecipeCard'
import Categories from './Categories'

function matches(recipe, q) {
  if (!q) return true
  const s = q.toLowerCase()
  if (recipe.title.toLowerCase().includes(s)) return true
  if (recipe.description.toLowerCase().includes(s)) return true
  if (recipe.ingredients.join(' ').toLowerCase().includes(s)) return true
  if (recipe.tags.join(' ').toLowerCase().includes(s)) return true
  return false
}

export default function RecipeList({ recipes, query, onQueryChange, category }) {
  const filtered = useMemo(() => {
    let res = recipes.filter((r) => matches(r, query))
    if (category) {
      res = res.filter((r) => r.tags.map((t) => t.toLowerCase()).includes(category.toLowerCase()))
    }
    return res
  }, [recipes, query, category])

  return (
    <div className="list-container">
      <div className="recipes-header">
        <h1>🍳 Explore Recipes</h1>
        <p>Discover delicious dishes from around the world</p>
      </div>
      
      <Categories recipes={recipes} />
      
      <div className="search-row">
        <input
          aria-label="Search recipes"
          placeholder="🔍 Search by title, ingredient, or tag..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
        <div className="count">✨ {filtered.length} recipes</div>
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">
          <div className="no-results-icon">🚫</div>
          <p>No recipes found. Try a different search!</p>
        </div>
      ) : (
        <div className="cards">
          {filtered.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </div>
  )
}
