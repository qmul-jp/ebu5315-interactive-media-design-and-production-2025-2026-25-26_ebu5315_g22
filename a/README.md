# GeomCircle GCSE 📐

An interactive web-based learning platform designed to help students master **circle theorems** through visual exploration, structured content, and AI-assisted learning.

---

## 🏠 Homepage Release - Branch A

### 🎯 Overview
An interactive, visually-rich homepage for a Grade 9 circle theorem learning platform. Built as a pure frontend static website with comprehensive interactivity, accessibility features, and AI integration readiness.

---

## ✨ Core Features

### **Interactive Learning Components**
- **Theorem Carousel**: Drag-to-slide through 11 theorem images with smooth animations, infinite looping, and auto-play
- **Knowledge Cards**: Masonry layout with flip-card interaction (title → answer → explanation), random heights for visual dynamism
- **Progress Visualization**: Orbital progress indicator with "65% Mastered" display and planetary animation
- **Gamified Section**: "Theorem Battle Arena" with mascot character and call-to-action

### **Personalization & Accessibility**
- **Bilingual Interface**: Real-time English/Chinese switching with full UI translation
- **Device Modes**: Day, Night, and Eye Care modes for different lighting conditions
- **Font Scaling**: Four size options (Small, Medium, Large, Extra Large)
- **Voice Integration**: Text-to-speech for theorem explanations and speech recognition for contact form

### **User Interface & UX**
- **Loading Animation**: Rolling logo with text reveal sequence
- **Settings Panel**: Compact dropdown for language, mode, voice, and font preferences
- **Contact System**: Slide-out sidebar with form validation and file attachment
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewports

---

## 🚀 用户体验之旅

### 📱 加载页面
- **滚动加载动画**：打开页面时，首先看到中心旋转的 GeomCircle 徽标，伴随 "Master Circle Geometry" → "掌握圆的几何学" 文字逐行浮现。
- **全局防滚动**：加载期间页面锁定，确保动画完整播放（约2.8秒）。

### 🔝 顶部导航与设置
- **固定置顶栏**：包含品牌徽标、中央宣传语 "Interactive theorems and quizzes designed for GCSE success."、右侧设置齿轮和用户头像。
- **点击设置齿轮**：展开下拉菜单，可实时切换：
  - **输出语言**：English ↔ 中文（全界面即时翻译）
  - **设备模式**：日间模式 → 夜间模式 → 护眼模式（背景、文字、卡片颜色自动适配）
  - **语音模式**：开启/关闭定理解释的语音朗读
  - **字体大小**：小 → 中 → 大 → 特大（四档可调，实时生效）
- **点击页面其他区域**：设置菜单自动收起。

### 🎠 定理轮播图（水平拖拽交互）
- **视觉焦点**：11张彩色定理图水平排列，当前图片居中放大，两侧渐小。
- **交互方式**：
  - **左右箭头点击**：平滑滑动切换，带缩放动画（当前图放大，两侧缩小）。
  - **鼠标拖拽/触屏滑动**：可自由拖拽轮播，释放后自动对齐。
  - **进度点点击**：直接跳转到对应定理图。
  - **键盘左右箭头**：支持键盘导航。
  - **悬停暂停**：鼠标进入轮播区暂停自动播放，离开后恢复（每4秒自动切换）。
- **点击任意定理图**：页面自动滚动到下方对应的知识卡片区域，该卡片会高亮闪烁2秒。

### 🃏 知识卡片网格（悬停/点击翻转）
- **瀑布流布局**：11张卡片随机高度（160–240px），形成错落有致的视觉层次。
- **桌面端悬停交互**：
  - **悬停卡片**：约200ms后卡片翻转，显示定理答案（如 "90°"）。
  - **持续悬停**：约1.2秒后答案层淡出，详细解释浮现。
  - **移出卡片**：约200ms后卡片翻转回正面。
- **移动端点击交互**：
  - **首次点击**：翻转显示答案。
  - **再次点击**：显示详细解释。
  - **第三次点击**：翻回正面。
- **语音模式开启时**：点击卡片会朗读定理解释（英文/中文根据当前语言设置）。
- **卡片颜色**：日间模式下随机分配四种柔和的配色方案（取自配色.csv），夜间/护眼模式使用CSS主题色。
- **长悬停3秒**：卡片放大并弹出全屏图像 overlay，展示该定理的高清图解，点击 overlay 外或关闭按钮返回。

### 🎮 定理竞技场（游戏化区域）
- **视觉冲击**：背景有动态的环境光晕（柔和绿色/紫色渐变），中央圆形吉祥物 "Theorem Battle Mascot" 轻微摇摆动画。
- **对话气泡**：吉祥物上方悬浮气泡 "Ready to test your skills in the arena?"，鼠标悬停时气泡回正。
- **右侧行动号召**：
  - **主按钮**："Enter Game Hub" 带游戏手柄图标，悬停时有脉冲光效和轻微上浮。
  - **在线人数**：显示 "Join 12k students learning together today" 和 "Live" 徽章（脉动效果）。
- **滚动触发动画**：当该区域进入视口时，吉祥物从左侧滑入，文字内容从右侧弹出。

### 🪐 轨道进度指示器
- **中央进度球**：显示 "65% Mastered"，周围五层同心圆虚线轨道。
- **动态行星**：五个彩色小球沿不同轨道以不同速度绕中心旋转（动画周期5–12秒不等）。
- **背景脉冲**：淡蓝色背景层缓慢脉动，增强太空主题沉浸感。
- **左侧文字**："Now Test Your Knowledge!" 带倾斜标签，下方 "Review Theorems" 按钮可点击滚动回卡片网格。
- **右侧行动按钮**："Take Quiz" 带火箭图标，悬停时图标右移上浮，按钮轻微放大。

### 📝 测验区域
- **视觉分层**：半透明磨砂玻璃背景，上方有暖黄色光晕和蓝色径向渐变装饰。
- **中心内容**：测验相关组件（具体功能由 quiz-bridge.js 实现，预留接口）。

### 📬 页脚与联系表单
- **页脚按钮**："Contact us" 带信封图标，点击后右侧滑出联系表单侧边栏。
- **侧边栏表单**：
  - **ESC键或点击背景**：关闭侧边栏。
  - **语音输入**：消息文本框旁有🎤按钮，点击开始语音识别（支持中英文），实时转文字到输入框。
  - **文件上传**：自定义样式，显示选中文件名。
  - **表单验证**：邮箱格式、必填字段、条款勾选检查，错误时有提示。
  - **提交**：显示成功消息后自动关闭侧边栏。

### 🎯 全局滚动阻尼效果
- **关键位置吸附**：当滚动到网格底部、游戏区域边界、测验区域边界时，轻微阻尼吸附，提示用户进入下一区域。
- **平滑滚动**：页面内锚点链接（如轮播图点击跳转卡片）使用 smooth 滚动行为。

### 🔊 语音与无障碍
- **文本朗读**：标题旁的👂按钮可播放定理概览音频。
- **语音合成**：卡片解释、界面文本可根据当前语言设置朗读。
- **无障碍支持**：WCAG 颜色对比度、键盘导航、屏幕阅读器兼容。

### 🌐 实时响应式
- **移动端适配**：所有布局自动调整为单列，触摸交互优化，字体大小适配。
- **横竖屏响应**：布局自适应，保证内容可读性和交互便利性。

---

## 🛠️ Tech Stack

* **HTML5** with semantic markup
* **CSS3** with Flexbox, Grid, and Multi-column Layout
* **Vanilla JavaScript (ES6)** with no framework dependencies
* **SVG** for geometric theorem visualizations
* **Tailwind CSS** utility classes for rapid prototyping

---

## 📁 Project Structure (Branch A)

```
a/
├── index.html              # Main homepage with all components
├── style.css               # Primary stylesheet (responsive + themes)
├── head-unify.css          # Unified header and navigation styles
├── chat-widget.css         # AI chat interface styling
├── head-unify.js           # Header functionality and settings management
├── visual.js               # Theorem visualization (11 theorems)
├── quiz-bridge.js          # Quiz integration and progress tracking
├── ambient-blobs.js        # Background animation effects
├── chat-widget.js          # AI chat functionality
├── images/                 # Theorem images and assets
│   ├── image1.png
│   ├── image2.png
│   └── ... (11 total)
├── logo透明.png            # Transparent logo for loading screen
└── Circle.jpeg             # Mascot image for game overlay
```

---

## 🚀 Quick Start
1. **Clone** the repository
2. **Navigate** to the `a/` directory  
3. **Open** `index.html` in any modern browser
4. **Recommended**: Use VS Code with Live Server extension for development

---

## 🤖 AI Integration
- **Ready for Doubao AI**: Pre-configured API endpoints with authorization setup
- **Modular Design**: Easy replacement with alternative AI services
- **Security**: Frontend-backend separation recommended for production

### Example API Configuration
```javascript
fetch("https://ark.cn-beijing.volces.com/api/v3/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    model: "doubao-lite-4k",
    messages: [
      {role: "user", content: "Explain circle theorem"}
    ]
  })
});
```

---

## 🎨 Design Philosophy
- **Accessibility First**: WCAG-compliant color contrast, keyboard navigation, screen reader support
- **Colorblind-Friendly**: Multiple color schemes for inclusive design
- **Performance**: Lightweight with no framework dependencies
- **Progressive Enhancement**: Core functionality works across all modern browsers

---

## 🌐 Browser Support
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Mobile Safari (iOS 14+), Chrome for Android (90+)
- Full responsive behavior across all devices

---

## 👥 Development Team
- **Zhou Ruoxuan** (2024213577) - Architecture & AI Integration
- **Gui Yutong** (2024213580) - UI/UX Design & Visual Implementation  
- **Wang Jiayue** (2024213601) - Frontend Development & Interactive Components

**Electronic Information Technology Course Project**  
Beijing University of Posts and Telecommunications  
*Built as a learning + UI/UX + AI integration practice project*

---

## 📄 License
For educational use only.

---

## 📞 Support
For technical issues or feature requests, use the "Contact Us" button in the application footer or open an issue in the repository.