// app/model/user.js
module.exports = app => {
  const { STRING, INTEGER } = app.Sequelize;
  const User = app.model.define(
    'user',
    {
      id: { type: INTEGER, primaryKey: true, autoIncrement: true },
      openid: STRING,
      unionid: STRING,
      nickName: STRING,
      school: STRING,
      level: INTEGER,
      score: INTEGER,
      gender: INTEGER,
      avatarUrl: STRING,
      city: STRING,
      country: STRING,
      language: STRING,
      province: STRING,
      phone: STRING,
      admin: {
        type: INTEGER,
        defaultValue: 0,
      },
    },
    {
      tableName: 'user',
    }
  );
  return User;
};
