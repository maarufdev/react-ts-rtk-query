// This service handles all network communication related to Users.
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Import types from the Domain layer - updated relative path
import { type User, type NewUser } from '../../domain/user/user.model'; 
import { BASE_API_URL } from '../constant';

// Define the delay time in milliseconds (e.g., 1500ms or 1.5 seconds)
const DELAY_TIME_MS = 1500; 

// Create a function that wraps the standard fetchBaseQuery
const delayedBaseQuery = (args: any, api: any, extraOptions: any) => {
    return new Promise(resolve => {
        setTimeout(() => {
            // After the delay, execute the original fetchBaseQuery
            const originalQuery = fetchBaseQuery({ baseUrl: BASE_API_URL });
            resolve(originalQuery(args, api, extraOptions));
        }, DELAY_TIME_MS);
    });
};
// ------------------------------------------------------------------


export const userApi = createApi({
  reducerPath: 'userApi', 
//   baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }), 
  baseQuery: delayedBaseQuery as any, 
  
  // Tagging is key for automatic refetching (next level stuff!)
  tagTypes: ['Users'],

  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => 'users', 
      // Provides the 'Users' tag to data fetched by this query
      providesTags: ['Users'],
    }),
    
    addUser: builder.mutation<User, NewUser>({
      query: (newUser) => ({
        url: 'users',
        method: 'POST',
        body: newUser,
      }),
      // Invalidates the 'Users' tag, forcing the getUsers query to re-fetch
      invalidatesTags: ['Users'],
    }),
  }),
});

// Export the generated hooks
export const { 
  useGetUsersQuery, 
  useAddUserMutation 
} = userApi;