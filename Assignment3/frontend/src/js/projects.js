"use strict";

import { deleteProjectFromAPI } from './api.js';

export const validateProject = (title, description, skills) => {
    if (title === '') throw new Error('Title cannot be empty');
    if (title.length > 50) throw new Error('Title must be 50 characters or less');
    if (!/^[a-z0-9 ]+$/i.test(title)) {
        throw new Error('Title must contain only letters and numbers');
    }

    if (description === '') throw new Error('Description cannot be empty');
    if (description.length > 200) throw new Error('Description must be 200 characters or less');

    if (skills === '') throw new Error('Skills cannot be empty');

    const skillArray = skills.split(',').map(skill => skill.trim());
    if (skillArray.length === 0 || skillArray.some(skill => skill === '')) {
        throw new Error('At least one valid skill must be provided');
    }

    for (const skill of skillArray) {
        if (!/^[a-z0-9 ]+$/i.test(skill)) {
            throw new Error(`Skill "${skill}" must contain only letters and numbers`);
        }
    }

    return skillArray;
};

export const renderProject = (project, projectList, onDelete) => {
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
        <h5 class="card-title">
          <i class="fas fa-project-diagram" style="color: #FFD43B;"></i> ${title}
        </h5>
        <p class="card-text">${description}</p>
        <div class="skills-container">
          <small class="text-muted">Skills:</small><br>
          ${skillTags}
        </div>
        <button class="btn btn-outline-danger delete-btn">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
    </div>
  `;

    projectList.appendChild(projectCard);

    const deleteButton = projectCard.querySelector('.delete-btn');
    deleteButton.addEventListener('click', async () => {
        try {
            await deleteProjectFromAPI(id);
            projectCard.remove();
            onDelete(id, title);
        } catch (error) {
            console.error(`[ERROR] Failed to delete project: ${error.message}`);
            throw error;
        }
    });
};

export const getUniqueSkills = (projects) => {
    const allSkills = projects.flatMap(project => project.skills);
    return [...new Set(allSkills)].sort();
};

export const filterProjectsBySkill = (projects, selectedSkill) => {
    if (!selectedSkill || selectedSkill === '') return projects;
    return projects.filter(project =>
      project.skills.some(skill =>
        skill.toLowerCase() === selectedSkill.toLowerCase()
      )
    );
};