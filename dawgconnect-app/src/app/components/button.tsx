"use client"

type ButtonProp = {
    handleClick: () => void;
    text: string;
    variant?: "primary" | "quiet"; // primary = red, quiet = plain text button
}

const styles = {
    primary: "rounded-lg bg-[#ba0c2f] px-4 py-2 font-semibold text-white shadow-sm hover:bg-[#9a0a27]",
    quiet: "rounded-lg px-3 py-2 font-medium text-stone-700 hover:bg-stone-100",
};

export default function Button({ handleClick, text, variant = "primary" }: ButtonProp) {

    return (
        <button
            type="button"
            className={`${styles[variant]} transition focus:outline-none focus:ring-2 focus:ring-[#ba0c2f]/40 focus:ring-offset-2`}
            onClick={handleClick}
        >
            {text}
        </button>
    );
}
