/* eslint-disable jsx-a11y/accessible-emoji */
import React from 'react';
import { View, StatusBar } from 'react-native';
import DashboardScreen from './features/dashboard/DashboardScreen';
// import '../../global.css'; // Removed for twrnc
import tw from 'twrnc';

export const App = () => {
  return (
    <View style={tw`flex-1 bg-white`}>
      <StatusBar barStyle="dark-content" />
      <DashboardScreen />
    </View>
  );
};

export default App;
