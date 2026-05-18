import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Home, HomeFill } from "@material-symbols-svg/react-native";

export default function NavIcon({
  path,
  label,
  focused,
}: {
  path: string;
  label: string;
  focused: boolean;
}) {
  return (
    // <View style={styles.main}>
      focused ? 
        <HomeFill color="red" style={{ ...styles.icon,flex: 1 }} size={30}/>
       : 
        <Home color="red" style={{ flex: 1 }} size={26} />
      
    // </View>
  );
}
const styles = StyleSheet.create({
  main: {
    flex:1,
    backgroundColor:"blue",
    width:"100%",
    alignItems:"center",
    justifyContent:"center"
  },
  icon:{
    flex:1,
    width:100,
    height:"100%",
    backgroundColor:"white"
  }
});
