import { addTodo, listTodos, completeTodo, deleteTodo, clearTodos, listPendingTodos } from "./todos.js";

const command = process.argv[2];
const text = process.argv[3];
const index = Number(process.argv[3]);

if (command === "add") {
    if (!text) {
        console.log("Please provide a text.")
        process.exit(1);
    }
    await addTodo(text);
}

if (command === "list") {
    await listTodos()
}

if (command === "complete") {
    await completeTodo(index);
}

if (command === "delete") {
   await deleteTodo(index);
}

if (command === "clear") {
    await clearTodos();
}

if (command === "pending") {
  await listPendingTodos();
}