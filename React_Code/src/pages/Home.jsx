import { ProtectedLink } from "../components/Navigation.jsx";

export default function Home({ requestAccess }) {
    return (
        <main className="home-information">
            <section className="home-hero">
                <h1>The Threat of Extinction</h1>

                <p>
                    Discover endangered species from around the world and learn about the threats affecting their survival.
                </p>

                <ProtectedLink className="explore-button" to="/explore" requestAccess={requestAccess}>
                    Explore Animals
                </ProtectedLink>
            </section>

            <section className="home-about">
                <h2>About The Threat of Extinction</h2>

                <p>
                    The Threat of Extinction is an educational website dedicated to endangered animals and the challenges
                    threatening their survival. This website features mammals, birds, reptiles, and amphibians from around
                    the world. Each featured species has its own page containing information about the animal, its habitat,
                    population, threats, and conservation. The goal of this website is to provide information about
                    endangered wildlife while bringing attention to species that are at risk of disappearing.
                </p>
            </section>

            <section className="home-extinction">
                <h2>What Is Extinction?</h2>

                <p>
                    Extinction occurs when no living members of a species remain anywhere in the world. Once a species
                    becomes extinct, it is permanently lost. Species can become threatened for many different reasons.
                    Habitat destruction, pollution, climate change, hunting, disease, invasive species, and other
                    environmental changes can all cause animal populations to decline. Protecting endangered species can help
                    preserve biodiversity and maintain healthy ecosystems for future generations.
                </p>
            </section>
        </main>
    );
}
