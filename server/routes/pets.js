const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Pet = require('../models/Pet');

// @route   GET api/pets
// @desc    Get all pets
// @access  Public
router.get('/', async (req, res) => {
  try {
    const pets = await Pet.find().sort({ createdAt: -1 });
    res.json(pets);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/pets/:id
// @desc    Get pet by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) {
      return res.status(404).json({ msg: 'Pet not found' });
    }
    res.json(pet);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Pet not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/pets
// @desc    Add a pet
// @access  Private
router.post('/', auth, async (req, res) => {
  const { name, breed, age, location, description, image } = req.body;

  try {
    const newPet = new Pet({
      name,
      breed,
      age,
      location,
      description,
      image,
      owner: req.user.id
    });

    const pet = await newPet.save();
    res.json(pet);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
