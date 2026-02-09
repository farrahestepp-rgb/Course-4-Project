import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard'
import recipes from '../data/recipes'
import MyPantry from '../components/MyPantry'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const featured = recipes.slice(0, 6)
  
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    const q = searchQuery.toLowerCase()
    return recipes.filter(r => 
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.ingredients.some(ing => ing.toLowerCase().includes(q))
    )
  }, [searchQuery])

  return (
    <div>
      <section className="hero">
        <div className="hero-inner">
          <h2>Discover tasty recipes</h2>
          <p>Explore a curated collection of recipes for every mood — breakfast, dinner, dessert, and more.</p>
          <div className="hero-buttons">
            <Link className="cta primary" to="/recipes">Browse recipes</Link>
            <Link className="cta" to="/recipes">View all</Link>
          </div>

          <div className="home-search" style={{marginTop:12}}>
            <input 
              placeholder="Search recipes..." 
              value={searchQuery}
              onChange={(e)=>setSearchQuery(e.target.value)} 
            />
          </div>

          {searchQuery && (
            <div style={{marginTop:16}}>
              {searchResults.length > 0 ? (
                <div>
                  <h4 style={{margin:'0 0 8px 0'}}>Search results ({searchResults.length})</h4>
                  <div className="featured-grid">
                    {searchResults.map((r) => (
                      <RecipeCard key={r.id} recipe={r} />
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{color:'var(--muted)', padding:'12px'}}>No recipes found. Try a different search.</div>
              )}
            </div>
          )}
        </div>
        <div className="hero-image" aria-hidden />
      </section>

      {!searchQuery && (
        <>
          <section className="featured">
            <h3>Trending recipes</h3>
            <div className="featured-grid">
              {featured.map((r) => (
                <RecipeCard key={r.id} recipe={r} />
              ))}
            </div>
          </section>

          <section className="pantry-section">
            <MyPantry recipes={recipes} />
          </section>
        </>
      )}
    </div>
  )
}
