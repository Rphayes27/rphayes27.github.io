import { assetUrl } from "../helpers.js";
import AnimalText from "./AnimalText.jsx";

export default function AnimalDetails({ animal, goToCategory, goToCategories }) {
    const colors = animal.colors || {};

    const style = {
        "--intro-color": colors.intro || "#f1efec",
        "--description-color": colors.description || "#d7d1e3",
        "--threats-color": colors.threats || "#c7d9c5",
        "--protection-color": colors.protection || "#e7d0a8"
    };

    return (
        <section aria-label={`${animal.name} information`}>
            <div className="stage-actions">
                <button className="stage-back" type="button" onClick={goToCategory}>
                    ← {animal.category}
                </button>

                <button className="stage-back" type="button" onClick={goToCategories}>
                    All Categories
                </button>
            </div>

            <section className="animal-image-section">
                <img className="animal-image" src={assetUrl(animal.image)} alt={animal.imageAlt || animal.name} />

                <div className="animal-title">
                    <h1>{animal.name}</h1>
                </div>
            </section>

            <div className="animal-information" style={style}>
                <section className="animal-introduction">
                    <AnimalText content={animal.introduction} />
                </section>

                {(animal.sections || []).map(section => (
                    <section
                        key={section.heading}
                        className={`animal-${section.heading.toLowerCase()}-card`}
                    >
                        <h2>{section.heading}</h2>

                        <AnimalText content={section.text ?? section.html} />
                    </section>
                ))}

                <section className="animal-sources">
                    <h2>Sources</h2>

                    <ul>
                        {(animal.sources || []).map(source => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer">
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </section>
    );
}
