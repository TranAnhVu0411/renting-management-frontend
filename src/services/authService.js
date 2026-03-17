import request from "./request";

const API_URL = "/_allauth/browser/v1/auth";

const getAuthSession = () => {
    return request.get(`${API_URL}/session`, {
        credentials: "include",
    });
};

const authService = {
    getAuthSession,
};

export default authService;
