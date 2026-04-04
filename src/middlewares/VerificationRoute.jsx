import { useLocation, Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "../constant";

const VerificationRoute = () => {
    const location = useLocation();
    const hasAccess = location.state?.fromAuth || false;

    if (!hasAccess) {
        return <Navigate to={ROUTES.LOGIN} replace />;
    }

    return <Outlet />;
};

export default VerificationRoute;
