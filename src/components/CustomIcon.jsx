import LogoSvg from "../assets/logo.svg?react";

export const Logo = ({ size, fill }) => (
    <LogoSvg style={{ width: size, height: "auto", fill: fill }} />
);
