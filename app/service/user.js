// app/service/user.js

const Service = require('egg').Service;

class UserService extends Service {
  // 增加用户
  async addUser({
    openid,
    nickName,
    school,
    level,
    score,
    activities,
    unionid,
    city,
    country,
    gender,
    language,
    province,
    avatarUrl,
    phone,
  }) {
    const user = await this.ctx.model.User.create({
      openid,
      nickName,
      school,
      level,
      score,
      activities,
      unionid,
      city,
      country,
      gender,
      language,
      province,
      avatarUrl,
      phone,
    });
    return user;
  }

  // 查询用户
  async findByOpenid(openid) {
    const user = await this.ctx.model.User.findOne({
      where: { openid },
    });
    return user;
  }

  // 删除用户
  async destroyByOpenid(openid) {
    const { ctx } = this;
    const result = await ctx.model.User.destroy({
      where: {
        openid,
      },
    });
    return result;
  }

  // 修改用户
  async updateUser(
    openid,
    {
      nickName,
      school,
      level,
      score,
      activities,
      city,
      country,
      gender,
      language,
      province,
      avatarUrl,
      phone,
      admin,
    }
  ) {
    const user = await this.findByOpenid(openid);
    if (!user) {
      throw new Error('Data not found');
    }

    const updateData = {};

    const updateColumns = [
      { nickName },
      { school },
      { level },
      { score },
      { activities },
      { city },
      { country },
      { gender },
      { language },
      { province },
      { avatarUrl },
      { phone },
      { admin },
    ];

    console.log(updateColumns);

    updateColumns.forEach((unit, index) => {
      const keys = Object.keys(unit);
      console.log(unit);
      console.log(index);
      console.log(keys);
      if (unit[keys[0]]) {
        updateData[keys[0]] = unit[keys[0]];
      }
    });
    console.log(updateData);

    await user.update(updateData);
    return user;
  }

  async rank(openid, { dramaId }) {
    const { ctx, app } = this;
    const activities = await ctx.model.Activity.findAll({
      where: {
        dramaId,
      },
      attributes: {
        include: [
          [
            app.Sequelize.literal('DATEDIFF(updated_at, start_time)'),
            'duration',
          ],
        ],
      },
      // eslint-disable-next-line array-bracket-spacing
      order: [['duration', 'ASC']],
    });
    let rank;
    // 计算排名
    for (let i = 0; i < activities.length; i++) {
      if (activities[i].dataValues.openid === openid) {
        rank = i + 1;
        break;
      }
    }
    return rank;
  }

  async adminList() {
    const users = await this.ctx.model.User.findAll({
      where: {
        admin: 1,
      },
    });
    return users;
  }
}

module.exports = UserService;
