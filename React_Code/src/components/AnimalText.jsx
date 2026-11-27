import { readableText } from "../helpers.js";

export default function AnimalText({ content }) {
    const text = readableText(content)
        .replace(/<\/?p(?:\s+[^>]*)?>/gi, "")
        .trim();

    const parts = text.split(/(<\/?em>)/gi);
    let emphasized = false;

    return (
        <p>
            {parts.map((part, index) => {
                if (part.toLowerCase() === "<em>") {
                    emphasized = true;
                    return null;
                }

                if (part.toLowerCase() === "</em>") {
                    emphasized = false;
                    return null;
                }

                return emphasized
                    ? <em key={index}>{part}</em>
                    : <span key={index}>{part}</span>;
            })}
        </p>
    );
}
