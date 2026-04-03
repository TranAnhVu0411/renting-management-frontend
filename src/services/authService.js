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

const signup = (body) => {
    return request.post(`${API_URL}/signup`, body, {
        headers: { "X-CSRFTOKEN": getCSRFToken() || "" },
        withCredentials: true,
    })
}

const verifyEmail = (body) => {
    return request.post(`${API_URL}/email/verify`, body, {
        headers: { "X-CSRFTOKEN": getCSRFToken() || "" },
        withCredentials: true,
    })
}

const resendVerificationEmail = (body) => {
    return request.post(`${API_URL}/email/verify/resend`, body, {
        headers: { "X-CSRFTOKEN": getCSRFToken() || "" },
        withCredentials: true,
    })
}

const requestPasswordReset = (body) => {
    return request.post(`${API_URL}/password/request`, body, {
        headers: { "X-CSRFTOKEN": getCSRFToken() || "" },
        withCredentials: true,
    })
}

const passwordReset = (body) => {
    return request.post(`${API_URL}/password/reset`, body, {
        headers: { "X-CSRFTOKEN": getCSRFToken() || "" },
        withCredentials: true,
    })
}

const authService = {
    getAuthSession,
    login,
    logout,
    signup,
    verifyEmail,
    resendVerificationEmail,
    requestPasswordReset,
    passwordReset,
};

export default authService;
