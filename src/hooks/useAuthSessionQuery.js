import { useQuery } from "@tanstack/react-query";

import authService from "../services/authService";

const getSession = async () => {
    try{
        const response = await authService.getAuthSession();
        let responseData = response.data;
        return { isAuthenticated: responseData.meta.is_authenticated };
    } catch (error) {
        const okCodes = [401, 410];
        if (okCodes.indexOf(error.response?.status) !== -1) {
            let responseData = error.response.data
            return { isAuthenticated: responseData.meta.is_authenticated };
        }
        throw error;
    }
};

const useAuthSessionQuery = () => {
    return useQuery({
        queryKey: ["authSession"],
        queryFn: getSession,
    });
};

export default useAuthSessionQuery;
