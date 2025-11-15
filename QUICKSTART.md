# 快速开始指南

## 🎯 最简单的启动方式

由于你的环境是WSL，npm在处理UNC路径时可能会有问题。以下是推荐的解决方案：

### 方案一：使用 yarn（最推荐）

```bash
# 1. 安装 yarn
npm install -g yarn

# 2. 使用 yarn 安装依赖
cd /home/cysheper/Code/web/AGT
yarn install

# 3. 启动项目
yarn dev
```

### 方案二：使用 pnpm

```bash
# 1. 安装 pnpm
npm install -g pnpm

# 2. 使用 pnpm 安装依赖
cd /home/cysheper/Code/web/AGT
pnpm install

# 3. 启动项目
pnpm dev
```

### 方案三：在纯WSL环境中使用npm

确保你在WSL终端（不是Windows终端访问WSL路径）中运行：

```bash
# 1. 确保在WSL终端中
cd /home/cysheper/Code/web/AGT

# 2. 清理并重新安装
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# 3. 启动项目
npm run dev
```

### 方案四：复制到Windows目录

```powershell
# 在Windows PowerShell中执行
# 将项目复制到Windows目录
xcopy /E /I \\wsl.localhost\Ubuntu\home\cysheper\Code\web\AGT C:\Projects\AGT

# 进入目录
cd C:\Projects\AGT

# 安装依赖
npm install

# 启动项目
npm run dev
```

## 🚀 启动成功后

浏览器会自动打开 `http://localhost:3000`

你会看到：
- 🏠 精美的首页，带有渐变背景
- 🎯 4个功能卡片（文字、图片、视频、音乐识别）
- 🚀 "开始挑战"按钮

## 📝 添加你的题目

编辑文件：`public/questions/questions.json`

示例：

```json
{
  "questions": [
    {
      "id": "q007",
      "category": "text",
      "question": "请判断以下对话是AI生成还是人工创作",
      "content": "你的题目内容...",
      "answer": "ai",
      "explanation": "这是因为...",
      "difficulty": "medium"
    }
  ]
}
```

保存后刷新页面即可看到新题目！

## ❓ 仍然遇到问题？

### 检查Node.js版本

```bash
node --version  # 应该 >= 16
npm --version   # 应该 >= 7
```

### 完全重置项目

```bash
cd /home/cysheper/Code/web/AGT
rm -rf node_modules package-lock.json
npm cache clean --force

# 然后选择上面的任一方案重新安装
```

### 网络问题

如果安装很慢，可以使用国内镜像：

```bash
# 使用淘宝镜像
npm config set registry https://registry.npmmirror.com

# 或者使用 yarn
yarn config set registry https://registry.npmmirror.com

# 然后重新安装
```

## 🎉 项目特色

- ✅ 响应式设计，支持手机、平板、电脑
- ✅ 流畅的页面切换动画
- ✅ 详细的数据统计和可视化
- ✅ 支持下载测试报告
- ✅ 完全可自定义题目

---

**祝你使用愉快！如果还有问题，请检查 INSTALL.md 获取更多帮助。**
