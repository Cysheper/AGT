#!/bin/bash

# AI Detection Quiz - 启动脚本

echo "==================================="
echo "  AI vs 人工 - 内容识别挑战"
echo "  启动开发服务器"
echo "==================================="
echo ""

# 检查是否安装了依赖
if [ ! -d "node_modules" ]; then
    echo "❌ 未检测到 node_modules"
    echo "请先运行安装脚本:"
    echo "  ./install.sh"
    echo ""
    echo "或者手动安装:"
    echo "  npm install"
    exit 1
fi

echo "✓ 依赖已安装"
echo "正在启动开发服务器..."
echo ""

# 启动开发服务器
npm run dev
