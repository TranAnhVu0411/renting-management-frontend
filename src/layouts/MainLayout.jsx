import { Outlet } from "react-router-dom";
import { Button, Flex, Layout } from "antd";

import { ROUTES } from "../constant";
import { Logo } from "../components/CustomIcon";

const { Header } = Layout;

const MainLayout = () => {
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
                    <Button type="primary" href={ROUTES.LOGIN}>
                        Login
                    </Button>
                </Flex>
            </Header>
            <Outlet />
        </Layout>
    );
};

export default MainLayout;
