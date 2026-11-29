// app/controller/activity.js
const Controller = require('egg').Controller;

class ActivityController extends Controller {
  async create() {
    const { ctx, service } = this;
    const activity = ctx.request.body;
    const result = await service.activity.create(activity);
    ctx.body = { result, code: 200 };
  }

  async getById() {
    const { ctx, service } = this;
    const id = ctx.request.body.id;
    const result = await service.activity.getById(id);
    ctx.body = {
      code: 200,
      data: result,
    };
  }

  async updateById() {
    const { ctx, service } = this;
    const id = ctx.request.body.id;
    const updates = ctx.request.body;
    const result = await service.activity.updateById(id, updates);
    ctx.body = {
      code: 200,
      data: result,
    };
  }

  async deleteById() {
    const { ctx, service } = this;
    const id = ctx.request.body.id;
    const result = await service.activity.deleteById(id);
    ctx.body = { data: result, code: 200 };
  }

  /**
   * anticipate 是否参加
   */
  async list() {
    const { ctx, service } = this;
    const { anticipate } = ctx.request.body;
    const { openid } = ctx.state;
    let result;
    if (anticipate === undefined) {
      result = await service.activity.listAll();
    } else {
      result = await service.activity.list({ anticipate, openid });
    }
    const formateResult = result.map(item => {
      delete item.openid;
      return item;
    });
    ctx.body = {
      code: 200,
      data: formateResult,
    };
  }

  async statistics() {
    const { ctx, service } = this;
    const { openid } = ctx.state;
    const result = await Promise.all([
      await service.activity.list({
        anticipate: 'true',
        openid,
      }),
      await service.activity.list({
        anticipate: 'false',
        openid,
      }),
    ]);

    ctx.body = {
      code: 200,
      data: {
        anticipated: result[0].length,
        notAnticipated: result[1].length,
      },
    };
  }
}

module.exports = ActivityController;
