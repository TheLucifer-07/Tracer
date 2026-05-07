import { Navigate } from "react-router-dom";
import { getAuth } from "../utils/api";

const PublicOnlyRoute = ({ children }) => {
  const auth = getAuth();

  if (auth?.token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicOnlyRoute;
