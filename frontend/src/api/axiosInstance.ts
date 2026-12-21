import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "/api/",
    // json не подходит для передачи файлов
    // headers: {
    //     "Content-Type": "application/json",
    // },
});

export default axiosInstance;