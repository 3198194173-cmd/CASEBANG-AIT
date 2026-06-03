# CASEBANG-AIT 服务器部署

## 端口

| 服务 | PM2 名称 | 端口 | 路径 |
|------|----------|------|------|
| ai-auto | `ai-auto` | 3456 | `/AI/` |
| 门户 (Next.js) | `casebang-ait` | **3000** | `/` |

> 说明书中的 `3460` 适用于旧的 Express 门户；当前仓库为 Next.js，默认 **3000**。

## PM2（standalone，不要用 `npm start` / `next start`）

`next.config.ts` 启用了 `output: "standalone"`，生产应运行 `.next/standalone/server.js`。

```bash
cd ~/CASEBANG-AIT
npm run build          # 会自动复制 public + .next/static 到 standalone
pm2 delete casebang-ait 2>/dev/null || true
pm2 start ecosystem.config.cjs
pm2 save
pm2 logs casebang-ait --lines 20
curl -sI http://127.0.0.1:3000/ | head -5
```

更新代码后：`git pull && npm run build && pm2 restart casebang-ait`

全局安装 PM2 若报 `EACCES`，可跳过（本机已有 PM2），或使用：

```bash
sudo npm install -g pm2
```

## Nginx

1. 找到站点配置：`sudo ls /etc/nginx/sites-enabled/`
2. 编辑 `casebang.tech` 的 `server { listen 443 ssl; ... }` 块
3. **删除或注释**旧的 `location /` 指向 ai-auto 的配置
4. 将 `deploy/nginx-casebang-portal.conf.snippet` 中的 `location` 粘贴进去（`/AI/` 在 `/` 之前）
5. 测试并重载：

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## 验收

- https://casebang.tech/ → 门户首页 200
- https://casebang.tech/AI/ → ai-auto 正常
