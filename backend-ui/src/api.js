import axios from "axios";

const api_server = "https://fordemo-ot4j.onrender.com";

export const fetchUsers = () => axios.get(`${api_server}/users`);
export const getLogin = (data) => axios.post(`${api_server}/login`, data);
export const registerUser = (data) => axios.post(`${api_server}/users`, data); 
export const updateUser = (id, data) => axios.put(`${api_server}/users/${id}`, data);
export const deleteUser = (id) => axios.delete(`${api_server}/users/${id}`);

