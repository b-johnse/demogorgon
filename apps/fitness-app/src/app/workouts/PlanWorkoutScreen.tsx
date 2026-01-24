import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import tw from 'twrnc';

const PlanWorkoutScreen = () => {
  const navigation = useNavigation();
  const [workoutType, setWorkoutType] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!workoutType || !sets || !reps) {
      setError('Please fill all fields');
      return;
    }
    
    // Logic to save would go here (e.g. store update)
    
    navigation.goBack();
  };

  return (
    <View style={tw`flex-1 bg-white p-4`}>
      <Text style={tw`text-2xl font-bold mb-6`}>Plan Workout</Text>
      
      {error ? <Text style={tw`text-red-500 mb-4`}>{error}</Text> : null}

      <View style={tw`mb-4`}>
        <Text style={tw`mb-1 font-bold`}>Workout Type</Text>
        <TextInput
          placeholder="Workout Type"
          value={workoutType}
          onChangeText={(text) => {
            setWorkoutType(text);
            setError('');
          }}
          style={tw`border border-gray-300 p-3 rounded-lg`}
        />
      </View>

      <View style={tw`mb-4`}>
        <Text style={tw`mb-1 font-bold`}>Sets</Text>
        <TextInput
          placeholder="Sets"
          value={sets}
          onChangeText={(text) => {
            setSets(text);
            setError('');
          }}
          keyboardType="numeric"
          style={tw`border border-gray-300 p-3 rounded-lg`}
        />
      </View>

      <View style={tw`mb-6`}>
        <Text style={tw`mb-1 font-bold`}>Reps</Text>
        <TextInput
          placeholder="Reps"
          value={reps}
          onChangeText={(text) => {
            setReps(text);
            setError('');
          }}
          keyboardType="numeric"
          style={tw`border border-gray-300 p-3 rounded-lg`}
        />
      </View>

      <TouchableOpacity 
        onPress={handleSave}
        style={tw`bg-blue-600 p-4 rounded-lg items-center`}
      >
        <Text style={tw`text-white font-bold text-lg`}>Save Workout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PlanWorkoutScreen;
