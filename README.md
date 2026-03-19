# EBU5315

## Group Number: 2026EBU5315G22

## Project Title: The Secret of Circles

## Members:

Zhou Ruoxuan, 2024213577, 241118854, 2024213577@bupt.cn

Gui Yutong, 2024213580, 241118083, 2700358023@qq.com

Wang Jiayue，2024213601，241118544，2024213601@bupt.cn


## Assigned TA: Wenyue Tong

# GeomCircle GCSE 📐

An interactive web-based learning platform designed to help students master **circle theorems** through visual exploration, structured content, and AI-assisted learning.

---

## 🚀 Homepage Features

### 🎠 Interactive Carousel

* Drag to slide through 11 theorem images
* Smooth **page-flip style animation**
* Center-focused layout with blurred side images

### 📚 Knowledge Cards (Masonry Layout)

* Responsive layout (max 3 columns on desktop)
* Randomized heights for dynamic visual structure
* Clickable cards → navigate to detail pages

### 🧠 AI Chat Assistant (Doubao Integration Ready)

* Floating chat icon on the right side
* Expandable chatbox with input + send button
* Ready to connect with **Doubao API**

### 🌍 Language Toggle

* Switch between **English / 中文**
* Updates UI text dynamically

### 📊 Progress Tracking Section

* Visual progress bar (e.g., 60% completed)
* “Take Quiz” call-to-action

### 📢 Advertisement Section

* Hero section with learning slogan
* Call-to-action button for guided learning

---

## 🛠️ Tech Stack

* **HTML5**
* **CSS3 (Flexbox + Columns Layout)**
* **Vanilla JavaScript (ES6)**

No frameworks used — lightweight and easy to understand.

---

## 📂 Project Structure

```
project/
│── index.html        # Main page (UI + logic)
│── detail.html       # Topic detail page
│── README.md         # Project documentation
```

---

## ▶️ How to Run

### Method 1 (Simple)

1. Download project
2. Open `index.html` in browser

### Method 2 (Recommended)

Use VS Code:

1. Install **Live Server**
2. Right-click `index.html`
3. Click **Open with Live Server**

---

## 🤖 How to Connect Doubao AI

### Step 1: Get API Key

* Go to **Volcengine (Doubao) Console**
* Activate model service
* Copy your API Key

---

### Step 2: Replace in JS

In `sendMsg()` function:

```javascript
Authorization: "Bearer YOUR_API_KEY"
```

---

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

Do **NOT** expose API Key in production frontend.

👉 Recommended architecture:

```
Frontend → Backend → Doubao API
```

---

## 🌟 Future Improvements

* 🎨 Replace placeholder images with real geometry diagrams
* 🧮 Add interactive theorem visualizations
* 📝 Quiz system with scoring
* 👤 User login + progress saving
* 🤖 Full AI tutor (step-by-step explanations)

---

## 💡 Inspiration

Designed for GCSE-level students to:

* Understand circle theorems visually
* Practice interactively
* Learn with AI assistance

---

## 👨‍💻 Author

* Student project (Electronic Information Engineering)
* Built as a learning + UI/UX + AI integration practice

---

## 📌 License

For educational use only.
