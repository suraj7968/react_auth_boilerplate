import api from "../../api/axios";

export const loginApi = (data) => api.post("/auth/login", data);
export const registerApi = (data) => api.post("/auth/register", data);
export const getUsersApi = () => api.get("/users");
