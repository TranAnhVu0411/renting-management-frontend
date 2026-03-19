import { Navigate, Outlet } from "react-router-dom";

import { ROUTES } from "../constant";
import useAuthSessionQuery from "../hooks/useAuthSessionQuery";

const PrivateRoute = () => {
    const { data } = useAuthSessionQuery();

    if (data?.isAuthenticated) {
        return <Outlet />;
    }

    return <Navigate to={ROUTES.DASHBOARD} />;
};

export default PrivateRoute;
