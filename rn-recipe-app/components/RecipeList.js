import React from 'react'
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native'

export default function RecipeList({ navigation, recipes }) {
  return (
    <View style={{flex:1}}>
      <FlatList
        data={recipes}
        keyExtractor={(i) => i.id}
        renderItem={({item}) => (
          <TouchableOpacity onPress={() => navigation.navigate('Detail', { id: item.id })} style={{padding:12, borderBottomWidth:1}}>
            <Image source={{ uri: item.image }} style={{height:120, borderRadius:8}} />
            <Text style={{fontWeight:'700', marginTop:8}}>{item.title}</Text>
            <Text style={{color:'#666'}}>{item.time}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}
