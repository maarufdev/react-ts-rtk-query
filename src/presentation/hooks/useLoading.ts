import { useContext } from 'react';
import { LoaderContext } from '../providers/LoaderContext';

const useLoading = () => {
    // Custom hook to access the LoaderContext
    const context = useContext(LoaderContext);

    // 👇 ADD THIS CHECK:
  if (context === undefined) {
    throw new Error('useLoading must be used within a LoaderProvider');
  }
  
    return context;
}

export default useLoading;