import { addTodo } from "./todos.js";

const command = process.argv[2];
const text = process.argv[3];

if (command === "add") {
    await addTodo(text);
}