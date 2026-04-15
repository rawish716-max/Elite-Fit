import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const Start = ({ navigation }) => {
  return (
    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#100"
    }}>

      <View style={styles.card}>

        <Text style={styles.logo}>Elite-Fit</Text>

        <Text style={styles.tagline}>
          Build Your Dream Body 💪
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("BLogin")}
        >
          <Text style={styles.btnText}>Get Started</Text>
        </TouchableOpacity>

      </View>
    </View>
  )
}

const styles = {
  card: {
    width: "80%",
    backgroundColor: "#17528d",
    padding: 30,
    borderRadius: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10
  },
  logo: {
    fontSize: 32,
    color: "#A78BFA",
    fontWeight: "bold"
  },
  tagline: {
    color: "#E9D5FF",
    textAlign: "center",
    marginVertical: 20
  },
  button: {
    backgroundColor: "#A78BFA",
    padding: 15,
    borderRadius: 20,
    width: "100%"
  },
  btnText: {
    textAlign: "center",
    color: "#15803D",
    fontWeight: "bold"
  }
}

export default Start