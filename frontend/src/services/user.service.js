import { publicAxios } from "./axios.service";




// Login
export const loginUser = async (data) => {
    try {
        const response = await publicAxios.post("/auth/login", data);
        return response;
    } catch (error) {
        throw error;
    }
};


// Refresh Token
export const refreshToken = async (refreshToken) => {
    try {
        const response = await publicAxios.post(
            "/auth/refresh",
            null,
            {
                params: {
                    refreshToken: refreshToken
                }
            }
        );

        return response;

    } catch (error) {
        throw error;
    }
};


// Logout
export const logoutUser = async (refreshToken) => {
    try {
        const response = await publicAxios.post(
            "/auth/logout",
            null,
            {
                params: {
                    refreshToken: refreshToken
                }
            }
        );

        return response;

    } catch (error) {
        throw error;
    }
};

// Register New User
export const registerUser = async (userData) => {

    const response = await publicAxios.post(
        "/users",
        userData
    );

    return response.data;
};


// Get User By ID
export const getUserById = async (userId) => {
    const response = await publicAxios.get(`/users/${userId}`);
    return response.data;
};


// Update User
export const updateUser = async (user) => {
    const response = await privateAxios.put(
        `/users/${user.userId}`,
        user
    );

    return response.data;
};


// Update User Profile Picture
export const userProfilePicture = async (file, userId) => {

    if (!file) {
        return null;
    }

    const data = new FormData();

    data.append("userImage", file);

    const response = await privateAxios.post(
        `/users/image/${userId}`,
        data
    );

    return response.data;
};


// Get All Users
export const getAllUser = async (
    pageNumber = 0,
    pageSize = 10,
    sortBy = "name",
    sortDir = "desc"
) => {

    const response = await privateAxios.get("/users", {
        params: {
            pageNumber,
            pageSize,
            sortBy,
            sortDir
        }
    });

    return response.data;
};


// Delete User
export const deleteUser = async (userId) => {

    const response = await privateAxios.delete(
        `/users/${userId}`
    );

    return response.data;
};


// Search User
export const searchUser = async (keyword) => {

    const response = await privateAxios.get(
        `/users/search/${encodeURIComponent(keyword)}`
    );

    return response.data;
};




// Send OTP
export const sendOtp = async (email) => {

    const response = await publicAxios.post(
        "/auth/otp/send",
        null,
        {
            params: {
                email
            }
        }
    );

    return response.data;
};


// Resend Password Reset OTP
export const resendResetOtp = async (email) => {

    const response = await publicAxios.post(
        "/auth/otp/resend-reset-otp",
        {
            email
        }
    );

    return response.data;
};


// Verify OTP
export const verifyOtp = async (email, otp) => {

    const response = await publicAxios.post(
        "/auth/otp/verify",
        null,
        {
            params: {
                email,
                otp
            }
        }
    );

    return response.data;
};


// Reset Password
export const resetPassword = async (email, otp, newPassword) => {

    const response = await publicAxios.post(
        "/auth/otp/reset-password",
        {
            email,
            otp,
            newPassword
        }
    );

    return response.data;
};





