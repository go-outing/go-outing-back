// app/model/activity.js

module.exports = app => {
  const { STRING, INTEGER, DATE, JSON } = app.Sequelize;

  const Activity = app.model.define(
    'activity',
    {
      id: {
        type: STRING,
        primaryKey: true,
        allowNull: false,
      },
      openid: STRING,
      dramaId: STRING,
      schedule: { type: INTEGER, defaultValue: 0 }, // 进度
      status: { type: INTEGER, defaultValue: 0 }, // 0 未开始 1进行中 2 已结束
      score: { type: INTEGER, defaultValue: 0 },
      scoreRecord: { type: JSON, defaultValue: [] },
      startTime: {
        type: DATE,
      },
      experience: {
        type: INTEGER,
      },
    },
    {
      tableName: 'activity',
    }
  );

  return Activity;
};
