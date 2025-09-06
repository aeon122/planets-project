const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Planet, Question, Answer, User } = require('../models');

router.get('/planets', async (req, res) => {
  const planets = await Planet.findAll({ order: [['name','ASC']] });
  res.json(planets);
});

router.get('/planets/:id/questions', async (req, res) => {
  const { id } = req.params;
  const questions = await Question.findAll({
    where: { planetId: id },
    include: [
      { model: User, attributes: ['id','username'] },
      { model: Answer, include: [{ model: User, attributes: ['id','username'] }] }
    ],
    order: [['createdAt','DESC']]
  });
  res.json(questions);
});

router.post('/questions', auth, async (req, res) => {
  const { title, body, planetId } = req.body;
  if (!title || !body || !planetId) return res.status(400).json({ message: 'Missing fields' });
  const q = await Question.create({ title, body, planetId, userId: req.user.id });
  res.json(q);
});

router.post('/questions/:id/answers', auth, async (req, res) => {
  const { id } = req.params;
  const { body } = req.body;
  if (!body) return res.status(400).json({ message: 'Missing answer body' });
  const answer = await Answer.create({ body, questionId: id, userId: req.user.id });
  res.json(answer);
});

module.exports = router;
