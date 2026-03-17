import { Outlet } from "react-router-dom";

import useAuthSessionQuery from "../hooks/useAuthSessionQuery";
import PageLoading from "../components/PageLoading";

const Initializer = () => {
    const { isLoading } = useAuthSessionQuery();
    if (isLoading) {
        return <PageLoading />;
    }

    return <Outlet />;
};

export default Initializer;
