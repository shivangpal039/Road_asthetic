import api from "./axios";

/*
|--------------------------------------------------------------------------
| Authentication APIs
|--------------------------------------------------------------------------
*/

export const registerUser = (data) => {
  return api.post("/users/register", data);
};

export const loginUser = (data) => {
  return api.post("/users/login", data);
};

export const getProfile = () => {
  return api.get("/users/profile");
};

export const updateProfile = (data) => {
  return api.patch("/users/update-profile", data);
};

export const changePassword = (data) => {
  return api.patch("/users/change-password", data);
};

export const logoutUser = () => {
  return api.post("/users/logout");
};