import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { getDashboardForRole } from "../utils/auth";

const GuestRoute = () => {
    const { isLoggedIn, isInitialized, user } = useSelector((state) => state.auth);

    if (!isInitialized) {
        return null;
    }

    if (isLoggedIn) {
        return <Navigate to={getDashboardForRole(user?.role)} replace />;
    }

    return <Outlet />;
};

export default GuestRoute;
