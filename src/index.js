import "./style.css";
import { ToDo } from "./todoClass.js";
import projectManager from "./projectController.js";
import domController from "./domController.js";
import popUpLogic from "./todoPopup.js";

function createToDo(fieldValues) {
  return new ToDo(
    fieldValues[0],
    fieldValues[1],
    fieldValues[2],
    fieldValues[3],
  );
}

function editToDo(uuid) {
  const activeProject = projectManager.getActiveProject();
  const todo = activeProject.getToDoByUUID(uuid);

  if (!todo) return;
  const fieldValues = domController.getFieldValues();

  todo.updateToDo(
    fieldValues[0],
    fieldValues[1],
    fieldValues[2],
    fieldValues[3],
  );

  domController.buildToDo(activeProject);
}

function addToDoToProject() {
  const todo = createToDo(domController.getFieldValues());
  const activeProject = projectManager.getActiveProject();

  activeProject.addToDo(todo);

  domController.buildToDo(activeProject);
}

function addTestToDoToProject() {
  const todo = createToDo([
    "Test Title",
    "A small test description, which can of course get quite a bit longer and more descriptive such as the user is happy with its verbosity, he can still add more and more and it should probably be too much at some point, well this text is to test that of course.",
    "2024-12-12",
    "low",
  ]);
  const activeProject = projectManager.getActiveProject();
  activeProject.addToDo(todo);
  domController.buildToDo(activeProject);
}

addTestToDoToProject();
addTestToDoToProject();
addTestToDoToProject();
addTestToDoToProject();
addTestToDoToProject();
addTestToDoToProject();
addTestToDoToProject();
addTestToDoToProject();
addTestToDoToProject();
addTestToDoToProject();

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

  popUpLogic.togglePopUp();
  domController.clearFieldValues();
});
