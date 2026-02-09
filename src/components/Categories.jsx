import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Categories({ recipes }) {
  const navigate = useNavigate()
  const tags = Array.from(new Set(recipes.flatMap((r) => r.tags))).sort()

  const tagEmojis = {
    breakfast: '🌅',
    lunch: '🍽️',
    dinner: '🌙',
    dessert: '🍰',
    sweet: '🍬',
    italian: '🇮🇹',
    healthy: '💚',
    indian: '🌶️',
    quick: '⚡',
    mexican: '🌮',
    soup: '🍲',
    vegetarian: '🥗',
    seafood: '🦞',
    salad: '🥙',
    appetizer: '🍖',
    bread: '🍞'
  }

  return (
    <div className="categories">
      <div className="categories-title">Categories</div>
      <div className="categories-grid">
        {tags.map((t) => (
          <button 
            key={t} 
            onClick={() => navigate(`/category/${encodeURIComponent(t)}`)} 
            className="cat-btn"
            title={t}
          >
            <span className="cat-emoji">{tagEmojis[t] || '📌'}</span>
            <span className="cat-label">{t}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
