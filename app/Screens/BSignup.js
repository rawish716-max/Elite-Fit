import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

const BSignup = ({ navigation }) => {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Create Your Account</Text>

      <TextInput placeholder="Name" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Age" style={styles.input} />

      {/* Gender */}
      <View style={styles.genderRow}>
        <TouchableOpacity style={styles.genderBtn}>
          <Text>Male</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.genderBtn}>
          <Text>Female</Text>
        </TouchableOpacity>
      </View>

      <TextInput placeholder="Password" secureTextEntry style={styles.input} />
      <TextInput placeholder="Confirm Password" secureTextEntry style={styles.input} />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.btnText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.bottom}>
        Already have an account?
        <Text onPress={() => navigation.navigate("BLogin")} style={{ fontWeight: "bold" }}>
          {" "}Login
        </Text>
      </Text>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0c0c",
    padding: 20,
    justifyContent: "center"
  },
  title: {
    color: "white",
    fontSize: 22,
    textAlign: "center",
    marginBottom: 20
  },
  input: {
    backgroundColor: "white",
    borderRadius: 10,
    height: 50,
    paddingLeft: 15,
    marginBottom: 15
  },
  genderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15
  },
  genderBtn: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    width: "48%",
    alignItems: "center"
  },
  button: {
    backgroundColor: "#20603c",
    padding: 15,
    borderRadius: 10
  },
  btnText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold"
  },
  bottom: {
    color: "white",
    textAlign: "center",
    marginTop: 15
  }
})

export default BSignup