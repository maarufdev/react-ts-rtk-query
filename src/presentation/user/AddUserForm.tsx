// Component responsible for handling user input to create a new user.
import React, { useState } from 'react';

// Import the mutation hook from the Infrastructure layer
import { useAddUserMutation } from '../../infrastructure/user/user.api';

const AddUserForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  const [addUser, { isLoading, isSuccess, isError, reset }] = useAddUserMutation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    // The type NewUser is inferred/checked here based on the hook definition
    const newUser = { name, email };

    // The mutation invalidates the 'Users' tag upon success, automatically refetching the list!
    addUser(newUser)
      .unwrap()
      .then(() => {
        setName('');
        setEmail('');
        // We can optionally reset the success/error state after a few seconds
        setTimeout(reset, 3000); 
      })
      .catch((err) => {
        console.error('Failed to add user:', err);
      });
  };

  return (
    <div className="p-6 border rounded-lg shadow-lg bg-gray-50 w-full max-w-md mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Add New User</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            disabled={isLoading}
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            disabled={isLoading}
          />
        </div>
        <button 
          type="submit" 
          disabled={isLoading || !name || !email}
          className="w-full px-4 py-2 font-bold text-white bg-green-600 rounded-lg transition-colors hover:bg-green-700 disabled:bg-gray-400"
        >
          {isLoading ? 'Adding User...' : 'Add User'}
        </button>
      </form>
      
      {isSuccess && <p className="text-green-600 mt-3">User added successfully! List will refresh automatically.</p>}
      {isError && <p className="text-red-600 mt-3">Failed to add user. Check console for details.</p>}
    </div>
  );
};

export default AddUserForm;