
// app/model/ticket.js
module.exports = app => {
  const { STRING, DATE, INTEGER } = app.Sequelize;

  const Ticket = app.model.define(
    'ticket',
    {
      id: {
        type: STRING,
        primaryKey: true,
        allowNull: false,
      },
      dramaId: {
        type: STRING,
        allowNull: false,
      },
      openid: {
        type: STRING,
      },
      phone: {
        type: STRING,
        allowNull: false,
      },
      useTime: {
        type: DATE,
      },
      experience: {
        type: INTEGER,
        defaultValue: 0, // 0 非体验 1 体验
      },
    },
    {
      tableName: 'ticket',
    }
  );

  return Ticket;
};
