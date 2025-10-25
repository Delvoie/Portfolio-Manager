"use strict";

/**
 * Get projects from the JSON Server api
 * @returns {Promise<Array>}
 */
export const fetchProjects = async () => {
  try {
    const response = await fetch("http://localhost:3000/projects", {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    });
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const projects = await response.json();
    return projects;
  } catch (error) {
    console.error(`[ERROR] Error fetching projects: ${error.message}`);
    throw new Error(`Error fetching projects: ${error.message}`);
  }
};

/**
 * Save projects to the JSON Server api.
 * @param {Array} projects - Array of project objects to save
 * @returns {Promise<void>}
 */
export const saveProjectsToAPI = async (projects) => {
  try {
    const existingProjects = await fetchProjects();
    const newProjects = projects.filter(project =>
      !existingProjects.some(existing => existing.id === project.id)
    );
    for (const project of newProjects) {
      const response = await fetch("http://localhost:3000/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project)
      });
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    }
    console.log("[SAVED]");
  } catch (error) {
    console.error(`[ERROR] Error saving projects: ${error.message}`);
    throw new Error(`Error saving projects: ${error.message}`);
  }
};

/**
 * Delete a project by ID from the JSON Server api
 * @param {string} projectId - The ID of the project to delete
 * @returns {Promise<void>}
 */
export const deleteProjectsToAPI = async (projectId) => {
  try {
    const response = await fetch(`http://localhost:3000/projects/${projectId}`, {
      method: 'DELETE',
      headers: { "Content-Type": "application/json" }
    });
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    console.log('Project deleted successfully');
  } catch (error) {
    console.error(`[ERROR] Error deleting project: ${error.message}`);
    throw new Error(`Error deleting project: ${error.message}`);
  }
};