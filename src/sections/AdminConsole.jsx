import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  ChevronRight, 
  ToggleLeft, 
  ToggleRight, 
  Save, 
  LogOut, 
  Lock, 
  RefreshCw,
  Database,
  Grid
} from 'lucide-react';
import { getAnalytics, toggleItemAvailability, updateItemPrice, isLiveMode, getMenuItems } from '../firebase';

export default function AdminConsole() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('overview'); // overview, inventory
  const [analytics, setAnalytics] = useState({
    orders: [],
    metrics: { totalOrders: 0, totalRevenue: 0, avgOrderValue: 0 },
    popularity: []
  });
  const [menuItems, setMenuItems] = useState([]);
  const [editablePrices, setEditablePrices] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Authenticate manager
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoading(true);

    setTimeout(() => {
      // Admin authentication
      // Default local password: admin@biryanihub.com / password123
      if (email === 'admin@biryanihub.com' && password === 'password123') {
        setIsAuthenticated(true);
        setLoginError('');
      } else {
        setLoginError('Invalid username or password. Use: admin@biryanihub.com / password123');
      }
      setIsLoading(false);
    }, 800);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  // Subscribe to analytics and menu updates
  useEffect(() => {
    if (!isAuthenticated) return;

    const unsubscribeAnalytics = getAnalytics((data) => {
      setAnalytics(data);
    });

    const unsubscribeMenu = getMenuItems((items) => {
      setMenuItems(items);
      // Initialize prices inputs map
      const pricesMap = {};
      items.forEach(item => {
        pricesMap[item.id] = item.price;
      });
      setEditablePrices(pricesMap);
    });

    return () => {
      unsubscribeAnalytics();
      unsubscribeMenu();
    };
  }, [isAuthenticated]);

  // Handle toggles
  const handleToggle = async (itemId, currentStatus) => {
    await toggleItemAvailability(itemId, !currentStatus);
  };

  // Handle price save
  const handlePriceSave = async (itemId) => {
    const newPrice = editablePrices[itemId];
    await updateItemPrice(itemId, newPrice);
  };

  // Group menu by category
  const categories = [...new Set(menuItems.map(item => item.category))];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A0A08] flex items-center justify-center px-4 selection:bg-[#D4AF37] selection:text-[#0A0A08]">
        {/* Background Decorative glow */}
        <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md glass-card p-8 rounded-3xl border border-white/5 shadow-3xl text-center relative z-10"
        >
          <div className="flex flex-col items-center mb-8">
            <a href="#" className="flex flex-col group mb-6">
              <span className="text-2xl font-serif text-[#F9F8F6] tracking-[0.15em] font-semibold">
                BIRYANI HUB
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] -mt-1 font-sans">
                admin console
              </span>
            </a>
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/5 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
              <Lock className="w-5.5 h-5.5" />
            </div>
            <h2 className="text-xl font-serif text-[#F9F8F6] tracking-wide mt-4">
              Authorized Access Only
            </h2>
            <p className="text-xs text-[#E6DFD5]/50 mt-1 font-sans font-light">
              Enter your credentials to manage restaurant operations.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5 text-left">
            <div>
              <label className="text-xs text-[#E6DFD5]/60 uppercase tracking-widest font-sans font-semibold block mb-2">
                Manager Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@biryanihub.com"
                required
                className="w-full bg-white/[0.02] border border-white/5 focus:border-[#D4AF37]/50 rounded-xl px-4 py-3 text-sm text-[#F9F8F6] font-sans outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-xs text-[#E6DFD5]/60 uppercase tracking-widest font-sans font-semibold block mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-white/[0.02] border border-white/5 focus:border-[#D4AF37]/50 rounded-xl px-4 py-3 text-sm text-[#F9F8F6] font-sans outline-none transition-colors"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-500 font-sans tracking-wide">
                ⚠️ {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gold-gradient text-[#0A0A08] py-3.5 rounded-xl font-bold font-sans text-xs tracking-widest uppercase hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Logging in...</span>
                </>
              ) : (
                <span>Access Console</span>
              )}
            </button>
          </form>

          <div className="mt-8 text-[10px] text-[#E6DFD5]/30 font-sans">
            <a href="#" className="hover:underline">Return to Customer Site</a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A08] text-[#E6DFD5] flex flex-col lg:flex-row selection:bg-[#D4AF37] selection:text-[#0A0A08]">
      
      {/* 1. Sidebar */}
      <aside className="w-full lg:w-72 bg-[#121210]/60 backdrop-blur-md border-b lg:border-b-0 lg:border-r border-white/5 p-6 flex flex-col justify-between flex-shrink-0">
        <div>
          {/* Logo */}
          <div className="flex flex-col mb-10 text-left">
            <span className="text-lg font-serif text-[#F9F8F6] tracking-[0.15em] font-semibold">
              BIRYANI HUB
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37] -mt-1 font-sans">
              Operations Control
            </span>
          </div>

          {/* Database Mode indicator */}
          <div className="flex items-center space-x-2 bg-white/[0.02] border border-white/5 px-3.5 py-2.5 rounded-xl mb-8">
            <Database className="w-4 h-4 text-[#D4AF37]" />
            <div className="text-left">
              <h4 className="text-[10px] uppercase tracking-wider font-semibold text-[#D4AF37]">
                {isLiveMode() ? "Live Production" : "Local Demo Mode"}
              </h4>
              <p className="text-[8px] text-white/30 font-sans">
                {isLiveMode() ? "Syncing to Firebase Firestore" : "Data saved in local browser"}
              </p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="space-y-2.5">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 ${
                activeTab === 'overview'
                  ? 'bg-gold-gradient text-[#0A0A08] shadow-md'
                  : 'text-[#E6DFD5]/60 hover:text-[#E6DFD5] hover:bg-white/[0.02]'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Overview & Analytics</span>
            </button>
            
            <button
              onClick={() => setActiveTab('inventory')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 ${
                activeTab === 'inventory'
                  ? 'bg-gold-gradient text-[#0A0A08] shadow-md'
                  : 'text-[#E6DFD5]/60 hover:text-[#E6DFD5] hover:bg-white/[0.02]'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Menu Inventory</span>
            </button>
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-8 flex items-center justify-center space-x-2 text-xs uppercase tracking-widest text-[#E6DFD5]/40 hover:text-red-400 transition-colors py-3 border border-dashed border-white/5 hover:border-red-400/20 rounded-xl"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Exit Console</span>
        </button>
      </aside>

      {/* 2. Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        
        {/* Tab content 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6 text-left">
              <div>
                <h1 className="text-2xl font-serif text-[#F9F8F6]">Overview & Real-time Metrics</h1>
                <p className="text-xs text-[#E6DFD5]/50 mt-1">Live transaction telemetry and visitor analytics.</p>
              </div>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-6 rounded-2xl border border-white/5 flex items-center justify-between text-left">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sans">Total Orders logged</span>
                  <h2 className="text-3xl font-serif font-bold text-[#F9F8F6] mt-1.5">{analytics.metrics.totalOrders}</h2>
                </div>
                <div className="p-3.5 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-2xl text-[#D4AF37]">
                  <ShoppingBag className="w-6 h-6" />
                </div>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-white/5 flex items-center justify-between text-left">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sans">Estimated Revenue</span>
                  <h2 className="text-3xl font-serif font-bold text-[#D4AF37] mt-1.5">₹{analytics.metrics.totalRevenue.toLocaleString()}</h2>
                </div>
                <div className="p-3.5 bg-green-500/5 border border-green-500/20 rounded-2xl text-green-500">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-white/5 flex items-center justify-between text-left">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-semibold font-sans">Avg. Order Value (AOV)</span>
                  <h2 className="text-3xl font-serif font-bold text-[#F9F8F6] mt-1.5">₹{Math.round(analytics.metrics.avgOrderValue)}</h2>
                </div>
                <div className="p-3.5 bg-blue-500/5 border border-blue-500/20 rounded-2xl text-blue-500">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Sub-layout split: SVG Analytics Graph & Popular dishes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Sales Telemetry SVG Line Chart */}
              <div className="lg:col-span-8 glass-card p-6 rounded-2xl border border-white/5 text-left">
                <h3 className="text-lg font-serif text-[#F9F8F6] mb-6">Recent Sales Frequency</h3>
                
                {analytics.orders.length === 0 ? (
                  <div className="h-56 flex flex-col items-center justify-center text-white/20 font-sans text-xs">
                    <span>No order telemetry logged yet. Click WhatsApp Order on storefront.</span>
                  </div>
                ) : (
                  <div className="relative w-full h-56 flex items-end">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.25"/>
                          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.00"/>
                        </linearGradient>
                      </defs>
                      {/* Area under line */}
                      <path 
                        d={`M 0 100 
                          ${analytics.orders.slice(0, 10).reverse().map((o, idx) => 
                            `L ${idx * 11} ${100 - Math.min((o.totalAmount / 900) * 80, 80)}`
                          ).join(' ')} 
                          L 100 100 Z`}
                        fill="url(#chartGlow)"
                      />
                      {/* Line */}
                      <path 
                        d={analytics.orders.slice(0, 10).reverse().map((o, idx) => 
                          `${idx === 0 ? 'M' : 'L'} ${idx * 11} ${100 - Math.min((o.totalAmount / 900) * 80, 80)}`
                        ).join(' ')}
                        fill="none" 
                        stroke="#D4AF37" 
                        strokeWidth="1.5"
                      />
                    </svg>
                    <div className="absolute inset-x-0 bottom-0 flex justify-between text-[8px] text-white/30 uppercase tracking-widest font-semibold font-sans mt-2">
                      <span>Oldest Log</span>
                      <span>Orders Timeline (Right = Latest)</span>
                      <span>Most Recent</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Popular items list */}
              <div className="lg:col-span-4 glass-card p-6 rounded-2xl border border-white/5 text-left flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif text-[#F9F8F6] mb-5">Top Sellers</h3>
                  {analytics.popularity.length === 0 ? (
                    <p className="text-xs text-[#E6DFD5]/40 mt-10 text-center font-sans">Popularity data empty.</p>
                  ) : (
                    <div className="space-y-4">
                      {analytics.popularity.map((dish, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2.5">
                            <span className="text-xs font-bold font-sans text-[#D4AF37]">{i + 1}</span>
                            <span className="text-xs text-[#F9F8F6] font-sans font-light max-w-[160px] truncate">{dish.name}</span>
                          </div>
                          <span className="text-xs font-semibold bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded-full font-sans text-white/70">
                            {dish.count} sold
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-[10px] text-white/20 font-sans pt-4 border-t border-white/5 mt-4">
                  *Popularity calculated from total item logs.
                </div>
              </div>
            </div>

            {/* Recent orders ledger */}
            <div className="glass-card rounded-2xl border border-white/5 overflow-hidden text-left">
              <div className="p-6 border-b border-white/5">
                <h3 className="text-lg font-serif text-[#F9F8F6]">Recent Order Ledger</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-xs">
                  <thead className="bg-white/[0.01] border-b border-white/5 text-[9px] uppercase tracking-wider text-white/40 font-bold">
                    <tr>
                      <th className="py-4 px-6">Timestamp</th>
                      <th className="py-4 px-6">Order ID</th>
                      <th className="py-4 px-6">Dishes Ordered</th>
                      <th className="py-4 px-6 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-light text-[#E6DFD5]/80">
                    {analytics.orders.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="py-8 text-center text-white/25">No transactional ledger data found.</td>
                      </tr>
                    ) : (
                      analytics.orders.slice(0, 15).map((order) => (
                        <tr key={order.id} className="hover:bg-white/[0.01] transition-colors">
                          <td className="py-4 px-6 font-normal whitespace-nowrap">
                            {new Date(order.timestamp).toLocaleString()}
                          </td>
                          <td className="py-4 px-6 font-mono text-[10px] tracking-wider text-white/60">
                            #{order.id.slice(0, 8)}
                          </td>
                          <td className="py-4 px-6">
                            {Array.isArray(order.items) 
                              ? order.items.map(i => `${i.name} (x${i.quantity})`).join(', ') 
                              : "Items details missing"
                            }
                          </td>
                          <td className="py-4 px-6 text-right font-semibold text-[#D4AF37] whitespace-nowrap">
                            ₹{order.totalAmount}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab content 2: Inventory */}
        {activeTab === 'inventory' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6 text-left">
              <div>
                <h1 className="text-2xl font-serif text-[#F9F8F6]">Menu Inventory Control</h1>
                <p className="text-xs text-[#E6DFD5]/50 mt-1">Manage dish availability in real-time and edit menu pricing.</p>
              </div>
            </div>

            {/* Categorized List */}
            <div className="space-y-12">
              {categories.map((category) => (
                <div key={category} className="space-y-4">
                  {/* Category Header */}
                  <h2 className="text-xl font-serif text-[#D4AF37] border-b border-[#D4AF37]/10 pb-2 text-left">
                    {category}
                  </h2>

                  {/* Items Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {menuItems
                      .filter(item => item.category === category)
                      .map((item) => (
                        <div 
                          key={item.id} 
                          className="glass-card p-5 rounded-2xl border border-white/5 flex items-stretch gap-4 text-left relative overflow-hidden transition-all duration-300"
                        >
                          {/* Image */}
                          <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-white/5">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>

                          {/* Controls */}
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h3 className="text-sm font-sans font-semibold text-[#F9F8F6] tracking-wide max-w-[200px] truncate">
                                {item.name}
                              </h3>
                              <p className="text-[10px] text-[#E6DFD5]/40 font-sans mt-0.5 line-clamp-1">
                                {item.description}
                              </p>
                            </div>

                            {/* Forms Controls */}
                            <div className="flex items-center justify-between mt-3 gap-2">
                              {/* Price Edit */}
                              <div className="flex items-center space-x-1.5">
                                <span className="text-xs text-white/30 font-sans">₹</span>
                                <input
                                  type="number"
                                  value={editablePrices[item.id] !== undefined ? editablePrices[item.id] : item.price}
                                  onChange={(e) => setEditablePrices({
                                    ...editablePrices,
                                    [item.id]: e.target.value
                                  })}
                                  className="w-16 bg-white/[0.02] border border-white/5 focus:border-[#D4AF37]/50 rounded-lg px-2 py-1 text-xs text-[#F9F8F6] outline-none font-sans"
                                />
                                {editablePrices[item.id] !== item.price && (
                                  <button
                                    onClick={() => handlePriceSave(item.id)}
                                    className="p-1.5 bg-[#D4AF37]/10 hover:bg-[#D4AF37] border border-[#D4AF37]/20 text-[#D4AF37] hover:text-[#0A0A08] rounded-lg transition-colors cursor-pointer"
                                    title="Save Price"
                                  >
                                    <Save className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>

                              {/* Availability Toggle */}
                              <button
                                onClick={() => handleToggle(item.id, item.isAvailable)}
                                className="flex items-center space-x-1.5 text-xs font-sans tracking-wide cursor-pointer transition-colors outline-none"
                              >
                                {item.isAvailable ? (
                                  <>
                                    <span className="text-[#D4AF37] font-semibold">Active</span>
                                    <ToggleRight className="w-6 h-6 text-[#D4AF37]" />
                                  </>
                                ) : (
                                  <>
                                    <span className="text-white/20">Inactive</span>
                                    <ToggleLeft className="w-6 h-6 text-white/10" />
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
