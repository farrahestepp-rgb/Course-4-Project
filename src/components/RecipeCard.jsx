import React from 'react'
import { Link } from 'react-router-dom'

export default function RecipeCard({ recipe }) {
  const tagColors = {
    breakfast: '#FFA500',
    lunch: '#50C878',
    dinner: '#FF69B4',
    dessert: '#FF1493',
    sweet: '#FFD700',
    italian: '#DC143C',
    healthy: '#00AA44',
    indian: '#FF6347',
    quick: '#00BFFF',
    mexican: '#FF4500',
    soup: '#1E90FF',
    vegetarian: '#7FFF00',
    seafood: '#008B8B',
    salad: '#32CD32',
    appetizer: '#FF8C00',
    bread: '#CD853F'
  }

  return (
    <article className="card">
      <div className="card-image-wrapper">
        <img src={recipe.image} alt={recipe.title} />
        <div className="card-badge">{recipe.time}</div>
        <div className="card-overlay"></div>
      </div>
      <div className="card-body">
        <h3>{recipe.title}</h3>
        <p className="muted recipe-desc">{recipe.description}</p>
        <div className="recipe-tags">
          {recipe.tags.map((tag) => (
            <span key={tag} className="tag" style={{backgroundColor: tagColors[tag] || '#FAF089'}}>
              {tag}
            </span>
          ))}
        </div>
        <Link className="detail-link" to={`/recipe/${recipe.id}`}>View Recipe →</Link>
      </div>
    </article>
  )
}
