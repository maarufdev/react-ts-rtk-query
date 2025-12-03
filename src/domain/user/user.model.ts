// This file defines the shape of a User for the entire application.

/**
 * Defines the core structure of a User entity returned from the API.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  // We can add other core properties here, like username, phone, etc.
}

/**
 * Defines the structure for creating a new user (omits the generated 'id').
 */
export type NewUser = Omit<User, 'id'>;