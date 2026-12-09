// Jeremy Nally - Star Wars App - Updated for Module 6
// Main entry point - set platform specific navigation
import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Platform, Text, View, StyleSheet } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PlanetsScreen from './screens/PlanetsScreen';
import PlanetDetailScreen from './screens/PlanetDetailScreen';
import FilmsScreen from './screens/FilmsScreen';
import SpaceshipsScreen from './screens/SpaceshipsScreen';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

const connectedMap = {
  none: 'Disconnected',
  unknown: 'Disconnected',
  wifi: 'Connected',
  cell: 'Connected',
  cellular: 'Connected',
  mobile: 'Connected',
  ethernet: 'Connected',
  vpn: 'Connected',
};

// Stack navigator for Planets list and detail screens
function PlanetsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="PlanetsList"
        component={PlanetsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PlanetDetail"
        component={PlanetDetailScreen}
        options={({ route }) => ({ title: route.params.planet.name })}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  const isAndroid = Platform.OS === 'android';
  const [connected, setConnected] = useState('');

  // Listen for network connection changes
  useEffect(() => {
    function onNetworkChange(connection) {
      // setConnected(connectedMap[connection.type]);
      // Trying to fix uncaught errors when switching in and out of airplane mode
      if (Platform.OS !== 'web' && connection.isInternetReachable === null) {
        return;
      }

      if (connection.isInternetReachable === false) {
        setConnected('Disconnected');
      } else {
        setConnected(connectedMap[connection.type] || 'Disconnected');
      }
    }

    const unsubscribe = NetInfo.addEventListener(onNetworkChange);

    return () => {
      unsubscribe();
    };
  }, []);

  if (connected === '') {
    return null;
  }

  // Show offline message when disconnected
  if (connected === 'Disconnected') {
    return (
      <View style={styles.offlineContainer}>
        <Text style={styles.offlineTitle}>Disconnected</Text>
        <Text style={styles.offlineMessage}>
          Unable to connect to the network. Please check your HoloNet connection and try again.
        </Text>
      </View>
    );
  }

  // Build navigation
  return (
    <NavigationContainer>
      {isAndroid ? (
        <Drawer.Navigator initialRouteName="Planets">
          <Drawer.Screen name="Planets" component={PlanetsStack} />
          <Drawer.Screen name="Films" component={FilmsScreen} />
          <Drawer.Screen name="Spaceships" component={SpaceshipsScreen} />
        </Drawer.Navigator>
      ) : (
        <Tab.Navigator initialRouteName="Planets">
          <Tab.Screen name="Planets" component={PlanetsStack} />
          <Tab.Screen name="Films" component={FilmsScreen} />
          <Tab.Screen name="Spaceships" component={SpaceshipsScreen} />
        </Tab.Navigator>
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  offlineContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  offlineTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  offlineMessage: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
  },
});