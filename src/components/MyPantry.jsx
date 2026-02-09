import React, { useState, useMemo } from 'react'
import RecipeCard from './RecipeCard'

export default function MyPantry({ recipes }) {
  const [input, setInput] = useState('')

  const ingredients = useMemo(() =>
    input
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
    [input]
  )

  const matches = useMemo(() => {
    if (ingredients.length === 0) return []
    return recipes.filter((r) => {
      const lower = r.ingredients.map((i) => i.toLowerCase())
      // require that all pantry ingredients are present in the recipe
      return ingredients.every((ing) => lower.includes(ing))
    })
  }, [recipes, ingredients])

  return (
    <div className="pantry">
      <h4>My Pantry</h4>
      <p className="muted">Type comma-separated ingredients (e.g., "egg, milk, flour").</p>
      <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:12}}>
        <input
          placeholder="Enter pantry ingredients"
          value={input}
          onChange={(e)=>setInput(e.target.value)}
          aria-label="Pantry input"
        />
        <div className="count">{matches.length} matches</div>
      </div>

      <div className="featured-grid">
        {matches.slice(0,6).map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
        {matches.length === 0 && (
          <div className="muted">No recipes match your pantry ingredients yet.</div>
        )}
      </div>
    </div>
  )
}
