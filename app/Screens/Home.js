import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const Home = ({ navigation }) => {
  return (
    <View style={{
      flex: 1,
      backgroundColor: "#0F172A",
      justifyContent: "center",
      alignItems: "center"
    }}>

      <Text style={{
        color: "white",
        fontSize: 28,
        fontWeight: "bold"
      }}>
        Welcome to Elite-Fit 💪
      </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("BLogin")}
        style={{
          backgroundColor: "#22C55E",
          marginTop: 20,
          padding: 12,
          borderRadius: 10
        }}>
        <Text style={{ color: "black", fontWeight: "bold" }}>
          Logout
        </Text>
      </TouchableOpacity>

    </View>
  )
}

export default Home