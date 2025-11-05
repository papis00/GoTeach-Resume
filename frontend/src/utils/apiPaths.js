export const Base_URL = 'http://localhost:4000/api';

export const API_PATHS = {
    AUTH: {
        REGISTER: `${Base_URL}/auth/register`,
        LOGIN: `${Base_URL}/auth/login`,
        GET_PROFILE: `${Base_URL}/auth/profile`, 
    },
    RESUME: {
        CREATE: `${Base_URL}/resume`,
        GET_ALL: `${Base_URL}/resume`,
        GET_BY_ID: (id) => `${Base_URL}/resume/${id}`,

        UPDATE: (id) => `${Base_URL}/resume/${id}`,
        DELETE: (id) => `${Base_URL}/resume/${id}`,
        UPLOAD_IMAGES: (id) => `${Base_URL}/resume/${id}/upload-images`,

    },
    image: {
        UPLOAD_IMAGE: `${Base_URL}/auth/upload-image`,
    }
}