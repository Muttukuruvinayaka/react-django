import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      window.location.href = "/";
    }
    if(error.response?.status===500){
        console.log("server error")
    }

    return Promise.reject(error);
  }
);

export default api;