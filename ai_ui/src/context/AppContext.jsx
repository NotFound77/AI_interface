import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [selectedModel, setSelectedModel] = useState('gpt-4');
  const [selectedDataset, setSelectedDataset] = useState('');
  const [temperature, setTemperature] = useState(0.5);

  return (
    <AppContext.Provider value={{
      selectedModel,
      setSelectedModel,
      selectedDataset,
      setSelectedDataset,
      temperature,
      setTemperature
    }}>
      {children}
    </AppContext.Provider>
  );
};