import { RouterProvider } from "react-router"
import { appRouter} from './router/app.router'
import { Toaster, toast } from "sonner"
import { useEffect } from "react"
import { AuthProvider, useAuth } from "./auth/store/AuthContext"
import { setSessionExpiredHandler } from "./api/qcApi"

// Sends the vendor to login from any page when the backend says the session expired.
const SessionExpiredHandler = () => {
  const { logout } = useAuth();

  useEffect(() => {
    setSessionExpiredHandler(() => {
      logout();
      toast.info('Your session has expired. Please log in again.');
      appRouter.navigate('/auth/login', { replace: true });
    });
    return () => setSessionExpiredHandler(null);
  }, [logout]);

  return null;
}

export const QuecomidApp = () => {
  return (
    <AuthProvider>
      <Toaster />
      <SessionExpiredHandler />
      <RouterProvider router={ appRouter } />
    </AuthProvider>
  )
}
