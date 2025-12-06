import React, { createContext, useState, useCallback, useMemo } from 'react';
import Loader from '../components/common/Loader';

type ProviderProps = {
  children: React.ReactNode;
};

type LoaderContextType = {
  isLoading: boolean;
  showLoader: () => void;
  hideLoader: () => void;
};

const LoaderContext = createContext<LoaderContextType | undefined>(undefined);

const LoaderProvider = ({ children } : ProviderProps) => {
  const [isLoading, setIsLoading] = useState(false);

  // Function to set the global loading state to true
  const showLoader = useCallback(() => setIsLoading(true), []);
  
  // Function to set the global loading state to false
  const hideLoader = useCallback(() => setIsLoading(false), []);

  const contextValue = useMemo(() => ({
    isLoading,
    showLoader,
    hideLoader
  }), [isLoading]);

  return (
    <LoaderContext.Provider value={contextValue}>
      {children}
      {isLoading && <Loader />}
    </LoaderContext.Provider>
  );
};

export default LoaderProvider;
export { LoaderContext };