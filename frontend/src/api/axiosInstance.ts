import axios, {
    type AxiosError,
    type InternalAxiosRequestConfig,
} from "axios";

const axiosInstance = axios.create({
    baseURL: "/api/",
});

// Тип ответа Django SimpleJWT
interface TokenRefreshResponse {
    access: string;
    refresh?: string;
}

// Дополнительное свойство для предотвращения повторного запроса
interface RetryConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

// Общий Promise для одновременных запросов
let refreshPromise: Promise<string> | null = null;

// Удаление токенов и перенаправление на страницу входа
const redirectToLogin = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    if (window.location.pathname !== "/login") {
        window.location.assign("/login");
    }
};

// Добавление access-токена к запросам
axiosInstance.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem("access_token");

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});

// Обработка ошибок ответов
axiosInstance.interceptors.response.use(
    (response) => response,

    async (error: AxiosError) => {
        const originalRequest = error.config as RetryConfig | undefined;

        if (!originalRequest || error.response?.status !== 401) {
            return Promise.reject(error);
        }

        // Не пытаемся обновлять токен при ошибке самого входа
        const requestUrl = originalRequest.url || "";

        if (
            requestUrl.includes("token/") ||
            originalRequest._retry
        ) {
            return Promise.reject(error);
        }

        const refreshToken = localStorage.getItem("refresh_token");

        if (!refreshToken) {
            redirectToLogin();
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            // Если обновление уже выполняется, ожидаем его завершения
            if (!refreshPromise) {
                refreshPromise = axios
                    .post<TokenRefreshResponse>(
                        "/api/token/refresh/",
                        { refresh: refreshToken }
                    )
                    .then((response) => {
                        const newAccessToken = response.data.access;

                        localStorage.setItem(
                            "access_token",
                            newAccessToken
                        );

                        // SimpleJWT может выдать новый refresh,
                        // если включена ротация refresh-токенов
                        if (response.data.refresh) {
                            localStorage.setItem(
                                "refresh_token",
                                response.data.refresh
                            );
                        }

                        return newAccessToken;
                    })
                    .finally(() => {
                        refreshPromise = null;
                    });
            }

            const newAccessToken = await refreshPromise;

            originalRequest.headers.Authorization =
                `Bearer ${newAccessToken}`;

            // Повторяем исходный запрос
            return axiosInstance(originalRequest);

        } catch (refreshError) {
            redirectToLogin();

            return Promise.reject(refreshError);
        }
    }
);

export default axiosInstance;