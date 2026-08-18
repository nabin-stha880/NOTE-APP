const mongoose = require('mongoose');
const Task = require('../models/Task');

const allowedFields = ['title', 'description', 'isCompleted', 'dueDate'];

function validateTaskInput(input, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!input || Array.isArray(input) || typeof input !== 'object') {
    return { errors: ['Request body must be a JSON object'], data };
  }

  if (!partial && !Object.prototype.hasOwnProperty.call(input, 'title')) {
    errors.push('Title is required');
  }

  for (const key of Object.keys(input)) {
    if (!allowedFields.includes(key)) {
      errors.push(`Unknown field: ${key}`);
    }
  }

  if (Object.prototype.hasOwnProperty.call(input, 'title')) {
    if (typeof input.title !== 'string' || input.title.trim().length === 0) {
      errors.push('Title cannot be empty');
    } else if (input.title.trim().length > 100) {
      errors.push('Title must not exceed 100 characters');
    } else {
      data.title = input.title.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(input, 'description')) {
    if (typeof input.description !== 'string' && input.description !== null) {
      errors.push('Description must be a string');
    } else {
      data.description = input.description === null ? undefined : input.description.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(input, 'isCompleted')) {
    if (typeof input.isCompleted !== 'boolean') {
      errors.push('isCompleted must be a boolean');
    } else {
      data.isCompleted = input.isCompleted;
    }
  }

  if (Object.prototype.hasOwnProperty.call(input, 'dueDate')) {
    if (input.dueDate === null) {
      data.dueDate = undefined;
    } else if (typeof input.dueDate !== 'string' || Number.isNaN(Date.parse(input.dueDate))) {
      errors.push('dueDate must be a valid ISO date string');
    } else {
      data.dueDate = new Date(input.dueDate);
    }
  }

  if (partial && Object.keys(input).length === 0) {
    errors.push('Provide at least one field to update');
  }

  return { errors, data };
}

function ensureValidId(id) {
  if (!mongoose.isObjectIdOrHexString(id)) {
    const error = new Error('Invalid task ID');
    error.statusCode = 400;
    throw error;
  }
}

function validationResponse(res, errors) {
  return res.status(400).json({ success: false, message: 'Validation failed', errors });
}

async function createTask(req, res, next) {
  try {
    const { errors, data } = validateTaskInput(req.body);
    if (errors.length) return validationResponse(res, errors);

    const task = await Task.create(data);
    return res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) {
    return next(error);
  }
}

async function getTasks(req, res, next) {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      if (req.query.completed !== 'true' && req.query.completed !== 'false') {
        return validationResponse(res, ['completed must be either true or false']);
      }
      filter.isCompleted = req.query.completed === 'true';
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, message: 'Tasks retrieved successfully', data: tasks });
  } catch (error) {
    return next(error);
  }
}

async function getTaskById(req, res, next) {
  try {
    ensureValidId(req.params.id);
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    return res.status(200).json({ success: true, message: 'Task retrieved successfully', data: task });
  } catch (error) {
    return next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    ensureValidId(req.params.id);
    const { errors, data } = validateTaskInput(req.body, { partial: true });
    if (errors.length) return validationResponse(res, errors);

    const task = await Task.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true
    });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    return res.status(200).json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) {
    return next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    ensureValidId(req.params.id);
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
