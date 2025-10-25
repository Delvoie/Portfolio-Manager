"use strict";

const getAuthToken = () => {
  return localStorage.getItem('userToken');
};

export const fetchProjects = async () => {
  try {
    const token = getAuthToken();
    if (!token) throw new Error('No authentication token found');

    const response = await fetch("http://localhost:3000/projects", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    });

    if (response.status === 401) {
      throw new Error('Unauthorized - please log in');
    }
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const projects = await response.json();
    return projects;
  } catch (error) {
    console.error(`Error fetching projects: ${error.message}`);
    throw error;
  }
};

export const saveProjectToAPI = async (project) => {
  try {
    const token = getAuthToken();
    if (!token) throw new Error('No authentication token found');

    const response = await fetch("http://localhost:3000/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(project)
    });

    if (response.status === 401) {
      throw new Error('Unauthorized - please log in');
    }
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    return await response.json();
  } catch (error) {
    console.error(`Error saving project: ${error.message}`);
    throw error;
  }
};

export const deleteProjectFromAPI = async (projectId) => {
  try {
    const token = getAuthToken();
    if (!token) throw new Error('No authentication token found');

    const response = await fetch(`http://localhost:3000/projects/${projectId}`, {
      method: 'DELETE',
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    });

    if (response.status === 401) {
      throw new Error('Unauthorized - please log in');
    }
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    console.log('Project deleted successfully');
  } catch (error) {
    console.error(`Error deleting project: ${error.message}`);
    throw error;
  }
};