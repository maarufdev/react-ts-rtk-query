import React from 'react';
// Import the necessary hook and store from Redux setup
import { store } from '../app/store'; // Assuming you have a Redux store configured here
import { Provider } from 'react-redux';

// Import the UserList component which holds the primary view
import UserList from './user/UserList'; 
import Loader from './common/Loader';
import { useGetUsersQuery } from '../infrastructure/user/user.api';

// -------------------------------------------------------------------
// Component responsible for wrapping the application and managing 
// the global initial loading state.
// -------------------------------------------------------------------
const AppWrapper: React.FC = () => {
  // Use the hook to track the global dependency (initial user list)
  const { isLoading, isFetching, error } = useGetUsersQuery();

  // If the initial fetch is happening, show the full screen loader

  if (isLoading) {
    return <Loader />; // <--- THIS IS THE KEY LINE
  }

  if (isFetching) {
    return <Loader />; // <--- THIS IS THE KEY LINE
  }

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

  // Once loaded, render the main content
  return (
    <div className="min-h-screen bg-gray-100 py-10 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Clean Architecture Demo</h1>
      <UserList />
    </div>
  );
};

// Main App component provides the Redux Store context
const App: React.FC = () => (
  <Provider store={store}>
    <AppWrapper />
  </Provider>
);

export default App;