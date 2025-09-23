import { useState, useEffect } from 'react'
import Home from './pages/Home';
import { API_ENDPOINTS, UI_CONSTANTS, THEME_COLORS } from './utils/constants';
import { formatPrice, truncateText, capitalizeWords } from './utils/formatters';
import { getRandomItems, classNames } from './utils/helpers';

async function getProducts() {
  const res = await fetch(API_ENDPOINTS.PRODUCTS);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProducts();
        console.log("Fetched data:", data);
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className={classNames(
        "min-h-screen bg-gradient-to-r",
        THEME_COLORS.PRIMARY,
        "flex items-center justify-center"
      )}>
        <div className="text-white text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={classNames(
        "min-h-screen bg-gradient-to-r", 
        THEME_COLORS.PRIMARY,
        "flex items-center justify-center"
      )}>
        <div className="text-white text-2xl font-bold">Error: {error}</div>
      </div>
    );
  }

  const heroProduct = products[0];
  // Use utility to get random featured products instead of just slicing
  const featured = getRandomItems(products.slice(1), UI_CONSTANTS.FEATURED_PRODUCTS_COUNT);

  return (
    <main className={classNames(
      "min-h-screen bg-gradient-to-r",
      THEME_COLORS.PRIMARY,
      "text-white"
    )}>
      <Home />
      {/* Navbar */}
        <nav className="flex justify-between items-center px-10 py-5 bg-white/10 backdrop-blur-lg shadow-lg">
        <h1 className={classNames("text-3xl font-extrabold tracking-wide", THEME_COLORS.ACCENT)}>
          JumiaClone
        </h1>
        <ul className="flex space-x-6 text-lg font-medium">
          <li className="hover:text-yellow-200 cursor-pointer">Home</li>
          <li className="hover:text-yellow-200 cursor-pointer">Shop</li>
          <li className="hover:text-yellow-200 cursor-pointer">Deals</li>
          <li className="hover:text-yellow-200 cursor-pointer">Cart</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20">
        <div className="max-w-lg space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Discover{" "}
            <span className={THEME_COLORS.ACCENT}>
              {capitalizeWords(heroProduct?.title)}
            </span>
          </h2>
          <p className="text-lg text-white/90">
            {truncateText(heroProduct?.description, UI_CONSTANTS.PRODUCT_DESCRIPTION_MAX_LENGTH)}
          </p>
          <div className="space-y-2">
            <p className="text-2xl font-bold">
              {formatPrice(heroProduct?.price)}
            </p>
            <button className="px-6 py-3 bg-yellow-300 text-black font-bold text-lg rounded-full shadow-xl hover:bg-yellow-400 transition">
              Shop Now 🚀
            </button>
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <img
            src={heroProduct?.image}
            alt={heroProduct?.title}
            className="rounded-2xl shadow-2xl w-[450px] border-4 border-yellow-300"
          />
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-10 py-16 bg-white text-black rounded-t-3xl shadow-2xl">
        <h3 className="text-3xl font-bold mb-10 text-center">
          Featured Products
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {featured.map((product) => (
            <div
              key={product.id}
              className={classNames(
                "bg-gradient-to-tr",
                THEME_COLORS.SECONDARY,
                "rounded-xl p-6 text-center shadow-lg transition cursor-pointer",
                THEME_COLORS.CARD_HOVER
              )}
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h4 className="font-bold text-lg">
                {truncateText(capitalizeWords(product.title), UI_CONSTANTS.PRODUCT_TITLE_MAX_LENGTH)}
              </h4>
              <p className="text-sm text-gray-700 mb-2">
                {formatPrice(product.price)}
              </p>
              <p className="text-xs text-gray-600">
                {truncateText(product.description, 60)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-10 py-6 bg-black/70 mt-10 text-center text-sm">
        © {new Date().getFullYear()} JumiaClone. Built with a Dell(sharp) using Next.js & TailwindCSS.
      </footer>
    </main>
  );
}
