# GeomCircle GCSE

GeomCircle GCSE is an interactive web-based learning platform for practising circle geometry topics in a GCSE-style format. This branch focuses on improving the quiz flow, error review experience, stacked-card wrong question collection, multilingual support, and global settings usability.

---

## Features

### Quiz Learning Flow
- Start from a dedicated quiz entry page
- Browse topics through an accordion-style quiz menu
- Practise questions by difficulty level:
  - Basic
  - Advanced
  - Challenge
- View immediate feedback after submitting an answer
- Move smoothly through questions with improved transition effects

### Error Collection
- Automatically collect incorrectly answered questions
- Review mistakes in a dedicated **Error Collection** page
- Retry questions from the error collection
- Mark questions as mastered
- Remove reviewed questions from the collection
- Use a stacked-card interaction model for a more visual review process

### Feedback and Retry
- Show explanation for each question
- Retry incorrect questions directly
- Return from result feedback to error collection
- Continue to the next question after review

### Settings Panel
- Global settings access across multiple pages
- Language switching:
  - English
  - Chinese
- Font size adjustment
- Eye comfort mode
- Visual assist mode

### UI / UX Improvements
- Smoother page transitions
- Improved quiz option hover and selection states
- Better navigation between quiz, retry, and review flows
- More consistent floating card layout and centered content panels

---

## Project Structure

```text
.
├── index.html      # Main page structure
├── styles.css      # Global styles, layouts, themes, animations
├── script.js       # Quiz logic, navigation, settings, error collection logic
└── images/         # Logos, topic images, and related assets
```
## Main Modules
### index.html
- Defines the full page structure of the application, including:
- quiz entry page
- topic menu
- quiz page
- result feedback view
- error collection page
- retry page
- settings panel
### styles.css
Handles:
- layout styling
- typography
- card and panel styles
- quiz option states
- animation and transition effects
- settings panel appearance
- visual assist related styling
### script.js
Implements
- quiz rendering
- topic and difficulty selection
- question progression
- answer checking
- retry mode
- error collection rendering
- stacked-card animation logic
- multilingual text switching
- settings controls and global UI updates
## Current Branch Focus
This branch is mainly dedicated to:
- stabilising the error collection workflow
- improving stacked-card transitions
- fixing navigation and rendering bugs
- extending the settings panel to behave globally
- preparing full-page accessibility and theme support
