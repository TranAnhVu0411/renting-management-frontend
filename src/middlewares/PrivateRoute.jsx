import { ROUTES } from "../constant";

const PrivateRoute = () => {
    const { data } = useAuthSessionQuery();

    if (data?.isAuthenticated) {
        return <Outlet />;
    }

    return <Navigate to={ROUTES.PUBLIC_DASHBOARD} />;
};

export default PrivateRoute;
