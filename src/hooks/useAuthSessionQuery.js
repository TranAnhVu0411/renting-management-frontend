import { useQuery } from "@tanstack/react-query";

import authService from "../services/authService";

const getSession = async() => {
    const response = await authService.getAuthSession();
    const responseData = await response.json();
    const okCodes = [200, 401, 410];
    if (okCodes.indexOf(response.status) === -1) {
        throw new Error(JSON.stringify(responseData));
    }
    return { isAuthenticated: responseData.meta.is_authenticated };
}

const useAuthSessionQuery = () => {
    return useQuery({
        queryKey: ["authSession"],
        queryFn: getSession,
    });
}

export default useAuthSessionQuery
