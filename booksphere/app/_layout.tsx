// app/_layout.tsx
import React from 'react';
import { Stack } from 'expo-router';
import { AuthProvider } from '../contexts/AuthContext';  // Adjust path
import AuthGuard from '@/components/AuthGuard';  // Now resolves

export default function RootLayout() {
  return (
    <AuthProvider>
      <AuthGuard>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="create" />  // For your new create folder
          <Stack.Screen name="profile" />  // If separate
          {/* Add others like book, viewer */}
        </Stack>
      </AuthGuard>
    </AuthProvider>
  );
}