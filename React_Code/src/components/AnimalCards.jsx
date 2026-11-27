import { animalAccentClasses, categoryClasses } from "../helpers.js";

export default function AnimalCards({ category, animals, chooseAnimal, goBack }) {
    const categoryAnimals = animals.filter(animal => animal.category === category);

    return (
        <>
            <div className="stage-actions">
                <button className="stage-back" type="button" onClick={goBack}>
                    ← All Categories
                </button>
            </div>

            <section className="choice-introduction">
                <h1>{category}</h1>

                <p>
                    Select an animal below to learn more about the species, the threats they face,
                    and the efforts being made to protect them.
                </p>
            </section>

            <section className="animal-choice-cards" aria-label={`Choose an animal in ${category}`}>
                {categoryAnimals.map(animal => (
                    <button
                        key={animal.id}
                        className={`animal-choice-card ${animalAccentClasses[animal.id] || categoryClasses[category]}`}
                        type="button"
                        onClick={() => chooseAnimal(animal.id)}
                    >
                        <span className="card-heading">{animal.name}</span>

                        <span className="card-description">{animal.teaser}</span>
                    </button>
                ))}
            </section>
        </>
    );
}
