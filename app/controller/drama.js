const Controller = require('egg').Controller;

class DramaController extends Controller {
  async create() {
    const { ctx, service } = this;

    // 从请求中获取剧本信息
    const drama = ctx.request.body;

    // 创建新的剧本
    await service.drama.createDrama(drama);

    // 返回新的剧本信息
    ctx.body = {
      code: 200,
    };
  }

  async findById() {
    const { ctx, service } = this;
    console.log(ctx.request.body);
    const { id } = ctx.request.body;

    // 根据 ID 查找剧本
    const drama = await service.drama.findDramaById(id);

    // 返回剧本信息
    ctx.body = { data: drama, code: 200 };
  }

  async update() {
    const { ctx, service } = this;
    const { id } = ctx.request.body;
    const updates = {
      name: ctx.request.body.name,
      time: ctx.request.body.time,
      type: ctx.request.body.type,
      process: ctx.request.body.process,
      introduce: ctx.request.body.introduce,
    };

    // 更新剧本信息
    await service.drama.updateDrama(id, updates);

    // 返回更新后的剧本信息
    ctx.body = { code: 200 };
  }

  async delete() {
    const { ctx, service } = this;
    const { id } = ctx.request.body;

    // 删除剧本
    const deletedDrama = await service.drama.deleteDrama(id);

    // 返回删除的剧本信息
    ctx.body = deletedDrama;
  }

  async list() {
    const { ctx, service } = this;
    const { keyword, current, pageSize } = ctx.request.body;

    const result = await service.drama.getList({ keyword, current, pageSize });
    ctx.body = {
      code: 200,
      data: result,
    };
  }
}

module.exports = DramaController;
