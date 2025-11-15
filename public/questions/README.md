# 题目文件夹

这个文件夹用于存储题目JSON文件。

## 题目格式说明

每个题目JSON文件应包含以下字段：

```json
{
  "questions": [
    {
      "id": "唯一标识符",
      "category": "类别: text/image/video/music",
      "question": "题目问题描述",
      "content": "题目内容（文字类必填，其他类可选）",
      "mediaUrl": "媒体URL（图片/视频/音乐链接）",
      "answer": "正确答案: ai/human",
      "explanation": "答案解析说明",
      "difficulty": "难度: easy/medium/hard"
    }
  ]
}
```

## 字段说明

- **id**: 题目的唯一标识符，建议使用 q001, q002 等格式
- **category**: 题目类别
  - `text`: 文字
  - `image`: 图片
  - `video`: 视频
  - `music`: 音乐
- **question**: 题目的问题描述
- **content**: 题目的具体内容
  - 文字类题目：必填，包含要判断的文字内容
  - 其他类型：可选，用于补充说明
- **mediaUrl**: 媒体文件的URL链接
  - 图片类题目：必填，图片链接
  - 视频类题目：必填，视频链接
  - 音乐类题目：必填，音频链接
  - 文字类题目：可选
- **answer**: 正确答案
  - `ai`: AI生成
  - `human`: 人工创作
- **explanation**: 答案解析，解释为什么是这个答案
- **difficulty**: 题目难度
  - `easy`: 简单
  - `medium`: 中等
  - `hard`: 困难

## 添加新题目

1. 编辑 `questions.json` 文件
2. 在 `questions` 数组中添加新的题目对象
3. 确保所有必填字段都已填写
4. 保存文件

## 注意事项

- 确保JSON格式正确，可以使用在线JSON验证工具检查
- 题目ID不要重复
- 媒体URL需要是可访问的链接
- 建议定期备份题目文件
