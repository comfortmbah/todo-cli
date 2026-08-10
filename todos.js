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

export async function listTodos() {
  const todos = await getTodos();
  console.log("=========TODOS==========");
  console.log();

  todos.forEach((todo, index) => {
    const status = todo.completed ? "*" : "";
    console.log(`${index + 1}. [${status}] ${todo.text}`)
  })
}