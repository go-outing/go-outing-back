// app/service/ticket.js
const Service = require('egg').Service;

const { v4: uuidv4 } = require('uuid');

class TicketService extends Service {
  async create(dramaId, phone, experience) {
    const { ctx } = this;
    const id = uuidv4();
    const ticket = await ctx.model.Ticket.create({ dramaId, phone, experience, id });
    return ticket;
  }

  async findById(id) {
    const { ctx } = this;
    const ticket = await ctx.model.Ticket.findOne({ where: { id } });
    return ticket;
  }

  async deleteById(id) {
    const { ctx } = this;
    const result = await ctx.model.Ticket.destroy({ where: { id } });
    return result;
  }

  async consume(ticketId, openid) {
    const { ctx } = this;
    const ticket = await ctx.model.Ticket.findOne({ where: { id: ticketId } });
    if (!ticket) {
      throw new Error('Ticket not found');
    }
    if (ticket.useTime) {
      throw new Error('Ticket has been used');
    }
    const result = await ticket.update({ useTime: new Date(), openid });
    return result;
  }

  async give(id, userId) {
    const { ctx } = this;
    const ticket = await ctx.model.Ticket.findOne({ where: { id } });
    if (!ticket) {
      throw new Error('Ticket not found');
    }
    if (ticket.useTime) {
      throw new Error('Ticket has been used');
    }
    const result = await ticket.update({ userId });
    return result;
  }

  async getList({ current, pageSize, phone, useTime }) {
    const { ctx, app } = this;
    const pagination = {};
    const where = {};
    if (current && pageSize) {
      pagination.offset = (current - 1) * pageSize;
      pagination.limit = pageSize;
    }

    if (phone) {
      where.phone = phone;
    }

    if (useTime) {
      where.useTime = {
        [app.Sequelize.Op.between]: [
          new Date(`${useTime} 00:00:00`),
          new Date(`${useTime} 23:59:59}`),
        ],
      };
    }

    const list = await ctx.model.Ticket.findAll({
      // eslint-disable-next-line
      attributes: ['phone', 'id', 'useTime', 'dramaId'],
      where,
      ...pagination,
    });

    const total = await ctx.model.Ticket.count({
      where,
    });
    return { list, total };
  }
}

module.exports = TicketService;
