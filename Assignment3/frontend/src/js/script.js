"use strict";

import { saveCard, loadCards } from './storage.js';
import { validateProject, renderProject, getUniqueSkills, filterProjectsBySkill } from './projects.js';

const projectForm = document.getElementById('project-form');
const projectList = document.getElementById('projectList');
const alertContainer = document.getElementById("alert-container");

let projects = [];
let filteredProjects = [];

const getAuthToken = () => {
  return localStorage.getItem('userToken');
};

const checkAuthentication = () => {
  const token = localStorage.getItem('userToken');
  if (!token) {
    showLoginPrompt();
    return false;
  }
  return true;
};

const showLoginPrompt = () => {
  const loginDiv = document.createElement('div');
  loginDiv.className = 'alert alert-warning text-center';
  loginDiv.innerHTML = `
    <h5>Log in</h5>
    <button id="login-btn" class="btn btn-primary">
      <i class="fas fa-sign-in-alt me-1"></i>Log In
    </button>
  `;

  alertContainer.appendChild(loginDiv);

  document.getElementById('login-btn').addEventListener('click', () => {
    localStorage.setItem('userToken', 'demo-token');
    loginDiv.remove();
    showAlert('Successfully logged in!', 'success');
    loadAndRenderCards();
  });
};

const showAlert = (message, type = 'info') => {
  const alert = document.createElement("div");
  alert.className = `alert alert-${type} alert-dismissible fade show`;
  alert.innerHTML = `
    <strong>${message}</strong>
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
  `;
  alertContainer.appendChild(alert);

  setTimeout(() => {
    if (alert.parentNode) {
      alert.remove();
    }
  }, 3000);
};

const handleApiError = (error, response) => {
  if (response?.status === 401) {
    localStorage.removeItem('userToken');
    showAlert('Unauthorized access. Please log in again.', 'danger');
    showLoginPrompt();
    return;
  }
  showAlert(`Error: ${error.message}`, 'danger');
};

const createSkillFilter = () => {
  const filterContainer = document.getElementById('projects-container');
  const existingFilter = document.getElementById('skill-filter-container');
  if (existingFilter) existingFilter.remove();

  const filterDiv = document.createElement('div');
  filterDiv.id = 'skill-filter-container';
  filterDiv.className = 'mb-3';

  const uniqueSkills = getUniqueSkills(projects);

  let options = '<option value="">All Skills</option>';
  uniqueSkills.forEach(skill => {
    options += `<option value="${skill}">${skill}</option>`;
  });

  filterDiv.innerHTML = `
    <label for="skill-filter" class="form-label">Filter by Skill:</label>
    <select id="skill-filter" class="form-select">
      ${options}
    </select>
  `;

  const h3 = filterContainer.querySelector('h3');
  h3.insertAdjacentElement('afterend', filterDiv);

  const skillFilter = document.getElementById('skill-filter');
  skillFilter.addEventListener('change', (e) => {
    const selectedSkill = e.target.value;
    filteredProjects = filterProjectsBySkill(projects, selectedSkill);
    renderAllProjects();
  });
};

const renderAllProjects = () => {
  projectList.innerHTML = '';

  const projectsToRender = filteredProjects.length > 0 ? filteredProjects : projects;

  if (projectsToRender.length === 0) {
    projectList.innerHTML = '<div class="col-12"><p class="text-muted text-center">No projects found</p></div>';
    return;
  }

  projectsToRender.forEach(project => {
    renderProject(project, projectList, (deletedId, deletedTitle) => {
      projects = projects.filter(p => p.id !== deletedId);
      filteredProjects = filteredProjects.filter(p => p.id !== deletedId);
      showAlert(`Project "${deletedTitle}" deleted successfully!`, 'success');
      createSkillFilter();
    });
  });
};

const loadAndRenderCards = async () => {
  if (!checkAuthentication()) return;

  try {
    projects = await loadCards();
    filteredProjects = [...projects];
    createSkillFilter();
    renderAllProjects();
  } catch (error) {
    handleApiError(error);
  }
};

projectForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!checkAuthentication()) return;

  try {
    const projectTitle = document.getElementById('project-title');
    const projectDescription = document.getElementById('project-description');
    const projectSkills = document.getElementById('project-skills');

    const title = projectTitle.value.trim();
    const description = projectDescription.value.trim();
    const skills = projectSkills.value.trim();

    const skillArray = validateProject(title, description, skills);

    const newProject = {
      id: crypto.randomUUID(),
      title,
      description,
      skills: skillArray
    };

    if (!(await saveCard(newProject))) {
      throw new Error('Failed to save project');
    }
    console.log('Project saved successfully');

    projects.push(newProject);
    filteredProjects = [...projects];

    showAlert(`Project "${title}" added successfully!`, 'success');

    projectTitle.value = '';
    projectDescription.value = '';
    projectSkills.value = '';

    createSkillFilter();
    renderAllProjects();

  } catch (error) {
    console.error(`Error adding project: ${error.message}`);
    showAlert(error.message, 'danger');
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  await loadAndRenderCards();
});

setInterval(() => {
  const count = projects.length;
  const message = count === 1 ? `You have ${count} project` : `You have ${count} projects`;
  showAlert(message, 'info');
}, 10000);