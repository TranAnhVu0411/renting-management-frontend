import request from "./request";
import getCSRFToken from "../utils/cookie";

const API_URL = "/_allauth/browser/v1/auth";

const getAuthSession = () => {
    return request.get(`${API_URL}/session`, {
        withCredentials: true,
    });
};

const login = (body) => {
    return request.post(`${API_URL}/login`, body, {
        headers: { "X-CSRFTOKEN": getCSRFToken() || "" },
        withCredentials: true,
    });
}

const logout = () => {
    return request.delete(`${API_URL}/session`, {
        headers: { "X-CSRFTOKEN": getCSRFToken() || "" },
        withCredentials: true,
    });
};

const authService = {
    getAuthSession,
    login,
    logout
};

export default authService;
