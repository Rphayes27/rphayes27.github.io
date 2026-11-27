import { categories, categoryClasses } from "../helpers.js";

export default function CategoryCards({ chooseCategory }) {
    return (
        <section className="choice-cards" aria-label="Choose an animal category">
            {categories.map(category => (
                <button
                    key={category}
                    className={`choice-card ${categoryClasses[category]}`}
                    type="button"
                    onClick={() => chooseCategory(category)}
                >
                    <span className="card-heading">{category}</span>

                    <span className="card-description">
                        Click here to learn more about some endangered {category.toLowerCase()} and their threats.
                    </span>
                </button>
            ))}
        </section>
    );
}
