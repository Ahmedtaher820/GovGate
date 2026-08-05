// middleware/auth.global.ts
export default defineNuxtRouteMiddleware((to, from) => {
  // Define public routes that do NOT require authentication
//   const publicRoutes = ['/auth/login', '/auth/signup'];

//   // Allow access if navigating to a public route
//   if (publicRoutes.includes(to.path)) {
//     return;
//   }

//   // Check for the access token (Only on the client side)
//   if (import.meta.client) {
//     const token = localStorage.getItem('access_token');

//     // If no token exists, redirect to login
//     if (!token) {
//       return navigateTo('/auth/login');
//     }
//   }
});