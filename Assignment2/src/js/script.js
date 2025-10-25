"use strict";

// imports
import {v4 as uuidv4} from 'uuid';
import validator from 'validator';
import {saveCards, loadCards, deleteProject } from './storage.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// DOM elements
const projectForm = document.getElementById('project-form');
const projectList = document.getElementById('projectList');
const alertContainer = document.getElementById("alert-container");

let projects = [];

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
  }, 5000);
};


const renderProject = (project) => {
  const { id, title, description, skills } = project;

  const skillTags = skills.map(skill =>
    `<span class="skillTag">${skill}</span>`
  ).join('');

  const projectCard = document.createElement('div');
  projectCard.className = 'col-md-6 col-lg-4';
  projectCard.id = `project-${id}`;
  projectCard.innerHTML = `
    <div class="card projectCard h-100">
      <div class="card-body">
        <h5 class="card-title"><i class="fa-solid fa-terminal" style="color: #FFD43B;"></i> ${title}</h5>
        <p class="card-text">${description}</p>
        <div class="skills-container">
          <small class="text-muted">Skills:</small><br>
          ${skillTags}
        </div>
        <button class="btn btn-outline-danger delete-btn">Delete</button>
      </div>
    </div>
  `;

  projectList.appendChild(projectCard);

  const deleteButton = projectCard.querySelector('.delete-btn');
  deleteButton.addEventListener('click', async () => {
    try {
      await deleteProject(id);

      // Remove from projects array
      projects = projects.filter(p => p.id !== id);

      projectCard.remove();
      showAlert(`Project "${title}" deleted successfully!`, 'success');
    } catch (error) {
      console.error(`[ERROR] Failed to delete project: ${error.message}`);
      showAlert(`Failed to delete project "${title}".`, 'danger');
    }
  });
};

// Load and render existing projects
const loadAndRenderCards = async () => {
  projectList.innerHTML = '';

  // Load projects from API
  projects = await loadCards();

  projects.forEach(project => renderProject(project));

  if (projects.length === 0) {
    projectList.innerHTML = '<div class="col-12"><p class="text-muted text-center">No projects found, add a project first</p></div>';
  }
};

projectForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    // getters
    const projectTitle = document.getElementById('project-title');
    const projectDescription = document.getElementById('project-description');
    const projectSkills = document.getElementById('project-skills');

    const title = projectTitle.value.trim();
    const description = projectDescription.value.trim();
    const skills = projectSkills.value.trim();

    if (title === '') throw new Error('Title cannot be empty');
    if (title.length > 50) throw new Error('Title must be 50 characters or less');
    if (!validator.isAlphanumeric(title.replace(/\s/g, ''))) {
      throw new Error('Title must contain only letters and numbers');
    }

    if (description === '') throw new Error('Description cannot be empty');
    if (description.length > 200) throw new Error('Description must be 200 characters or less');

    if (skills === '') throw new Error('Skills cannot be empty');

    const skillArray = skills.split(',').map(skill => skill.trim());
    if (skillArray.length === 0 || skillArray.some(skill => skill === '')) {
      throw new Error('At least one valid skill must be provided');
    }

    // Validate each skill
    for (const skill of skillArray) {
      if (!validator.isAlphanumeric(skill.replace(/\s/g, ''))) {
        throw new Error(`Skill "${skill}" must contain only letters and numbers`);
      }
    }

    // Create new project with uuid
    const newProject = {
      id: uuidv4(),
      title,
      description,
      skills: skillArray
    };

    // Add to projects array
    projects.push(newProject);

    // Save to API with error handling
    if (!(await saveCards(projects))) {
      throw new Error('Failed to save project to storage');
    }

    showAlert(`Project "${title}" added successfully!`, 'success');
    console.log(`[INFO] Project "${title}" added successfully`);

    // Clear form values
    projectTitle.value = '';
    projectDescription.value = '';
    projectSkills.value = '';

    // Update the display
    await loadAndRenderCards();

  } catch (error) {
    console.error(`[ERROR] Failed to add project: ${error.message}`);
    showAlert(error.message, 'danger');
  }
});

// Load projects on page load
document.addEventListener('DOMContentLoaded', async () => {
  await loadAndRenderCards();
});

setInterval(async() => {
  const count = projects.length;
  const message = count === 1 ? `You have ${count} project` : `You have ${count} projects`;
  showAlert(message, 'info');
}, 10000);