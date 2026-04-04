import { Outlet } from "react-router-dom";
import { Result } from "antd";

import useAuthSessionQuery from "../hooks/useAuthSessionQuery";
import PageLoading from "../components/PageLoading";
import AuthLayout from "../layouts/AuthLayout";

const Initializer = () => {
    const { isLoading, isError } = useAuthSessionQuery();
    if (isLoading) {
        return <PageLoading />;
    }
    if (isError) {
        return (
            <AuthLayout>
                <Result
                    status="500"
                    title="Something went wrong."
                    subTitle="We couldn't load the app. Please check your connection and try refreshing the page."
                />
            </AuthLayout>
        );
    }

    return <Outlet />;
};

export default Initializer;
