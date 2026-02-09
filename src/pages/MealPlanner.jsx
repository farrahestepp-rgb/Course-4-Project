import React, { useEffect, useState } from 'react'
import { getPlan, clearPlan } from '../utils/planStorage'
import { Link } from 'react-router-dom'

export default function MealPlanner() {
  const [plan, setPlan] = useState(getPlan())

  useEffect(() => {
    setPlan(getPlan())
  }, [])

  function handleClear() {
    clearPlan()
    setPlan(getPlan())
  }

  const days = Object.keys(plan)
  const meals = ['breakfast','lunch','dinner']

  return (
    <div className="list-container">
      <div className="planner-header">
        <div>
          <h1>📋 Your Weekly Meal Plan</h1>
          <p className="planner-subtitle">Organize and plan your meals for the week</p>
        </div>
        <button onClick={handleClear} className="clear-btn">✕ Clear All</button>
      </div>

      <div className="planner-grid">
        <table className="planner-table">
          <thead>
            <tr>
              <th className="meal-header">Meal</th>
              {days.map((d) => (
                <th key={d} className="day-header">
                  <div className="day-name">{d.charAt(0).toUpperCase() + d.slice(1)}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {meals.map((meal) => (
              <tr key={meal} className="meal-row">
                <td className="meal-label">
                  <span className="meal-emoji">{meal === 'breakfast' ? '🌅' : meal === 'lunch' ? '🍽️' : '🌙'}</span>
                  <strong>{meal.charAt(0).toUpperCase() + meal.slice(1)}</strong>
                </td>
                {days.map((d) => (
                  <td key={d} className="plan-slot">
                    {plan[d] && plan[d][meal] ? (
                      <Link to={`/recipe/${plan[d][meal].id}`} className="plan-link">
                        <div className="slot-image-wrapper">
                          <img src={plan[d][meal].image} alt={plan[d][meal].title} />
                          <div className="overlay"></div>
                        </div>
                        <div className="slot-title">{plan[d][meal].title}</div>
                      </Link>
                    ) : (
                      <div className="empty-slot">+ Add Meal</div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
