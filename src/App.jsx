import { Header } from "./components/Header.jsx";
import { ProductCard } from "./components/ProductCard.jsx";
import { Footer } from "./components/Footer.jsx";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Header />

      <main className="max-w-7xl w-full mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          Популярные товары
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard
            name="Ноутбук ASUS"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlldCaYMLBSZWCxPGqd3G8_nJzTyQpwe1eafJnpNQuoA&s=10"
            price={65000}
            category="Ноутбуки"
            inStock={true}
          />

          <ProductCard
            name="Монитор Samsung"
            image="https://images.samsung.com/is/image/samsung/assets/kz_ru/monitors/pcd/02-functional-2-mo.jpg?$720_N_JPG$"
            price={18000}
            category="Мониторы"
            inStock={false}
          />

          <ProductCard
            name="Клавиатура Logitech G Pro"
            image="https://cdn.gametrica.ru/public/68imRnSnb7QGWKBenBjxfS/pro-clicky-gallery-1.png"
            price={8500}
            category="Периферия"
            inStock={true}
          />

          <ProductCard
            name="Мышь Razer DeathAdder"
            image="https://sobachka.kg/wp-content/uploads/2022/07/img_0_89_824_0_1.jpg"
            price={4200}
            category="Периферия"
            inStock={true}
          />

          <ProductCard
            name="Наушники Sony WH-1000XM5"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNgzkOQUGF4TlF3s4xj1x187_ZKfsuzLk-7Q6Vgsfvfw&s=10"
            price={24000}
            category="Аудио"
            inStock={false}
          />

          <ProductCard
            name="Смартфон Samsung Galaxy"
            image="https://samsungstore.kg/files/media/14/14630.jpg"
            price={45000}
            category="Смартфоны"
            inStock={true}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
