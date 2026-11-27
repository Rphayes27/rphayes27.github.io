import { createContext, useContext, useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";

import { auth } from "../firebase.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    async function logIn(email, password) {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        setUser(credential.user);
        return credential.user;
    }

    async function signUp(email, password) {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        setUser(credential.user);
        return credential.user;
    }

    async function logOut() {
        await signOut(auth);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, logIn, signUp, logOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be called inside AuthProvider.");
    }

    return context;
}
