import API from "../api/axios";

export const getPayments = () => API.get("/payments");