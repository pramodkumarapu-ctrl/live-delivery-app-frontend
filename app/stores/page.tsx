
"use client";

import { useEffect, useState, useMemo } from "react";

import { Store } from "../types/store";
import { Search, MapPin, Star, Clock, Filter, RefreshCw, X, ArrowUpRight, Phone, Info } from "lucide-react";
import { StoreService } from "../services/store.service";

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Real-time UI States
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "open">("all");
  const [sortByRating, setSortByRating] = useState(false);
  
  // Selected Store for Dynamic Details Panel
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);

  useEffect(() => {
    getStores();
  }, []);

  async function getStores() {
    setLoading(true);
    setError(null);
    try {
      const data = await StoreService.getAllStores();
      setStores(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch stores. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  // Dynamic Image Generator based on Store Type / Name
  const getStoreImage = (type: string, name: string) => {
    const query = encodeURIComponent(`${type} ${name}`);
    return `https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80&sig=${query}`; 
    // Note: In production, you can replace the fallback ID with standard category maps
  };

  // Dynamic Google Maps Redirection
  const openInGoogleMaps = (lat: number, lng: number, storeName: string) => {
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}(${encodeURIComponent(storeName)})`;
    window.open(mapUrl, "_blank");
  };

  // Real-time Filter & Search Logic
  const filteredStores = useMemo(() => {
    let result = [...stores];

    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (store) =>
          store.name.toLowerCase().includes(query) ||
          store.location.toLowerCase().includes(query) ||
          store.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    if (statusFilter === "open") {
      result = result.filter((store) => store.is_open);
    }

    if (sortByRating) {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [stores, searchQuery, statusFilter, sortByRating]);

  if (loading) {
    return (
      <div className="h-screen flex flex-col justify-center items-center bg-gray-50 gap-4">
        <RefreshCw className="w-10 h-10 text-orange-500 animate-spin" />
        <p className="text-gray-500 font-medium animate-pulse">Loading nearby stores...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex flex-col justify-center items-center bg-gray-50 p-4 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md border border-gray-100">
          <p className="text-red-500 font-semibold mb-4">{error}</p>
          <button 
            onClick={getStores}
            className="bg-orange-500 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-orange-600 transition shadow-md"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/60 pb-16 relative flex flex-col">
      
      {/* Sticky Header with Swiggy/Zomato style Filters */}
      <div className="bg-white border-b sticky top-0 z-30 shadow-sm backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black tracking-tight text-gray-900 flex items-center gap-2">
                <span className="w-3 h-3 bg-orange-500 rounded-full animate-ping" />
                Live Discovery
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">Real-time stores operating in your area</p>
            </div>

            <div className="flex gap-3 text-xs font-semibold">
              <span className="bg-orange-50 text-orange-700 px-3 py-1.5 rounded-lg border border-orange-100">
                Total Stores: {stores.length}
              </span>
              <span className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg border border-emerald-100">
                Active Now: {stores.filter(s => s.is_open).length}
              </span>
            </div>
          </div>

          {/* Search Bar & Filter Pills */}
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search restaurants, cuisines, groceries or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
              <button
                onClick={() => setStatusFilter(statusFilter === "all" ? "open" : "all")}
                className={`flex items-center gap-1.5 px-4 py-3 rounded-xl border text-xs font-bold transition whitespace-nowrap ${
                  statusFilter === "open"
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                }`}
              >
                <Clock className="w-4 h-4" />
                Open Now
              </button>

              <button
                onClick={() => setSortByRating(!sortByRating)}
                className={`flex items-center gap-1.5 px-4 py-3 rounded-xl border text-xs font-bold transition whitespace-nowrap ${
                  sortByRating
                    ? "bg-amber-500 text-white border-amber-500 shadow-md"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                }`}
              >
                <Star className="w-4 h-4 fill-current" />
                Top Rated
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout Area */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full flex-1">
        {filteredStores.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 max-w-xl mx-auto mt-10">
            <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-lg font-bold text-gray-700">No matching stores found</p>
            <p className="text-gray-400 text-sm mt-1">Try resetting your search query or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                onClick={() => setSelectedStore(store)}
                className="group relative rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
              >
                {/* Dynamic Image Container */}
                <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
                  <img 
                    src={getStoreImage(store.type, store.name)} 
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Absolute Badge */}
                  <span className="absolute top-3 left-3 text-xs font-bold bg-white/90 backdrop-blur-sm text-gray-800 px-2.5 py-1 rounded-lg shadow-sm">
                    {store.type}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <h2 className="text-lg font-bold text-white tracking-tight drop-shadow-sm line-clamp-1">
                      {store.name}
                    </h2>
                    {store.is_open ? (
                      <span className="bg-emerald-500 text-white px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider shadow-sm">
                        Open
                      </span>
                    ) : (
                      <span className="bg-rose-500 text-white px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider">
                        Closed
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="flex items-center gap-1 bg-emerald-600 text-white px-1.5 py-0.5 rounded text-xs font-bold">
                        <span>{store.rating.toFixed(1)}</span>
                        <Star className="w-3 h-3 fill-current" />
                      </div>
                      <span className="text-xs text-gray-400 font-medium">• 25-30 mins</span>
                    </div>

                    <div className="flex items-start gap-1 text-xs text-gray-500">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{store.location}</span>
                    </div>
                  </div>

                  {/* Tags Footer */}
                  <div className="flex flex-wrap gap-1 mt-4 pt-3 border-t border-gray-50">
                    {store.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="bg-gray-100 text-gray-500 text-[10px] font-semibold px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Real-time Dynamic Drawer / Modal Side-Panel */}
      {selectedStore && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm transition-opacity">
          <div 
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in overflow-y-auto"
            style={{ animation: 'slideIn 0.3s ease-out forwards' }}
          >
            {/* Header image inside drawer */}
            <div className="relative h-56 w-full bg-gray-200">
              <img 
                src={getStoreImage(selectedStore.type, selectedStore.name)} 
                alt={selectedStore.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
              
              <button 
                onClick={() => setSelectedStore(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-bold uppercase tracking-widest bg-orange-500 px-2 py-0.5 rounded-md">
                  {selectedStore.type}
                </span>
                <h2 className="text-2xl font-black mt-1 drop-shadow-md">{selectedStore.name}</h2>
              </div>
            </div>

            {/* Detailed Info Sheet */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                {/* Stats row */}
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Rating</p>
                    <div className="flex items-center gap-1 mt-1 text-gray-900 font-bold text-lg">
                      <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                      {selectedStore.rating.toFixed(1)} / 5.0
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Status</p>
                    <div className="mt-1">
                      {selectedStore.is_open ? (
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1 rounded-full">
                          OPERATIONAL NOW
                        </span>
                      ) : (
                        <span className="bg-rose-100 text-rose-800 text-xs font-black px-3 py-1 rounded-full">
                          CLOSED TEMPORARILY
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Location Details */}
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400 uppercase font-bold tracking-wider flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Full Address
                  </label>
                  <p className="text-gray-700 text-sm font-medium leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
                    {selectedStore.location}
                  </p>
                </div>

                {/* Coordinates */}
                <div className="grid grid-cols-2 gap-3 bg-gray-50/50 p-3 rounded-xl text-xs font-mono text-gray-500 border border-gray-100">
                  <div>Latitude: <span className="text-gray-800 font-semibold">{selectedStore.lat}</span></div>
                  <div>Longitude: <span className="text-gray-800 font-semibold">{selectedStore.lng}</span></div>
                </div>

                {/* Feature Tags */}
                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold tracking-wider block mb-2">Available Offerings</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedStore.tags.map((tag) => (
                      <span key={tag} className="bg-orange-50 text-orange-700 font-medium text-xs px-3 py-1 rounded-lg border border-orange-100/50">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Section */}
              <div className="space-y-2 pt-4 border-t">
                <button 
                  onClick={() => openInGoogleMaps(selectedStore.lat, selectedStore.lng, selectedStore.name)}
                  className="w-full bg-gray-900 text-white py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition shadow-lg"
                >
                  <MapPin className="w-4 h-4 text-orange-400" />
                  Navigate via Google Maps
                  <ArrowUpRight className="w-4 h-4 ml-1 opacity-60" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Embedded CSS for smooth drawer animation */}
      <style jsx global>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </main>
  );
}