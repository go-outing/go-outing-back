const path = require('path');

module.exports = appInfo => {
  const config = exports = {};

  config.logger = {
    level: 'INFO', // 设置日志级别，例如 INFO、DEBUG、WARN 等
    consoleLevel: 'INFO', // 控制台日志级别
    dir: path.join(__dirname, '../logs/prod/app'),
  };

  config.cluster = {
    https: {
      key: path.join(appInfo.baseDir, 'httpskey/server.key'),
      cert: path.join(appInfo.baseDir, 'httpskey/server.crt'),
    },
  };

  // 数据库
  config.sequelize = {
    dialect: 'mysql',
    host: 'mysql_spirits',
    port: 3306,
    database: 'go_outing',
    username: 'root',
    password: 'jE9ePfaKlrdogb',
    timezone: '+08:00',
  };
  // 数据库容器启动
  //  docker run --network=go_outing_network -e MYSQL_DATABASE=go_outing -e MYSQL_ROOT_PASSWORD=jE9ePfaKlrdogb -p 3306:3306 -d --name mysql_spirits mysql:latest
  return config;
};
