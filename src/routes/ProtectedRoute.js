import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // access token lives in axios memory
  // backend will validate via refresh cookie
  return children;
};

export default ProtectedRoute;
