import React, { useState } from 'react'
import { View, Text, FlatList } from 'react-native'

export default function Favorites() {
  const [favorites] = useState([])
  return (
    <View style={{flex:1, padding:12}}>
      <Text style={{fontWeight:'700', marginBottom:8}}>Favorites</Text>
      {favorites.length === 0 ? <Text>No favorites yet.</Text> : (
        <FlatList data={favorites} renderItem={({item}) => <Text>{item.title}</Text>} keyExtractor={i=>i.id} />
      )}
    </View>
  )
}
