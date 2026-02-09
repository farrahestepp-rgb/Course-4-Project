import React from 'react'
import { useParams } from 'react-router-dom'
import RecipeList from './RecipeList'

export default function CategoryView({ recipes }) {
  const { category } = useParams()
  const decoded = category ? decodeURIComponent(category) : ''

  return <RecipeList recipes={recipes} query={decoded} category={decoded} onQueryChange={() => {}} />
}
