
import { createContext, useContext, useEffect, useState } from "react";

const FarmerContext = createContext();

const FARMERS_KEY = "kisanmitra.farmers.v1";
const SESSION_KEY = "kisanmitra.currentFarmer.v1";
const PLANS_KEY = "kisanmitra.cropPlans.v1";
const EXPENSES_KEY = "kisanmitra.expenses.v1";
const SAVED_SCHEMES_KEY = "kisanmitra.savedSchemes.v1";
const NOTIFICATIONS_KEY = "kisanmitra.notifications.v1";

const sampleFarmers = [
  {
    id: 1,
    name: "Ramesh Kumar",
    phone: "9876543210",
    password: "farmer123",
    email: "ramesh.kumar@example.in",
    village: "Khairpur",
    district: "Karnal",
    state: "Haryana",
    landSize: "5.5",
    soilType: "Alluvial",
    waterAvailability: "Canal",
    mainCrop: "Wheat",
    role: "farmer"
  },
  {
    id: 2,
    name: "Sunita Devi",
    phone: "9812345678",
    password: "farmer123",
    email: "sunita.devi@example.in",
    village: "Nagda",
    district: "Ujjain",
    state: "Madhya Pradesh",
    landSize: "2.5",
    soilType: "Black",
    waterAvailability: "Borewell",
    mainCrop: "Soybean",
    role: "farmer"
  },
  {
    id: 3,
    name: "Suresh Patil",
    phone: "9823456789",
    password: "farmer123",
    email: "suresh@example.in",
    village: "Niphad",
    district: "Nashik",
    state: "Maharashtra",
    landSize: "1.5",
    soilType: "Red",
    waterAvailability: "Drip irrigation",
    mainCrop: "Cotton",
    role: "farmer"
  },
  {
    id: 4,
    name: "Demo Administrator",
    phone: "9999999999",
    password: "admin123",
    email: "admin@kisanmitra.in",
    village: "Delhi",
    district: "New Delhi",
    state: "Delhi",
    landSize: "10",
    soilType: "Loamy",
    waterAvailability: "Canal",
    mainCrop: "Wheat",
    role: "admin"
  }
];

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function FarmerProvider({ children }) {
  const [farmers, setFarmers] = useState(() =>
    readStorage(FARMERS_KEY, sampleFarmers)
  );

  const [currentFarmer, setCurrentFarmer] = useState(() =>
    readStorage(SESSION_KEY, null)
  );

  const [plans, setPlans] = useState(() =>
    readStorage(PLANS_KEY, [])
  );

  const [expenses, setExpenses] = useState(() =>
    readStorage(EXPENSES_KEY, [])
  );

  const [savedSchemes, setSavedSchemes] = useState(() =>
    readStorage(SAVED_SCHEMES_KEY, [])
  );

  const [notifications, setNotifications] = useState(() =>
    readStorage(NOTIFICATIONS_KEY, [])
  );

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem(FARMERS_KEY, JSON.stringify(farmers));
  }, [farmers]);

  useEffect(() => {
    if (currentFarmer) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentFarmer));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [currentFarmer]);

  useEffect(() => {
    localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(SAVED_SCHEMES_KEY, JSON.stringify(savedSchemes));
  }, [savedSchemes]);

  useEffect(() => {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
  }, [notifications]);

  // Login
  function login(phone, password) {
    const found = farmers.find(
      (farmer) =>
        farmer.phone === phone && farmer.password === password
    );

    if (!found) return false;

    setCurrentFarmer(found);
    return true;
  }

  // Registration
  function register(details) {
    const alreadyExists = farmers.some(
      (farmer) => farmer.phone === details.phone
    );

    if (alreadyExists) return false;

    const newFarmer = {
      ...details,
      id: Date.now(),
      role: "farmer"
    };

    setFarmers((oldFarmers) => [...oldFarmers, newFarmer]);
    setCurrentFarmer(newFarmer);

    return true;
  }

  // Logout
  function logout() {
    setCurrentFarmer(null);
  }

  // Update farmer profile
  function updateProfile(updatedDetails) {
    const updatedFarmer = {
      ...currentFarmer,
      ...updatedDetails
    };

    setCurrentFarmer(updatedFarmer);

    setFarmers((oldFarmers) =>
      oldFarmers.map((farmer) =>
        farmer.id === updatedFarmer.id ? updatedFarmer : farmer
      )
    );
  }

  // Add crop plan
  function addPlan(plan) {
    setPlans((oldPlans) => [
      ...oldPlans,
      {
        ...plan,
        id: Date.now(),
        farmerId: currentFarmer.id
      }
    ]);

    addNotification(
      "Crop plan added",
      `Your ${plan.crop} crop plan has been saved.`
    );
  }

  // Delete crop plan
  function deletePlan(planId) {
    setPlans((oldPlans) =>
      oldPlans.filter((plan) => plan.id !== planId)
    );
  }

  // Update crop plan
  function updatePlan(planId, updatedDetails) {
    setPlans((oldPlans) =>
      oldPlans.map((plan) =>
        plan.id === planId && plan.farmerId === currentFarmer.id
          ? { ...plan, ...updatedDetails }
          : plan
      )
    );

    addNotification(
      "Crop plan updated",
      "Your crop plan has been updated successfully."
    );
  }

  // Add notification
  function addNotification(title, message) {
    if (!currentFarmer) return;

    setNotifications((oldItems) => [
      {
        id: Date.now() + Math.random(),
        farmerId: currentFarmer.id,
        title,
        message,
        date: new Date().toISOString(),
        read: false
      },
      ...oldItems
    ]);
  }

  // Add income or expense
  function addExpense(expense) {
    setExpenses((oldItems) => [
      ...oldItems,
      {
        ...expense,
        id: Date.now(),
        farmerId: currentFarmer.id,
        amount: Number(expense.amount)
      }
    ]);

    addNotification(
      "Farm record added",
      `${expense.type === "income" ? "Income" : "Expense"} record of ₹${expense.amount} was added.`
    );
  }

  // Delete income or expense
  function deleteExpense(expenseId) {
    setExpenses((oldItems) =>
      oldItems.filter((item) => item.id !== expenseId)
    );
  }

  // Save or remove government scheme
  function toggleSavedScheme(schemeId) {
    const exists = savedSchemes.some(
      (item) =>
        item.farmerId === currentFarmer?.id &&
        item.schemeId === schemeId
    );

    setSavedSchemes((oldItems) =>
      exists
        ? oldItems.filter(
            (item) =>
              !(
                item.farmerId === currentFarmer?.id &&
                item.schemeId === schemeId
              )
          )
        : [
            ...oldItems,
            {
              farmerId: currentFarmer.id,
              schemeId
            }
          ]
    );

    if (!exists) {
      addNotification(
        "Scheme saved",
        "A government scheme was added to your saved list."
      );
    }
  }

  // Mark one notification as read
  function markNotificationRead(notificationId) {
    setNotifications((oldItems) =>
      oldItems.map((item) =>
        item.id === notificationId
          ? { ...item, read: true }
          : item
      )
    );
  }

  // Mark all current farmer notifications as read
  function markAllNotificationsRead() {
    setNotifications((oldItems) =>
      oldItems.map((item) =>
        item.farmerId === currentFarmer?.id
          ? { ...item, read: true }
          : item
      )
    );
  }

  // Share data and functions through Context API
  const value = {
    farmers,
    currentFarmer,
    plans,
    expenses,
    savedSchemes,
    notifications,
    login,
    register,
    logout,
    updateProfile,
    addPlan,
    updatePlan,
    deletePlan,
    addExpense,
    deleteExpense,
    toggleSavedScheme,
    markNotificationRead,
    markAllNotificationsRead
  };

  return (
    <FarmerContext.Provider value={value}>
      {children}
    </FarmerContext.Provider>
  );
}

// Custom hook to use FarmerContext
export function useFarmer() {
  return useContext(FarmerContext);
}
