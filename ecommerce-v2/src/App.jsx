import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import AddProductForm from "./components/AddProductForm";
import Cart from "./components/Cart";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "./productsMock";
import { useState, useMemo, useCallback } from "react";

function App() {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [view, setView] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddProduct = (data) => {
    const newProduct = {
      id: Date.now(),
      title: data.title,
      price: Number(data.price),
      category: data.category,
      rating: 5.0,
      ratingCount: 1,
      image: data.image,
      description: data.description,
    };
    setProducts([newProduct, ...products]);
  };


  // product stokta var mı yok mu kontrol ediyor yoksa uyarı gönderiyor
  const handleAddToCart = useCallback((product) => {
    if (!product.stock || product.stock <= 0) {
      alert("Bu ürünün stoğu bulunmamaktadır.");
      return;
    }
    // productı bulup var mı yok mu kontro ediyor eğer var ise sepeti güncelliyor 
    setCart((prevCart) => {
      const urunVar = prevCart.find((item) => item.id === product.id);
      if (urunVar) {
        if (urunVar.quantity >= product.stock) {
          alert(`Bu üründen en fazla ${product.stock} adet ekleyebilirsiniz.`);
          return prevCart;
        }
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prevCart,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: 1,
          },
        ];
      }
    });
  }, []);
// her ürünün toplam stok bilgisini Cart bileşenine göndermek için id → stok eşlemesi (Yapay zeka açıklaması)
  const stockLimitMap = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.id] = p.stock;
    });
    return map;
  }, [products]);
//useCallBack render engeller item bulunmaya çalışır yoksa bir şey yapmaz ürüne bakar ürün yoksa bir şey yapmaz ürün varsa arttırır
  const handleIncrease = useCallback(
    (productId) => {
      setCart((prev) => {
        const item = prev.find((c) => c.id === productId);
        if (!item) return prev;
        const product = products.find((p) => p.id === productId);
        if (!product) return prev;
        if (item.quantity >= product.stock) {
          alert(`Bu üründen stokta ${product.stock} adet bulunmaktadır.`);
          return prev;
        }
        return prev.map((c) =>
          c.id === productId ? { ...c, quantity: c.quantity + 1 } : c
        );
      });
    },
    [products]
  );
//render engeller yeniden prev kartta ürün var mı bakar yoksa bir şey yapmaz varsa ürünü azaltır
  const handleDecrease = useCallback((productId) => {
    setCart((prev) => {
      const item = prev.find((c) => c.id === productId);
      if (!item) return prev;
      if (item.quantity <= 1) {
        return prev.filter((c) => c.id !== productId);
      }
      return prev.map((c) =>
        c.id === productId ? { ...c, quantity: c.quantity - 1 } : c
      );
    });
  }, []);
//ürün kartta varsa kaldırılabilir
  const handleRemoveFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((c) => c.id !== productId));
  }, []);
//ürün eklendiğinde anlık olarak ürünü tutar bu şekilde sepetim yazısında kaç ürün olduğu belli edilir
  const cartItemCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === "Tümü" || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  return (
    <>
      <Header
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        handleSearchSubmit={handleSearchSubmit}
        setSearchQuery={setSearchQuery}
        setSelectedCategory={setSelectedCategory}
        setView={setView}
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      <Navbar
        categories={MOCK_CATEGORIES}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        setView={setView}
      />

      {view === "home" ? (
        <main className="main-layout">
          <Sidebar
            categories={MOCK_CATEGORIES}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          <div className="content-area">
            <div className="content-header">
              <h1 className="page-title">
                {selectedCategory}
                {searchQuery && ` "${searchQuery}"`} Ürünler
              </h1>
              <span className="text-sm">
                Toplam {filteredProducts.length} Ürün
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-500">
                  Aradığınız kriterlere uygun ürün bulunamadı.
                </p>
              </div>
            ) : (
              <ProductGrid
                products={filteredProducts}
                onAddToCart={handleAddToCart}
              />
            )}
          </div>
        </main>
      ) : (
        <AddProductForm
          categories={MOCK_CATEGORIES}
          setView={setView}
          onAddProduct={handleAddProduct}
        />
      )}

      <Cart
        cartItems={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemoveFromCart}
        stockLimitMap={stockLimitMap}
      />

      <Footer />
    </>
  );
}

export default App;
