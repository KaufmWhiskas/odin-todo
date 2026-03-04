export class ToDo {
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.unid = crypto.randomUUID();
    this.status = 0;
  }

  updateToDo(newTitle, newDescription, newDueDate, newPriority) {
    this.title = newTitle;
    this.description = newDescription;
    this.dueDate = newDueDate;
    this.priority = newPriority;
  }

  toggleComplete() {
    if (this.status === 1) {
      this.status = 0;
    } else {
      this.status = 1;
    }
  }
}
