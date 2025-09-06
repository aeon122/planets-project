const { Sequelize, DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  dialect: 'mysql',
  logging: false,
});

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  passwordHash: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'users', timestamps: true });

User.prototype.checkPassword = function(password) {
  return bcrypt.compare(password, this.passwordHash);
};

const Planet = sequelize.define('Planet', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true }
}, { tableName: 'planets', timestamps: false });

const Question = sequelize.define('Question', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  body: { type: DataTypes.TEXT, allowNull: false }
}, { tableName: 'questions', timestamps: true });

const Answer = sequelize.define('Answer', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  body: { type: DataTypes.TEXT, allowNull: false }
}, { tableName: 'answers', timestamps: true });

// Associations
User.hasMany(Question, { foreignKey: 'userId' });
Question.belongsTo(User, { foreignKey: 'userId' });

Planet.hasMany(Question, { foreignKey: 'planetId' });
Question.belongsTo(Planet, { foreignKey: 'planetId' });

Question.hasMany(Answer, { foreignKey: 'questionId' });
Answer.belongsTo(Question, { foreignKey: 'questionId' });

User.hasMany(Answer, { foreignKey: 'userId' });
Answer.belongsTo(User, { foreignKey: 'userId' });

async function seed() {
  // Ensure planets
  const [earth]   = await Planet.findOrCreate({ where: { name: 'Earth' } });
  const [mars]    = await Planet.findOrCreate({ where: { name: 'Mars' } });
  const [jupiter] = await Planet.findOrCreate({ where: { name: 'Jupiter' } });

  // Ensure demo user
  let demoUser = await User.findOne({ where: { username: 'demo' } });
  if (!demoUser) {
    const pw = await bcrypt.hash('Purple-Rings!Planet#49281', 10);
    demoUser = await User.create({
      username: 'demo',
      email: 'demo@example.com',
      passwordHash: pw
    });
  }

  // Earth Q&A
  const [earthQ] = await Question.findOrCreate({
    where: { title: 'How many continents are on Earth?' },
    defaults: {
      body: 'Geography question about Earth.',
      userId: demoUser.id,
      planetId: earth.id
    }
  });
  await Answer.findOrCreate({
    where: { body: 'Earth has 7 continents.' },
    defaults: { userId: demoUser.id, questionId: earthQ.id }
  });

  // Mars Q&A
  const [marsQ] = await Question.findOrCreate({
    where: { title: 'Why is Mars called the Red Planet?' },
    defaults: {
      body: 'Looking for an explanation about Mars’ reddish appearance.',
      userId: demoUser.id,
      planetId: mars.id
    }
  });
  await Answer.findOrCreate({
    where: { body: 'Its surface is rich in iron oxide (rust), which makes it look red.' },
    defaults: { userId: demoUser.id, questionId: marsQ.id }
  });

  // Jupiter Q&A
  const [jupQ] = await Question.findOrCreate({
    where: { title: 'What is the Great Red Spot on Jupiter?' },
    defaults: {
      body: 'Curious about this giant storm feature.',
      userId: demoUser.id,
      planetId: jupiter.id
    }
  });
  await Answer.findOrCreate({
    where: { body: 'A massive storm larger than Earth that has raged for centuries.' },
    defaults: { userId: demoUser.id, questionId: jupQ.id }
  });
}

module.exports = { sequelize, User, Planet, Question, Answer, seed };
