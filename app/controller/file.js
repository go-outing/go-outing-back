const app = require('egg');
const path = require('path');
const fs = require('fs');

// controller
class FileController extends app.Controller {
  async list() {
    const { ctx, service } = this;
    const files = await service.file.list();
    ctx.body = {
      code: 200,
      data: files,
    };
  }

  async delete() {
    const { ctx, service } = this;
    const { id } = ctx.request.body;
    const result = await service.file.delete(id);
    ctx.body = { code: 200, data: result };
  }

  async upload() {
    const { ctx, service } = this;
    const fileInfo = ctx.request.files[0]; // 从请求中获取上传的文件
    const file = await service.file.upload(fileInfo);
    ctx.body = { code: 200, data: file };
  }

  async getFile() {
    const { ctx, app } = this;
    const filenameAndQuery = ctx.request.url.split('/file/drama/')[1];
    const filename = filenameAndQuery.split('?')[0];
    const type = filenameAndQuery.split('?')[1].split('=')[1];

    // 获取图片文件的路径
    const imagePath = path.join(app.baseDir, '../', 'upload-file', 'drama');

    try {
      // 读取图片文件
      const imageContent = fs.readFileSync(`${imagePath}/${filename}`);

      // 设置响应头部
      ctx.set('Content-Type', type);

      // 发送图片文件作为响应
      ctx.body = imageContent;
    } catch (error) {
      // 处理错误
      ctx.status = 404;
      ctx.body = 'Image not found';
    }
  }
}

module.exports = FileController;
