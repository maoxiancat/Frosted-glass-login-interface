# Frosted Glass Login Interface

毛玻璃风格登录界面，纯 HTML / CSS / JavaScript 实现，无需框架或构建工具。

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

![登录界面预览](preview.png)

## 特性

- **毛玻璃卡片**：半透明白底 + `backdrop-filter` 模糊，叠在全屏风景背景上
- **双模式切换**：账号登录 / 游客登录，切换时标题、输入框带淡入淡出
- **入场动画**：标题、表单、按钮依次上滑出现
- **背景音乐**：页面打开后循环播放（部分浏览器会拦截带声音的自动播放）
- **交互细节**：输入框光晕、登录按钮 hover、支持回车提交

## 快速开始

克隆仓库后，用浏览器直接打开页面即可：

```bash
git clone https://github.com/maoxiancat/Frosted-glass-login-interface.git
cd Frosted-glass-login-interface
open login/index.html
```

也可以起一个本地静态服务（方便调试，并减少浏览器对本地音频的限制）：

```bash
# Python 3
python3 -m http.server 8080 --directory login

# 或 Node.js
npx --yes serve login
```

然后访问 `http://localhost:8080`。

## 项目结构

```
Frosted-glass-login-interface/
├── login/
│   ├── index.html                  # 页面结构
│   ├── index.css                   # 毛玻璃样式与动画
│   ├── index.js                    # 登录模式切换
│   ├── background.jpg              # 全屏背景图
│   └── 朝焼けのスターマイン.mp3    # 背景音乐
├── preview.png                     # README 预览图
└── README.md
```

## 自定义

| 想改什么 | 改哪里 |
| --- | --- |
| 背景图 | 替换 `login/background.jpg`，或改 `index.css` 里 `body` 的 `background-image` |
| 背景音乐 | 替换 `login/` 下的 mp3，并同步修改 `index.html` 里 `<audio>` 的 `src` |
| 模糊强度 | `index.css` 中 `#login-form` 的 `backdrop-filter: blur(7px)` |
| 卡片尺寸 / 圆角 | `#login-form` 的 `width`、`height`、`border-radius` |
| 登录逻辑 | 在 `index.js` 中实现 `getLog()`，读取 `#input-account`、`#input-password` 后请求自己的接口 |

当前仓库只负责界面展示，**没有后端鉴权**。登录按钮会调用 `getLog()`，可按自己的业务补上校验、请求和跳转。

## 浏览器兼容

毛玻璃效果依赖 CSS [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/backdrop-filter)，建议使用较新的 Chrome、Edge、Safari 或 Firefox。不支持该属性时，卡片仍会显示为半透明面板，只是没有背景模糊。
