// app/(auth)/_layout.tsx
import React from 'react';
import { Stack } from 'expo-router';
export default function AuthLayout() {
return (
<Stack screenOptions={{ headerShown: false }}>
<Stack.Screen name="signIn" />
<Stack.Screen name="signUp" />
<Stack.Screen name="forgotPassword" />  // Add if you create a separate screen for forgot
<Stack.Screen name="resetPassword" />
</Stack>
);
}
