import { createContext, useState, useContext, useEffect } from 'react';
import { loadData, saveData } from '../utils/localStorage';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(loadData());
  const [currentCategory, setCurrentCategory] = useState('anime');
  const [currentSubTab, setCurrentSubTab] = useState('animeMovies');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    saveData(data);
  }, [data]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const addGroup = (category, subTab, groupName) => {
    setData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subTab]: [
          ...prev[category][subTab],
          { groupName, items: [] }
        ]
      }
    }));
  };

  const editGroup = (category, subTab, groupIndex, newName) => {
    setData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subTab]: prev[category][subTab].map((group, idx) =>
          idx === groupIndex ? { ...group, groupName: newName } : group
        )
      }
    }));
  };

  const deleteGroup = (category, subTab, groupIndex) => {
    setData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subTab]: prev[category][subTab].filter((_, idx) => idx !== groupIndex)
      }
    }));
  };

  const addItem = (category, subTab, groupIndex, item) => {
    setData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subTab]: prev[category][subTab].map((group, idx) =>
          idx === groupIndex
            ? { ...group, items: [...group.items, item] }
            : group
        )
      }
    }));
  };

  const editItem = (category, subTab, groupIndex, itemIndex, updatedItem) => {
    setData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subTab]: prev[category][subTab].map((group, gIdx) =>
          gIdx === groupIndex
            ? {
                ...group,
                items: group.items.map((item, iIdx) =>
                  iIdx === itemIndex ? updatedItem : item
                )
              }
            : group
        )
      }
    }));
  };

  const deleteItem = (category, subTab, groupIndex, itemIndex) => {
    setData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subTab]: prev[category][subTab].map((group, gIdx) =>
          gIdx === groupIndex
            ? { ...group, items: group.items.filter((_, iIdx) => iIdx !== itemIndex) }
            : group
        )
      }
    }));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const value = {
    data,
    currentCategory,
    setCurrentCategory,
    currentSubTab,
    setCurrentSubTab,
    theme,
    toggleTheme,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    addGroup,
    editGroup,
    deleteGroup,
    addItem,
    editItem,
    deleteItem
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
