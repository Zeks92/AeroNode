import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_AMADEUS_BASE_URL,
});

let accessToken = '';
const fetchAccessToken = async () => {
  try {
    const params = new URLSearchParams();
    params.append('grant_type', 'client_credentials');
    params.append('client_id', import.meta.env.VITE_AMADEUS_CLIENT_ID);
    params.append('client_secret', import.meta.env.VITE_AMADEUS_CLIENT_SECRET);

    const response = await axios.post(
      `${import.meta.env.VITE_AMADEUS_BASE_URL}/v1/security/oauth2/token`,
      params,
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }
    );

    accessToken = response.data.access_token;
    return accessToken;
  } catch (error) {
    console.error('Greška prilikom osvežavanja Amadeus tokena:', error);
    throw error;
  }
};

axiosInstance.interceptors.request.use(
  async (config) => {
    if (!accessToken) {
      await fetchAccessToken();
    }
    config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      accessToken = await fetchAccessToken();
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return axiosInstance(originalRequest);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;