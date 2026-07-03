import express from "express";
import {
  addTodo,
  getAllTodos,
  getSingleTodo,
  deleteTodo,
  updateTodo,
} from "../controler/todo.controler.js";

const router = express.Router();

router.get("/todos", getAllTodos);
router.post("/todo", addTodo);
router.get("/todo/:id", getSingleTodo);
router.delete("/todo/:id", deleteTodo);
router.put("/todo/:id", updateTodo);

export default router;