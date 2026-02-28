import axios from 'axios';

const ophimClient = axios.create({
  baseURL: 'https://ophim1.com/v1/api', // Dùng API V1 của Ophim
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor: Bắt và log lỗi tập trung nếu API OPhim sập
ophimClient.interceptors.response.use(
  (res) => res,
  (error) => {
    const url = error.config?.url ?? 'unknown';
    console.error(`[ophimClient - Mobile] Request failed: ${url}`, error.message);
    return Promise.reject(error);
  }
);

export default ophimClient;
