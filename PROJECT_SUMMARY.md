# 项目说明 - AI vs 人工内容识别挑战

## 📦 项目已创建完成

✅ 所有文件已成功创建
✅ 项目结构完整
✅ 包含详细文档

## 📂 项目文件清单

### 核心文件
- ✅ `package.json` - 项目配置和依赖
- ✅ `vite.config.js` - Vite构建配置
- ✅ `index.html` - HTML入口文件

### 源代码 (src/)
- ✅ `main.js` - 应用入口
- ✅ `App.vue` - 根组件
- ✅ `router/index.js` - 路由配置
- ✅ `stores/quiz.js` - 状态管理
- ✅ `utils/storage.js` - 数据存储工具
- ✅ `styles/global.scss` - 全局样式

### 页面组件 (src/views/)
- ✅ `Home.vue` - 首页（渐变背景、功能介绍）
- ✅ `Quiz.vue` - 答题页（题目展示、答题交互）
- ✅ `Result.vue` - 结果页（数据分析、报告展示）

### 公共资源 (public/)
- ✅ `questions/questions.json` - 示例题目（6道题）
- ✅ `questions/README.md` - 题目格式说明
- ✅ `user_data/README.md` - 用户数据说明

### 文档
- ✅ `README.md` - 项目介绍（完整版）
- ✅ `QUICKSTART.md` - 快速开始指南
- ✅ `INSTALL.md` - 详细安装指南
- ✅ `.gitignore` - Git忽略配置

### 脚本
- ✅ `install.sh` - 自动安装脚本
- ✅ `start.sh` - 启动脚本

## 🎨 界面特色

### 首页 (Home.vue)
- 🌈 紫色渐变背景 (667eea → 764ba2)
- 💫 大标题带渐变文字效果
- 🎴 4个功能卡片（文字、图片、视频、音乐）
- ✨ 卡片悬停动画效果
- 🔘 大号"开始挑战"按钮
- 📊 底部统计信息展示

### 答题页 (Quiz.vue)
- 📊 顶部进度条
- 🏷️ 题目分类和难度标签
- 📝 支持文字、图片、视频、音乐展示
- 🎯 AI生成 vs 人工创作选项
- ✅ 答案提交和解析展示
- 🔄 流畅的题目切换动画

### 结果页 (Result.vue)
- 🎯 圆形进度条显示准确率
- 🏆 评级系统（大师级、优秀、良好等）
- 📊 分类统计（文字、图片、视频、音乐）
- 📈 难度统计（简单、中等、困难）
- 📋 详细答题记录
- 💾 下载JSON报告功能
- 🔄 再测一次、返回首页按钮

## 🎯 功能实现

### 题目系统
- ✅ 从JSON文件加载题目
- ✅ 支持多种内容类型
- ✅ 难度分级
- ✅ 答案验证

### 数据存储
- ✅ 使用localStorage存储报告
- ✅ 生成唯一报告ID
- ✅ JSON格式导出
- ✅ 历史报告管理

### 统计分析
- ✅ 总体准确率计算
- ✅ 分类准确率统计
- ✅ 难度准确率统计
- ✅ 答题时间记录
- ✅ 详细答题记录

## 📊 示例题目

已包含6道示例题目：
1. 文字 - 风景描写（人工创作，简单）
2. 文字 - 技术描述（AI生成，中等）
3. 图片 - 风景照片（人工拍摄，中等）
4. 文字 - 诗歌（AI生成，困难）
5. 文字 - 产品描述（AI生成，简单）
6. 文字 - 故事片段（人工创作，中等）

## 🚀 下一步操作

### 1. 安装依赖

**推荐使用 yarn：**
```bash
npm install -g yarn
cd /home/cysheper/Code/web/AGT
yarn install
```

或者使用 pnpm：
```bash
npm install -g pnpm
cd /home/cysheper/Code/web/AGT
pnpm install
```

### 2. 启动开发服务器

```bash
yarn dev
# 或
pnpm dev
# 或
npm run dev
```

### 3. 访问网站

浏览器自动打开 `http://localhost:3000`

### 4. 添加你的题目

编辑 `public/questions/questions.json`，添加更多题目

## 💡 使用技巧

### 添加图片题目
1. 上传图片到图床（如 Imgur、SM.MS）
2. 获取图片URL
3. 在题目中设置 `category: "image"` 和 `mediaUrl`

### 添加视频题目
1. 上传视频到视频平台
2. 获取直链URL（不是播放页面）
3. 设置 `category: "video"` 和 `mediaUrl`

### 添加音乐题目
1. 上传音频文件到云存储
2. 获取音频URL
3. 设置 `category: "music"` 和 `mediaUrl`

## 🔧 自定义配置

### 修改端口
编辑 `vite.config.js`：
```js
server: {
  port: 3000,  // 改成你想要的端口
  open: true
}
```

### 修改主题色
编辑 `src/App.vue` 的背景渐变：
```scss
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### 添加更多页面
1. 在 `src/views/` 创建新组件
2. 在 `src/router/index.js` 添加路由
3. 在相应位置添加导航链接

## 📱 响应式支持

- ✅ 桌面端：完整功能
- ✅ 平板：优化布局
- ✅ 手机：垂直排列，触摸优化

## 🎨 动画效果

- ✅ 页面切换淡入淡出
- ✅ 卡片悬停上浮
- ✅ 按钮点击反馈
- ✅ 进度条动画
- ✅ 答案解析滑入

## 🐛 常见问题

### 题目不显示
- 检查 `questions.json` 格式
- 确保 questions 数组存在
- 查看浏览器控制台错误

### 样式不正确
- 确保 Element Plus 正确引入
- 检查 SASS 是否正确安装
- 清除浏览器缓存

### 报告保存失败
- 检查浏览器是否支持 localStorage
- 检查浏览器隐私设置
- 查看控制台错误信息

## 📞 技术支持

查看以下文档获取帮助：
- `README.md` - 项目概览
- `QUICKSTART.md` - 快速开始
- `INSTALL.md` - 安装问题
- `public/questions/README.md` - 题目格式

## 🎉 完成！

项目已经完全准备好了！现在你可以：

1. ✅ 安装依赖并启动项目
2. ✅ 体验完整的答题流程
3. ✅ 添加你自己的题目
4. ✅ 自定义样式和功能

祝你使用愉快！🚀
