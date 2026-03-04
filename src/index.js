import "./style.css";
import { ToDo } from "./todoClass.js";
import projectManager from "./projectController.js";
import domController from "./domController.js";
import popUpLogic from "./todoPopup.js";

function createToDo(fields) {
  return new ToDo(
    fields.title,
    fields.description,
    fields.dueDate,
    fields.priority
  );
}

function editToDo(uuid) {
  const activeProject = projectManager.getActiveProject();
  const todo = activeProject.getToDoByUUID(uuid);

  if (!todo) return;
  const fields = domController.getFieldValues();

  todo.updateToDo(
    fields.title,
    fields.description,
    fields.dueDate,
    fields.priority
  );

  projectManager.localSaveProjects();
  domController.buildToDo(activeProject);
}

function addToDoToProject() {
  const todo = createToDo(domController.getFieldValues());
  const activeProject = projectManager.getActiveProject();

  activeProject.addToDo(todo);

  projectManager.localSaveProjects();
  domController.buildToDo(activeProject);
}

const submitToDoButton = document.querySelector("#popup-submit");
submitToDoButton.addEventListener("click", (event) => {
  event.preventDefault();

  const form = document.querySelector("form");
  const currentId = form.dataset.currentTodoId;

  if (currentId) {
    editToDo(currentId);
  } else {
    addToDoToProject();
  }

  popUpLogic.togglePopUp();
  domController.clearFieldValues();
});

const addNewToDoButton = document.querySelector(".add-to-do-button");
addNewToDoButton.addEventListener("click", (event) => {
  event.preventDefault();
  popUpLogic.togglePopUp();
});

const closePopupButton = document.querySelector("#popup-close");
closePopupButton.addEventListener("click", (event) => {
  event.preventDefault();
  popUpLogic.togglePopUp();
  domController.clearFieldValues();
});

const popupDeleteButton = document.querySelector("#popup-delete");
popupDeleteButton.addEventListener("click", (event) => {
  event.preventDefault();

  const form = document.querySelector("form");
  const currentId = form.dataset.currentTodoId;

  if (currentId) {
    const activeProject = projectManager.getActiveProject();
    activeProject.removeToDoByUUID(currentId);

    domController.buildToDo(activeProject);
  }

  projectManager.localSaveProjects();
  popUpLogic.togglePopUp();
  domController.clearFieldValues();
});

const addProjectButton = document.querySelector("#add-project-button");
addProjectButton.addEventListener("click", (event) => {
  event.preventDefault();

  let projectName = document.querySelector("#project-name");

  projectManager.addProject(projectName.value);
  projectManager.setActiveProject(projectName.value);
  domController.buildSidebar(projectManager.projects);
  projectName.value = "";
  domController.buildToDo(projectManager.getActiveProject());
  projectManager.localSaveProjects();
});

domController.buildSidebar(projectManager.projects);
