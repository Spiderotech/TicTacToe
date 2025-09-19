// App.js
import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import SplashScreen from './screens/Splashscreen';
import ModeSelectScreen from './screens/ModeSelectScreen';
import GameScreen from './screens/GameScreen';
import ChooseSideScreen from './screens/ChooseSideScreen';
import SettingsScreen from './screens/SettingsScreen';
import GameRulesScreen from './screens/GameRulesScreen';

const Stack = createStackNavigator();

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const checkExitFlag = async () => {
      const exitFlag = await AsyncStorage.getItem('exitFlag');
      if (exitFlag === 'true') {
        await AsyncStorage.removeItem('exitFlag');
        setInitialRoute('Splash');
      } else {
        setInitialRoute('Splash'); // or use persisted screen here if desired
      }
    };

    checkExitFlag();
  }, []);

  if (!initialRoute) return null; // wait for async load

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="ModeSelect" component={ModeSelectScreen} />
        <Stack.Screen name="ChooseSide" component={ChooseSideScreen} />
        <Stack.Screen name="Game" component={GameScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="GameRules" component={GameRulesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
