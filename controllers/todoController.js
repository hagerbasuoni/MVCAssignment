import { todos } from "../models/todoModel.js";
export const getAllTodo = (req, res) => {
    const { search } = req.query;
    if (search) {
        const filtered = todos.filter((t) =>
            t.title.toLowerCase().includes(search.toLowerCase()),    
        );
       return res.status(200).json(filtered);
    }
  res.status(200).json(todos);
};
export const getTodoById = (req, res) => {
    const todo = todos.find(t => 
        t.id === parseInt(req.params.id)
    );
    if (!todo) {
     return res.status(404).send({ message: "Todo not found!" })
    } 
    res.status(200).json(todo);
}
export const creatNewtodo = (req, res) => {
    if (!req.body.title) {
       return res.status(400).send({message:"title is required!"})
    }
  const newid = todos.length >0 ? todos[todos.length - 1].id + 1:1;
  const newTodo = {
    id: newid,
    title: req.body.title,
    isCompleted: req.body.isCompleted || "false",
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
};
export const updateTodo = (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) {
     return res.status(404).send({ message: "Todo not found!" });
    }
    todo.title = req.body.title || todo.title;
    if (req.body.isCompleted !== undefined) {
      todo.isCompleted = req.body.isCompleted;
    }

    res.status(200).json(todo);
}
export const deleteTodo = (req, res) => {
  const index = todos.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Todo not found" });
  todos.splice(index, 1);
  res.status(200).json({ message: "Todo deleted successfully" });
};
