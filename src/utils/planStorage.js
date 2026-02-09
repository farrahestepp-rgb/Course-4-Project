const STORAGE_KEY = 'recipe_app_meal_plan_v1'

function emptyPlan() {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
  const meals = ['breakfast','lunch','dinner']
  const plan = {}
  days.forEach(d => {
    plan[d] = {}
    meals.forEach(m => { plan[d][m] = null })
  })
  return plan
}

export function getPlan() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyPlan()
    return JSON.parse(raw)
  } catch (e) {
    return emptyPlan()
  }
}

export function savePlan(plan) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plan))
}

export function addToPlan({ day, meal, recipe }) {
  const plan = getPlan()
  if (!plan[day]) plan[day] = {}
  plan[day][meal] = { id: recipe.id, title: recipe.title, image: recipe.image }
  savePlan(plan)
}

export function clearPlan() {
  const plan = emptyPlan()
  savePlan(plan)
}
