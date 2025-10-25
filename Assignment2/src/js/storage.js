"use strict";

import { fetchProjects, saveProjectsToAPI, deleteProjectsToAPI } from './api.js';
/**
 * Save projects to the API
 * @param {Array} projects - The projects data to be saved
 * @returns {Promise<boolean>} Returns `true` if projects are successfully saved
 */
export const saveCards = async (projects) => {
  try {
    await saveProjectsToAPI(projects);
    return true;
  } catch (error) {
    console.error(`[ERROR] Failed to save projects: ${error.message}`);
    return false;
  }
};

/**
 * Load projects from API
 * @returns {Promise<Array>} Returns array of projects or empty array on error
 */
export const loadCards = async () => {
  try {
    const projects = await fetchProjects();
    console.log('Projects loaded from API:', projects);
    return projects;
  } catch (error) {
    console.error(`[ERROR] Load projects error: ${error.message}`);
    return [];
  }
};

/**
 * Delete a project by ID
 * @returns {Promise<boolean>} Returns `true` if the project was successfully deleted
 * @param projectId
 */
export const deleteProject = async (projectId) => {
  try {
    console.log('Deleting project from API:', projectId);
    await deleteProjectsToAPI(projectId);
    console.log('Successfully deleted project from API');
    return true;
  } catch (error) {
    console.error(`[ERROR] Failed to delete project: ${error.message}`);
    return false;
  }
};