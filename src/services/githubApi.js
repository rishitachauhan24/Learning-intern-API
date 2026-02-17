import axios from 'axios';

const BASE_URL = 'https://api.github.com';

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Accept': 'application/vnd.github.v3+json',
  },
});

// Search GitHub users
export const searchUsers = async (query, perPage = 30) => {
  try {
    const response = await api.get('/search/users', {
      params: {
        q: query,
        per_page: perPage,
      },
    });
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

// Get user details
export const getUserDetails = async (username) => {
  try {
    const response = await api.get(`/users/${username}`);
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

// Get user repositories
export const getUserRepos = async (username, sort = 'updated', perPage = 30) => {
  try {
    const response = await api.get(`/users/${username}/repos`, {
      params: {
        sort: sort,
        per_page: perPage,
        direction: 'desc',
      },
    });
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

// Get repository details
export const getRepoDetails = async (owner, repo) => {
  try {
    const response = await api.get(`/repos/${owner}/${repo}`);
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

// Error handler
const handleError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    
    if (status === 403) {
      return new Error('API rate limit exceeded. Please try again later.');
    }
    
    if (status === 404) {
      return new Error('User or resource not found.');
    }
    
    if (status === 422) {
      return new Error('Invalid search query. Please try a different search term.');
    }
    
    return new Error(data.message || 'An error occurred while fetching data.');
  } else if (error.request) {
    // Request made but no response
    return new Error('No response from server. Please check your internet connection.');
  } else {
    // Something else happened
    return new Error('An unexpected error occurred.');
  }
};

export default api;
