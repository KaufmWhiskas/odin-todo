import { Project } from "./projectClass.js";

class ProjectManager {
  constructor() {
    this.projects = [];
    this.activeProject = this.addProject("Default Project");
  }

  addProject(name) {
    const newProject = new Project(name);
    this.projects.push(newProject);

    return newProject;
  }

  getProjectByName(name) {
    return this.projects.find((project) => project.name === name);
  }

  setActiveProject(name) {
    const project = this.getProjectByName(name);
    if (project) {
      this.activeProject = project;
    }
  }

  getActiveProject() {
    return this.activeProject;
  }

  getActiveProjectToDoByUUID(uuid) {
    if (!this.activeProject) return null;
    return this.activeProject.getToDoByUUID(uuid);
  }
}

const projectManager = new ProjectManager();
export default projectManager;
