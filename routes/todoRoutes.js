import { Router } from "express";
import * as todoController from "../controllers/todoController.js";
const Routes = Router();
Routes.get("/", todoController.getAllTodo);
Routes.get("/:id", todoController.getTodoById);
Routes.post("/", todoController.creatNewtodo);
Routes.put("/:id", todoController.updateTodo); 
Routes.delete("/:id", todoController.deleteTodo);
export default Routes;