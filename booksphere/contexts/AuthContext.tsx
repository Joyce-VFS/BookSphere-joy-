// contexts/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { auth, db } from '../config/firebase';  // Adjust path
import { doc, getDoc } from 'firebase/firestore';
type ExtendedUser = User & {
firstName?: string;
lastName?: string;
};
type AuthContextType = {
user: ExtendedUser | null;
isLoading: boolean;
isAuthenticated: boolean;
signOut: () => Promise<void>;
};
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider = ({ children }: { children: ReactNode }) => {
const [user, setUser] = useState<ExtendedUser | null>(null);
const [isLoading, setIsLoading] = useState(true);
useEffect(() => {
const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
if (firebaseUser) {
// Fetch additional data from Firestore
const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
if (userDoc.exists()) {
const userData = userDoc.data();
setUser({
...firebaseUser,
firstName: userData.firstName,
lastName: userData.lastName,
});
} else {
setUser(firebaseUser);
}
} else {
setUser(null);
}
setIsLoading(false);
});
return unsubscribe;
}, []);
const handleSignOut = async () => {
await signOut(auth);
setUser(null);
};
return (
<AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, signOut: handleSignOut }}>
{children}
</AuthContext.Provider>
);
};
export function useAuth() {
const ctx = useContext(AuthContext);
if (!ctx) throw new Error('useAuth must be used within AuthProvider');
return ctx;
}