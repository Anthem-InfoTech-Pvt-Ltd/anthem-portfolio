import axios from "axios";

// The exchange secret lives on the server; this calls the same-origin route handler.
export const tokenapi = async () => {
  const response = await axios.post("/api/token", null, { timeout: 9000 });
  return response.data;
};
