// app/(auth)/resetPassword.tsx
import React, { useState, useEffect } from "react";
import { View, TextInput, Button, Text, Alert, StyleSheet } from "react-native";
import * as Linking from 'expo-linking';
import { confirmPasswordReset } from 'firebase/auth';
import { auth } from '../../config/firebase';  // Adjust path if config is elsewhere
import { useRouter } from 'expo-router';  // Added import for router

export default function ResetPassword() {
  const router = useRouter();  // Now defined
  const [code, setCode] = useState('');
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const url = Linking.useURL();
    if (url) {
      const { queryParams } = Linking.parse(url);
      if (queryParams && 'oobCode' in queryParams) {
        const oobCode = queryParams.oobCode as string;
        setCode(oobCode);
      } else {
        Alert.alert("Invalid reset link", "Missing reset code in URL.");
      }
    } else {
      Alert.alert("Invalid reset link", "No URL provided.");
    }
  }, []);

  const submit = async () => {
    if (!password || password.length < 6) {
      return Alert.alert("Error", "Password must be at least 6 characters.");
    }
    if (!code) {
      return Alert.alert("Error", "Missing reset code.");
    }
    setLoading(true);
    try {
      await confirmPasswordReset(auth, code, password);
      Alert.alert("Success", "Password reset successful");
      // Redirect to signIn after success
      router.replace("/(auth)/signIn");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset password</Text>
      <TextInput
        placeholder="New password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <Button title={loading ? "Resetting..." : "Reset Password"} onPress={submit} disabled={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 18, marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 12 },
});