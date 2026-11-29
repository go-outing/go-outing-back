// app/controller/ticket.js
const Controller = require('egg').Controller;
const { v4: uuidv4 } = require('uuid');

class TicketController extends Controller {
  async create() {
    const { ctx, service } = this;
    const { dramaId, phone, experience } = ctx.request.body;
    const ticket = await service.ticket.create(dramaId, phone, experience);
    ctx.body = {
      code: 200,
      data: `${ticket.id}`,
    };
  }

  async findById() {
    const { ctx, service } = this;
    const { id } = ctx.request.body;
    const ticket = await service.ticket.findById(id);
    if (!ticket) {
      ctx.status = 404;
    } else {
      ctx.body = ticket;
    }
  }

  async deleteById() {
    const { ctx, service } = this;
    const { id } = ctx.request.body;
    const result = await service.ticket.deleteById(id);
    console.log(result);
    if (result === 0) {
      ctx.body = {
        code: 400,
        msg: '删除失败',
      };
    } else {
      ctx.body = {
        code: 200,
      };
    }
  }

  async consume() {
    // 先消费票据 再创建活动
    const { ctx, service } = this;
    const { ticketId } = ctx.request.body;
    const { openid } = ctx.state;
    try {
      const ticketRes = await service.ticket.consume(ticketId, openid);
      console.log('ticketRes', ticketRes);
      await service.user.updateUser(openid, {
        phone: ticketRes.dataValues.phone,
      });
      const id = uuidv4();
      const activityRes = await service.activity.create({
        id,
        openid,
        dramaId: ticketRes.dataValues.dramaId,
        experience: ticketRes.dataValues.experience,
      });
      console.log('activityRes', activityRes);
      ctx.body = {
        code: 200,
        data: activityRes.id,
      };
    } catch (err) {
      ctx.body = {
        code: 400,
        msg: err.message,
      };
    }
  }

  async give() {
    const { ctx, service } = this;
    const { id } = ctx.request.body;
    const { userId } = ctx.request.body;
    try {
      const result = await service.ticket.give(id, userId);
      ctx.body = result;
    } catch (err) {
      ctx.status = 400;
      ctx.body = { message: err.message };
    }
  }

  async list() {
    const { ctx, service } = this;
    const { current, pageSize, phone, useTime } = ctx.request.body;
    const result = await service.ticket.getList({
      current,
      pageSize,
      phone,
      useTime,
    });
    ctx.body = {
      code: 200,
      data: result,
    };
  }
}

module.exports = TicketController;
