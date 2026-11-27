export const categories = ["Mammals", "Birds", "Reptiles", "Amphibians"];

export const categoryClasses = {
    Mammals: "mammal-choice",
    Birds: "bird-choice",
    Reptiles: "reptile-choice",
    Amphibians: "amphibian-choice"
};

export const animalAccentClasses = {
    "black-rhino": "black-rhino-choice",
    "ground-pangolin": "pangolin-choice",
    "red-wolves": "red-wolf-choice",
    "saola": "saola-choice",
    "red-crowned-amazon": "amazon-choice",
    "california-condor": "condor-choice",
    "kakapo": "kakapo-choice",
    "kagu": "kagu-choice",
    "blue-iguana": "blue-iguana-choice",
    "central-american-river-turtle": "cart-choice",
    "darys-burrowing-snake": "dary-snake-choice",
    "red-bellied-racer": "red-belly-choice",
    "axolotl": "axolotl-choice",
    "berry-cave-salamander": "berry-cave-choice",
    "hickory-nut-gorge-green-salamander": "gorge-green-choice",
    "lemur-leaf-frog": "lemur-leaf-choice"
};

export function assetUrl(path = "") {
    return `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, "")}`;
}

export function readableText(content) {
    if (Array.isArray(content)) {
        return content.join(" ");
    }

    if (typeof content === "string") {
        return content;
    }

    return "";
}

export function readableFirebaseError(error) {
    switch (error?.code) {
        case "auth/email-already-in-use":
            return "An account already exists with that email address.";
        case "auth/invalid-email":
            return "Please enter a valid email address.";
        case "auth/weak-password":
            return "Please use a stronger password.";
        case "auth/invalid-credential":
        case "auth/wrong-password":
            return "Incorrect email or password.";
        case "auth/too-many-requests":
            return "Too many attempts. Please try again later.";
        case "auth/network-request-failed":
            return "Network error. Check your internet connection.";
        case "auth/requires-recent-login":
            return "For security, please sign in again before changing your password.";
        case "PERMISSION_DENIED":
        case "permission-denied":
            return "Firebase denied the request. Please check the database security rules.";
        default:
            return error?.message || "Something went wrong. Please try again.";
    }
}
