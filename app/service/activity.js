// app/service/activity.js
const Service = require('egg').Service;

class ActivityService extends Service {
  async create(activity) {
    return await this.ctx.model.Activity.create(activity);
  }

  async getById(id) {
    const activity = await this.ctx.model.Activity.findByPk(id);
    const dataValues = activity.dataValues;
    const drama = await this.ctx.model.Drama.findByPk(dataValues.dramaId);
    delete dataValues.dramaId;
    delete dataValues.openid;
    dataValues.drama = drama;
    return {
      ...dataValues,
    };
  }

  async updateById(id, updates) {
    const activity = await this.ctx.model.Activity.findByPk(id);
    if (!activity) {
      return null;
    }
    return await activity.update(updates);
  }

  async deleteById(id) {
    const activity = await this.ctx.model.Activity.findByPk(id);
    if (!activity) {
      return null;
    }
    return await activity.destroy();
  }

  async list({ anticipate, openid }) {
    const { app } = this;
    // 参加的
    const activityModel = await this.ctx.model.Activity.findAll({
      where: { openid },
      // eslint-disable-next-line
      order: [['updatedAt', 'desc']],
    });

    const dramaList = [];
    const result = await Promise.all(
      activityModel.map(async activity => {
        const dataValues = activity.dataValues;
        const drama = await this.ctx.model.Drama.findByPk(dataValues.dramaId);
        dramaList.push(dataValues.dramaId);
        delete dataValues.dramaId;
        delete dataValues.openid;
        dataValues.drama = drama;
        return dataValues;
      })
    );

    if (anticipate === 'false') {
      // 未参加
      const notParticipate = await this.ctx.model.Drama.findAll({
        where: {
          id: {
            [app.Sequelize.Op.notIn]: dramaList,
          },
        },
      });
      return notParticipate;
    }

    return result;
  }

  async listAll() {
    const activityModel = await this.ctx.model.Activity.findAll();
    const result = await Promise.all(
      activityModel.map(async activity => {
        const dataValues = activity.dataValues;
        const drama = await this.ctx.model.Drama.findByPk(dataValues.dramaId);
        delete dataValues.dramaId;
        delete dataValues.openid;
        dataValues.drama = drama;
        return dataValues;
      })
    );
    return result;
  }
}

module.exports = ActivityService;
