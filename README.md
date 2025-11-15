# AI vs 人工 - 内容识别挑战

> 一个精美的Vue3问答网站，用于测试你分辨AI生成内容和人工创作内容的能力

![Vue 3](https://img.shields.io/badge/Vue-3.4-brightgreen)
![Vite](https://img.shields.io/badge/Vite-5.0-blue)
![Element Plus](https://img.shields.io/badge/Element%20Plus-2.5-409EFF)

## ✨ 功能特点

- 🎨 **精美流畅的UI** - 渐变背景、流畅动画、响应式设计
- 🎯 **多种内容类型** - 支持文字、图片、视频、音乐等多种内容
- 📊 **详细数据分析** - 分类统计、难度统计、详细答题记录
- 💾 **自动保存** - 答题报告自动保存到本地
- 📱 **响应式设计** - 完美支持各种屏幕尺寸
- ⚡ **极速体验** - Vite构建，秒级启动

## 🚀 快速开始

### 前置要求

- Node.js >= 16
- npm 或 yarn 或 pnpm

### 安装依赖

**推荐方式（适用于WSL/Linux）:**

```bash
chmod +x install.sh start.sh
./install.sh
```

**手动安装:**

```bash
# 使用 npm
npm install

# 使用 yarn（推荐）
npm install -g yarn
yarn install

# 使用 pnpm（推荐）
npm install -g pnpm
pnpm install
```

### 启动开发服务器

```bash
# 使用脚本
./start.sh

# 或手动启动
npm run dev
```

访问 http://localhost:3000 即可看到网站

### 构建生产版本

```bash
npm run build
```

## 📁 项目结构

```
AGT/
├── public/
│   ├── questions/              # 📝 题目JSON文件（可自由修改）
│   │   ├── questions.json     # 题目数据文件
│   │   └── README.md          # 题目格式说明
│   └── user_data/              # 💾 用户报告存储（自动生成）
│       └── README.md
├── src/
│   ├── views/                  # 📄 页面组件
│   │   ├── Home.vue           # 首页
│   │   ├── Quiz.vue           # 答题页
│   │   └── Result.vue         # 结果页
│   ├── stores/                 # 🗄️ 状态管理
│   │   └── quiz.js
│   ├── router/                 # 🛣️ 路由配置
│   │   └── index.js
│   ├── utils/                  # 🔧 工具函数
│   │   └── storage.js         # 数据存储
│   ├── styles/                 # 🎨 全局样式
│   │   └── global.scss
│   ├── App.vue                # 根组件
│   └── main.js                # 入口文件
├── index.html
├── package.json
├── vite.config.js
├── install.sh                  # 安装脚本
├── start.sh                    # 启动脚本
├── INSTALL.md                  # 详细安装指南
└── README.md
```

## 📝 添加题目

编辑 `public/questions/questions.json` 文件：

```json
{
  "questions": [
    {
      "id": "q001",
      "category": "text",
      "question": "请判断以下文字是AI生成还是人工创作",
      "content": "要判断的内容...",
      "answer": "ai",
      "explanation": "答案解析说明",
      "difficulty": "easy"
    }
  ]
}
```

### 字段说明

| 字段 | 类型 | 说明 | 可选值 |
|------|------|------|--------|
| id | string | 题目唯一标识 | 如: q001, q002 |
| category | string | 内容类型 | text, image, video, music |
| question | string | 题目问题 | 任意文字 |
| content | string | 题目内容 | 文字内容或描述 |
| mediaUrl | string | 媒体URL | 图片/视频/音频链接 |
| answer | string | 正确答案 | ai, human |
| explanation | string | 答案解析 | 任意文字 |
| difficulty | string | 难度等级 | easy, medium, hard |

## 🎯 使用流程

1. **首页** - 查看功能介绍，点击"开始挑战"
2. **答题** - 逐题判断内容是AI生成还是人工创作
3. **查看结果** - 获得详细的测试报告和分析

## 📊 报告内容

测试完成后，你将获得：

- ✅ 总体准确率和评级
- 📈 各类型内容的正确率统计
- 📉 不同难度题目的表现
- 📋 详细的答题记录
- 💾 可下载的JSON格式报告

## 🛠️ 技术栈

- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite 5
- **UI组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router 4
- **样式**: SASS
- **图标**: Element Plus Icons

## 🔧 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## ⚠️ 常见问题

### WSL环境安装失败

如果在WSL中遇到安装问题，请参考 [INSTALL.md](INSTALL.md) 文件中的详细解决方案。

推荐使用 yarn 或 pnpm：

```bash
# 使用 yarn
npm install -g yarn
yarn install
yarn dev

# 使用 pnpm
npm install -g pnpm
pnpm install
pnpm dev
```

### 题目加载失败

确保 `public/questions/questions.json` 文件：
- JSON格式正确
- 文件路径正确
- 包含 questions 数组

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**享受测试吧！看看你能否识别出AI的创作！** 🎉
