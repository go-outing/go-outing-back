/* eslint valid-jsdoc: "off" */

'use strict';

/**
 * @param {Egg.EggAppInfo} appInfo app info
 */
module.exports = appInfo => {
  /**
   * built-in config
   * @type {Egg.EggAppConfig}
   **/
  const config = (exports = {});

  // use for cookie sign key, should change to your own and keep security
  config.keys = appInfo.name + '_1686925472623_3316';

  // add your middleware config here
  config.middleware = [];

  config.sequelize = {
    dialect: 'mysql',
    host: 'localhost',
    port: 3306,
    database: 'go_outing',
    username: 'root',
    password: 'nN@123123', // jE9ePfaKlrdogb
    timezone: '+08:00',
  };

  config.security = {
    csrf: {
      enable: false,
    },
  };

  config.multipart = {
    mode: 'file',
  };


  // add your user config here

  const userConfig = {};
  userConfig.appId = 'wx59a11ff3f49ed04c';
  userConfig.appSecret = 'edfeca11d4867e28d64704e24fb7f32a';
  userConfig.root = [ 'olekJ41XLDieGQdM9fMGj47SZp5o', 'olekJ48h25gv7-akwLo6E8aVNjjE' ];

  const middleware = [ 'token' ];

  return {
    ...config,
    ...userConfig,
    middleware,
  };
};
