import fs from "node:fs/promises";

const file = "todos.json";

/* reads JSON file */
async function getTodos() {
  try {
    const data = await fs.readFile(file, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

/* convert a file into JSON */
async function savedTodos(todos) {
  await fs.writeFile(file, JSON.stringify(todos, null, 2))
};

/* add a todo */
export async function addTodo(text) {
  const todos = await getTodos();

  const todo = {
    id: Date.now(),
    text,
    completed: false,
  }

  todos.push(todo);

  await savedTodos(todos);
  console.log("Todo added successfuly!");
}

/* lists all todos */
export async function listTodos() {
  const todos = await getTodos();
  console.log("=========TODOS==========");
  console.log();

  todos.forEach((todo, index) => {
    const status = todo.completed ? "✓" : "";
    console.log(`${index + 1}. [${status}] ${todo.text}`)
  })
}

/* marks a todo as completed */ 
export async function completeTodo(index) {
  const todos = await getTodos();
  const todo = todos[index - 1];

  if (!todo) {
    console.log("Todo not found.");
    return;
  }

  todo.completed = true;
  await savedTodos(todos);
  console.log("Todo marked as completed!")
}

/* delete a todo */
export async function deleteTodo(index) {
  const todos = await getTodos();
  const todo = todos[index - 1];

  if (!todo) {
    console.log("Todo not found.");
  }

  todos.splice(index - 1, 1)
  await savedTodos(todos);
  console.log("Todo deleted successfully!");
}

/* clear all todos */
export async function clearTodos() {
  await savedTodos([]);
  console.log("All todos deleted successfully!")
}

/* lists pending todos */
export async function listPendingTodos() {
  const todos = await getTodos();

  console.log("=======PENDING TODOS=======");
  console.log();

  const pendingTodos = todos.filter((todo) => !todo.completed);
  pendingTodos.forEach((todo, index) => {
    console.log(`${index + 1}. [] ${todo.text}`)
  })
}