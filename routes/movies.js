const router = require('express').Router();
const Movie  = require('../models/Movie');

router.get('/',         async (_, res) => res.json(await Movie.find().sort('-createdAt')));
router.get('/:id',      async (req, res) => { const m = await Movie.findById(req.params.id); m ? res.json(m) : res.status(404).json({ error: 'Not found' }); });
router.post('/',        async (req, res) => { try { res.status(201).json(await Movie.create(req.body)); } catch (e) { res.status(400).json({ error: e.message }); } });
router.put('/:id',      async (req, res) => { const m = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); m ? res.json(m) : res.status(404).json({ error: 'Not found' }); });
router.delete('/:id',   async (req, res) => { await Movie.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); });

module.exports = router;
