import axios from "axios";
import { deleteTokenAndRole } from "./LoginLogoutHelperFunctions";

const ApiHelper = async (method, url, data = null, headers = {}) => {
  try {
    const response = await axios({
      method,
      url,
      data,
      headers,
    });
    return response.data;
  } catch (error) {
    if (error.status === 401) 
      deleteTokenAndRole();
  }
};

const generateHeaders = (authToken = "", customHeaders = {}) => {
  return {
    "Content-Type": "application/json",
    Authorization: authToken ? `Bearer ${authToken}` : undefined,
    ...customHeaders,
  };
};

export const getRequest = (url, headers = {}) =>
  ApiHelper("get", url, null, headers);

export const postRequest = (url, data, headers = {}) =>
  ApiHelper("post", url, data, headers);

export const putRequest = (url, data, headers = {}) =>
  ApiHelper("put", url, data, headers);

export const deleteRequest = (url, headers = {}) =>
  ApiHelper("delete", url, null, headers);

export { generateHeaders };
