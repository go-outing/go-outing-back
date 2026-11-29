FROM node:16.20.0
ENV TZ Asia/Shanghai
RUN ln -fs /usr/share/zoneinfo/${TZ} /etc/localtime \
    && echo ${TZ} > /etc/timezone
# 指定工作目录
WORKDIR /home/go-outing-backend
COPY package.json .
RUN npm install --production --registry=https://registry.npm.taobao.org
COPY . .

# 指定时区
CMD npm run start