
"use client";

import { useEffect, useState, useMemo } from "react";
import { Search, ShoppingBag, Plus, Minus, Info, Layers, CheckCircle2, AlertCircle, X, Trash2 } from "lucide-react";
import { Product } from "@/app/types/product";
import { ProductService } from "@/app/services/product.service";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Dynamic UI & Search States
  const [searchQuery, setSearchQuery] = useState("");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Cart & Customization States
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false); // New state to toggle Cart view
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, number>>({});

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setLoading(true);
    setError(null);
    try {
      const data = await ProductService.getAllProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load the menu. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  }

  // Ultra-precise high-quality dynamic imagery mapping
  const getProductImage = (category: string, name: string) => {
    const text = `${category} ${name}`.toLowerCase();
    let imageId = "photo-1546069901-ba9599a7e63c"; // Global stunning healthy food default

    if (text.includes("pizza")) imageId = "photo-1513104890138-7c749659a591";
    else if (text.includes("burger")) imageId = "photo-1568901346375-23c9450c58cd";
    else if (text.includes("biryani")) imageId = "photo-1633945274405-b6c8069047b0";
    else if (text.includes("fried rice") || text.includes("rice")) imageId = "photo-1603133872878-684f208fb84b";
    else if (text.includes("noodles") || text.includes("pasta")) imageId = "photo-1585032226651-759b368d7246";
    else if (text.includes("paneer")) imageId = "photo-1631452180519-c014fe946bc7";
    else if (text.includes("chicken")) imageId = "photo-1604503468506-a8da13d82791";
    else if (text.includes("sandwich") || text.includes("wrap")) imageId = "photo-1528735602780-2552fd46c7af";
    else if (text.includes("cake") || text.includes("pastry")) imageId = "photo-1578985545062-69928b1d9587";
    else if (text.includes("ice cream") || text.includes("waffle")) imageId = "photo-1563805042-7684c019e1cb";
    else if (text.includes("coffee") || text.includes("latte")) imageId = "photo-1509042239860-f550ce710b93";
    else if (text.includes("drink") || text.includes("mojito") || text.includes("shake") || text.includes("beverage")) imageId = "photo-1513558161293-cdaf765ed2fd";
    else if (text.includes("salad")) imageId = "photo-1512621776951-a57141f2eefd";
    else if (text.includes("soup")) imageId = "photo-1547592180-85f173990554";

    return `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=400&h=400&q=85`;
  };

  const categories = useMemo(() => {
    const list = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(list)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDiet =
        dietFilter === "all" ||
        (dietFilter === "veg" && product.is_veg) ||
        (dietFilter === "non-veg" && !product.is_veg);

      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;

      return matchesSearch && matchesDiet && matchesCategory;
    });
  }, [products, searchQuery, dietFilter, selectedCategory]);

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) => {
      const currentQty = prev[productId] || 0;
      const newQty = currentQty + delta;
      if (newQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: newQty };
    });
  };

  const handleAddClick = (product: Product) => {
    if (product.add_ons && Object.keys(product.add_ons).length > 0) {
      setSelectedAddOns({});
      setCustomizingProduct(product);
    } else {
      updateCartQuantity(product.id, 1);
    }
  };

  const submitCustomization = () => {
    if (customizingProduct) {
      updateCartQuantity(customizingProduct.id, 1);
      setCustomizingProduct(null);
    }
  };

  const totalCartItems = Object.values(cart).reduce((a, b) => a + b, 0);

  // Dynamically calculate total price inside the cart
  const cartTotalPrice = useMemo(() => {
    return Object.entries(cart).reduce((total, [productId, qty]) => {
      const product = products.find((p) => p.id === productId);
      return total + (product ? product.price * qty : 0);
    }, 0);
  }, [cart, products]);

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white gap-4">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-rose-100 border-t-rose-500 rounded-full animate-spin"></div>
          <ShoppingBag className="w-6 h-6 text-rose-500 absolute" />
        </div>
        <p className="text-sm font-bold text-gray-700 tracking-wide animate-pulse">Preparing the chef's menu...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50/50 p-4">
        <div className="bg-white p-8 rounded-2xl border max-w-sm text-center shadow-xl">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
          <h3 className="text-lg font-black text-gray-900 mb-2">Ops! Something went wrong</h3>
          <p className="text-gray-500 text-sm mb-6">{error}</p>
          <button onClick={loadProducts} className="w-full bg-rose-500 text-white py-3 rounded-xl font-bold shadow-md hover:bg-rose-600 active:scale-98 transition">
            Retry Loading Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50/60 pb-28 text-slate-800 antialiased">
      {/* Premium Sticky Filter Header */}
      <div className="bg-white/80 border-b border-slate-100 sticky top-0 z-30 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-slate-900 to-rose-600 bg-clip-text text-transparent">Gourmet Express</h1>
              <p className="text-xs text-slate-400 font-medium">Freshly curated premium dishes just for you</p>
            </div>

            {/* Diet Segment Controls */}
            <div className="flex bg-slate-100 p-1 rounded-xl items-center self-start md:self-auto shadow-inner">
              <button
                onClick={() => setDietFilter("all")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                  dietFilter === "all" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setDietFilter("veg")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                  dietFilter === "veg" ? "bg-white text-emerald-600 shadow-sm" : "text-slate-500 hover:text-emerald-600"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 border border-white inline-block" />
                Veg
              </button>
              <button
                onClick={() => setDietFilter("non-veg")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                  dietFilter === "non-veg" ? "bg-white text-rose-600 shadow-sm" : "text-slate-500 hover:text-rose-600"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-rose-500 border border-white inline-block" />
                Non-Veg
              </button>
            </div>
          </div>

          {/* Luxury Search Input */}
          <div className="mt-4 relative">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search dishes, snacks, treats or cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-100/80 border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition text-sm shadow-inner"
            />
          </div>

          {/* dynamic Category Pills */}
          <div className="flex gap-2 overflow-x-auto mt-4 pb-1 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition whitespace-nowrap border ${
                  selectedCategory === category
                    ? "bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-100"
                    : "bg-white text-slate-600 border-slate-100 hover:border-slate-200 shadow-sm"
                }`}
              >
                {category === "all" ? "Full Menu" : category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Core Grid */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 max-w-sm mx-auto mt-12 shadow-sm">
            <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-700">No dishes found</p>
            <p className="text-xs text-slate-400 mt-1">We couldn't find items matching your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProducts.map((product) => {
              const cartQty = cart[product.id] || 0;
              return (
                <div
                  key={product.id}
                  className={`group bg-white rounded-2xl border border-slate-100/80 p-4 transition-all duration-300 flex justify-between gap-4 shadow-sm hover:shadow-md hover:border-rose-100 relative ${
                    !product.is_available ? "opacity-60 grayscale bg-slate-50" : ""
                  }`}
                >
                  {/* Dish Details info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      {/* Authenticated Swiggy/Zomato Style Veg/Nonveg Badge */}
                      <div className={`w-4 h-4 rounded border-2 p-0.5 flex items-center justify-center mb-2 ${
                        product.is_veg ? "border-emerald-600" : "border-rose-600"
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${product.is_veg ? "bg-emerald-600" : "bg-rose-600"}`} />
                      </div>

                      <h2 className="text-base font-black text-slate-800 tracking-tight group-hover:text-rose-500 transition line-clamp-1">
                        {product.name}
                      </h2>
                      
                      <p className="text-sm font-black text-slate-900 mt-1">
                        ₹{product.price}
                      </p>
                    </div>

                    {/* Stock status indicator */}
                    <div className="mt-4 text-[11px] font-bold">
                      {product.is_available ? (
                        product.stock <= 5 ? (
                          <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md inline-block animate-pulse">
                            Only {product.stock} Left!
                          </span>
                        ) : (
                          <span className="text-slate-400 font-medium">Available Stock: {product.stock}</span>
                        )
                      ) : (
                        <span className="text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md">Sold Out</span>
                      )}
                    </div>
                  </div>

                  {/* Stunning Right Side Food Layout */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0">
                    <div className="w-full h-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                      <img
                        src={getProductImage(product.category, product.name)}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    {/* Operational Action CTA Block */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[85%] shadow-lg shadow-slate-200">
                      {product.is_available ? (
                        cartQty > 0 ? (
                          <div className="w-full bg-white border border-rose-200 text-rose-500 font-black text-sm rounded-xl flex items-center justify-between p-1.5">
                            <button onClick={() => updateCartQuantity(product.id, -1)} className="hover:bg-rose-50 p-1 rounded-lg transition">
                              <Minus className="w-3.5 h-3.5 stroke-[3]" />
                            </button>
                            <span className="text-slate-800">{cartQty}</span>
                            <button 
                              onClick={() => {
                                if (product.stock > cartQty) updateCartQuantity(product.id, 1);
                              }} 
                              disabled={cartQty >= product.stock}
                              className="hover:bg-rose-50 p-1 rounded-lg transition disabled:opacity-30"
                            >
                              <Plus className="w-3.5 h-3.5 stroke-[3]" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddClick(product)}
                            className="w-full bg-white hover:bg-rose-50 text-rose-600 font-extrabold text-xs py-2 px-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center gap-1 uppercase tracking-wider transition active:scale-95"
                          >
                            Add
                            <Plus className="w-3 h-3 stroke-[3]" />
                          </button>
                        )
                      ) : (
                        <span className="block text-center w-full bg-slate-200 text-slate-400 text-[10px] font-bold py-1.5 rounded-lg uppercase tracking-wider">
                          OUT
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Checkout Bottom Bar */}
      {totalCartItems > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-lg z-40">
          <div className="bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-xl shadow-slate-900/20 flex items-center justify-between animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center gap-3">
              <div className="bg-rose-500 p-2.5 rounded-xl relative shadow-md shadow-rose-500/20">
                <ShoppingBag className="w-5 h-5 text-white" />
                <span className="absolute -top-1.5 -right-1.5 bg-white text-slate-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-slate-900">
                  {totalCartItems}
                </span>
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-semibold tracking-wider uppercase">Cart Summary</p>
                <p className="text-sm font-extrabold">{totalCartItems} Item{totalCartItems > 1 ? "s" : ""} added</p>
              </div>
            </div>
            {/* Added onClick to open the cart sheet */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-rose-500 hover:bg-rose-600 active:scale-95 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest transition shadow-lg shadow-rose-500/10"
            >
              View Cart
            </button>
          </div>
        </div>
      )}

      {/* FULLY INTERACTIVE SLIDE-OVER CART SIDE SHEET */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end transition-opacity">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
            {/* Cart Header */}
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-rose-500" />
                <h3 className="text-base font-black text-slate-800">Your Basket ({totalCartItems})</h3>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)} 
                className="text-slate-400 hover:text-slate-600 bg-white p-1.5 rounded-full border border-slate-100 shadow-sm transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {Object.keys(cart).length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-2">
                  <ShoppingBag className="w-12 h-12 stroke-[1.5] text-slate-300 animate-bounce" />
                  <p className="font-bold text-slate-700">Your cart is feeling light!</p>
                  <p className="text-xs">Add delicious dishes from the menu to fill it up.</p>
                </div>
              ) : (
                Object.entries(cart).map(([productId, qty]) => {
                  const item = products.find((p) => p.id === productId);
                  if (!item) return null;

                  return (
                    <div key={productId} className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <img 
                        src={getProductImage(item.category, item.name)} 
                        alt={item.name} 
                        className="w-14 h-14 rounded-lg object-cover bg-white shadow-sm shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${item.is_veg ? "bg-emerald-500" : "bg-rose-500"}`} />
                          <h4 className="text-xs font-bold text-slate-800 truncate">{item.name}</h4>
                        </div>
                        <p className="text-xs font-black text-slate-900 mt-1">₹{item.price * qty}</p>
                      </div>
                      
                      {/* Quantity Selector inside Cart */}
                      <div className="bg-white border border-slate-200 text-rose-500 font-bold text-xs rounded-lg flex items-center p-1 shadow-sm shrink-0">
                        <button onClick={() => updateCartQuantity(productId, -1)} className="hover:bg-rose-50 p-1 rounded transition">
                          <Minus className="w-3 h-3 stroke-[3]" />
                        </button>
                        <span className="px-2 text-slate-800">{qty}</span>
                        <button 
                          onClick={() => {
                            if (item.stock > qty) updateCartQuantity(productId, 1);
                          }}
                          disabled={qty >= item.stock}
                          className="hover:bg-rose-50 p-1 rounded transition disabled:opacity-30"
                        >
                          <Plus className="w-3 h-3 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Cart Bill Details Footer */}
            {Object.keys(cart).length > 0 && (
              <div className="p-4 border-t border-slate-100 bg-slate-50/80 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Item Total</span>
                    <span>₹{cartTotalPrice}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Delivery Fee</span>
                    <span className="text-emerald-600 font-medium">FREE</span>
                  </div>
                  <hr className="border-slate-200 my-2" />
                  <div className="flex justify-between text-sm font-black text-slate-900">
                    <span>Grand Total</span>
                    <span>₹{cartTotalPrice}</span>
                  </div>
                </div>

                <button
                  onClick={() => alert("Proceeding to secure checkout UI mockup!")}
                  className="w-full bg-rose-500 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-rose-500/20 hover:bg-rose-600 transition active:scale-98 text-center"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Sheet Custom Addons Modal */}
      {customizingProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity">
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[80vh] animate-in slide-in-from-bottom duration-300">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-rose-500">Add Extra Deliciousness</span>
                <h3 className="text-base font-black text-slate-800">{customizingProduct.name}</h3>
              </div>
              <button onClick={() => setCustomizingProduct(null)} className="text-slate-400 hover:text-slate-600 bg-white p-1.5 rounded-full border border-slate-100 shadow-sm transition">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              <div className="flex items-center gap-2.5 text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <Info className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Customize this dish with premium add-ons below.</span>
              </div>

              <div className="space-y-2.5">
                {Object.entries(customizingProduct.add_ons).map(([name, price]) => {
                  const isChecked = !!selectedAddOns[name];
                  return (
                    <div
                      key={name}
                      onClick={() =>
                        setSelectedAddOns((prev) => {
                          const copy = { ...prev };
                          if (copy[name]) delete copy[name];
                          else copy[name] = price;
                          return copy;
                        })
                      }
                      className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        isChecked ? "border-rose-500 bg-rose-50/10" : "border-slate-100 hover:bg-slate-50/60"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${isChecked ? "bg-rose-500 border-rose-500 text-white" : "border-slate-300 bg-white"}`}>
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-sm font-bold text-slate-700">{name}</span>
                      </div>
                      <span className="text-sm font-black text-slate-900">+₹{price}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-white">
              <button
                onClick={submitCustomization}
                className="w-full bg-rose-500 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-rose-500/20 hover:bg-rose-600 transition active:scale-98"
              >
                Add Variant to Bag
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}