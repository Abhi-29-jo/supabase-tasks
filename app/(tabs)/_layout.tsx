import { FontAwesome } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Alert, Button } from 'react-native';
import { supabase } from '../../lib/supabase';

export default function TabsLayout() {
  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        Alert.alert('Sign Out Error', error.message);
      }
    } catch (e: any) {
      Alert.alert('Sign Out Error', e.message);
    }
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'blue',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Supa Tasks',
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="tasks" color={color} />
          ),
          headerRight: () => (
            <Button onPress={handleSignOut} title="Sign Out" color="#f00" />
          ),
        }}
      />
    </Tabs>
  );
}
