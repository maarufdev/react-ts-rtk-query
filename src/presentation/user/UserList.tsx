// Component responsible for displaying the list and handling user interaction (refresh).
import React from 'react';
// Import the hook from the Infrastructure layer
import { useGetUsersQuery } from '../../infrastructure/user/user.api';
// Import the User type from the Domain layer
import type { User } from '../../domain/user/user.model';

const UserList: React.FC = () => {
  const { 
    data: users, 
    error, 
    refetch, 
    isFetching 
  } = useGetUsersQuery();

  if (error) {
    return <div className="text-red-600 p-4">An error occurred while fetching users.</div>;
  }

  console.log('Fetched Users:', users);
  
  return (
    <div className="p-6 border rounded-lg shadow-lg bg-white w-full max-w-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">User List</h2>
        <button 
          onClick={() => refetch()} 
          disabled={isFetching} 
          className="px-4 py-2 text-sm font-medium rounded-lg text-white transition-colors 
                     hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                     cursor-pointer"
          style={{ backgroundColor: isFetching ? '#ccc' : '#4f46e5' }}
        >
          {isFetching ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </div>
      
      {users && users.length > 0 ? (
        <div className="space-y-3">
          {users.map((user: User) => (
            <div key={user.id} className="p-3 bg-gray-50 border rounded-md">
              <h3 className="text-md font-medium text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          ))}
        </div>
      ) : (
        <h1 className="text-center text-gray-500 mt-4">No User Data Found</h1>
      )}
    </div>
  );
};

export default UserList;