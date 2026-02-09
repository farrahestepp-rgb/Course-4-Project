import React, { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import RecipeList from './components/RecipeList'
import RecipeDetail from './components/RecipeDetail'
import CategoryView from './components/CategoryView'
import Home from './pages/Home'
import MealPlanner from './pages/MealPlanner'
import recipesData from './data/recipes'

export default function App() {
  const [query, setQuery] = useState('')
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const handleNavClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <Link to="/" className="brand-link">
            <div className="logo-wrapper">
              <img className="logo" alt="logo" src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=6c3f9e8e0b7d3a7f9a1a2b3c4d5e6f7a" />
            </div>
            <span className="brand-text">🍳 Recipe Hub</span>
          </Link>
          <button
            type="button"
            className={`hamburger ${isMenuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
          <nav id="primary-navigation" className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <Link to="/" className="nav-link" onClick={handleNavClick}>
              <span className="nav-icon">🏠</span>
              <span className="nav-text">Home</span>
            </Link>
            <Link to="/recipes" className="nav-link" onClick={handleNavClick}>
              <span className="nav-icon">🍽️</span>
              <span className="nav-text">Recipes</span>
            </Link>
            <Link to="/meal-planner" className="nav-link" onClick={handleNavClick}>
              <span className="nav-icon">📅</span>
              <span className="nav-text">Meal Planner</span>
            </Link>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/recipes"
            element={
              <RecipeList
                recipes={recipesData}
                query={query}
                onQueryChange={setQuery}
              />
            }
          />
          <Route path="/recipe/:id" element={<RecipeDetail recipes={recipesData} />} />
          <Route path="/meal-planner" element={<MealPlanner />} />
          <Route path="/category/:category" element={<CategoryView recipes={recipesData} />} />
        </Routes>
      </main>
      <button
        type="button"
        className={`scroll-top ${showScrollTop ? 'show' : ''}`}
        onClick={handleScrollTop}
        aria-label="Back to top"
        title="Back to top"
      >
        ⬆️
      </button>
    </div>
  )
}
