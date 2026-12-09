import axiosInstance from "../lib/axiosConfig";

export const clientsapi = async () => {
  try {
    const response = await axiosInstance.get("/api/Client/ViewAllClient");
    return response.data;
  } catch {
    // API failed: return an empty list so nothing is thrown or logged
    return [];
  }
};