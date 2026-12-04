# 山区设备站点联调

一个站点有库房边缘盒、休眠终端及常在线终端。演练根据操作和真实回执驱动外部本机进程。

设备格式和单位参见 [设备资料](protocol.md)。合成数据在 `data/site.json`。

## 本机运行

使用 Node.js 22.14.0。首次安装所需 npm 依赖以锁文件为准。

- `npm ci --ignore-scripts --no-audit --no-fund` 安装本地 MQTT 运行依赖。
- `npm run inspect` 查看合成资料的分类和记录数量。也可给命令传入其他符合格式的 JSON 文件路径。
- `npm run build` 检查资料查看入口的 JavaScript 语法。
- `npm test` 校核设备资料与样本的关键关联，并验证本机 MQTT 代理和客户端能通信。

## 容器运行

使用 `docker build -t depot-link-rehearsal .` 创建同版本运行环境，再执行 `docker run --rm depot-link-rehearsal` 校核合成资料。
