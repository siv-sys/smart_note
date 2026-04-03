export const authService = {
  login: async (credentials: any) => {
    // Placeholder for login logic
    console.log('Logging in...', credentials);
    return { user: { id: '1', name: 'Admin User' } };
  },
  logout: async () => {
    // Placeholder for logout logic
    console.log('Logging out...');
  }
};
