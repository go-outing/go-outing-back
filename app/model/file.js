module.exports = app => {
  const { STRING } = app.Sequelize;

  const File = app.model.define(
    'file',
    {
      id: {
        type: STRING,
        primaryKey: true,
      },
    },
    {
      tableName: 'file',
    }
  );

  return File;
};
