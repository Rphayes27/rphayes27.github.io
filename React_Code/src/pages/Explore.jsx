import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

import AnimalCards from "../components/AnimalCards.jsx";
import AnimalDetails from "../components/AnimalDetails.jsx";
import CategoryCards from "../components/CategoryCards.jsx";
import DataStatus from "../components/DataStatus.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useAnimals } from "../hooks/useAnimals.js";

export default function Explore() {
    const { user } = useAuth();
    const location = useLocation();
    const { animals, loading, error } = useAnimals(user);
    const requestedCategory = location.state?.category ?? null;
    const [activeCategory, setActiveCategory] = useState(requestedCategory);
    const [activeAnimalId, setActiveAnimalId] = useState(null);

    useEffect(() => {
        setActiveCategory(requestedCategory);
        setActiveAnimalId(null);
    }, [location.key, requestedCategory]);

    const activeAnimal = useMemo(
        () => animals.find(animal => animal.id === activeAnimalId),
        [animals, activeAnimalId]
    );

    function chooseCategory(category) {
        setActiveCategory(category);
        setActiveAnimalId(null);
    }

    function chooseAnimal(id) {
        setActiveAnimalId(id);
    }

    function showAllCategories() {
        setActiveCategory(null);
        setActiveAnimalId(null);
    }

    return (
        <main className="choice-information">
            <DataStatus loading={loading} error={error} />

            {!loading && !error && (
                <>
                    {activeAnimal ? (
                        <AnimalDetails
                            animal={activeAnimal}
                            goToCategory={() => chooseCategory(activeAnimal.category)}
                            goToCategories={showAllCategories}
                        />
                    ) : activeCategory ? (
                        <AnimalCards
                            category={activeCategory}
                            animals={animals}
                            chooseAnimal={chooseAnimal}
                            goBack={showAllCategories}
                        />
                    ) : (
                        <>
                            <section className="choice-introduction">
                                <h1>Explore Endangered Animals</h1>

                                <p>
                                    Choose a category below to learn more about endangered animals, the threats they face,
                                    and the efforts being made to protect them.
                                </p>
                            </section>

                            <CategoryCards chooseCategory={chooseCategory} />
                        </>
                    )}
                </>
            )}
        </main>
    );
}
