import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert } from 'react-native';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../config/firebase';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleReset = async () => {
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert('Success', 'Reset email sent!');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Forgot Password</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
      <Button title="Send Reset Email" onPress={handleReset} />
    </View>
  );
}