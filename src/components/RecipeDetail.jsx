import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { addToPlan } from '../utils/planStorage'

export default function RecipeDetail({ recipes }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const recipe = recipes.find((r) => r.id === id)

  if (!recipe) {
    return (
      <div className="detail not-found">
        <p>Recipe not found.</p>
        <button onClick={() => navigate(-1)}>Go back</button>
      </div>
    )
  }

  return (
    <div className="detail-container">
      <Link to="/" className="back">← Back to recipes</Link>
      
      <div className="detail">
        <div className="detail-hero">
          <img src={recipe.image} alt={recipe.title} />
          <div className="detail-info-overlay">
            <h1>{recipe.title}</h1>
            <p className="detail-desc">{recipe.description}</p>
          </div>
        </div>

        <div className="detail-content">
          <div className="detail-meta">
            <div className="meta-item">⏱️ <strong>{recipe.time}</strong></div>
            <div className="meta-item">🏷️ 
              {recipe.tags.map((tag) => (
                <span key={tag} className="meta-tag">{tag}</span>
              ))}
            </div>
          </div>

          <div className="emotabs">
            <button className="emotab" title="Like">👍 <span className="em-count">12</span></button>
            <button className="emotab red" title="Love">❤️ <span className="em-count">7</span></button>
            <button className="emotab yellow" title="Yummy">😋 <span className="em-count">21</span></button>
          </div>

          <div className="plan-add">
            <h3>📅 Add to meal plan</h3>
            <PlanAdder recipe={recipe} />
          </div>

          <div className="recipe-sections">
            <div className="recipe-section">
              <h3>🛒 Ingredients</h3>
              <div className="ingredients-list">
                {recipe.ingredients.map((ing, i) => (
                  <div key={i} className="ingredient-item">
                    <span className="ingredient-bullet">✓</span>
                    <span>{ing}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="recipe-section">
              <h3>👨‍🍳 Cooking Steps</h3>
              <ol className="steps-list">
                {recipe.steps.map((s, i) => (
                  <li key={i} className="step-item">
                    <span className="step-number">{i + 1}</span>
                    <span className="step-text">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

    function PlanAdder({ recipe }) {
      const [day, setDay] = useState('Monday')
      const [meal, setMeal] = useState('dinner')
      const [msg, setMsg] = useState('')

      function handleAdd() {
        addToPlan({ day, meal, recipe })
        setMsg('✓ Added to plan!')
        setTimeout(() => setMsg(''), 1600)
      }

      return (
        <div className="plan-adder">
          <select value={day} onChange={(e)=>setDay(e.target.value)} className="plan-select">
            {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(d=> <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={meal} onChange={(e)=>setMeal(e.target.value)} className="plan-select">
            {['breakfast','lunch','dinner'].map(m=> <option key={m} value={m}>{m === 'breakfast' ? '🌅 ' + m : m === 'lunch' ? '🍽️ ' + m : '🌙 ' + m}</option>)}
          </select>
          <button onClick={handleAdd} className="plan-btn">➕ Add</button>
          {msg && <div className="plan-msg">{msg}</div>}
        </div>
      )
    }
