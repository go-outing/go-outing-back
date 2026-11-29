const Controller = require('egg').Controller;
const jwt = require('jsonwebtoken');

class UserController extends Controller {
  // 获取openid session_key
  async codeToSessionAndId(code) {
    const { ctx } = this;
    const { appId, appSecret } = ctx.app.config;
    const { res } = await ctx.curl(
      `https://api.weixin.qq.com/sns/jscode2session?appid=${appId}&secret=${appSecret}&js_code=${code}&grant_type=authorization_code`,
      {
        // 自动解析 JSON response
        dataType: 'json',
        // 3 秒超时
        timeout: 3000,
      }
    );
    if (res.status === 200) {
      return res.data;
    }
  }

  // 登录 查询openid是否存在 没有则添加用户 并记录创建时间
  async login() {
    const { ctx } = this;
    const { code } = ctx.request.body;
    const { openid, unionid } = await this.codeToSessionAndId(code);
    const user = await ctx.service.user.findByOpenid(openid);
    let response = {};
    if (!user) {
      // 添加用户
      const userData = {
        openid,
        unionid,
        ...ctx.request.body,
      };
      delete userData.code;
      const userModel = await ctx.service.user.addUser(userData);
      response = userModel.dataValues;
      delete response.openid;
      delete response.unionid;
    } else {
      // 修改用户
      const userData = {
        openid,
        unionid,
        ...ctx.request.body,
      };
      await ctx.service.user.updateUser(openid, userData);
      const userModel = await ctx.service.user.findByOpenid(openid);
      response = userModel.dataValues;
      delete response.openid;
      delete response.unionid;
    }
    const payload = { openid, unionid };
    const secret = ctx.app.config.appId;
    const token = jwt.sign(payload, secret, { expiresIn: '168h' });
    ctx.body = {
      data: { token, ...response },
      code: 200,
    };
  }

  // 增加用户
  async addUser() {
    const { ctx } = this;
    const { openid, nickName, school, level, score } = ctx.request.body;
    const result = await ctx.service.user.addUser({
      openid,
      nickName,
      school,
      level,
      score,
    });
    ctx.body = {
      result,
    };
  }

  // 查询用户
  async getUser() {
    const { ctx } = this;
    const user = await ctx.service.user.findByOpenid(ctx.request.body.openid);
    ctx.body = user;
  }

  // 删除用户
  async deleteUser() {
    const { ctx } = this;
    const { openid } = ctx.request.body;
    const user = await ctx.service.user.destroyByOpenid(openid);
    ctx.body = user;
  }

  // 修改用户
  async updateUser() {
    const { ctx } = this;
    const { openid } = ctx.state;
    const {
      nickName,
      school,
      level,
      score,
      gender,
      avatarUrl,
      city,
      country,
      language,
      province,
      phone,
    } = ctx.request.body;
    const { dataValues } = await ctx.service.user.updateUser(openid, {
      nickName,
      school,
      level,
      score,
      gender,
      avatarUrl,
      city,
      country,
      language,
      province,
      phone,
    });

    const payload = { openid, unionid: dataValues.unionid };
    const secret = ctx.app.config.appId;
    const token = jwt.sign(payload, secret, { expiresIn: '168h' });

    delete dataValues.openid;
    delete dataValues.unionid;

    console.log(dataValues);
    ctx.body = {
      code: 200,
      data: { token, ...dataValues },
    };
  }

  async rank() {
    const { ctx } = this;
    const { openid } = ctx.state;
    const { dramaId, type } = ctx.request.body;

    const rank = await ctx.service.user.rank(openid, { dramaId, type });

    ctx.body = {
      code: 200,
      data: rank,
    };
  }

  async isadmin() {
    const { ctx } = this;
    const { openid } = ctx.state;
    const adminList = await ctx.service.user.adminList();
    const list = adminList.map(item => {
      return item.openid;
    });
    const adminAndRoot = Array.from(new Set([ ...list, ...ctx.app.config.root ]));
    const isadmin = adminAndRoot.includes(openid);

    ctx.body = {
      code: 200,
      data: isadmin,
    };
  }

  async isroot() {
    const { ctx } = this;
    const { openid } = ctx.state;
    const isroot = ctx.app.config.root.includes(openid);
    ctx.body = {
      code: 200,
      data: isroot,
    };
  }


  // only root can get admin list
  async adminList() {
    const { ctx } = this;
    const { openid } = ctx.state;
    if (ctx.app.config.root.includes(openid)) {
      const adminList = await ctx.service.user.adminList();
      const list = adminList.map(item => {
        return item.openid;
      });
      const result = Array.from(new Set([ ...list, ...ctx.app.config.root ])).map(item => {
        return { id: item };
      });

      ctx.body = {
        code: 200,
        data: result,
      };
    } else {
      ctx.body = {
        code: 400,
        msg: 'error',
      };
    }
  }

  // only root can add
  async adminAdd() {
    const { ctx } = this;
    const { openid } = ctx.state;
    const { id } = ctx.request.body;
    if (ctx.app.config.root.includes(openid)) {
      const result = await ctx.service.user.updateUser(id, { admin: 1 });
      ctx.body = {
        code: 200,
        data: result,
      };
    } else {
      ctx.body = {
        code: 400,
        msg: 'error',
      };
    }
  }

  async admindelete() {
    const { ctx } = this;
    const { id } = ctx.request.body;
    const { openid } = ctx.state;
    if (ctx.app.config.root.includes(openid) && !ctx.app.config.root.includes(id)) {
      const result = await ctx.service.user.updateUser(id, { admin: 0 });
      ctx.body = {
        code: 200,
        data: result,
      };
    } else {
      ctx.body = {
        code: 400,
        msg: 'error',
      };
    }
  }
}

module.exports = UserController;
