import { addTodo, listTodos, completeTodo } from "./todos.js";

const command = process.argv[2];
const text = process.argv[3];

if (command === "add") {
    await addTodo(text);
}

if (command === "list") {
    await listTodos()
}

if (command === "complete") {
    const index = Number(process.argv[3]);
    await completeTodo(index);
}