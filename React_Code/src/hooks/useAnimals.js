import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";

import { database } from "../firebase.js";

export function useAnimals(user) {
    const [animals, setAnimals] = useState([]);
    const [loading, setLoading] = useState(Boolean(user));
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user) {
            setAnimals([]);
            setLoading(false);
            setError("");
            return;
        }

        setLoading(true);
        setError("");

        const unsubscribe = onValue(
            ref(database, "animals"),
            snapshot => {
                const value = snapshot.val();
                const loadedAnimals = Array.isArray(value)
                    ? value.filter(Boolean)
                    : Object.values(value || {});

                setAnimals(loadedAnimals);
                setLoading(false);

                if (loadedAnimals.length === 0) {
                    setError("No animal information was found in Firebase.");
                } else {
                    setError("");
                }
            },
            databaseError => {
                setError(databaseError.message || "Could not load animals from Firebase.");
                setLoading(false);
            }
        );

        return unsubscribe;
    }, [user]);

    return { animals, loading, error };
}
