import axios from 'axios';

export const apiClient = axios.create({
    baseURL: 'https://api.fixvolvv.ru/api/v1',
    headers: {
        Accept: '/application/json',
    },
});

apiClient.interceptors.response.use(
    (response) => response.data, // Возвращаем только данные, а не весь объект ответа
    (error) => {
        // Здесь ловим ВСЕ ошибки сети и сервера
        if (error.response) {
            // Сервер ответил, но со статусом ошибки (4xx, 5xx)
            console.error('API Error:', error.response.status, error.response.data);

            // Пример: если токен протух — разлогиниваем юзера
            if (error.response.status === 401) {
                // useAuthStore.getState().logout();
            }
        } else if (error.request) {
            // Запрос ушел, но ответа нет (нет интернета, таймаут)
            console.error('Network Error: No response received');
        } else {
            // Ошибка настройки запроса
            console.error('Request Setup Error:', error.message);
        }

        // Пробрасываем ошибку дальше, чтобы обработать её в UI (показать алерт/тост)
        return Promise.reject(error);
    },
);
