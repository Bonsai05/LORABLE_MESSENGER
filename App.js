import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Import our logic and screens
import { BLEService } from './src/services/BLEService';
import ScanningScreen from './src/screens/ScanningScreen';
import ChatScreen from './src/screens/ChatScreen';
import { Colors } from './src/theme/color';

const Stack = createStackNavigator();

export default function App() {
  
  useEffect(() => {
    // Initialize the BLE hardware listeners as soon as the app starts
    BLEService.initialize();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="Scan"
          screenOptions={{
            headerStyle: {
              backgroundColor: Colors.surface,
              borderBottomWidth: 1,
              borderBottomColor: Colors.border,
              elevation: 0, // Remove shadow on Android
              shadowOpacity: 0, // Remove shadow on iOS
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: '800',
              fontSize: 18,
              letterSpacing: 0.5,
            },
            cardStyle: { backgroundColor: Colors.background }
          }}
        >
          <Stack.Screen 
            name="Scan" 
            component={ScanningScreen} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="Chat" 
            component={ChatScreen} 
            // The title will be set dynamically via navigation.setOptions in ChatScreen
            options={{ title: 'Secure Link' }} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}