// service
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const app = require('egg');

class FileService extends app.Service {
  async list() {
    const { ctx } = this;
    const files = await ctx.model.File.findAll();

    return files;
  }

  async delete(id) {
    const { ctx, app } = this;
    const file = await ctx.model.File.findByPk(id);
    if (!file) {
      return false;
    }

    const targetDir = path.join(app.baseDir, '../', 'upload-file', 'drama');
    fs.unlinkSync(`${targetDir}/${id}`);
    await file.destroy();
    return true;
  }

  async upload(fileInfo) {
    const { ctx, app } = this;
    const id = uuidv4();
    const { filepath: filePath } = fileInfo;
    const targetDir = path.join(app.baseDir, '../', 'upload-file', 'drama');
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    const targetPath = path.join(targetDir, id);
    fs.copyFileSync(filePath, targetPath);
    fs.unlinkSync(filePath);

    const file = await ctx.model.File.create({ id });

    return file;
  }
}

module.exports = FileService;
