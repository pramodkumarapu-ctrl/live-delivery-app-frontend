
"use client";

import { useEffect, useState, useMemo } from "react";
import { 
  ShoppingBag, Calendar, MapPin, Receipt, Clock, 
  CheckCircle2, XCircle, Truck, Package, RefreshCw, 
  Search, Filter, ArrowUpRight, TrendingUp, Plus, Trash2, Edit3,
  DollarSign, Percent, ShieldCheck, FileText, Check, HelpCircle, 
  Terminal, Sliders, X, Sparkles, User, Store, Bike, Info, CreditCard, Hash,
  Layers
} from "lucide-react";

// ==========================================
// STRICT TYPES & INTERFACES 
// ==========================================
interface BackendOrder {
  id: string;
  created_at: string;
  address_snapshot: string;
  delivery_fee: number;
  discount_amount: number;
  final_amount: number;
  otp: number;
  payment_id: string;
  payment_status: string;
  rider_id: string | null;
  status: string;
  store_id: string;
  surge_fee: number;
  tax_amount: number;
  total_price: number;
  user_id: string;
}

interface ApiResponse {
  success: boolean;
  count: number;
  message: string;
  data: BackendOrder[];
}

interface DashboardMetrics {
  totalOrdersCount: number;
  grossRevenue: number;
  netRevenue: number;
  totalDiscountsGranted: number;
  totalLogisticsFees: number;
  averageBasketValue: number;
  pendingPaymentsCount: number;
}

export default function QuantumLiveDashboard() {
  // Core Network States
  const [orders, setOrders] = useState<BackendOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isLivePolling, setIsLivePolling] = useState<boolean>(true);
  
  // Interactive UI Filters Layer
  const [currentTab, setCurrentTab] = useState<"ALL" | "PENDING_STATES" | "TRANSIT_STATES" | "DELIVERED" | "PAID_ONLY">("ALL");
  const [searchText, setSearchText] = useState<string>("");
  const [sortingStrategy, setSortingStrategy] = useState<"NEWEST" | "HIGHEST_AMOUNT" | "SURGE_INTENSE">("NEWEST");
  const [maxAmountCeiling, setMaxAmountCeiling] = useState<number>(2000);
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>("ALL");

  // CRUD State Layer
  const [focusedOrder, setFocusedOrder] = useState<BackendOrder | null>(null);
  const [displayInspector, setDisplayInspector] = useState<boolean>(false);
  const [displayUpsertModal, setDisplayUpsertModal] = useState<boolean>(false);
  const [upsertForm, setUpsertForm] = useState<Partial<BackendOrder>>({});
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Mobile Filters Drawer State
  const [displayFiltersMobile, setDisplayFiltersMobile] = useState<boolean>(false);

  // ==========================================
  // REALTIME BACKEND READS (POLLING / SYNC)
  // ==========================================
  const loadOrdersFromBackend = async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/orders");
      if (!response.ok) throw new Error(`HTTP Endpoint connection status: ${response.status}`);
      const payload: ApiResponse = await response.json();
      
      if (payload.success && Array.isArray(payload.data)) {
        setOrders(payload.data);
        setError(null);
        if (focusedOrder) {
          const freshInstance = payload.data.find(o => o.id === focusedOrder.id);
          if (freshInstance) setFocusedOrder(freshInstance);
        }
      } else {
        throw new Error(payload.message || "Invalid payload format received.");
      }
    } catch (err: any) {
      console.error("Backend error log:", err);
      setError("లైవ్ సర్వర్ కనెక్షన్ అందుబాటులో లేదు. మీ బ్యాకెండ్ API ఎండ్‌పాయింట్ (/api/orders) రన్ అవుతుందో లేదో వెరిఫై చేయండి.");
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    loadOrdersFromBackend(true);
    let pollingIntervalId: NodeJS.Timeout;
    if (isLivePolling) {
      pollingIntervalId = setInterval(() => loadOrdersFromBackend(false), 4000);
    }
    return () => { if (pollingIntervalId) clearInterval(pollingIntervalId); };
  }, [isLivePolling, focusedOrder?.id]);

  // ==========================================
  // DYNAMIC CRUD ACTIONS DISPATCHER
  // ==========================================

  // 1. ADD NEW ORDER
  const handleAddOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderPayload: BackendOrder = {
      id: upsertForm.id || `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      created_at: new Date().toISOString(),
      address_snapshot: upsertForm.address_snapshot || "Default Gateway City",
      delivery_fee: Number(upsertForm.delivery_fee) || 0,
      discount_amount: Number(upsertForm.discount_amount) || 0,
      total_price: Number(upsertForm.total_price) || 0,
      surge_fee: Number(upsertForm.surge_fee) || 0,
      tax_amount: Number(upsertForm.tax_amount) || 0,
      final_amount: (Number(upsertForm.total_price) || 0) + (Number(upsertForm.delivery_fee) || 0) + (Number(upsertForm.surge_fee) || 0) + (Number(upsertForm.tax_amount) || 0) - (Number(upsertForm.discount_amount) || 0),
      otp: Number(upsertForm.otp) || Math.floor(1000 + Math.random() * 9000),
      payment_id: upsertForm.payment_id || `PAY-${Math.floor(100000 + Math.random() * 900000)}`,
      payment_status: upsertForm.payment_status || "PENDING",
      rider_id: upsertForm.rider_id || null,
      status: upsertForm.status || "PLACED",
      store_id: upsertForm.store_id || "STORE-MAIN",
      user_id: upsertForm.user_id || "USER-ANON"
    };

    // Optimistic Update
    setOrders(prev => [newOrderPayload, ...prev]);
    setDisplayUpsertModal(false);

    try {
      const res = await fetch("http://localhost:3000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrderPayload)
      });
      if (!res.ok) throw new Error("API POST Error");
      loadOrdersFromBackend();
    } catch (err) {
      console.error("Optimistic recovery triggered for POST:", err);
    }
  };

  // 2. UPDATE EXISTING ORDER
  const handleUpdateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!upsertForm.id) return;

    const finalAmount = (Number(upsertForm.total_price) || 0) + (Number(upsertForm.delivery_fee) || 0) + (Number(upsertForm.surge_fee) || 0) + (Number(upsertForm.tax_amount) || 0) - (Number(upsertForm.discount_amount) || 0);
    const updatedPayload = { ...upsertForm, final_amount: finalAmount } as BackendOrder;

    // Optimistic Update
    setOrders(prev => prev.map(o => o.id === updatedPayload.id ? updatedPayload : o));
    setDisplayUpsertModal(false);

    try {
      const res = await fetch(`http://localhost:3000/api/orders/${updatedPayload.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPayload)
      });
      if (!res.ok) throw new Error("API PUT Error");
      loadOrdersFromBackend();
    } catch (err) {
      console.error("Optimistic recovery triggered for PUT:", err);
    }
  };

  // 3. DELETE ORDER
  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm(`Are you sure you want to hard delete order ${orderId}?`)) return;

    // Optimistic Update
    setOrders(prev => prev.filter(o => o.id !== orderId));
    if (focusedOrder?.id === orderId) setDisplayInspector(false);

    try {
      const res = await fetch(`http://localhost:3000/api/orders/${orderId}`, {
        method: "DELETE"
      });
      if (!res.ok) throw new Error("API DELETE Error");
      loadOrdersFromBackend();
    } catch (err) {
      console.error("Optimistic recovery triggered for DELETE:", err);
    }
  };

  // Form Initializers
  const openAddModal = () => {
    setIsEditing(false);
    setUpsertForm({
      status: "PLACED",
      payment_status: "PENDING",
      total_price: 150,
      delivery_fee: 30,
      surge_fee: 10,
      tax_amount: 12,
      discount_amount: 0,
      address_snapshot: "Visakhapatnam, AP",
      otp: Math.floor(1000 + Math.random() * 9000),
      payment_id: `PAY-${Math.floor(100000 + Math.random() * 900000)}`,
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`
    });
    setDisplayUpsertModal(true);
  };

  const openEditModal = (order: BackendOrder) => {
    setIsEditing(true);
    setUpsertForm(order);
    setDisplayUpsertModal(true);
  };

  const openLiveBackendInspector = (order: BackendOrder) => {
    setFocusedOrder(order);
    setDisplayInspector(true);
  };

  // ==========================================
  // HIGH-PERFORMANCE DATA MEMOIZATION
  // ==========================================
  const computedMetrics = useMemo<DashboardMetrics>(() => {
    if (!orders || orders.length === 0) {
      return { totalOrdersCount: 0, grossRevenue: 0, netRevenue: 0, totalDiscountsGranted: 0, totalLogisticsFees: 0, averageBasketValue: 0, pendingPaymentsCount: 0 };
    }
    let grossRevenue = 0, netRevenue = 0, totalDiscountsGranted = 0, totalLogisticsFees = 0, pendingPaymentsCount = 0;
    orders.forEach((ord) => {
      grossRevenue += ord.total_price;
      netRevenue += ord.final_amount;
      totalDiscountsGranted += ord.discount_amount;
      totalLogisticsFees += (ord.delivery_fee + ord.surge_fee);
      if (ord.payment_status.toUpperCase() === "PENDING") pendingPaymentsCount++;
    });
    return {
      totalOrdersCount: orders.length,
      grossRevenue,
      netRevenue,
      totalDiscountsGranted,
      totalLogisticsFees,
      averageBasketValue: netRevenue / orders.length,
      pendingPaymentsCount
    };
  }, [orders]);

  const uniqueCities = useMemo<string[]>(() => {
    return ["ALL", ...Array.from(new Set(orders.map(o => o.address_snapshot)))];
  }, [orders]);

  const processedOrders = useMemo(() => {
    let dataset = [...orders];

    if (currentTab === "PENDING_STATES") {
      dataset = dataset.filter(o => ["PLACED", "PREPARING", "CONFIRMED"].includes(o.status.toUpperCase()));
    } else if (currentTab === "TRANSIT_STATES") {
      dataset = dataset.filter(o => ["OUT_FOR_DELIVERY"].includes(o.status.toUpperCase()));
    } else if (currentTab === "DELIVERED") {
      dataset = dataset.filter(o => o.status.toUpperCase() === "DELIVERED");
    } else if (currentTab === "PAID_ONLY") {
      dataset = dataset.filter(o => o.payment_status.toUpperCase() === "PAID");
    }

    if (selectedCityFilter !== "ALL") {
      dataset = dataset.filter(o => o.address_snapshot.toLowerCase() === selectedCityFilter.toLowerCase());
    }

    dataset = dataset.filter(o => o.final_amount <= maxAmountCeiling);

    if (searchText.trim() !== "") {
      const match = searchText.toLowerCase();
      dataset = dataset.filter(o => 
        o.id.toLowerCase().includes(match) ||
        o.payment_id.toLowerCase().includes(match) ||
        o.address_snapshot.toLowerCase().includes(match) ||
        o.status.toLowerCase().includes(match)
      );
    }

    if (sortingStrategy === "NEWEST") {
      dataset.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    } else if (sortingStrategy === "HIGHEST_AMOUNT") {
      dataset.sort((a, b) => b.final_amount - a.final_amount);
    } else if (sortingStrategy === "SURGE_INTENSE") {
      dataset.sort((a, b) => b.surge_fee - a.surge_fee);
    }

    return dataset;
  }, [orders, currentTab, selectedCityFilter, maxAmountCeiling, searchText, sortingStrategy]);

  const mapStateToVisualProps = (status: string) => {
    const s = status.toUpperCase();
    switch (s) {
      case "PLACED":
        return { label: "Placed", border: "border-slate-200", bg: "bg-slate-100 text-slate-700", icon: Layers };
      case "CONFIRMED":
        return { label: "Confirmed", border: "border-sky-200", bg: "bg-sky-50 text-sky-700", icon: ShieldCheck };
      case "PREPARING":
        return { label: "Preparing", border: "border-amber-200", bg: "bg-amber-50 text-amber-700", icon: Package };
      case "OUT_FOR_DELIVERY":
        return { label: "In Transit", border: "border-indigo-200", bg: "bg-indigo-50 text-indigo-700", icon: Bike };
      case "DELIVERED":
        return { label: "Delivered", border: "border-emerald-200", bg: "bg-emerald-50 text-emerald-700", icon: CheckCircle2 };
      default:
        return { label: status, border: "border-slate-200", bg: "bg-slate-50 text-slate-500", icon: HelpCircle };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased pb-24 font-sans selection:bg-slate-900 selection:text-white">
      
      {/* ==========================================
          HEADER STRIP (Fluid Glassmorphic Header)
         ========================================== */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 shrink-0 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-md">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold tracking-tight text-slate-900 truncate">Quantum Live Nodes</h1>
                <div className={`h-2 w-2 shrink-0 rounded-full ${isLivePolling ? "bg-emerald-500 animate-pulse" : "bg-slate-300"}`} />
              </div>
              <p className="text-[10px] text-slate-400 font-mono truncate">http://localhost:3000/api/orders</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Add Order - Mobile Icon, Desktop Expanded Text */}
            <button
              onClick={openAddModal}
              className="px-3 py-2 sm:px-3.5 sm:py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition active:scale-95 shadow-xs"
              title="Add Order"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Order</span>
            </button>
            
            <button
              onClick={() => setIsLivePolling(!isLivePolling)}
              className={`hidden md:flex text-[11px] px-3 py-2 rounded-xl font-bold transition items-center gap-1.5 border ${
                isLivePolling ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-slate-100 text-slate-400 border-slate-200"
              }`}
            >
              {isLivePolling ? "Live Sync" : "Sync Paused"}
            </button>

            <button 
              onClick={() => loadOrdersFromBackend(true)}
              className="p-2 bg-white hover:bg-slate-50 rounded-xl transition text-slate-500 border border-slate-200/80 active:scale-95"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-slate-900" : ""}`} />
            </button>
          </div>

        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8 space-y-6">

        {/* ==========================================
            METRICS BLOCKS (Adaptive Horizontal Scroll/Grid Layout)
           ========================================== */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: "Gross Yield", value: `₹${computedMetrics.netRevenue.toLocaleString("en-IN")}`, desc: `Gross Price: ₹${computedMetrics.grossRevenue}`, icon: DollarSign, color: "text-emerald-500" },
            { label: "Basket Value", value: `₹${Math.floor(computedMetrics.averageBasketValue)}`, desc: "Calculated Mean Order Price", icon: ShoppingBag, color: "text-indigo-500" },
            { label: "Logistics Overhead", value: `₹${computedMetrics.totalLogisticsFees}`, desc: "Delivery + surge fees", icon: Truck, color: "text-amber-500" },
            { label: "Escrow Pending", value: `${computedMetrics.pendingPaymentsCount} Orders`, desc: "Awaiting database execution", icon: Percent, color: "text-rose-500" }
          ].map((card, i) => (
            <div key={i} className="bg-white border border-slate-200/60 p-4 sm:p-5 rounded-2xl shadow-2xs hover:shadow-sm transition duration-200 backdrop-blur-md">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-slate-400 truncate mr-2">{card.label}</span>
                <card.icon className={`w-4 h-4 shrink-0 ${card.color}`} />
              </div>
              <h3 className="text-base sm:text-xl font-extrabold text-slate-900 leading-tight">{card.value}</h3>
              <p className="text-[9px] text-slate-400 mt-0.5 line-clamp-1">{card.desc}</p>
            </div>
          ))}
        </section>

        {/* ==========================================
            FILTER PANEL & SEARCH
           ========================================== */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            
            {/* Search Input bar */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
              <input 
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search via payment ID, address snapshot..."
                className="w-full bg-slate-50 border border-slate-200 focus:border-slate-300 focus:bg-white rounded-xl pl-12 pr-4 py-3 text-xs focus:outline-none transition text-slate-700"
              />
            </div>

            {/* Collapsible Mobile Control Trigger & Desktop Filters */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDisplayFiltersMobile(!displayFiltersMobile)}
                className="flex md:hidden w-full justify-center items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-4 py-3 rounded-xl text-xs font-semibold text-slate-600 transition active:scale-95"
              >
                <Sliders className="w-4 h-4 text-slate-400" />
                <span>{displayFiltersMobile ? "Hide Engine Filters" : "Show Engine Filters"}</span>
              </button>

              <div className="hidden md:flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <select value={selectedCityFilter} onChange={(e) => setSelectedCityFilter(e.target.value)} className="bg-transparent focus:outline-none cursor-pointer">
                    {uniqueCities.map(c => <option key={c} value={c}>{c === "ALL" ? "All Nodes" : c}</option>)}
                  </select>
                </div>

                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 font-mono">
                  <Sliders className="w-3.5 h-3.5 text-slate-400" />
                  <span className="whitespace-nowrap text-[11px]">Cap: ₹{maxAmountCeiling}</span>
                  <input type="range" min="200" max="2000" step="100" value={maxAmountCeiling} onChange={(e) => setMaxAmountCeiling(Number(e.target.value))} className="w-20 accent-slate-800" />
                </div>

                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <select value={sortingStrategy} onChange={(e: any) => setSortingStrategy(e.target.value)} className="bg-transparent focus:outline-none cursor-pointer">
                    <option value="NEWEST">Latest Ingress</option>
                    <option value="HIGHEST_AMOUNT">Volumetric Yield</option>
                    <option value="SURGE_INTENSE">Surge Multiplier</option>
                  </select>
                </div>
              </div>
            </div>

          </div>

          {/* Mobile Filters Drawer Expansion block */}
          {displayFiltersMobile && (
            <div className="md:hidden bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-4 animate-fade-in">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">City Gateway Node</label>
                <div className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <select value={selectedCityFilter} onChange={(e) => setSelectedCityFilter(e.target.value)} className="bg-transparent w-full focus:outline-none cursor-pointer">
                    {uniqueCities.map(c => <option key={c} value={c}>{c === "ALL" ? "All Locations" : c}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <span>Price Cap Threshold</span>
                  <span className="font-mono text-slate-600 font-bold text-xs">₹{maxAmountCeiling}</span>
                </div>
                <div className="bg-white border border-slate-200 p-3 rounded-lg">
                  <input type="range" min="200" max="2000" step="100" value={maxAmountCeiling} onChange={(e) => setMaxAmountCeiling(Number(e.target.value))} className="w-full accent-slate-800" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Relational Sort Strategy</label>
                <div className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <select value={sortingStrategy} onChange={(e: any) => setSortingStrategy(e.target.value)} className="bg-transparent w-full focus:outline-none cursor-pointer">
                    <option value="NEWEST">Latest Ingress</option>
                    <option value="HIGHEST_AMOUNT">Volumetric Yield</option>
                    <option value="SURGE_INTENSE">Surge Multiplier</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="h-px bg-slate-100" />

          {/* TAB RIBBON (Scrollable across mobile widths) */}
          <div className="flex overflow-x-auto gap-1.5 pb-1 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            {[
              { id: "ALL", title: "All Portals", count: orders.length },
              { id: "PENDING_STATES", title: "Pending Nodes", count: orders.filter(o => ["PLACED", "PREPARING", "CONFIRMED"].includes(o.status.toUpperCase())).length },
              { id: "TRANSIT_STATES", title: "Active Logistics", count: orders.filter(o => ["OUT_FOR_DELIVERY"].includes(o.status.toUpperCase())).length },
              { id: "DELIVERED", title: "Completed DB Sinks", count: orders.filter(o => o.status.toUpperCase() === "DELIVERED").length },
              { id: "PAID_ONLY", title: "Paid Escrow", count: orders.filter(o => o.payment_status.toUpperCase() === "PAID").length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id as any)}
                className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 border ${
                  currentTab === tab.id
                    ? "bg-slate-900 text-white border-transparent"
                    : "bg-slate-50 text-slate-500 border-slate-200/60 hover:bg-slate-100 hover:text-slate-800"
                }`}
              >
                <span>{tab.title}</span>
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${currentTab === tab.id ? "bg-white/20 text-white" : "bg-slate-200 text-slate-500"}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ==========================================
            DYNAMIC GRID (Wired with responsive collapse)
           ========================================== */}
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-700 text-xs font-semibold">
            <Info className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{error}</span>
          </div>
        )}

        <section>
          {processedOrders.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center max-w-sm mx-auto shadow-xs">
              <ShoppingBag className="w-8 h-8 text-slate-300 mx-auto mb-3 stroke-[1.5]" />
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Empty Data Frame</h3>
              <p className="text-[11px] text-slate-500 mt-1">No database rows matches the active criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {processedOrders.map((order) => {
                const visual = mapStateToVisualProps(order.status);
                const IconComp = visual.icon;
                
                return (
                  <div
                    key={order.id}
                    className="bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl transition-all duration-200 flex flex-col overflow-hidden shadow-2xs hover:shadow-xs group"
                  >
                    {/* Header bar */}
                    <div className="px-4 py-3 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[9px] font-mono bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-400 font-bold shrink-0">UID</span>
                        <span className="text-xs font-mono font-bold text-slate-500 truncate">{order.id}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold tracking-wide uppercase border flex items-center gap-1 ${visual.border} ${visual.bg}`}>
                          <IconComp className="w-2.5 h-2.5" />
                          {visual.label}
                        </span>
                      </div>
                    </div>

                    {/* Operational parameters */}
                    <div className="p-4 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                      <div className="sm:col-span-7 space-y-2">
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{new Date(order.created_at).toLocaleString("en-IN")}</span>
                        </div>

                        <div className="flex items-start gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-600">
                          <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">Shipping Destination</span>
                            <p className="text-xs font-bold text-slate-700 mt-1 truncate">{order.address_snapshot}</p>
                          </div>
                        </div>
                      </div>

                      <div className="sm:col-span-5 bg-slate-50 border border-slate-100 p-3 rounded-xl space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Items</span>
                          <span className="font-mono font-bold">₹{order.total_price}</span>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Surge + Fee</span>
                          <span className="font-mono font-bold">₹{order.delivery_fee + order.surge_fee}</span>
                        </div>
                        <div className="flex justify-between items-baseline pt-1 border-t border-slate-200">
                          <span className="text-[9px] font-bold text-slate-400">Final Invoiced</span>
                          <span className="text-xs font-black text-slate-900 font-mono">₹{order.final_amount}</span>
                        </div>
                      </div>
                    </div>

                    {/* Operational Footer Actions */}
                    <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-4">
                      <span className={`text-[10px] font-black font-mono tracking-widest ${order.payment_status.toUpperCase() === "PAID" ? "text-emerald-600" : "text-amber-500"}`}>
                        PAY_{order.payment_status}
                      </span>

                      <div className="flex items-center gap-1.5 opacity-95 md:opacity-90 group-hover:opacity-100 transition">
                        <button
                          onClick={() => openLiveBackendInspector(order)}
                          className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-900 rounded-lg transition border border-slate-200"
                          title="View Parameters"
                        >
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => openEditModal(order)}
                          className="p-1.5 hover:bg-slate-100 text-indigo-500 hover:text-indigo-700 rounded-lg transition border border-slate-200"
                          title="Edit Row"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          className="p-1.5 hover:bg-rose-50 text-rose-500 hover:text-rose-700 rounded-lg transition border border-rose-100"
                          title="Delete Row"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </section>

      </div>

      {/* ==========================================
          DYNAMIC ADD / UPDATE MODAL
         ========================================== */}
      {displayUpsertModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-2xl border border-slate-200 shadow-xl flex flex-col overflow-hidden max-h-[90vh]">
            
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-slate-900 rounded text-white">
                  <Terminal className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide truncate max-w-[250px]">
                  {isEditing ? `Update State: ${upsertForm.id}` : "Add New Order Transaction"}
                </h4>
              </div>
              <button onClick={() => setDisplayUpsertModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={isEditing ? handleUpdateOrder : handleAddOrder} className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs scrollbar-none">
              
              {/* Box A: IDs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Order UUID</label>
                  <input 
                    type="text" 
                    value={upsertForm.id || ""} 
                    disabled={isEditing} 
                    onChange={e => setUpsertForm(prev => ({...prev, id: e.target.value}))}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg focus:outline-none font-mono disabled:opacity-50"
                    placeholder="Auto-Generated UUID"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Payment ID</label>
                  <input 
                    type="text" 
                    value={upsertForm.payment_id || ""} 
                    onChange={e => setUpsertForm(prev => ({...prev, payment_id: e.target.value}))}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg focus:outline-none font-mono"
                    placeholder="PAY-HASH-KEY"
                  />
                </div>
              </div>

              {/* Box B: Pricing parameters */}
              <div className="bg-slate-50/50 border border-slate-200/60 p-3 sm:p-4 rounded-xl space-y-3">
                <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-wider">Financial Breakdown Matrix</span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 mb-0.5">Base Price</label>
                    <input 
                      type="number" 
                      value={upsertForm.total_price ?? ""} 
                      onChange={e => setUpsertForm(prev => ({...prev, total_price: Number(e.target.value)}))}
                      className="w-full bg-white border border-slate-200 p-2 rounded-lg font-mono text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 mb-0.5">Delivery Fee</label>
                    <input 
                      type="number" 
                      value={upsertForm.delivery_fee ?? ""} 
                      onChange={e => setUpsertForm(prev => ({...prev, delivery_fee: Number(e.target.value)}))}
                      className="w-full bg-white border border-slate-200 p-2 rounded-lg font-mono text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 mb-0.5">Surge</label>
                    <input 
                      type="number" 
                      value={upsertForm.surge_fee ?? ""} 
                      onChange={e => setUpsertForm(prev => ({...prev, surge_fee: Number(e.target.value)}))}
                      className="w-full bg-white border border-slate-200 p-2 rounded-lg font-mono text-center"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 mb-0.5">Tax Allocation</label>
                    <input 
                      type="number" 
                      value={upsertForm.tax_amount ?? ""} 
                      onChange={e => setUpsertForm(prev => ({...prev, tax_amount: Number(e.target.value)}))}
                      className="w-full bg-white border border-slate-200 p-2 rounded-lg font-mono text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 mb-0.5">Discount</label>
                    <input 
                      type="number" 
                      value={upsertForm.discount_amount ?? ""} 
                      onChange={e => setUpsertForm(prev => ({...prev, discount_amount: Number(e.target.value)}))}
                      className="w-full bg-white border border-slate-200 p-2 rounded-lg font-mono text-center text-emerald-600"
                    />
                  </div>
                </div>
              </div>

              {/* Box C: Shipping snapshot */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Shipping Destination Node</label>
                <input 
                  type="text" 
                  required
                  value={upsertForm.address_snapshot || ""} 
                  onChange={e => setUpsertForm(prev => ({...prev, address_snapshot: e.target.value}))}
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg focus:outline-none"
                  placeholder="Visakhapatnam, AP"
                />
              </div>

              {/* Box D: State selectors */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Status</label>
                  <select 
                    value={upsertForm.status || "PLACED"} 
                    onChange={e => setUpsertForm(prev => ({...prev, status: e.target.value}))}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg focus:outline-none font-bold"
                  >
                    <option value="PLACED">Placed</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="PREPARING">Preparing</option>
                    <option value="OUT_FOR_DELIVERY">Out For Delivery</option>
                    <option value="DELIVERED">Delivered</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Payment Escrow</label>
                  <select 
                    value={upsertForm.payment_status || "PENDING"} 
                    onChange={e => setUpsertForm(prev => ({...prev, payment_status: e.target.value}))}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg focus:outline-none font-bold"
                  >
                    <option value="PENDING">Pending</option>
                    <option value="PAID">Paid</option>
                  </select>
                </div>
              </div>

              {/* Box E: Secure OTP */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">OTP (4 Digit)</label>
                  <input 
                    type="number" 
                    value={upsertForm.otp ?? ""} 
                    onChange={e => setUpsertForm(prev => ({...prev, otp: Number(e.target.value)}))}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Rider Node ID</label>
                  <input 
                    type="text" 
                    value={upsertForm.rider_id || ""} 
                    onChange={e => setUpsertForm(prev => ({...prev, rider_id: e.target.value || null}))}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg focus:outline-none"
                    placeholder="Null (Unallocated)"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => setDisplayUpsertModal(false)} 
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-500 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl"
                >
                  {isEditing ? "Save" : "Dispatch"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ==========================================
          AUDIT INSPECTOR OVERLAY
         ========================================== */}
      {displayInspector && focusedOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/30 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white w-full max-w-xl rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden max-h-[90vh]">
            
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-white rounded-lg text-rose-500 border border-slate-200 shadow-2xs">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase">Active Row Auditor</h4>
                  <p className="text-[9px] text-slate-400 font-mono tracking-tight">Active sync session</p>
                </div>
              </div>
              <button
                onClick={() => { setFocusedOrder(null); setDisplayInspector(false); }}
                className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-xl transition text-xs font-bold"
              >
                Close Trace
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-5 font-mono text-[11px] text-slate-600 scrollbar-none">
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                <div className="flex justify-between items-center text-[8px] font-sans font-black uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-2 mb-2">
                  <span>Cryptographic Relational Shard</span>
                  <span>Extracted Strings</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                  <span className="text-slate-400 shrink-0">ORDER_UUID:</span>
                  <span className="text-slate-800 font-bold select-all break-all sm:text-right">{focusedOrder.id}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                  <span className="text-slate-400 shrink-0">USER_RELATIONAL_ID:</span>
                  <span className="text-slate-800 font-bold select-all break-all sm:text-right">{focusedOrder.user_id}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                  <span className="text-slate-400 shrink-0">STORE_RELATIONAL_ID:</span>
                  <span className="text-slate-800 font-bold select-all break-all sm:text-right">{focusedOrder.store_id}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                  <span className="text-slate-400 shrink-0">RIDER_ALLOCATION:</span>
                  <span className={`font-bold sm:text-right ${focusedOrder.rider_id ? "text-slate-800 select-all break-all" : "text-amber-600 font-sans font-black text-[10px]"}`}>
                    {focusedOrder.rider_id || "NULL (UNALLOCATED NODE)"}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="font-sans font-black text-slate-800 text-xs tracking-wider uppercase flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-slate-400" /> Relational Matrix
                </h5>
                <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <table className="w-full text-left border-collapse font-sans text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-400 text-[9px] font-black uppercase border-b border-slate-200">
                        <th className="p-3">Data Identifier</th>
                        <th className="p-3 text-right">Value (INR)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700 font-mono text-[11px]">
                      <tr>
                        <td className="p-3 font-sans text-xs text-slate-500">total_price</td>
                        <td className="p-3 text-right font-bold text-slate-800">₹{Number(focusedOrder.total_price).toFixed(2)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-sans text-xs text-slate-500">delivery_fee</td>
                        <td className="p-3 text-right">₹{Number(focusedOrder.delivery_fee).toFixed(2)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-sans text-xs text-slate-500">surge_fee</td>
                        <td className="p-3 text-right font-bold text-amber-600">₹{Number(focusedOrder.surge_fee).toFixed(2)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-sans text-xs text-slate-500">tax_amount</td>
                        <td className="p-3 text-right">₹{Number(focusedOrder.tax_amount).toFixed(2)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-sans text-xs text-emerald-600">discount_amount</td>
                        <td className="p-3 text-right font-bold text-emerald-600">-₹{Number(focusedOrder.discount_amount).toFixed(2)}</td>
                      </tr>
                      <tr className="bg-slate-50 font-sans font-black text-sm text-slate-800">
                        <td className="p-3.5 text-xs uppercase tracking-wider text-slate-400">final_amount (Calculated)</td>
                        <td className="p-3.5 text-right text-rose-600 font-mono text-base">₹{Number(focusedOrder.final_amount).toFixed(2)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">payment_id & status</span>
                  <div className="mt-1 flex flex-col">
                    <span className="text-xs font-mono font-bold text-slate-800 tracking-tight select-all break-all">{focusedOrder.payment_id}</span>
                    <span className={`text-[10px] font-black uppercase font-mono mt-0.5 ${focusedOrder.payment_status.toUpperCase() === "PAID" ? "text-emerald-600" : "text-amber-600"}`}>
                      {focusedOrder.payment_status}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">OTP Secure Handshake</span>
                  <div className="mt-1 flex flex-col">
                    <span className="text-base font-mono font-black tracking-widest text-rose-600">{focusedOrder.otp}</span>
                    <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Required for Handshake</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 font-sans">
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">address_snapshot Column String</span>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-bold text-xs select-all">
                  {focusedOrder.address_snapshot}
                </div>
              </div>

            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[10px] font-mono text-slate-400 px-4">
              <span>Timestamp Trace:</span>
              <span className="text-slate-600 font-bold truncate ml-2">{focusedOrder.created_at}</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}