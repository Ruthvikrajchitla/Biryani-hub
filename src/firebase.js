import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  onSnapshot, 
  updateDoc, 
  addDoc, 
  setDoc,
  getDocs,
  serverTimestamp,
  query,
  orderBy
} from 'firebase/firestore';

// Default menu items to seed the database
const DEFAULT_MENU_ITEMS = [
  // Signature Biryanis
  {
    id: "nizami-chicken-dum-biryani",
    name: "Nizami Chicken Dum Biryani",
    price: 290,
    category: "Signature Biryanis",
    description: "Classic Hyderabadi cooking style. Aged Basmati rice and tender chicken marinated in spices, slow-steamed over charcoal.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800",
    badge: "Bestseller",
    spicy: 2,
    isAvailable: true
  },
  {
    id: "zafrani-mutton-dum-biryani",
    name: "Zafrani Mutton Dum Biryani",
    price: 380,
    category: "Signature Biryanis",
    description: "Rich premium recipe with tender local mutton slow-cooked in pure Kashmiri saffron-infused steamed Basmati rice.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800",
    badge: "Chef Special",
    spicy: 2,
    isAvailable: true
  },
  {
    id: "paneer-tikka-dum-biryani",
    name: "Paneer Tikka Dum Biryani",
    price: 260,
    category: "Signature Biryanis",
    description: "Soft clay-oven grilled paneer cubes layered with aromatic spiced masala rice and caramelized onions.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
    badge: "Customer Favorite",
    spicy: 1,
    isAvailable: true
  },
  {
    id: "special-egg-dum-biryani",
    name: "Special Egg Dum Biryani",
    price: 220,
    category: "Signature Biryanis",
    description: "Spiced hard-boiled eggs layered with our signature slow-steamed basmati rice and fresh mint herbs.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800",
    badge: null,
    spicy: 1,
    isAvailable: true
  },
  // Chicken Specials
  {
    id: "mughlai-chicken-gravy",
    name: "Mughlai Chicken Gravy",
    price: 280,
    category: "Chicken Specials",
    description: "A rich, velvety chicken curry cooked in an onion-cashew paste base and garnished with fresh cream.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
    badge: "Most Ordered",
    spicy: 1,
    isAvailable: true
  },
  {
    id: "chicken-tikka-masala",
    name: "Chicken Tikka Masala",
    price: 290,
    category: "Chicken Specials",
    description: "Smoky tandoori chicken chunks tossed in a spiced, vibrant bell pepper tomato gravy.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
    badge: "Chef Special",
    spicy: 2,
    isAvailable: true
  },
  // Mutton Specials
  {
    id: "mutton-rogan-josh",
    name: "Mutton Rogan Josh",
    price: 390,
    category: "Mutton Specials",
    description: "A traditional Kashmiri mutton curry cooked in aromatics, fennel seed powder, and red chilies.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800",
    badge: "Customer Favorite",
    spicy: 2,
    isAvailable: true
  },
  {
    id: "handi-mutton-masala",
    name: "Handi Mutton Masala",
    price: 410,
    category: "Mutton Specials",
    description: "Tender goat mutton cooked in a heavy clay pot with fresh tomatoes, green chilies, and ground spices.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800",
    badge: "Most Ordered",
    spicy: 3,
    isAvailable: true
  },
  // Starters
  {
    id: "tandoori-chicken-platter",
    name: "Tandoori Chicken Platter",
    price: 360,
    category: "Starters",
    description: "Whole chicken marinated in yogurt and tandoori spices, cooked inside our traditional clay oven until charred.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
    badge: "Bestseller",
    spicy: 2,
    isAvailable: true
  },
  {
    id: "hariyali-chicken-kebab",
    name: "Hariyali Chicken Kebab",
    price: 260,
    category: "Starters",
    description: "Boneless chicken breast pieces marinated in coriander, mint, cream, and grilled to soft perfection.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
    badge: "Customer Favorite",
    spicy: 1,
    isAvailable: true
  },
  {
    id: "achari-paneer-tikka",
    name: "Achari Paneer Tikka",
    price: 240,
    category: "Starters",
    description: "Cottage cheese chunks flavored with pickling spices and mustard oil, grilled in tandoor.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
    badge: null,
    spicy: 1,
    isAvailable: true
  },
  // Family Packs
  {
    id: "royal-chicken-biryani-pack",
    name: "Royal Chicken Biryani Pack",
    price: 650,
    category: "Family Packs",
    description: "Serves 3-4. Includes heavy double portion of Nizami Chicken Biryani, 1 Starter, Gravy, and 2 desserts.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
    badge: "Bestseller",
    spicy: 2,
    isAvailable: true
  },
  {
    id: "nizami-mutton-feast-pack",
    name: "Nizami Mutton Feast Pack",
    price: 850,
    category: "Family Packs",
    description: "Serves 3-4. Heavy double portion of Zafrani Mutton Biryani, 1 Chicken Starter, Gravy, and Sweet.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800",
    badge: "Chef Special",
    spicy: 2,
    isAvailable: true
  },
  // Desserts
  {
    id: "elaneer-payasam",
    name: "Elaneer Payasam",
    price: 120,
    category: "Desserts",
    description: "A coastal delicacy of tender coconut pulp and milk sweetened with organic cardamom and condensed milk.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
    badge: "Bestseller",
    spicy: 0,
    isAvailable: true
  },
  {
    id: "double-ka-meetha",
    name: "Double Ka Meetha",
    price: 100,
    category: "Desserts",
    description: "Crispy fried bread slices soaked in saffron sugar syrup and cooked with thick milk reduction.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
    badge: "Chef Special",
    spicy: 0,
    isAvailable: true
  },
  // Beverages
  {
    id: "royal-saffron-lassi",
    name: "Royal Saffron Lassi",
    price: 90,
    category: "Beverages",
    description: "Thick hand-churned sweet yogurt beverage infused with genuine saffron threads and nuts.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
    badge: "Customer Favorite",
    spicy: 0,
    isAvailable: true
  },
  {
    id: "mint-lemon-cooler",
    name: "Mint Lemon Cooler",
    price: 70,
    category: "Beverages",
    description: "Refreshing cold cooler with freshly squeezed lemon juice, mint sprigs, and soda to digest spices.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800",
    badge: null,
    spicy: 0,
    isAvailable: true
  }
];

// Firebase Credentials Check
const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;
const PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID;

const isFirebaseConfigured = !!(API_KEY && API_KEY !== 'undefined' && PROJECT_ID);

let db = null;
let liveMode = false;

if (isFirebaseConfigured) {
  try {
    const firebaseConfig = {
      apiKey: API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || `${PROJECT_ID}.firebaseapp.com`,
      projectId: PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || `${PROJECT_ID}.appspot.com`,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID
    };
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    liveMode = true;
    console.log("🔥 Firebase initialized successfully. Running in Live Production Mode.");

    // Auto-seed database collections if they are empty
    const seedDatabase = async () => {
      try {
        const menuRef = collection(db, 'menu');
        const menuSnap = await getDocs(menuRef);
        if (menuSnap.empty) {
          console.log("Seeding Firestore with default menu items...");
          for (const item of DEFAULT_MENU_ITEMS) {
            await setDoc(doc(db, 'menu', item.id), item);
          }
        }
        
        const ordersRef = collection(db, 'orders');
        const ordersSnap = await getDocs(ordersRef);
        if (ordersSnap.empty) {
          console.log("Seeding Firestore with default mock orders...");
          const mockOrders = [
            {
              items: [
                { name: "Nizami Chicken Dum Biryani", price: 290, quantity: 2, category: "Signature Biryanis" },
                { name: "Royal Saffron Lassi", price: 90, quantity: 2, category: "Beverages" }
              ],
              totalAmount: 760,
              status: "Completed",
              timestamp: new Date(Date.now() - 3 * 3600000) // 3 hours ago
            },
            {
              items: [
                { name: "Zafrani Mutton Dum Biryani", price: 380, quantity: 1, category: "Signature Biryanis" },
                { name: "Elaneer Payasam", price: 120, quantity: 1, category: "Desserts" }
              ],
              totalAmount: 500,
              status: "Completed",
              timestamp: new Date(Date.now() - 12 * 3600000) // 12 hours ago
            },
            {
              items: [
                { name: "Paneer Tikka Dum Biryani", price: 260, quantity: 1, category: "Signature Biryanis" },
                { name: "Mint Lemon Cooler", price: 70, quantity: 1, category: "Beverages" }
              ],
              totalAmount: 330,
              status: "Completed",
              timestamp: new Date(Date.now() - 24 * 3600000) // 1 day ago
            },
            {
              items: [
                { name: "Royal Chicken Biryani Pack", price: 650, quantity: 1, category: "Family Packs" }
              ],
              totalAmount: 650,
              status: "Completed",
              timestamp: new Date(Date.now() - 36 * 3600000) // 1.5 days ago
            },
            {
              items: [
                { name: "Nizami Mutton Feast Pack", price: 850, quantity: 1, category: "Family Packs" },
                { name: "Double Ka Meetha", price: 100, quantity: 2, category: "Desserts" }
              ],
              totalAmount: 1050,
              status: "Completed",
              timestamp: new Date(Date.now() - 48 * 3600000) // 2 days ago
            }
          ];
          for (const order of mockOrders) {
            await addDoc(ordersRef, order);
          }
        }
      } catch (err) {
        console.error("Error auto-seeding database:", err);
      }
    };
    seedDatabase();
  } catch (error) {
    console.error("Firebase init failed, falling back to Local Demo Mode:", error);
  }
} else {
  console.log("ℹ️ No Firebase credentials found. Running in Local Storage Demo Mode.");
}


// -------------------------------------------------------------
// LOCAL STORAGE MOCK ADAPTER (FALLBACK)
// -------------------------------------------------------------
const getLocalMenu = () => {
  const local = localStorage.getItem('biryani_hub_menu');
  if (!local) {
    localStorage.setItem('biryani_hub_menu', JSON.stringify(DEFAULT_MENU_ITEMS));
    return DEFAULT_MENU_ITEMS;
  }
  return JSON.parse(local);
};

const saveLocalMenu = (menu) => {
  localStorage.setItem('biryani_hub_menu', JSON.stringify(menu));
  window.dispatchEvent(new CustomEvent('biryaniMenuChanged'));
};

const getLocalOrders = () => {
  const local = localStorage.getItem('biryani_hub_orders');
  return local ? JSON.parse(local) : [];
};

const saveLocalOrders = (orders) => {
  localStorage.setItem('biryani_hub_orders', JSON.stringify(orders));
  window.dispatchEvent(new CustomEvent('biryaniOrdersChanged'));
};

// -------------------------------------------------------------
// DATABASE INTERFACE HELPERS
// -------------------------------------------------------------

export const isLiveMode = () => liveMode;

/**
 * Subscribes to real-time menu items
 */
export const getMenuItems = (callback) => {
  if (liveMode) {
    const menuRef = collection(db, 'menu');
    return onSnapshot(menuRef, async (snapshot) => {
      if (snapshot.empty) {
        // Seed initial data if Firebase menu is empty
        console.log("Seeding Firestore with default menu items...");
        for (const item of DEFAULT_MENU_ITEMS) {
          await setDoc(doc(db, 'menu', item.id), item);
        }
      } else {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(items);
      }
    });
  } else {
    // Local storage subscription using window custom events
    const handleUpdate = () => {
      callback(getLocalMenu());
    };
    window.addEventListener('biryaniMenuChanged', handleUpdate);
    // Trigger initial load
    callback(getLocalMenu());
    // Return unsubscribe function
    return () => window.removeEventListener('biryaniMenuChanged', handleUpdate);
  }
};

/**
 * Toggles availability of a menu item
 */
export const toggleItemAvailability = async (itemId, status) => {
  if (liveMode) {
    try {
      const itemRef = doc(db, 'menu', itemId);
      await updateDoc(itemRef, { isAvailable: status });
    } catch (e) {
      console.error("Error updating availability in Firestore:", e);
    }
  } else {
    const menu = getLocalMenu();
    const updated = menu.map(item => item.id === itemId ? { ...item, isAvailable: status } : item);
    saveLocalMenu(updated);
  }
};

/**
 * Updates the price of a menu item
 */
export const updateItemPrice = async (itemId, newPrice) => {
  const priceNum = parseFloat(newPrice);
  if (isNaN(priceNum)) return;

  if (liveMode) {
    try {
      const itemRef = doc(db, 'menu', itemId);
      await updateDoc(itemRef, { price: priceNum });
    } catch (e) {
      console.error("Error updating price in Firestore:", e);
    }
  } else {
    const menu = getLocalMenu();
    const updated = menu.map(item => item.id === itemId ? { ...item, price: priceNum } : item);
    saveLocalMenu(updated);
  }
};

/**
 * Logs a customer order
 */
export const logOrder = async (items, totalAmount) => {
  const orderRecord = {
    items: items.map(item => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      category: item.category
    })),
    totalAmount: parseFloat(totalAmount),
    status: 'Pending',
    timestamp: liveMode ? serverTimestamp() : new Date().toISOString()
  };

  if (liveMode) {
    try {
      const ordersRef = collection(db, 'orders');
      await addDoc(ordersRef, orderRecord);
      console.log("Order logged successfully in Firestore.");
    } catch (e) {
      console.error("Error saving order in Firestore:", e);
    }
  } else {
    const orders = getLocalOrders();
    const newOrder = { id: `order-${Date.now()}`, ...orderRecord };
    saveLocalOrders([newOrder, ...orders]);
    console.log("Order logged successfully in LocalStorage.");
  }
};

/**
 * Updates the status of an order (e.g. Pending, Completed, Cancelled)
 */
export const updateOrderStatus = async (orderId, newStatus) => {
  if (liveMode) {
    try {
      const orderRef = doc(db, 'orders', orderId);
      await updateDoc(orderRef, { status: newStatus });
      console.log(`Order ${orderId} status updated to ${newStatus} in Firestore.`);
    } catch (e) {
      console.error("Error updating order status in Firestore:", e);
    }
  } else {
    const orders = getLocalOrders();
    const updated = orders.map(order => order.id === orderId ? { ...order, status: newStatus } : order);
    saveLocalOrders(updated);
    console.log(`Order ${orderId} status updated to ${newStatus} in LocalStorage.`);
  }
};

/**
 * Subscribes to analytical stats & order histories
 */
export const getAnalytics = (callback) => {
  if (liveMode) {
    const ordersQuery = query(collection(db, 'orders'), orderBy('timestamp', 'desc'));
    return onSnapshot(ordersQuery, (snapshot) => {
      const orders = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp ? data.timestamp.toDate().toISOString() : new Date().toISOString()
        };
      });

      // Calculate aggregates (only completed orders count for business metrics)
      const completedOrders = orders.filter(o => o.status === 'Completed' || !o.status);
      const totalOrders = completedOrders.length;
      const totalRevenue = completedOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
      const avgOrderValue = totalOrders > 0 ? (totalRevenue / totalOrders) : 0;

      // Extract dish popularity counts
      const dishSales = {};
      completedOrders.forEach(order => {
        if (Array.isArray(order.items)) {
          order.items.forEach(item => {
            dishSales[item.name] = (dishSales[item.name] || 0) + (item.quantity || 1);
          });
        }
      });

      callback({
        orders,
        metrics: {
          totalOrders,
          totalRevenue,
          avgOrderValue
        },
        popularity: Object.entries(dishSales)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5)
      });
    });
  } else {
    const handleUpdate = () => {
      const orders = getLocalOrders();
      const completedOrders = orders.filter(o => o.status === 'Completed' || !o.status);
      const totalOrders = completedOrders.length;
      const totalRevenue = completedOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
      const avgOrderValue = totalOrders > 0 ? (totalRevenue / totalOrders) : 0;

      const dishSales = {};
      completedOrders.forEach(order => {
        if (Array.isArray(order.items)) {
          order.items.forEach(item => {
            dishSales[item.name] = (dishSales[item.name] || 0) + (item.quantity || 1);
          });
        }
      });

      callback({
        orders,
        metrics: {
          totalOrders,
          totalRevenue,
          avgOrderValue
        },
        popularity: Object.entries(dishSales)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5)
      });
    };

    window.addEventListener('biryaniOrdersChanged', handleUpdate);
    handleUpdate();
    return () => window.removeEventListener('biryaniOrdersChanged', handleUpdate);
  }
};
