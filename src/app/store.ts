// Configuration for the Redux store
import { configureStore } from '@reduxjs/toolkit';
// Import the API from the Infrastructure layer
import { userApi } from '../infrastructure/user/user.api';

export const store = configureStore({
  reducer: {
    // Use the defined reducerPath from the RTK Query service
    [userApi.reducerPath]: userApi.reducer,
  },
  // Add the API middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
});

// Infer types for the store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;