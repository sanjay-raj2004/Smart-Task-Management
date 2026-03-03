const express = require('express');
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.post('/', [body('title').notEmpty()], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { title, description, dueDate, priority, status, tags } = req.body;
    // Suggest priority if not provided
    let suggestedPriority = priority || 'Low';
    if (!priority && dueDate) {
      const days = (new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24);
      if (days <= 1) suggestedPriority = 'High';
      else if (days <= 3) suggestedPriority = 'Medium';
    }
    const task = new Task({ title, description, dueDate, priority: suggestedPriority, status, tags, owner: req.user.id });
    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, status, priority, search, sortBy = 'createdAt', order = 'desc' } = req.query;
    const query = { owner: req.user.id };
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (search) query.$or = [{ title: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }, { tags: { $in: [new RegExp(search, 'i')] } }];
    const skip = (page - 1) * limit;
    const tasks = await Task.find(query).sort({ [sortBy]: order === 'desc' ? -1 : 1 }).skip(skip).limit(parseInt(limit));
    const total = await Task.countDocuments(query);
    res.json({ tasks, total, page: parseInt(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate({ _id: req.params.id, owner: req.user.id }, req.body, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Analytics endpoint
router.get('/analytics/summary', async (req, res) => {
  try {
    const owner = req.user.id;
    const completed = await Task.countDocuments({ owner, status: 'Completed' });
    const pending = await Task.countDocuments({ owner, status: { $ne: 'Completed' } });
    const byPriority = await Task.aggregate([
      { $match: { owner: require('mongoose').Types.ObjectId(owner) } },
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);
    res.json({ completed, pending, byPriority });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
