# 安装和运行指南

## 方式一：在WSL中安装和运行（推荐）

如果你在WSL环境中遇到路径问题，请在WSL终端中执行以下命令：

```bash
cd /home/cysheper/Code/web/AGT
npm install
npm run dev
```

## 方式二：在Windows中运行

如果WSL中遇到问题，可以尝试在Windows PowerShell或CMD中运行：

```bash
# 导航到项目目录（Windows路径）
cd \\wsl.localhost\Ubuntu\home\cysheper\Code\web\AGT

# 或者将项目复制到Windows目录
# 然后在Windows目录中运行
npm install
npm run dev
```

## 方式三：解决WSL UNC路径问题

在WSL终端中执行：

```bash
cd /home/cysheper/Code/web/AGT

# 清理可能存在的node_modules
rm -rf node_modules package-lock.json

# 使用 --legacy-peer-deps 重新安装
npm install --legacy-peer-deps

# 或者使用 yarn
npm install -g yarn
yarn install
```

## 常见问题解决

### 问题1：esbuild 安装失败

```bash
# 单独安装 esbuild
npm install esbuild@latest --legacy-peer-deps

# 然后继续安装其他依赖
npm install
```

### 问题2：权限问题

```bash
# 修改文件夹权限
sudo chown -R $USER:$USER /home/cysheper/Code/web/AGT

# 然后重新安装
npm install
```

### 问题3：使用pnpm（推荐）

```bash
# 安装pnpm
npm install -g pnpm

# 使用pnpm安装依赖
pnpm install

# 运行项目
pnpm dev
```

## 启动项目

安装成功后，运行：

```bash
npm run dev
```

浏览器会自动打开 `http://localhost:3000`

## 构建生产版本

```bash
npm run build
```

构建后的文件在 `dist` 目录中。

## 预览生产版本

```bash
npm run preview
```

## 项目结构说明

```
AGT/
├── public/
│   ├── questions/          # 题目JSON文件（可自由修改）
│   │   └── questions.json
│   └── user_data/          # 用户报告存储（自动生成）
├── src/
│   ├── assets/             # 静态资源
│   ├── components/         # 组件
│   ├── views/              # 页面
│   │   ├── Home.vue       # 首页
│   │   ├── Quiz.vue       # 答题页
│   │   └── Result.vue     # 结果页
│   ├── stores/             # 状态管理
│   │   └── quiz.js
│   ├── router/             # 路由
│   │   └── index.js
│   ├── utils/              # 工具函数
│   │   └── storage.js
│   ├── styles/             # 全局样式
│   │   └── global.scss
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 添加题目

编辑 `public/questions/questions.json` 文件，按照以下格式添加题目：

```json
{
  "questions": [
    {
      "id": "q001",
      "category": "text",
      "question": "请判断以下文字是AI生成还是人工创作",
      "content": "要判断的内容...",
      "answer": "ai",
      "explanation": "答案解析...",
      "difficulty": "easy"
    }
  ]
}
```

## 技术支持

如果遇到其他问题，请检查：
1. Node.js 版本是否 >= 16
2. npm 版本是否最新
3. 网络连接是否正常
4. 防火墙设置
