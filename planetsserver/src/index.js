require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize, seed } = require('./models');
const authRoutes = require('./routes/auth');
const apiRoutes = require('./routes/api');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/api', apiRoutes);

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    await sequelize.sync({ alter: true });
    await seed();
    app.listen(PORT, () => console.log(`Planets server running on port ${PORT}`));
  } catch (err) {
    console.error('Unable to start app', err);
  }
}

start();
