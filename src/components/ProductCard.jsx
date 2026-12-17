import { Badge } from "./Badge.jsx";
import { Button } from "./Button.jsx";

export function ProductCard({ name, image, price, category, inStock }) {
    function handleBuy() {
        alert(`Товар: ${name}`);
    }

    return (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
            <div className="w-full h-48 bg-slate-100 border-b border-slate-200 overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                />
            </div>

            <div className="p-5 flex flex-col  gap-3">
                <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {category}
                    </span>
                    <Badge
                        title={inStock ? "В наличии" : "Нет в наличии"}
                        variant={inStock ? "success" : "danger"}
                    />
                </div>

                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {name}
                </h3>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xl font-extrabold text-slate-900">
                        {price.toLocaleString("ru-RU")} сом
                    </span>
                    <Button
                        title="Купить"
                        variant="primary"
                        disabled={!inStock}
                        onClick={handleBuy}
                    />
                </div>
            </div>
        </div>
    );
}
