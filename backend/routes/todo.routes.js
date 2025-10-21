const express = require('express');
const router = express.Router();
const {createTodo,getTodo,upDateTodo, deleteTodo} = require('../controller/todo.controller');
const authenticate = require('../middleware/authorized');

router.post('/create',authenticate,createTodo);
router.get('/fetch',authenticate,getTodo);
router.put('/update/:id',upDateTodo);
router.delete('/delete/:id',deleteTodo);

module.exports = router;