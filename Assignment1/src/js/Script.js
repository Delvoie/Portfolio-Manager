"use strict";

// import uuid
import {v4 as uuidv4} from 'uuid';

import '@fortawesome/fontawesome-free/css/all.min.css';


// is the string not a number or alphabetized or empty
const passed = {
  textPass: (str) => /^[a-zA-Z0-9]+$/.test(str),
  emptyPass: (str) => !str.trim()
};

// DOM elements using const
const projectForm = document.getElementById('project-form');
const projectList = document.getElementById('projectList');
const alertContainer = document.getElementById('alert-container');

/**
 * Save projects to localStorage
 * @param projects
 * @returns {boolean}
 */
const saveCards = (projects) => {
  try {
    localStorage.setItem('portfolioProjects', JSON.stringify(projects));
    console.log('Projects saved to localStorage');
    return true;
  } catch (error) {
    console.error('Error Failed to save projects:', error); // storage error
    showAlert('Error saving projects to storage', 'danger'); // show alert
    return false;
  }
};
/**
 * Load projects from localStorage
 * @returns {any|*[]}
 */
const loadCards = () => {
  try {
    const stored = localStorage.getItem('portfolioProjects');
    const projects = stored ? JSON.parse(stored) : [];
    console.log('Projects loaded from localStorage:', projects);
    return projects;
  } catch (error) {
    console.error('Error Failed to load projects:', error);
    return [];
  }
};

// array for projects
let projects = loadCards();

// show alert function (bootstrap tempalte)
const showAlert = (message, type = 'success') => {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
  alertDiv.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;

  alertContainer.appendChild(alertDiv);

  // fade out alert
  if (type === 'success') {
    setTimeout(() => {
      alertDiv.remove();
    }, 3000);
  }
};

// did the form pass
const formPass = (title, description, skills) => {
  const errors = [];

  // Title pass
  if (passed.emptyPass(title)) {
    errors.push('Title cannot be empty');
  } else if (title.length > 50) {
    errors.push('Title must be 50 characters or less');
  } else if (!passed.textPass(title)) {
    errors.push('Title must contain only alphanumeric characters');
  }

  // Description pass
  if (passed.emptyPass(description)) {
    errors.push('Description cannot be empty');
  } else if (description.length > 200) {
    errors.push('Description must be 200 characters or less');
  }

  // Skills pass
  if (passed.emptyPass(skills)) {
    errors.push('Skills cannot be empty');
  } else {
    const skillArray = skills.split(',').map(skill => skill.trim());
    if (skillArray.length === 0 || skillArray.some(skill => passed.emptyPass(skill))) {
      errors.push('At least one skill must be provided');
    } else if (skillArray.some(skill => !passed.textPass(skill))) {
      errors.push('Each skill must contain only alphanumeric characters');
    }
  }

  return errors;
};

//bootstrap card template
const renderProject = (project) => {
  const { title, description, skills } = project;
//skills tag template
  const skillTags = skills.map(skill =>
    `<span class="skillTag">${skill}</span>`
  ).join('');

// card template
  const projectCard = document.createElement('div');
  projectCard.className = 'col-md-6 col-lg-4';
  projectCard.innerHTML = `
    <div class="card projectCard h-100">
      <div class="card-body">
        <h5 class="card-title">
          <i class="fa-solid fa-terminal" style="color: #FFD43B;"></i>
          ${title}
        </h5>
        <p class="card-text">${description}</p>
        <div class="skills-container">
          <small class="text-muted">Skills:</small><br>
          ${skillTags}
        </div>
      </div>
    </div>
  `;

  projectList.appendChild(projectCard);
};

// Load and render existing projects
const loadAndRenderCards = () => {
  projectList.innerHTML = '';
  projects.forEach(project => renderProject(project));

  if (projects.length === 0) {
    projectList.innerHTML = '<div class="col-12"><p class="text-muted text-center">No projects found, add a project first</p></div>';
  }
};

// Form submission handler
projectForm.addEventListener('submit', (event) => {
  event.preventDefault();

  // Get form values
  const projectTitle = document.getElementById('project-title');
  const projectDescription = document.getElementById('project-description');
  const projectSkills = document.getElementById('project-skills');

  const title = projectTitle.value.trim();
  const description = projectDescription.value.trim();
  const skills = projectSkills.value.trim();

  // Validate form
  const errors = formPass(title, description, skills);
  if (errors.length) {
    showAlert(errors.join('<br>'), 'danger');
    return;
  }

  // Create new project with uuid imported
  const newProject = {
    id: uuidv4(),
    title,
    description,
    skills: skills.split(',').map(skill => skill.trim()) // Convert to array
  };

  // Add to projects array
  projects.push(newProject);

  // Save to localStorage
  if (saveCards(projects)) {
    showAlert(`Project "${title}" added successfully!`, 'success');

    // Clear text values
    projectTitle.value = '';
    projectDescription.value = '';
    projectSkills.value = '';

    // Update the app
    loadAndRenderCards();
  }
}
);

// Load projects
document.addEventListener('DOMContentLoaded', () => {
  loadAndRenderCards();

}
);