import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'

const BLogin = ({ navigation }) => {
  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.heading}>Log in</Text>

        <TextInput placeholder="Email" placeholderTextColor="#bbb" style={styles.input}/>
        <TextInput placeholder="Password" placeholderTextColor="#bbb" secureTextEntry style={styles.input}/>

        <TouchableOpacity>
          <Text style={styles.link}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.btnText}>Log in</Text>
        </TouchableOpacity>

        <Text style={styles.or}>Or Login with</Text>

        <TouchableOpacity style={styles.social}>
          <Text style={styles.socialText}>Login with Facebook</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.social}>
          <Text style={styles.socialText}>Login with Google</Text>
        </TouchableOpacity>

        <Text style={styles.bottom}>
          Don't have an account?
          <Text onPress={() => navigation.navigate("BSignup")} style={styles.link}> Sign up</Text>
        </Text>

      </View>
    </View>
  )
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#0b0c0c",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    width: "85%",
    backgroundColor: "#20603c",
    padding: 25,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10
  },
  heading: {
    fontSize: 24,
    color: "#E9D5FF",
    marginBottom: 20
  },
  input: {
    backgroundColor: "#4C2A85",
    color: "white",
    height: 50,
    width: 1000,
    borderRadius: 15,
    paddingLeft: 15,
    marginBottom: 15
  
  
  },
  button: {
    backgroundColor: "#A78BFA",
    padding: 15,
    borderRadius: 20,
    marginTop: 10
    
  
  },
  btnText: {
    textAlign: "center",
    color: "#2E1A47",
    fontWeight: "bold"
  },
  link: {
    color: "#A78BFA",
    textAlign: "right",
    marginBottom: 10
  },
  or: {
    color: "#E9D5FF",
    textAlign: "center",
    marginVertical: 15
  },
  social: {
    backgroundColor: "#4C2A85",
    padding: 12,
    borderRadius: 15,
    marginBottom: 10
  },
  socialText: {
    color: "white",
    textAlign: "center"
  },
  bottom: {
    color: "#E9D5FF",
    textAlign: "center",
    marginTop: 15
  }
}

export default BLogin