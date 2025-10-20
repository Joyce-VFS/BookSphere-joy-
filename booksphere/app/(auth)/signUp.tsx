// app/(auth)/signUp.tsx
import { useState } from "react";
import { View, TextInput, Button, Text, Alert } from "react-native";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';  // Adjust path if config is elsewhere
export default function SignUp() {
const router = useRouter();
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [error, setError] = useState("");
const handleSignUp = async () => {
if (!email || !password || !firstName || !lastName) {
return setError("Please fill all fields");
}
try {
const userCredential = await createUserWithEmailAndPassword(auth, email, password);
const user = userCredential.user;
// Save additional user data to Firestore
await setDoc(doc(db, "users", user.uid), {
email: user.email,
firstName,
lastName,
createdAt: new Date(),
});
Alert.alert("Success", "Account created!");
router.replace("/(tabs)");  // Or /profile
} catch (err: any) {
console.error(err);
setError(err.message || "Signup failed");
}
};
return (
<View style={{ padding: 20 }}>
<TextInput placeholder="First Name" value={firstName} onChangeText={setFirstName} />
<TextInput placeholder="Last Name" value={lastName} onChangeText={setLastName} />
<TextInput placeholder="Email" value={email} onChangeText={setEmail} />
<TextInput
placeholder="Password"
value={password}
onChangeText={setPassword}
secureTextEntry
/>
{error ? <Text style={{ color: "red" }}>{error}</Text> : null}
<Button title="Sign Up" onPress={handleSignUp} />
</View>
);
}