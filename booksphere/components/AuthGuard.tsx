// components/AuthGuard.tsx
import React from 'react';
import { useAuth } from '../contexts/AuthContext';  // Adjust if contexts is elsewhere
import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/(auth)/signIn" />;
  }

  // Logged in: Redirect to profile
  return <Redirect href="/(tabs)/profile" />;
}