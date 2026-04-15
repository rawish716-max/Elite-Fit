import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Start from './app/Screens/Start'
import BLogin from './app/Screens/BLogin'
import BSignup from './app/Screens/BSignup'

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        <Stack.Screen name="Start" component={Start} />
        <Stack.Screen name="BLogin" component={BLogin} />
        <Stack.Screen name="BSignup" component={BSignup} />

      </Stack.Navigator>
    </NavigationContainer>
  )
}