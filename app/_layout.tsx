import { Icon } from "@/assets/icon";
import NavIcon from "@/components/navicon";
import { MaterialIcons } from "@expo/vector-icons";
import { Home, HomeFill } from "@material-symbols-svg/react-native";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: "shift",
        tabBarLabelStyle:{display:"none"},
        tabBarStyle: {
          backgroundColor:"black",
          // paddingTop:"1%",
          height: "11%",
        },
        tabBarItemStyle: {
          // backgroundColor:"yellow",
          flex:1,
          overflow:"hidden",
          paddingHorizontal:0,
          alignItems:"center",

        },
        tabBarIconStyle:{
          flex:1,
          // width:"1%",
          alignItems:"center",
          justifyContent:"center",
          backgroundColor:"blue",
          margin:0,
          marginHorizontal:0
        }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          
          tabBarIcon: ({ focused }) => (
            focused? <HomeFill size={30} color="red"/> : <Home size={26} color="red"/>
            // <NavIcon path={Icon.home} label="Home" focused={focused}/>
            
          ),

        }}
      />
      <Tabs.Screen name="feed" />
      <Tabs.Screen name="messages" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {},
});
