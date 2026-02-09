import React from 'react'
import { View, Text, ScrollView, Image } from 'react-native'

export default function RecipeDetail({ route }) {
  const { id, recipes } = route.params || {}
  const recipe = (recipes || []).find(r => r.id === id) || route.params?.recipe

  if (!recipe) return <View><Text>Recipe not found</Text></View>

  return (
    <ScrollView style={{padding:12}}>
      <Image source={{uri: recipe.image}} style={{height:200, borderRadius:8}} />
      <Text style={{fontSize:22, fontWeight:'700', marginTop:8}}>{recipe.title}</Text>
      <Text style={{color:'#666'}}>{recipe.time}</Text>
      <Text style={{marginTop:12}}>{recipe.description}</Text>
      <Text style={{marginTop:12, fontWeight:'700'}}>Ingredients</Text>
      {recipe.ingredients.map((ing, i) => <Text key={i}>• {ing}</Text>)}
      <Text style={{marginTop:12, fontWeight:'700'}}>Steps</Text>
      {recipe.steps.map((s,i) => <Text key={i}>{i+1}. {s}</Text>)}
    </ScrollView>
  )
}
