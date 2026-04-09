# GeomCircle GCSE 📐

An interactive web-based learning platform designed to help students master **circle theorems** through visual exploration, structured content, and AI-assisted learning.

---

## 🚀 Features

### 🎠 Interactive Carousel
* Drag to slide through 11 theorem images
* Smooth **page-flip style animation**
* Center-focused layout with blurred side images

### 📚 Knowledge Cards (Masonry Layout)
* Responsive layout (up to 3 columns on desktop)
* Random height design for dynamic visual structure
* Clickable cards → navigate to detail pages
* Card flip effect (front shows theorem title, back shows detailed explanation)

### 🧠 AI Chat Assistant (Doubao AI Integration Ready)
* Floating chat icon on the right side
* Expandable chatbox with input field and send button
* Supports connection with **Doubao API**

### 🌍 Language Toggle
* Supports **English / Chinese** switching
* Dynamically updates all UI text

### 📊 Progress Tracking Section
* Visual progress bar (e.g., 60% Completed)
* "Take Quiz" call-to-action button

### 📢 Promotional Section
* Hero section displays learning slogan
* Call-to-action button for guided learning

### 🎨 Theorem Visualization
* Uses SVG to draw geometric diagrams for each theorem
* Some theorems include animation demonstrations (e.g., central angle theorem, area changes)
* Implements visualization of 11 theorems in `visual.js`

---

## 🛠️ Tech Stack

* **HTML5**
* **CSS3 (Flexbox + Multi-column Layout)**
* **Vanilla JavaScript (ES6)**
* **SVG** for geometric drawing

No frameworks used — lightweight and easy to understand.

---

## 📂 Project Structure

```
teamproject-GCSE/
│── index.html              # Main page (UI + logic)
│── detail.html             # Theorem detail page
│── visual.js               # Theorem visualization SVG generation
│── README.md               # Project documentation (this file)
│── CHANGELOG.md            # Version update log
│── ebu5315-interactive-media-design-and-production-2025-2026-25-26_ebu5315_g22/
│   └── README.md           # Course project documentation
│── images/
│   ├── image1.png          # Theorem image 1
│   └── ...                 # Other theorem images
│── 数学定理.txt            # Theorem text materials
```

---

## ▶️ How to Run

### Method 1 (Simple)
1. Download the project
2. Open `index.html` in browser

### Method 2 (Recommended)
Use VS Code:
1. Install **Live Server** extension
2. Right-click `index.html`
3. Select **Open with Live Server**

---

## 🤖 How to Connect Doubao AI

### Step 1: Get API Key
* Go to **Volcengine (Doubao) Console**
* Activate model service
* Copy your API Key

### Step 2: Replace in JS
In the `sendMsg()` function:

```javascript
Authorization: "Bearer YOUR_API_KEY"
```

### Step 3: Example API Call
```javascript
fetch("https://ark.cn-beijing.volces.com/api/v3/chat/completions", {
  method:"POST",
  headers:{
    "Content-Type":"application/json",
    "Authorization":"Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    model:"doubao-lite-4k",
    messages:[
      {role:"user", content:"Explain circle theorem"}
    ]
  })
});
```

---

## ⚠️ Security Note

Do **NOT** expose API Key in production frontend code.

👉 Recommended architecture:

```
Frontend → Backend → Doubao API
```

---

## 🌟 Future Improvements

* 🎨 Replace placeholder images with real geometric diagrams
* 🧮 Add interactive theorem visualizations
* 📝 Add quiz system with scoring
* 👤 User login + progress saving
* 🤖 Complete AI tutor (step-by-step explanations)

---

## 💡 Design Inspiration

Designed for GCSE-level students to help them:
* Understand circle theorems visually
* Practice interactively
* Learn with AI assistance

---

## 👨‍💻 Development Team

* **Zhou Ruoxuan** 2024213577
* **Gui Yutong** 2024213580
* **Wang Jiayue** 2024213601

Electronic Information Technology Course Project - Beijing University of Posts and Telecommunications
* Built as a learning + UI/UX + AI integration practice project

## 🏠 Homepage Introduction / 首页介绍

### Project Overview / 项目概述
我正在做一个九年级圆定理教学网站，我负责 Homepage。
I am working on a Grade 9 circle theorem teaching website, and I am responsible for the Homepage.

项目是纯前端静态网站，文件结构如下：
The project is a pure front-end static website with the following file structure:

```
项目根目录
├── index.html       (首页，我负责的主页)
├── style.css        (外部样式表)
├── script.js        (交互JS)
├── images/          (图片文件夹)
│   ├── logo.png
│   ├── circle-theorem-banner.png
│   ├── theorem-icon1.png
│   └── background.jpg
├── assets/          (其他资源)
└── pages/           (其他页面，不是我负责)
```

### My index.html Current Features / 我的 index.html 目前功能：
- 响应式首页，适配手机和电脑 / Responsive homepage, adapted for mobile and desktop
- 顶部导航栏 / Top navigation bar
- 圆定理简介区域 / Circle theorem introduction area
- 图片 banner / Image banner
- 中英双语切换按钮 / Bilingual toggle button (English/Chinese)
- AI 欢迎弹窗 / AI welcome popup
- 联系表单 / Contact form
- 色盲友好配色 + 深色模式 / Colorblind-friendly color scheme + dark mode

### Current Progress / 我现在的进度：
- 页面结构已完成 / Page structure completed
- 图片已放入 images 文件夹 / Images placed in the images folder
- CSS 样式基本完成 / CSS styling basically completed
- JS 交互部分完成 / JS interaction part completed

---

## 📌 License

For educational use only.

---

## 📞 Contact Us

If you have any questions, please contact us through the "Contact us" button at the bottom of the page.