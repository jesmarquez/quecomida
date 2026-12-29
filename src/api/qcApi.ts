import axios from 'axios'

const qcApi = axios.create({
  baseURL: import.meta.env.VITE_QC_API_URL,
});

qcApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  // const token = '999384.yryyrr.88686';

  if (token) {
    config.headers.Authorization = `Bearer ${ token }`
  }
  return config;
})

// Runs when the backend rejects the saved login. QuecomidApp sets it, because
// logging out and navigating need the auth context and the router.
let sessionExpiredHandler: (() => void) | null = null;

export const setSessionExpiredHandler = (handler: (() => void) | null) => {
  sessionExpiredHandler = handler;
};

qcApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!axios.isAxiosError(error) || error.response?.status !== 401 || !sessionExpiredHandler) {
      return Promise.reject(error);
    }

    // Only a request that carried a token can mean an expired session.
    // A wrong password at login is also a 401, but it is sent without one.
    const sentAuthorization = error.config?.headers.get('Authorization');
    if (!sentAuthorization) return Promise.reject(error);

    const currentToken = localStorage.getItem('token');
    if (currentToken) {
      // The vendor already logged in again: this answer is about the old token.
      if (sentAuthorization !== `Bearer ${ currentToken }`) return Promise.reject(error);
      sessionExpiredHandler();
    }

    // The app is leaving for the login page. Leave the request pending so the
    // page being closed does not show its own error message as well.
    return new Promise(() => {});
  }
);

export { qcApi };