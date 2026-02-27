import projectManager from "./projectController.js";

let popupVisability = false;
const popupContainer = document.querySelector(".popup");

function togglePopUp() {
  if (popupVisability) {
    popupVisability = false;
    popupContainer.classList.add("hidden");
  } else {
    popupVisability = true;
    popupContainer.classList.remove("hidden");
  }
}

function toggleSpecificPopUp(uuid) {
  togglePopUp();
  const todo = projectManager.getActiveProjectToDoByUUID(uuid);

  if (!todo) {
    console.error(
      "Could not find ToDo with UUID",
      uuid,
      "inside current Project",
    );
    return;
  }
  console.log(uuid);

  const form = document.querySelector("form");

  form.querySelector('[name="title"]').value = todo.title;
  form.querySelector('[name="description"]').value = todo.description;
  form.querySelector('[name="duedate"]').value = todo.dueDate;

  const priority = form.querySelector(
    `[name="priority"][value="${todo.priority}"]`,
  );
  if (priority) {
    priority.checked = true;
  }

  form.dataset.currentTodoId = uuid;

  const submitButton = document.querySelector("#popup-submit");
  submitButton.value = "Save Changes";

  const deleteButton = form.querySelector("#popup-delete");
  if (deleteButton) {
    deleteButton.classList.remove("hidden");
  }
}

export default { togglePopUp, toggleSpecificPopUp };
