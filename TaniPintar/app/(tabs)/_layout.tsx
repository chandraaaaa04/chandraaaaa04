import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native'; // Using a standard component

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          // Using a simple Text component for the icon as a placeholder
          tabBarIcon: ({ color }) => <Text style={{ color: color }}>🏠</Text>,
        }}
      />
    </Tabs>
  );
}
