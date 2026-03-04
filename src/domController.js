import pencilSVG from "../imgs/pencil.svg";
import projectManager from "./projectController.js";
import popUpLogic from "./todoPopup.js";

const form = document.querySelector(".popup-window");

function clearFieldValues() {
  form.reset();

  delete form.dataset.currentTodoId;

  const submitButton = document.querySelector("#popup-submit");
  submitButton.value = "Add Todo";

  const deleteButton = form.querySelector("#popup-delete");
  if (deleteButton) {
    deleteButton.classList.add("hidden");
  }
}

function getFieldValues() {
  const formData = new FormData(form);
  return {
    title: formData.get("title"),
    description: formData.get("description"),
    dueDate: formData.get("duedate"),
    priority: formData.get("priority"),
  };
}

function getElementUUID(targetElement) {
  const container = targetElement.closest(".todo-container");
  return container ? container.dataset.id : null;
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.classList.add(className);
  element.textContent = text;
  return element;
}

function buildToDo(activeProject) {
  const todoListContainer = document.querySelector(".todo-list-container");
  todoListContainer.innerHTML = "";

  activeProject.readToDoList().forEach((todo) => {
    const todoContainer = document.createElement("div");
    todoContainer.classList.add("todo-container");
    todoContainer.dataset.id = todo.unid;

    const title = createElement("button", "title", todo.title);
    const description = createElement("p", "description", todo.description);
    const dueDate = createElement("p", "due-date", todo.dueDate);
    const priority = createElement("p", "priority", todo.priority);
    const editButton = createElement("input", "edit-button", "");
    const footerDiv = createElement("div", "footer-div", "");

    editButton.setAttribute("type", "image");
    editButton.setAttribute("src", pencilSVG);

    editButton.addEventListener("click", (event) => {
      event.preventDefault();
      popUpLogic.toggleSpecificPopUp(getElementUUID(event.target));
    });

    title.addEventListener("click", (event) => {
      event.preventDefault();
      todo.toggleComplete();
      buildToDo(projectManager.getActiveProject());
      projectManager.localSaveProjects();
    });

    if (todo.status === 1) {
      title.classList.add("complete-todo");
      title.classList.remove("title");

      footerDiv.append(priority, dueDate);
      todoContainer.append(title, description, footerDiv);
      todoListContainer.appendChild(todoContainer);
    } else {
      footerDiv.append(priority, editButton, dueDate);
      todoContainer.append(title, description, footerDiv);
      todoListContainer.appendChild(todoContainer);
    }
  });
}

function buildSidebar(projectList) {
  const sidebarContainer = document.querySelector(".sidebar-project-list");
  sidebarContainer.innerHTML = "";
  const activeProject = projectManager.getActiveProject().name;

  projectList.forEach((project) => {
    const projectButton = createElement(
      "button",
      "sidebar-project-button",
      project.name
    );

    if (project.name == activeProject) {
      projectButton.id = "active-project";
    }

    projectButton.addEventListener("click", (event) => {
      event.preventDefault();
      projectManager.setActiveProject(project.name);
      buildSidebar(projectManager.projects);
      buildToDo(projectManager.activeProject);
      projectManager.localSaveProjects();
    });
    sidebarContainer.appendChild(projectButton);
  });
}

export default { getFieldValues, buildToDo, clearFieldValues, buildSidebar };
