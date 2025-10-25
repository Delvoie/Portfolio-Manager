"use strict";

import { fetchProjects, saveProjectToAPI, deleteProjectFromAPI } from './api.js';

export const saveCard = async (project) => {
  try {
    await saveProjectToAPI(project);
    return true;
  } catch (error) {
    console.error(`Failed to save project: ${error.message}`);
    throw error;
  }
};

export const loadCards = async () => {
  try {
    const projects = await fetchProjects();
    console.log('Projects loaded from API:', projects);
    return projects;
  } catch (error) {
    console.error(`Load projects error: ${error.message}`);
    throw error;
  }
};

export const deleteProject = async (projectId) => {
  try {
    console.log('Deleting project from API:', projectId);
    await deleteProjectFromAPI(projectId);
    console.log('Successfully deleted project from API');
    return true;
  } catch (error) {
    console.error(`Failed to delete project: ${error.message}`);
    throw error;
  }
};