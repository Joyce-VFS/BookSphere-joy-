// app/(auth)/signIn.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../config/firebase';  // Adjust path if config is elsewhere

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingSignIn, setLoadingSignIn] = useState(false);
  const [loadingForgot, setLoadingForgot] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) return Alert.alert("Error", "Please fill both email and password");

    setLoadingSignIn(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("login response:", user);

      Alert.alert("Welcome", `Hi ${user.email || ""}`);
      router.replace("/(tabs)"); // go to main app (adjust to /profile if needed)
    } catch (err: any) {
      console.error("signIn error:", err);
      Alert.alert("Login failed", err.message || "Invalid credentials");
    } finally {
      setLoadingSignIn(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) return Alert.alert("Error", "Please enter your email first");

    setLoadingForgot(true);
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert("Reset email sent", "Check your email for the reset link.");
    } catch (err: any) {
      console.error("forgot-password error:", err);
      Alert.alert("Error", err.message || "Failed to request password reset");
    } finally {
      setLoadingForgot(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sign In</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <View style={{ marginVertical: 8 }}>
        {loadingForgot ? (
          <ActivityIndicator />
        ) : (
          <Button title="Forgot Password?" onPress={handleForgotPassword} />
        )}
      </View>

      <View style={{ marginTop: 8 }}>
        {loadingSignIn ? (
          <ActivityIndicator />
        ) : (
          <Button title="Sign In" onPress={handleSignIn} />
        )}
      </View>

      <Text style={styles.link} onPress={() => router.push("/(auth)/signUp")}>
        Don’t have an account? Sign Up
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 26, fontWeight: "700", marginBottom: 18, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  link: { color: "blue", marginTop: 15, textAlign: "center" },
});