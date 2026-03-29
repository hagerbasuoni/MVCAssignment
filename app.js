import express from "express";
import todoRoutes from "./routes/todoRoutes.js"

const app = express();
app.use(express.json());//midleware
app.use("/api/todos", todoRoutes);
const port = 3333;
app.listen(port, () => {
    console.log(`App running on port ${port}...`);
});
