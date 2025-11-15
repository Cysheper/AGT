#!/bin/bash

# AI Detection Quiz - 安装脚本

echo "==================================="
echo "  AI vs 人工 - 内容识别挑战"
echo "  安装脚本"
echo "==================================="
echo ""

# 检查Node.js版本
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未检测到 Node.js"
    echo "请先安装 Node.js (https://nodejs.org/)"
    exit 1
fi

echo "✓ Node.js 版本: $(node --version)"
echo "✓ npm 版本: $(npm --version)"
echo ""

# 清理旧的安装
echo "清理旧的安装..."
rm -rf node_modules package-lock.json
echo "✓ 清理完成"
echo ""

# 尝试安装依赖
echo "正在安装依赖..."
echo "方法 1: 尝试使用 npm..."

if npm install --legacy-peer-deps 2>&1 | grep -q "error"; then
    echo "❌ npm 安装失败，尝试其他方法..."
    echo ""
    
    # 检查是否有 yarn
    if command -v yarn &> /dev/null; then
        echo "方法 2: 尝试使用 yarn..."
        yarn install
    else
        # 检查是否有 pnpm
        if command -v pnpm &> /dev/null; then
            echo "方法 2: 尝试使用 pnpm..."
            pnpm install
        else
            echo "建议: 安装 pnpm 或 yarn"
            echo ""
            echo "安装 pnpm:"
            echo "  npm install -g pnpm"
            echo "  pnpm install"
            echo ""
            echo "安装 yarn:"
            echo "  npm install -g yarn"
            echo "  yarn install"
            exit 1
        fi
    fi
else
    echo "✓ 依赖安装成功"
fi

echo ""
echo "==================================="
echo "  安装完成！"
echo "==================================="
echo ""
echo "启动开发服务器:"
echo "  npm run dev"
echo ""
echo "或者："
echo "  ./start.sh"
echo ""
