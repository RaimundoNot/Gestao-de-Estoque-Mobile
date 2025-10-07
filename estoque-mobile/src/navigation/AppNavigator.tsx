import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductFormScreen from '../screens/ProductFormScreen';
import ProductListScreen from '../screens/ProductListScreen';

export type RootStackParamList = {
  Listagem: undefined;
  Cadastro: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
      <Stack.Navigator initialRouteName="Listagem">
        <Stack.Screen name="Listagem" component={ProductListScreen} />
        <Stack.Screen name="Cadastro" component={ProductFormScreen} />
      </Stack.Navigator>
  );
}