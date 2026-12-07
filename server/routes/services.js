const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

// GET all services
router.get('/', async (req, res, next) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    next(err);
  }
});

// POST a new service
router.post('/', async (req, res, next) => {
  try {
    const newService = new Service(req.body);
    const saved = await newService.save();
    res.json(saved);
  } catch (err) {
    next(err);
  }
});

// PUT update a service
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE a service
router.delete('/:id', async (req, res, next) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: 'Service deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
