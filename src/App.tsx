import React, { useCallback, useEffect } from 'react';
// Import the necessary hook and store from Redux setup
import { store } from './app/store'; // Assuming you have a Redux store configured here
import { Provider } from 'react-redux';

// Import the UserList component which holds the primary view
import UserList from './presentation/features/user/UserList'; 
import { useGetUsersQuery } from './infrastructure/user/user.api';
import AddUserForm from './presentation/features/user/AddUserForm';
import Modal from './presentation/features/user/Modal';
import LoaderProvider from './presentation/providers/LoaderContext';
import useLoading from './presentation/hooks/useLoading';
// -------------------------------------------------------------------
// Component responsible for wrapping the application and managing 
// the global initial loading state.
// -------------------------------------------------------------------
const AppWrapper: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  // Use the hook to track the global dependency (initial user list)
  const { isLoading, isFetching, error } = useGetUsersQuery();
  const { showLoader, hideLoader } = useLoading();
  const closeModal = useCallback(() => setIsOpen(false), [setIsOpen]);
  // If the initial fetch is happening, show the full screen loader

 useEffect(() => {
    // Determine the overall application loading state
    const appIsBusy = isLoading || isFetching;

    if (appIsBusy) {
      // ✅ GOOD: Call showLoader inside useEffect (runs AFTER render)
      showLoader();
    } else {
    // Optional: Add a short timeout before hiding the loader 
      // to prevent flashing if the state flips back and forth quickly.
      const timer = setTimeout(() => hideLoader(), 50);
      return () => clearTimeout(timer); // Cleanup function
    }

    // Dependency array: Rerun this effect whenever isLoading or isFetching changes
  }, [isLoading, isFetching, showLoader, hideLoader]);

  // Handle a critical application-level error on load

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-red-700 bg-red-100 border border-red-400 p-8 rounded-lg shadow-lg">
          <h1 className="text-2xl font-bold mb-2">Application Error</h1>
          <p>Failed to load initial user data. Please check the API server connection.</p>
        </div>
      </div>
    );
  }
  console.log("render AppWrapper");
  // Once loaded, render the main content
  return (
    <>
    <div className="min-h-screen bg-gray-100 py-10 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Clean Architecture Demo</h1>
      <button 
        onClick={() => setIsOpen(true)}
        className="my-6 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
      >
        Add User
      </button>
      <UserList />
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Add New User">
        <AddUserForm onClose={closeModal}/>
      </Modal>
    </div>
    </>
  );
};

// Main App component provides the Redux Store context
const App = () => (
   <Provider store={store}>
    <LoaderProvider>
      <AppWrapper />
    </LoaderProvider>
  </Provider>
)

export default App;