export class Project {
  constructor(name) {
    this.name = name;
    this.toDoList = [];
  }

  addToDo(todo) {
    this.toDoList.push(todo);
  }

  readToDoList() {
    return this.toDoList;
  }

  getToDoByUUID(id) {
    return this.toDoList.find((todo) => todo.unid == id);
  }

  removeToDoByUUID(id) {
    this.toDoList = this.toDoList.filter((todo) => todo.unid !== id);
  }
}
