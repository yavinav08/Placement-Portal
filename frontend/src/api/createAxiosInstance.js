import axios from "axios";
import { BASEURL } from "../constant";
export const createAxiosInstance = (baseURL, options = {}) => {
  const instance = axios.create({
    baseURL,
    headers: {
      Accept: "applicaton/json",
    },
    withCredentials: true,
    ...options,
  });
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      const { status } = error.response;
      if (status === 401) {
        window.location = BASEURL + "/auth";
      }
      return Promise.reject(error);
    }
  );

  return instance;
};
