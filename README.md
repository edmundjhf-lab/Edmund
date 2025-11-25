# 语言学习助手 - AI Language Learning Assistant

一个现代化的语言学习Web应用,支持场景化生成、智能播放、实时编辑等功能。

## ✨ 主要功能

- 🎯 **场景化生成**: 输入学习场景,AI自动生成100句N5级别句子
- 📂 **CSV导入**: 支持导入中日、中英、中韩等多语言对照文件
- 🎵 **智能播放**: 2遍外语 → 1遍中文 → 2遍外语的科学播放规则
- ⏸️ **暂停/继续**: 随时暂停,从暂停位置继续播放
- 📝 **实时编辑**: 直接修改句子内容
- 📚 **待学习列表**: 收藏重点句子,单独播放
- 🎨 **现代化UI**: 玻璃态设计,流畅动画,深色主题

## 🚀 快速开始

### 在线访问(推荐)

直接访问部署好的版本:
```
https://YOUR_USERNAME.github.io/language-learning/
```

### 本地使用

1. 下载所有文件
2. 双击打开 `index.html`
3. 或使用本地服务器:
   ```bash
   python3 -m http.server 8000
   ```
   然后访问 `http://localhost:8000`

## 📖 使用说明

### 1. 生成句子
- 在场景输入框输入学习场景(如"与日本房东沟通")
- 点击"生成100句日语"按钮
- 等待1-2秒,句子列表自动显示

### 2. 导入CSV
- 点击"导入CSV文件"按钮
- 选择您的CSV文件
- 支持的列名: japanese/chinese, english/chinese, korean/chinese等

### 3. 播放学习
- **全部轮播**: 按顺序播放所有句子
- **播放待学习**: 只播放收藏的句子
- **单句播放**: 点击句子卡片上的▶️按钮
- **暂停/继续**: 播放时可随时暂停,回来继续
- **停止**: 完全停止并重置

### 4. 编辑句子
- 直接点击日语或中文文本区域
- 修改内容后自动保存

### 5. 管理待学习
- 点击句子上的📚图标添加到待学习
- 在底部"待学习列表"查看所有收藏
- 可单独播放待学习列表

## 🎨 技术栈

- **前端**: HTML5 + CSS3 + Vanilla JavaScript
- **语音**: Web Speech API
- **设计**: 玻璃态效果 + 渐变色 + 流畅动画
- **架构**: 模块化设计,易于维护和扩展

## 📁 项目结构

```
language-learning/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── data.js         # 数据模板
│   ├── ai.js           # AI生成引擎
│   ├── voice.js        # 语音播放控制
│   └── app.js          # 主应用逻辑
├── 使用指南.md         # 详细使用说明
├── 暂停功能说明.md     # 暂停功能文档
└── README.md           # 本文件
```

## 🌐 部署到云端

### GitHub Pages(推荐)
1. Fork或上传本项目到GitHub
2. 在仓库设置中启用GitHub Pages
3. 选择main分支
4. 获得永久访问地址

### Netlify
1. 访问 netlify.com
2. 拖拽整个文件夹到页面
3. 自动部署完成

### Vercel
1. 访问 vercel.com
2. 导入GitHub仓库
3. 一键部署

## 📱 移动端使用

### 添加到主屏幕
- **iOS**: Safari → 分享 → 添加到主屏幕
- **Android**: Chrome → 菜单 → 添加到主屏幕

像原生APP一样使用!

## 🔧 自定义配置

### 修改默认场景
编辑 `js/data.js` 中的 `scenarioTemplates`

### 添加更多词汇
编辑 `js/data.js` 中的 `n5Vocabulary`

### 调整播放速度
编辑 `js/voice.js` 中的 `speak()` 方法的 `rate` 参数

## 📝 CSV文件格式

支持的CSV格式示例:

```csv
japanese,chinese
こんにちは,你好
ありがとう,谢谢
```

或带场景的格式:
```csv
scene_id,scene,turn_no,speaker,japanese,chinese
1,看房,1,A,こんにちは,您好
```

系统会自动识别语言列。

## 🎯 适用场景

- 日语学习(N5-N1)
- 英语学习
- 韩语学习
- 任何外语-中文对照学习
- 商务对话练习
- 旅游常用语
- 日常交流

## 🤝 贡献

欢迎提交Issue和Pull Request!

## 📄 许可证

MIT License

## 👨‍💻 作者

由AI助手开发,为语言学习者服务。

## 🙏 致谢

- Web Speech API
- Google Fonts
- 所有使用和支持本项目的用户

---

**开始您的语言学习之旅吧!** 🚀

如有问题或建议,欢迎反馈!
