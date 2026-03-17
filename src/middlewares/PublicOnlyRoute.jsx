import { Navigate, Outlet } from "react-router";

import { ROUTES } from "../constant";
import useAuthSessionQuery from "../hooks/useAuthSessionQuery";

const PublicOnlyRoute = () => {
    const { data } = useAuthSessionQuery();

    if (data?.isAuthenticated) {
        return <Navigate to={ROUTES.PRIVATE_DASHBOARD} />;
    }

    return <Outlet />;
};

export default PublicOnlyRoute;
