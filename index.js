import express from 'express';
import { getTodos, getTodo } from './todos.controllers.js';

const app = express();

app.route('/').get(getTodos);
app.route('/todos/:id').get(getTodo);

export default app;
