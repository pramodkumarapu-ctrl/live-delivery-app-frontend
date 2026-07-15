
"use client";

import { useState, useMemo } from "react";
import { 
  ShoppingBag, Trash2, Plus, Minus, MapPin, 
  ChevronRight, Percent, Ticket, Truck, AlertCircle, 
  ArrowLeft, Clock, ShieldCheck, CheckCircle2
} from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  quantity: number;
  is_veg: boolean;
  selectedAddOns: Record<string, number>;
  image_query: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "prod-1",
      name: "Premium Butter Chicken (Whole Spices)",
      category: "Main Course",
      basePrice: 380,
      quantity: 1,
      is_veg: false,
      selectedAddOns: { "Extra Butter": 30, "Garlic Naan": 50 },
      image_query: "chicken"
    },
    {
      id: "prod-2",
      name: "Paneer Tikka Grill Platter",
      category: "Starters",
      basePrice: 290,
      quantity: 2,
      is_veg: true,
      selectedAddOns: { "Extra Cheese Layer": 40 },
      image_query: "paneer"
    }
  ]);

  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [deliveryInstruction, setDeliveryInstruction] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // High-quality dynamic placeholder images using Unsplash
  const getItemImage = (id: string) => {
    if (id === "prod-1") return "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=120&q=80";
    return "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=120&q=80";
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const billDetails = useMemo(() => {
    let itemsSubtotal = 0;
    cartItems.forEach((item) => {
      const addOnsTotal = Object.values(item.selectedAddOns).reduce((a, b) => a + b, 0);
      itemsSubtotal += (item.basePrice + addOnsTotal) * item.quantity;
    });

    const deliveryFee = itemsSubtotal > 500 || itemsSubtotal === 0 ? 0 : 40;
    const platformFee = itemsSubtotal === 0 ? 0 : 5;
    const gstAndRestaurantCharges = Math.round(itemsSubtotal * 0.05);
    const totalToPay = Math.max(0, itemsSubtotal + deliveryFee + platformFee + gstAndRestaurantCharges - appliedDiscount);

    return { subtotal: itemsSubtotal, delivery: deliveryFee, platform: platformFee, tax: gstAndRestaurantCharges, grandTotal: totalToPay };
  }, [cartItems, appliedDiscount]);

  const handleApplyCoupon = () => {
    setCouponError("");
    const code = couponCode.toUpperCase();
    if (code === "WELCOME50") {
      if (billDetails.subtotal < 200) {
        setCouponError("Minimum order value is ₹200");
        return;
      }
      setAppliedDiscount(50);
    } else if (code === "SUPERSAVER") {
      setAppliedDiscount(Math.min(Math.round(billDetails.subtotal * 0.15), 100));
    } else {
      setCouponError("Invalid code. Try WELCOME50 or SUPERSAVER");
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderPlaced(true);
      setCartItems([]);
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center w-full overflow-x-hidden">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Order Confirmed!</h2>
        <p className="text-sm text-gray-500 mt-2 max-w-xs">Your kitchen dashboard has received the request. Cooking has started!</p>
        <button onClick={() => window.location.reload()} className="mt-8 w-full max-w-xs bg-orange-500 text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-all">
          Order Something Else
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/70 pb-36 md:pb-16 w-full overflow-x-hidden">
      {/* Premium Navigation Header */}
      <div className="bg-white border-b sticky top-0 z-30 px-4 py-3.5 shadow-xs w-full">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <button className="p-1.5 -ml-1.5 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5 text-gray-800" />
          </button>
          <div>
            <h1 className="text-md font-black text-gray-900 tracking-tight">Secure Checkout</h1>
            <p className="text-[11px] text-gray-400 font-semibold flex items-center gap-1 mt-0.5">
              <span>{cartItems.length} Items</span>
              <span className="text-gray-300">•</span>
              <span className="text-orange-500 flex items-center gap-0.5"><Clock className="w-3 h-3" /> 25-30 mins</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main Container Layer */}
      <div className="max-w-4xl mx-auto p-4 w-full box-border">
        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 max-w-sm mx-auto w-full mt-10 p-6 shadow-xs">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800">Your basket is empty</h3>
            <p className="text-xs text-gray-400 mt-1 mb-6">Add regular items from the menu page to proceed.</p>
            <button onClick={() => window.location.reload()} className="w-full bg-orange-500 text-white py-3 rounded-2xl font-bold text-xs uppercase tracking-wider shadow-md">
              View Gourmet Menu
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-5 w-full items-start">
            
            {/* Left Column Stack: 100% on Mobile, 60% on Desktop */}
            <div className="w-full lg:w-[62%] space-y-4 shrink-0 box-border">
              
              {/* Premium Location Card */}
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs flex gap-3 items-start w-full box-border">
                <div className="bg-orange-50 p-2 rounded-xl text-orange-500 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-xs text-gray-400 uppercase tracking-wider">Delivery At</h4>
                    <button className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-lg">Change</button>
                  </div>
                  <p className="text-sm font-bold text-gray-800 mt-1">Home Office</p>
                  <p className="text-xs text-gray-500 font-medium truncate mt-0.5">Madhapur Towers, Sector-2, Hyderabad, TS</p>
                </div>
              </div>

              {/* Items Card Wrap */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden w-full box-border">
                <div className="px-4 py-3 bg-gray-50/50 border-b border-gray-100 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">Items Checked In</span>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {cartItems.map((item) => {
                    const addOnsList = Object.entries(item.selectedAddOns);
                    const totalItemPrice = item.basePrice + Object.values(item.selectedAddOns).reduce((a, b) => a + b, 0);

                    return (
                      <div key={item.id} className="p-4 flex gap-3 items-start w-full box-border">
                        {/* Food Image with Veg/Non-Veg overlay badge */}
                        <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                          <img src={getItemImage(item.id)} alt={item.name} className="w-full h-full object-cover" />
                          <span className={`absolute top-1 left-1 w-3.5 h-3.5 rounded bg-white/90 border flex items-center justify-center p-0.5 shadow-xs ${item.is_veg ? "border-emerald-500" : "border-rose-500"}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${item.is_veg ? "bg-emerald-500" : "bg-rose-500"}`} />
                          </span>
                        </div>

                        {/* Item metadata */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-gray-800 leading-snug line-clamp-2">{item.name}</h4>
                          
                          {addOnsList.length > 0 && (
                            <p className="text-[10px] text-gray-400 font-semibold mt-1">
                              + {addOnsList.map(([name]) => name).join(", ")}
                            </p>
                          )}
                          
                          <p className="text-sm font-black text-gray-900 mt-2">₹{totalItemPrice * item.quantity}</p>
                        </div>

                        {/* Mobile Optimized Controls */}
                        <div className="flex flex-col items-end justify-between h-16 shrink-0">
                          <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-rose-500 transition p-0.5">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <div className="bg-white border border-orange-200 text-orange-600 font-black rounded-xl flex items-center justify-between w-18 p-1 shadow-xs">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-orange-50 rounded-lg"><Minus className="w-2.5 h-2.5" /></button>
                            <span className="text-xs px-0.5">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-orange-50 rounded-lg"><Plus className="w-2.5 h-2.5" /></button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Note Input Card */}
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs w-full box-border">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Delivery Instructions</h4>
                <input 
                  type="text" 
                  placeholder="Example: Avoid ringing bell, leave at guard room..."
                  value={deliveryInstruction}
                  onChange={(e) => setDeliveryInstruction(e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-400 text-xs text-gray-700 font-medium transition"
                />
              </div>
            </div>

            {/* Right Column Stack: 100% on Mobile, 40% on Desktop */}
            <div className="w-full lg:w-[38%] space-y-4 shrink-0 box-border">
              
              {/* Promo Coupon System */}
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs w-full box-border">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1">
                  <Percent className="w-3.5 h-3.5 text-orange-500" /> Apply Coupon Offers
                </h4>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="WELCOME50 / SUPERSAVER"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-black tracking-wider uppercase focus:outline-none text-gray-700 focus:bg-white focus:border-orange-300 transition"
                  />
                  <button onClick={handleApplyCoupon} className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase transition">
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[11px] text-rose-500 font-semibold mt-2 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{couponError}</p>}
                {appliedDiscount > 0 && <p className="text-[11px] text-emerald-600 font-bold mt-2 flex items-center gap-1"><Ticket className="w-3.5 h-3.5" /> Coupon Active! ₹{appliedDiscount} Off.</p>}
              </div>

              {/* Bill Details Ledger Sheet */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-4 space-y-3.5 w-full box-border">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider pb-1 border-b border-gray-100">Bill Breakdown</h4>
                
                <div className="space-y-2.5 text-xs font-medium text-gray-500">
                  <div className="flex justify-between"><span>Items Total Sum</span><span className="text-gray-800 font-semibold">₹{billDetails.subtotal}</span></div>
                  <div className="flex justify-between">
                    <span>Delivery Partner Fee</span>
                    <span>{billDetails.delivery === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${billDetails.delivery}`}</span>
                  </div>
                  <div className="flex justify-between"><span>Platform Platform Support</span><span className="text-gray-800 font-semibold">₹{billDetails.platform}</span></div>
                  <div className="flex justify-between"><span>Restaurant GST + Taxes (5%)</span><span className="text-gray-800 font-semibold">₹{billDetails.tax}</span></div>
                  
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold bg-emerald-50/70 p-2 rounded-xl">
                      <span className="flex items-center gap-1"><Ticket className="w-3 h-3" /> Coupon Reduction</span>
                      <span>- ₹{appliedDiscount}</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between items-center text-gray-900">
                  <div>
                    <span className="text-sm font-black">Grand Total</span>
                    <p className="text-[10px] text-gray-400 font-medium">Fully inclusive of taxes</p>
                  </div>
                  <span className="text-lg font-black tracking-tight">₹{billDetails.grandTotal}</span>
                </div>
              </div>

              {/* Desktop Only Checkout Action Button */}
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut || cartItems.length === 0}
                className="hidden lg:flex w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-4 px-5 rounded-2xl items-center justify-between shadow-lg shadow-orange-500/10 transition disabled:opacity-50 text-sm"
              >
                <span>{isCheckingOut ? "Placing Order..." : "Proceed to Payment"}</span>
                <span className="flex items-center gap-1">₹{billDetails.grandTotal} <ChevronRight className="w-4 h-4" /></span>
              </button>
            </div>

            {/* Premium Sticky Mobile Footer Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 p-4 pb-5 flex items-center justify-between lg:hidden shadow-[0_-8px_30px_rgb(0,0,0,0.06)] rounded-t-3xl w-full box-border">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider">Final Payable</span>
                <span className="text-xl font-black text-gray-900 tracking-tight">₹{billDetails.grandTotal}</span>
              </div>
              
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut || cartItems.length === 0}
                className="bg-orange-500 text-white font-black py-3.5 px-6 rounded-2xl text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-orange-500/20 active:scale-95 transition-all"
              >
                {isCheckingOut ? "Processing..." : "Place Order"}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}