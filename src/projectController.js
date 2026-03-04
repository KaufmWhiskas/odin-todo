import { Project } from "./projectClass.js";
import storageController from "./storageController.js";
import { ToDo } from "./todoClass.js";

class ProjectManager {
  constructor() {
    this.projects = [];
    this.activeProject = this.addProject("Default Project");

    if (this.checkLocalData()) {
      this.rehydrateData();

      const parsedActiveObject = JSON.parse(this.getStoredActiveProject());
      this.setActiveProject(parsedActiveObject.name);
    }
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

  localSaveProjects() {
    if (storageController.storageAvailable) {
      localStorage.setItem("todoProjectsList", JSON.stringify(this.projects));
      localStorage.setItem("activeProject", JSON.stringify(this.activeProject));
    } else {
      console.log("No more local storage available!");
    }
  }

  checkLocalData() {
    const storedData = localStorage.getItem("todoProjectsList");
    const activeProject = localStorage.getItem("activeProject");

    return !!(storedData && activeProject);
  }

  rehydrateData() {
    this.projects = [];
    const storedData = JSON.parse(localStorage.getItem("todoProjectsList"));
    console.log(storedData);
    storedData.forEach((unparsedProject) => {
      let project = new Project(unparsedProject.name);
      this.projects.push(project);

      unparsedProject.toDoList.forEach((unparsedTodo) => {
        let todo = new ToDo(
          unparsedTodo.title,
          unparsedTodo.description,
          unparsedTodo.dueDate,
          unparsedTodo.priority
        );
        todo.unid = unparsedTodo.unid;
        todo.status = unparsedTodo.status;
        project.addToDo(todo);
      });
    });
  }

  getStoredActiveProject() {
    return localStorage.getItem("activeProject");
  }
}

const projectManager = new ProjectManager();
export default projectManager;
