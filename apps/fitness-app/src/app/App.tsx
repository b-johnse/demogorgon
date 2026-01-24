import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DashboardScreen from './features/dashboard/DashboardScreen';
import PlanWorkoutScreen from './workouts/PlanWorkoutScreen';
import tw from 'twrnc';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();


export const App = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" />
        <Stack.Navigator 
          initialRouteName="Dashboard"
          screenOptions={{
            contentStyle: tw`bg-white`,
            headerStyle: tw`bg-white`,
            headerTitleStyle: tw`font-bold`,
            headerShadowVisible: false, // Cleaner look
          }}
        >
          <Stack.Screen 
            name="Dashboard" 
            component={DashboardScreen} 
            options={{ title: 'Fitness Planner' }}
          />
          <Stack.Screen 
            name="PlanWorkout" 
            component={PlanWorkoutScreen} 
            options={{ title: 'Plan Workout' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
