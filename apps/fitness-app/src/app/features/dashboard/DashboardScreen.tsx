import React from 'react';
import { View, Text } from 'react-native';
import tw from 'twrnc';

const DashboardScreen = () => {
  return (
    <View style={tw`flex-1 bg-white p-4`}>
      <Text style={tw`text-2xl font-bold mb-4`}>Dashboard</Text>
      
      <View style={tw`flex-row justify-between mb-6`}>
        <View style={tw`bg-blue-100 p-4 rounded-lg`}>
          <Text style={tw`font-bold`}>Steps</Text>
          <Text>5,432</Text>
        </View>
        <View style={tw`bg-orange-100 p-4 rounded-lg`}>
          <Text style={tw`font-bold`}>Calories</Text>
          <Text>450</Text>
        </View>
        <View style={tw`bg-green-100 p-4 rounded-lg`}>
          <Text style={tw`font-bold`}>Distance</Text>
          <Text>3.2 km</Text>
        </View>
      </View>

      <Text style={tw`text-xl font-bold mb-4`}>Recent Workouts</Text>
      <View>
        <View style={tw`bg-gray-100 p-4 rounded-lg mb-2`}>
          <Text style={tw`font-bold`}>Morning Run</Text>
          <Text style={tw`text-gray-500`}>5.0 km • 30 min</Text>
        </View>
        <View style={tw`bg-gray-100 p-4 rounded-lg mb-2`}>
          <Text style={tw`font-bold`}>Evening Walk</Text>
          <Text style={tw`text-gray-500`}>2.0 km • 20 min</Text>
        </View>
      </View>
    </View>
  );
};

export default DashboardScreen;
