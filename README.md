# An Interrupted Friendship - Web Novel

一个基于 HTML/CSS/JS 的网页版小说阅读器，支持 GitHub 和 Vercel 部署。

## 功能特性

- 📖 **章节导航**：自动生成目录，支持点击跳转
- 🌓 **夜间模式**：一键切换日间/夜间主题
- 🔤 **字体调节**：支持调整字体大小（A+ / A-）
- 📱 **响应式设计**：完美适配手机、平板和电脑
- ⬅️➡️ **翻页导航**：上一页/下一页按钮

## 文件结构

```
novel-web/
├── index.html          # 主页面
├── style.css           # 样式文件
├── script.js           # JavaScript 逻辑
├── AN INTERRUPTED FRIENDSHIP.txt  # 小说原文
├── vercel.json         # Vercel 部署配置
└── README.md           # 说明文档
```

## 本地预览

1. 打开终端进入 `novel-web` 目录
2. 使用任意本地服务器启动：
   ```bash
   # 使用 Python
   python -m http.server 8000
   
   # 或使用 Node.js 的 http-server
   npx http-server
   ```
3. 浏览器访问 `http://localhost:8000`

## 部署到 GitHub

1. 创建新仓库（例如 `interrupted-friendship`）
2. 上传所有文件：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/interrupted-friendship.git
   git push -u origin main
   ```

## 部署到 Vercel

1. 登录 [Vercel](https://vercel.com)
2. 点击 "New Project"
3. 导入你的 GitHub 仓库
4. 点击 "Deploy"
5. 完成！你的小说网站将在线运行

## 自定义

- **字体大小**：修改 `style.css` 中的 `--font-size` 变量
- **主题颜色**：修改 `:root` 中的颜色变量
- **字体家族**：修改 `body` 的 `font-family` 属性

## 技术栈

- HTML5
- CSS3 (CSS Variables, Flexbox)
- Vanilla JavaScript (ES6+)
- 无需构建工具，纯静态网站

---
由 OpenClaw 生成 📚
