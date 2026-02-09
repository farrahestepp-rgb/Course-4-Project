import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import RecipeList from './components/RecipeList'
import RecipeDetail from './components/RecipeDetail'
import Favorites from './components/Favorites'
import recipes from './data/recipes.json'

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Recipes">
          {(props) => <RecipeList {...props} recipes={recipes} />}
        </Stack.Screen>
        <Stack.Screen name="Detail">
          {(props) => <RecipeDetail {...props} recipes={recipes} />}
        </Stack.Screen>
        <Stack.Screen name="Favorites" component={Favorites} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
