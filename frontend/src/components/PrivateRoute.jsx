import { Navigate, Outlet } from 'react-router-dom';

export default function PrivateRoute({ user, children }) {
  if (!user) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  // Render children if authenticated
  return children || <Outlet />;
}
