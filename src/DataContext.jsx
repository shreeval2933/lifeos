import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MAIN_CATEGORIES, SUB_CATEGORIES as DEFAULT_SUB_CATEGORIES } from './constants/categories';
import { checkReminders, requestNotificationPermission } from './NotificationManager';

const DataContext = createContext();

export const useData = () => {
  return useContext(DataContext);
};

export const DataProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);
  const [activities, setActivities] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [subCategories, setSubCategories] = useState(DEFAULT_SUB_CATEGORIES);
  const [isLoaded, setIsLoaded] = useState(false);
  const [inAppNotification, setInAppNotification] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    requestNotificationPermission();

    const savedGoals = localStorage.getItem('lifeos_goals');
    const savedActivities = localStorage.getItem('lifeos_activities');
    const savedTransactions = localStorage.getItem('lifeos_transactions');
    const savedCategories = localStorage.getItem('lifeos_categories');
    
    if (savedGoals) setGoals(JSON.parse(savedGoals));
    if (savedActivities) setActivities(JSON.parse(savedActivities));
    if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
    if (savedCategories) setSubCategories(JSON.parse(savedCategories));
    
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('lifeos_goals', JSON.stringify(goals));
      localStorage.setItem('lifeos_activities', JSON.stringify(activities));
      localStorage.setItem('lifeos_transactions', JSON.stringify(transactions));
      localStorage.setItem('lifeos_categories', JSON.stringify(subCategories));
    }
  }, [goals, activities, transactions, subCategories, isLoaded]);

  // Reminder Checker Interval
  useEffect(() => {
    if (isLoaded && goals.length > 0) {
      const showNotification = (title, body) => {
        setInAppNotification({ title, body, id: Date.now() });
      };

      const interval = setInterval(() => {
        checkReminders(goals, showNotification);
      }, 60000); // Check every minute
      
      // Run once immediately
      checkReminders(goals, showNotification);

      return () => clearInterval(interval);
    }
  }, [isLoaded, goals]);

  // Actions
  const addCategory = (mainType, label) => {
    const newId = label.toLowerCase().replace(/[^a-z0-9]/g, '_');
    setSubCategories(prev => {
      const currentList = prev[mainType] || [];
      return {
        ...prev,
        [mainType]: [...currentList, { id: newId, label }]
      };
    });
  };

  const addGoal = (goal) => {
    setGoals(prev => [{ ...goal, id: uuidv4(), createdAt: new Date().toISOString() }, ...prev]);
  };

  const updateGoal = (id, updates) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const deleteGoal = (id) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const addActivity = (activity) => {
    setActivities(prev => [{ ...activity, id: uuidv4(), createdAt: new Date().toISOString() }, ...prev]);
  };

  const deleteActivity = (id) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  };

  const addTransaction = (transaction) => {
    setTransactions(prev => [{ ...transaction, id: uuidv4(), createdAt: new Date().toISOString() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // Import/Export
  const exportData = () => {
    const data = { goals, activities, transactions, subCategories, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lifeos_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.goals) setGoals(data.goals);
          if (data.activities) setActivities(data.activities);
          if (data.transactions) setTransactions(data.transactions);
          if (data.subCategories) setSubCategories(data.subCategories);
          resolve();
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  const value = {
    goals,
    activities,
    transactions,
    subCategories,
    mainCategories: MAIN_CATEGORIES,
    addCategory,
    addGoal,
    updateGoal,
    deleteGoal,
    addActivity,
    deleteActivity,
    addTransaction,
    deleteTransaction,
    exportData,
    importData,
    inAppNotification,
    setInAppNotification
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
