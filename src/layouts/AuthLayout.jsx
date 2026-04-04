import { Outlet } from "react-router-dom";
import { Flex, Divider, Grid } from "antd";

import backgroundImageUrl from "../assets/background-image.png";
import { Logo } from "../components/CustomIcon";

const { useBreakpoint } = Grid;

const AuthLayout = ({ children }) => {
    const screens = useBreakpoint();
    const isMobile = !screens.md;

    const cardStyle = isMobile
        ? {
              width: "100%",
              minHeight: "100vh",
              borderRadius: 0,
              padding: "24px",
          }
        : {
              width: "420px",
              borderRadius: "16px",
              padding: "40px",
          };

    return (
        <div
            style={{
                position: "relative",
                width: "100vw",
                height: "100vh",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 0,
                    overflow: "hidden",
                    backgroundImage: `url(${backgroundImageUrl})`,
                    backgroundPosition: "center center",
                    backgroundAttachment: "fixed",
                    backgroundSize: "cover",
                    backgroundColor: "#0059bd",
                }}
            ></div>
            {/* Foreground content */}
            <Flex
                justify="center"
                align="center"
                style={{
                    position: "relative",
                    zIndex: 1,
                    height: "100%",
                    width: "100%",
                }}
            >
                <Flex
                    vertical
                    justify="center"
                    align="center"
                    style={{
                        ...cardStyle,
                        background: "rgba(255, 255, 255, 0.25)", // less white, more see-through
                        backdropFilter: "blur(20px) saturate(160%)", // stronger blur + color pop
                        WebkitBackdropFilter: "blur(16px) saturate(180%)", // Safari support
                    }}
                >
                    <Logo size={50} />
                    <Divider
                        style={{
                            width: "100%",
                            margin: "10px",
                            borderColor: "gray",
                        }}
                    />
                    {children ?? <Outlet />}
                </Flex>
            </Flex>
        </div>
    );
};

export default AuthLayout;
