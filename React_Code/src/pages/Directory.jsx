import { useNavigate } from "react-router-dom";

import DataStatus from "../components/DataStatus.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { categories, categoryClasses } from "../helpers.js";
import { useAnimals } from "../hooks/useAnimals.js";

export default function Directory() {
    const { user } = useAuth();
    const { animals, loading, error } = useAnimals(user);
    const navigate = useNavigate();

    return (
        <main className="directory-information">
            <section className="choice-introduction">
                <h1>Endangered Animal Directory</h1>

                <p>
                    Explore the animal categories and featured species on this website.
                    Choose Explore to view their complete information.
                </p>
            </section>

            <DataStatus loading={loading} error={error} />

            {!loading && !error && (
                <div className="directory-groups">
                    {categories.map(category => (
                        <section key={category} className={`directory-group ${categoryClasses[category]}`}>
                            <h2>{category}</h2>

                            <p>
                                Select a category to learn more about the species, the threats they face,
                                and the efforts being made to protect them.
                            </p>

                            <ul>
                                {animals.filter(animal => animal.category === category).map(animal => (
                                    <li key={animal.id}>{animal.name}</li>
                                ))}
                            </ul>

                            <button
                                type="button"
                                className="directory-explore-link"
                                onClick={() => navigate("/explore", { state: { category } })}
                            >
                                Explore {category}
                            </button>
                        </section>
                    ))}
                </div>
            )}
        </main>
    );
}
