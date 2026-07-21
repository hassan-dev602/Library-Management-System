import { Navigate, useLocation } from "react-router-dom";

/**
 * Protects private routes from unauthenticated access.
 *
 * This component checks whether an access token exists in localStorage.
 * If the token is missing, the user is redirected to the login page.
 */
const ProtectedRoute = ({ children }) => {
  const location = useLocation();

  // This only checks whether a token exists, not whether the token is expired or valid.
  const accessToken = localStorage.getItem("access_token");

  if (!accessToken) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
};

export default ProtectedRoute;