import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image';
import { Icon } from '@/assets/icon';

export default function Feed() {
  return (
    <View style={{flex:1,alignItems:"center", justifyContent:"center"}}>
      <Text>Feed</Text>
      <Image source={Icon.home} tintColor={"red"}/>
    </View>
  )
}

const styles = StyleSheet.create({})