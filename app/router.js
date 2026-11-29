'use strict';

/**
 * @param {Egg.Application} app - egg application
 */
module.exports = app => {
  const { router, controller } = app;
  router.post('/api/user/login', controller.user.login);
  router.post('/api/user/update', controller.user.updateUser);
  router.post('/api/user/rank', controller.user.rank);
  router.post('/api/user/adminlist', controller.user.adminList);
  router.post('/api/user/adminadd', controller.user.adminAdd);
  router.post('/api/user/isadmin', controller.user.isadmin);
  router.post('/api/user/isroot', controller.user.isroot);
  router.post('/api/user/admindelete', controller.user.admindelete);

  // 票据
  router.post('/api/ticket/create', controller.ticket.create);
  router.post('/api/ticket/get', controller.ticket.findById);
  router.post('/api/ticket/delete', controller.ticket.deleteById);
  router.post('/api/ticket/consume', controller.ticket.consume);
  router.post('/api/ticket/give', controller.ticket.give);
  router.post('/api/ticket/list', controller.ticket.list);

  // 剧本
  router.post('/api/drama/create', controller.drama.create);
  router.post('/api/drama/get', controller.drama.findById);
  router.post('/api/drama/delete', controller.drama.delete);
  router.post('/api/drama/update', controller.drama.update);
  router.post('/api/drama/list', controller.drama.list);

  // 活动
  router.post('/api/activity/create', controller.activity.create);
  router.post('/api/activity/get', controller.activity.getById);
  router.post('/api/activity/update', controller.activity.updateById);
  router.post('/api/activity/delete', controller.activity.deleteById);
  router.post('/api/activity/list', controller.activity.list);
  router.post('/api/activity/statistics', controller.activity.statistics);

  // 文件
  router.post('/api/file/list', controller.file.list);
  router.post('/api/file/delete', controller.file.delete);
  router.post('/api/file/upload', controller.file.upload);
  router.get('/file/drama/:id', controller.file.getFile);
};
