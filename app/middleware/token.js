const jwt = require('jsonwebtoken');

module.exports = () => {
  return async function validateToken(ctx, next) {
    const { url, header } = ctx.request;
    if (url !== '/api/user/login') {
      // 验证 JWT
      const { appId } = ctx.app.config;
      const decoded = jwt.verify(header.token, appId);
      if (decoded && decoded.openid) {
        ctx.state.openid = decoded.openid;
        await next();
      } else {
        ctx.body = {
          code: 1,
          msg: '登录已过期，请重新登录',
        };
      }
    } else {
      await next();
    }
  };
};
