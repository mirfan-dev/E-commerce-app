
// Save login data in localStorage
export const doLoginLocalStorage = (data) => {

    const normalizedData = {
        ...data,
        accessToken: data.accessToken || data.jwtToken || data.token,
        refreshToken: data.refreshToken,
        user: data.user || null
    };

    localStorage.setItem("userData", JSON.stringify(normalizedData));
};


// Get complete data from localStorage
export const getDataFromLocalStorage = () => {

    const data = localStorage.getItem("userData");

    if (!data) {
        return null;
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        localStorage.removeItem("userData");
        return null;
    }
};


// Get user details
export const getUserFromLocalStorage = () => {

    const data = getDataFromLocalStorage();

    return data?.user || null;
};


// Get access token
export const getTokenFromLocalStorage = () => {

    const data = getDataFromLocalStorage();

    return data?.accessToken || data?.jwtToken || data?.token || null;
};


// Get refresh token
export const getRefreshTokenFromLocalStorage = () => {

    const data = getDataFromLocalStorage();

    return data?.refreshToken || null;
};


// Save new access token and refresh token
export const saveTokenToLocalStorage = (accessToken, refreshToken) => {

    const data = getDataFromLocalStorage();

    if (!data) {
        return;
    }

    data.accessToken = accessToken;
    data.refreshToken = refreshToken;

    delete data.jwtToken;
    delete data.token;

    localStorage.setItem("userData", JSON.stringify(data));
};


// Check login status
export const getLoggedIn = () => {

    return !!getTokenFromLocalStorage();
};


// Check admin user
export const isAdminUser = () => {

    const user = getUserFromLocalStorage();

    if (!user || !Array.isArray(user.roles)) {
        return false;
    }

    return user.roles.some(
        (role) => role.roleName === "ROLE_ADMIN"
    );
};


// Local logout
export const doLogoutFromLocalStorage = () => {

    localStorage.removeItem("userData");

    sessionStorage.clear();
};
