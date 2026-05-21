import api from "./api";

export const loginUser = async (data) => {
  // console.log("Login data:", data);
  const response = await api.post("/auth/login", data);
  console.log("Login response:", response.data);
  return response.data;
};

export const signupUser = async (data) => {
  const response = await api.post("/auth/signup", data);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post("/auth/logout");
  console.log("Logout response:", response.data);
  return response.data;
};