const Service = require('egg').Service;

class DramaService extends Service {
  async createDrama(drama) {
    const { ctx } = this;
    const { name, type, process, introduce, time } = drama;

    // 创建新的剧本
    await ctx.model.Drama.create({
      name,
      time,
      type,
      process,
      introduce,
    });
    return;
  }

  async findDramaById(id) {
    const { ctx } = this;

    // 根据 ID 查找剧本
    const drama = await ctx.model.Drama.findByPk(id);
    return drama;
  }

  async updateDrama(id, updates) {
    const { ctx } = this;

    // 查找剧本并更新
    const drama = await ctx.model.Drama.findByPk(id);
    if (!drama) {
      return null;
    }
    await drama.update(updates);

    return drama;
  }

  async deleteDrama(id) {
    const { ctx } = this;

    // 根据 ID 删除剧本
    const drama = await ctx.model.Drama.findByPk(id);
    if (!drama) {
      return null;
    }
    await drama.destroy();

    return drama;
  }

  async getList({ keyword, current, pageSize }) {
    const { ctx, app } = this;
    const pagination = {};
    if (current && pageSize) {
      pagination.offset = (current - 1) * pageSize;
      pagination.limit = pageSize;
    }

    const list = await ctx.model.Drama.findAll({
      // eslint-disable-next-line
      attributes: ['name', 'id'],

      where: {
        name: {
          [app.Sequelize.Op.like]: `%${keyword}%`,
        },
      },

      ...pagination,
    });

    const total = await ctx.model.Drama.count({
      where: {
        name: {
          [app.Sequelize.Op.like]: `%${keyword}%`,
        },
      },
    });
    return { list, total };
  }
}

module.exports = DramaService;
