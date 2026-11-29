const { v4: uuidv4 } = require('uuid');

module.exports = app => {
  const { STRING, JSON, INTEGER } = app.Sequelize;

  const Drama = app.model.define(
    'drama',
    {
      id: {
        type: STRING,
        primaryKey: true,
        allowNull: false,
        defaultValue: uuidv4(),
      },
      name: {
        type: STRING,
        allowNull: false,
      },
      time: {
        type: INTEGER,
        allowNull: false,
      },
      introduce: {
        type: STRING,
        allowNull: false,
      },
      type: {
        type: STRING,
        allowNull: false,
      },
      process: {
        type: JSON,
        allowNull: false,
      },
    },
    {
      tableName: 'drama',
    }
  );

  return Drama;
};
