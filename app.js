// app.js
module.exports = app => {
  app.beforeStart(async () => {
    // 所有的插件都已启动完毕，在这里可以开始加载应用的其它部分，如：模型、中间件等
    await app.model.sync();
  });
};
