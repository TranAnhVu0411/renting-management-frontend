import { Outlet } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, Flex, Layout } from "antd";

import { ROUTES } from "../constant";
import useAuthSessionQuery from "../hooks/useAuthSessionQuery";
import authService from "../services/authService";
import { Logo } from "../components/CustomIcon";

const { Header } = Layout;

const MainLayout = () => {
    const { data } = useAuthSessionQuery();

    const logoutMutationFn = async () => {
        try {
            await authService.logout();
        } catch (error) {
            if (error.response?.status === 401) {
                return;
            }
            throw error;
        }
    };

    const queryClient = useQueryClient();
    const logoutMutation = useMutation({
        mutationFn: logoutMutationFn,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["authSession"] });
        },
        onError: () => {
            toast.error(
                "Something went wrong. Please try again in a few moments.",
            );
        },
    });

    return (
        <Layout style={{ width: "100vw", height: "100vh" }}>
            <Header
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: "0 3px 12px rgba(0, 0, 0, 0.25)",
                    zIndex: 10,
                }}
            >
                <Logo fill="white" size={45} />
                <Flex gap={10}>
                    {data.isAuthenticated ? (
                        <Button
                            onClick={() => {
                                logoutMutation.mutate();
                            }}
                        >
                            Logout
                        </Button>
                    ) : (
                        <Button type="primary" href={ROUTES.LOGIN}>
                            Login
                        </Button>
                    )}
                </Flex>
            </Header>
            <Outlet />
        </Layout>
    );
};

export default MainLayout;
