import fs from "node:fs/promises";

const file = "todos.json";

/* function that reads JSON file */
async function getTodos() {
  try {
    const data = await fs.readFile("file", "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}