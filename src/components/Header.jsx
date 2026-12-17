export function Header() {
    return (
        <header className="bg-violet-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">TechStore</h1>
                    <p className="text-slate-400 text-sm">
                        Каталог электроники и комплектующих
                    </p>
                </div>
            </div>
        </header>
    );
}
