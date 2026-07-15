
// "use client";

// import { useEffect, useState, useMemo } from "react";

// import { Product } from "../types/product";
// import { Search, ShoppingBag, Plus, Minus, Info, RefreshCw, Layers, CheckCircle2, AlertCircle } from "lucide-react";
// import { ProductService } from "../services/product.service";

// export default function ProductsPage() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // Dynamic UI & Search States
//   const [searchQuery, setSearchQuery] = useState("");
//   const [dietFilter, setDietFilter] = useState<"all" | "veg" | "non-veg">("all");
//   const [selectedCategory, setSelectedCategory] = useState<string>("all");

//   // Cart & Customization States (Zomato/Swiggy workflows)
//   const [cart, setCart] = useState<Record<string, number>>({});
//   const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null);
//   const [selectedAddOns, setSelectedAddOns] = useState<Record<string, number>>({});

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   async function loadProducts() {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await ProductService.getAllProducts();
//       setProducts(data);
//     } catch (err) {
//       console.error(err);
//       setError("Unable to load the menu. Please check your network connection.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   // Generate dynamic premium food imagery based on categories
//   const getProductImage = (category: string, name: string) => {
//     const cleanCategory = category.toLowerCase();
//     let imageId = "photo-1568901346375-23c9450c58cd"; // Fallback Burger

//     if (cleanCategory.includes("pizza")) imageId = "photo-1513104890138-7c749659a591";
//     else if (cleanCategory.includes("biryani") || cleanCategory.includes("rice")) imageId = "photo-1563379091339-03b21ab4a4f8";
//     else if (cleanCategory.includes("burger")) imageId = "photo-1568901346375-23c9450c58cd";
//     else if (cleanCategory.includes("dessert") || cleanCategory.includes("sweet")) imageId = "photo-1551024601-bec78aea704b";
//     else if (cleanCategory.includes("drink") || cleanCategory.includes("beverage")) imageId = "photo-1497534446932-c925b458314e";
//     else if (cleanCategory.includes("salad")) imageId = "photo-1512621776951-a57141f2eefd";

//     return `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=500&q=80&sig=${encodeURIComponent(name)}`;
//   };

//   // Get unique categories dynamically from database/backend payload
//   const categories = useMemo(() => {
//     const list = new Set(products.map((p) => p.category));
//     return ["all", ...Array.from(list)];
//   }, [products]);

//   // Real-time Filtering Engine
//   const filteredProducts = useMemo(() => {
//     return products.filter((product) => {
//       const matchesSearch =
//         product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         product.category.toLowerCase().includes(searchQuery.toLowerCase());
      
//       const matchesDiet =
//         dietFilter === "all" ||
//         (dietFilter === "veg" && product.is_veg) ||
//         (dietFilter === "non-veg" && !product.is_veg);

//       const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;

//       return matchesSearch && matchesDiet && matchesCategory;
//     });
//   }, [products, searchQuery, dietFilter, selectedCategory]);

//   // Cart Mechanics
//   const updateCartQuantity = (productId: string, delta: number) => {
//     setCart((prev) => {
//       const currentQty = prev[productId] || 0;
//       const newQty = currentQty + delta;
//       if (newQty <= 0) {
//         const copy = { ...prev };
//         delete copy[productId];
//         return copy;
//       }
//       return { ...prev, [productId]: newQty };
//     });
//   };

//   const handleAddClick = (product: Product) => {
//     if (product.add_ons && Object.keys(product.add_ons).length > 0) {
//       setSelectedAddOns({});
//       setCustomizingProduct(product);
//     } else {
//       updateCartQuantity(product.id, 1);
//     }
//   };

//   const submitCustomization = () => {
//     if (customizingProduct) {
//       updateCartQuantity(customizingProduct.id, 1);
//       setCustomizingProduct(null);
//     }
//   };

//   const totalCartItems = Object.values(cart).reduce((a, b) => a + b, 0);

//   if (loading) {
//     return (
//       <div className="h-screen flex flex-col items-center justify-center bg-gray-50/50 gap-3">
//         <RefreshCw className="w-8 h-8 text-rose-500 animate-spin" />
//         <p className="text-sm font-semibold text-gray-500 tracking-wide">Cooking up your menu...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="h-screen flex items-center justify-center bg-gray-50/50 p-4">
//         <div className="bg-white p-6 rounded-2xl border max-w-sm text-center shadow-sm">
//           <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
//           <p className="text-gray-800 font-bold mb-4">{error}</p>
//           <button onClick={loadProducts} className="w-full bg-rose-500 text-white py-2.5 rounded-xl font-bold shadow-sm hover:bg-rose-600 transition">
//             Retry Loading Menu
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-gray-50/40 pb-24">
//       {/* Sticky Header with Context Search & Diet Filters */}
//       <div className="bg-white border-b sticky top-0 z-30 shadow-sm backdrop-blur-md bg-white/95">
//         <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//             <div>
//               <h1 className="text-2xl font-black tracking-tight text-gray-900">Premium Menu</h1>
//               <p className="text-xs text-gray-400 mt-0.5">Freshly prepared, dynamically tracked items</p>
//             </div>

//             {/* Filter controls */}
//             <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
//               <button
//                 onClick={() => setDietFilter("all")}
//                 className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
//                   dietFilter === "all" ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-600 border-gray-200"
//                 }`}
//               >
//                 All Dishes
//               </button>
//               <button
//                 onClick={() => setDietFilter("veg")}
//                 className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
//                   dietFilter === "veg" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-emerald-600 border-emerald-100"
//                 }`}
//               >
//                 <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block border border-white" />
//                 Veg Only
//               </button>
//               <button
//                 onClick={() => setDietFilter("non-veg")}
//                 className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
//                   dietFilter === "non-veg" ? "bg-rose-600 text-white border-rose-600" : "bg-white text-rose-600 border-rose-100"
//                 }`}
//               >
//                 <span className="w-2 h-2 rounded-full bg-rose-400 inline-block border border-white" />
//                 Non-Veg
//               </button>
//             </div>
//           </div>

//           {/* Contextual Filtering Search Bar */}
//           <div className="mt-4 relative">
//             <Search className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search dishes, cuisines, or item categories..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition text-sm"
//             />
//           </div>

//           {/* Dynamic Horizontal Categories Pills */}
//           <div className="flex gap-2 overflow-x-auto mt-4 pb-1 scrollbar-hide">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setSelectedCategory(category)}
//                 className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition whitespace-nowrap ${
//                   selectedCategory === category
//                     ? "bg-rose-50 text-rose-600 border border-rose-200"
//                     : "bg-gray-50 text-gray-500 border border-transparent hover:bg-gray-100"
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Primary Products Grid */}
//       <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
//         {filteredProducts.length === 0 ? (
//           <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-100 max-w-md mx-auto mt-8">
//             <Layers className="w-10 h-10 text-gray-300 mx-auto mb-2" />
//             <p className="text-sm font-bold text-gray-700">No items match your criteria</p>
//             <p className="text-xs text-gray-400 mt-1">Try altering filters or searching something else.</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredProducts.map((product) => {
//               const cartQty = cart[product.id] || 0;
//               return (
//                 <div
//                   key={product.id}
//                   className={`group relative rounded-2xl border bg-white p-4 transition-all duration-300 flex gap-4 shadow-sm hover:shadow-md ${
//                     !product.is_available ? "opacity-65 grayscale bg-gray-50/50" : ""
//                   }`}
//                 >
//                   {/* Left Side Content Info */}
//                   <div className="flex-1 flex flex-col justify-between py-1">
//                     <div>
//                       {/* Diet Identifier Badge */}
//                       <div className="flex items-center gap-1.5">
//                         <span
//                           className={`w-4 h-4 rounded-md border flex items-center justify-center p-0.5 shrink-0 ${
//                             product.is_veg ? "border-emerald-500" : "border-rose-500"
//                           }`}
//                         >
//                           <span className={`w-1.5 h-1.5 rounded-full ${product.is_veg ? "bg-emerald-500" : "bg-rose-500"}`} />
//                         </span>
//                         <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
//                           {product.category}
//                         </span>
//                       </div>

//                       <h2 className="text-base font-black text-gray-800 tracking-tight mt-1 group-hover:text-rose-500 transition line-clamp-1">
//                         {product.name}
//                       </h2>

//                       <p className="text-sm font-extrabold text-gray-900 mt-1">
//                         ₹{product.price}
//                       </p>
//                     </div>

//                     {/* Stock Alert Warning System */}
//                     <div className="mt-2 text-[11px] font-medium space-y-1">
//                       {product.is_available ? (
//                         product.stock <= 5 ? (
//                           <p className="text-amber-600 font-semibold animate-pulse">Only {product.stock} items left!</p>
//                         ) : (
//                           <p className="text-gray-400">In Stock: {product.stock}</p>
//                         )
//                       ) : (
//                         <p className="text-rose-500 font-bold">Sold Out Temporarily</p>
//                       )}
//                     </div>
//                   </div>

//                   {/* Right Side Visual Component & Add Call to Actions */}
//                   <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-xl overflow-hidden bg-gray-100">
//                     <img
//                       src={getProductImage(product.category, product.name)}
//                       alt={product.name}
//                       className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
//                       loading="lazy"
//                     />

//                     {/* Interactive Operational Button Block */}
//                     <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[85%]">
//                       {product.is_available ? (
//                         cartQty > 0 ? (
//                           <div className="w-full bg-white border border-rose-200 text-rose-500 font-bold text-xs rounded-lg flex items-center justify-between p-1.5 shadow-md">
//                             <button onClick={() => updateCartQuantity(product.id, -1)} className="hover:bg-rose-50 p-1 rounded">
//                               <Minus className="w-3.5 h-3.5" />
//                             </button>
//                             <span>{cartQty}</span>
//                             <button 
//                               onClick={() => {
//                                 if (product.stock > cartQty) updateCartQuantity(product.id, 1);
//                               }} 
//                               disabled={cartQty >= product.stock}
//                               className="hover:bg-rose-50 p-1 rounded disabled:opacity-40"
//                             >
//                               <Plus className="w-3.5 h-3.5" />
//                             </button>
//                           </div>
//                         ) : (
//                           <button
//                             onClick={() => handleAddClick(product)}
//                             className="w-full bg-white hover:bg-rose-50 text-rose-600 font-black text-xs py-1.5 px-3 rounded-lg border border-gray-200 shadow-sm flex items-center justify-center gap-1 uppercase tracking-wider transition"
//                           >
//                             Add
//                             <Plus className="w-3 h-3 text-rose-500" />
//                           </button>
//                         )
//                       ) : (
//                         <span className="block text-center w-full bg-gray-200 text-gray-400 text-[10px] font-bold py-1 rounded-md uppercase">
//                           Out
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* Floating Dynamic Bottom Bar Indicator */}
//       {totalCartItems > 0 && (
//         <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-xl z-40">
//           <div className="bg-gray-900 text-white p-4 rounded-xl shadow-2xl flex items-center justify-between animate-fade-in">
//             <div className="flex items-center gap-3">
//               <div className="bg-rose-500 p-2 rounded-lg relative">
//                 <ShoppingBag className="w-5 h-5 text-white" />
//                 <span className="absolute -top-1.5 -right-1.5 bg-white text-gray-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
//                   {totalCartItems}
//                 </span>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-400 font-medium">Items added to your bag</p>
//                 <p className="text-sm font-bold">Ready for dispatch checkout</p>
//               </div>
//             </div>
//             <button className="bg-rose-500 hover:bg-rose-600 px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition">
//               View Cart
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Custom Add-Ons Sheet Panel Modal */}
//       {customizingProduct && (
//         <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
//           <div className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-xl flex flex-col overflow-hidden max-h-[85vh]">
//             <div className="p-4 border-b flex justify-between items-center bg-gray-50">
//               <div>
//                 <span className="text-[10px] uppercase font-black tracking-widest text-rose-500">Customize Item</span>
//                 <h3 className="text-base font-black text-gray-800">{customizingProduct.name}</h3>
//               </div>
//               <button onClick={() => setCustomizingProduct(null)} className="text-gray-400 hover:text-gray-600">
//                 Cancel
//               </button>
//             </div>

//             <div className="p-5 overflow-y-auto space-y-4">
//               <div className="flex items-center gap-2 text-xs text-gray-400 bg-gray-50 p-2 rounded-lg">
//                 <Info className="w-4 h-4 text-gray-400 shrink-0" />
//                 <span>Select available extra additions to scale your item variant.</span>
//               </div>

//               <div className="space-y-2">
//                 {Object.entries(customizingProduct.add_ons).map(([name, price]) => {
//                   const isChecked = !!selectedAddOns[name];
//                   return (
//                     <div
//                       key={name}
//                       onClick={() =>
//                         setSelectedAddOns((prev) => {
//                           const copy = { ...prev };
//                           if (copy[name]) delete copy[name];
//                           else copy[name] = price;
//                           return copy;
//                         })
//                       }
//                       className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
//                         isChecked ? "border-rose-500 bg-rose-50/20" : "border-gray-100 hover:bg-gray-50"
//                       }`}
//                     >
//                       <div className="flex items-center gap-3">
//                         <div className={`w-4 h-4 rounded border flex items-center justify-center ${isChecked ? "bg-rose-500 border-rose-500 text-white" : "border-gray-300"}`}>
//                           {isChecked && <CheckCircle2 className="w-3 h-3" />}
//                         </div>
//                         <span className="text-sm font-semibold text-gray-700">{name}</span>
//                       </div>
//                       <span className="text-sm font-bold text-gray-900">+₹{price}</span>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             <div className="p-4 border-t bg-white">
//               <button
//                 onClick={submitCustomization}
//                 className="w-full bg-rose-500 text-white py-3 rounded-xl font-bold text-sm tracking-wide shadow-md hover:bg-rose-600 transition"
//               >
//                 Add Custom Variant to Bag
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }