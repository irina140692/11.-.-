export function Button({
    title = "Купить",
    variant = "primary",
    disabled = false,
    onClick,
}) {
    const variants = {
        primary: "bg-violet-600 text-white hover:bg-violet-700 active:bg-violet-800",
        secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300",
        danger: "bg-rose-600 text-white hover:bg-rose-700",
    };

    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed ${variants[variant] || variants.primary
                }`}
        >
            {title}
        </button>
    );
}
