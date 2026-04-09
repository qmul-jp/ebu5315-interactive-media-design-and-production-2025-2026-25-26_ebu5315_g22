# Changelog

This project follows [Semantic Versioning](https://semver.org/).

## [3.20.0] - 2026-03-20

### 🚀 New Features

#### 1. Theorem Visualization System
* Added `visual.js` file containing SVG visualizations of 11 circle theorems
* Each theorem has independent drawing functions, some with animation effects
* Supports dynamic central angle changes, radius changes, and other animation demonstrations

#### 2. Interactive Carousel Enhancements
* Improved carousel animation effects with page-flip transitions
* Added progress indicator (dot navigation)
* Supports clicking dots to directly jump to specific slides
* Optimized drag sensitivity for better user experience

#### 3. Knowledge Card Flip Effect
* Added 3D flip animation to cards
* Front shows theorem title, back shows detailed explanation
* Added hover effects and shadows to enhance visual hierarchy
* Random height generation for natural masonry layout

#### 4. Multilingual Support Enhancement
* Complete bilingual content in English and Chinese
* Dynamic language switching with real-time UI text updates
* Includes Chinese and English titles and detailed explanations for 11 theorems

#### 5. AI Chat Assistant Framework
* Floating draggable chat icon on the right side
* Expandable/collapsible chatbox interface
* Prepared interface for Doubao AI API integration
* Distinguishes between click and drag interactions to prevent accidental operations

### 🛠️ Technical Improvements

#### Code Structure Optimization
* Modularized JavaScript logic for better maintainability
* Used ES6 syntax for modern code practices
* Separated styles, content, and behavior following separation of concerns principle

#### Performance Optimization
* Reduced DOM operations using event delegation
* Optimized SVG rendering performance
* Added appropriate transition animations to avoid layout thrashing

#### Responsive Design Enhancement
* Improved responsive breakpoints for grid layout
* Ensured good display on mobile devices
* Optimized touch interaction experience

### 🐛 Bug Fixes

1. **Fixed carousel index calculation error**
   * Fixed index out-of-bounds issue during circular carousel
   * Improved slide position calculation algorithm

2. **Fixed card height inconsistency issue**
   * Unified minimum card height to ensure content readability
   * Optimized random height generation range

3. **Fixed card content not updating during language switch**
   * Ensured all cards are re-rendered when switching languages
   * Fixed correspondence between Chinese and English content

4. **Fixed chat icon drag vs click conflict**
   * Added distance and time threshold judgment
   * Distinguished between drag movement and click to open chatbox

### 📱 User Experience Improvements

1. **Visual Design Enhancement**
   * Adopted modern color scheme (dark blue theme)
   * Added subtle shadows and transition effects
   * Improved font hierarchy and readability

2. **Interaction Feedback Optimization**
   * Added more hover states and click feedback
   * Improved carousel drag visual feedback
   * Optimized button interaction states

3. **Accessibility Improvements**
   * Added alt text for images
   * Ensured sufficient color contrast
   * Improved keyboard navigation support

### 📊 Content Updates

1. **Complete Coverage of GCSE Circle Theorems**
   * Tangent is perpendicular to radius theorem
   * Two radii form an isosceles triangle theorem
   * Perpendicular bisector of a chord passes through the center theorem
   * Central angle is twice the inscribed angle theorem
   * Angle in a semicircle is a right angle theorem
   * Angles in the same segment are equal theorem
   * Opposite angles of a cyclic quadrilateral sum to 180° theorem
   * Tangents from the same external point are equal in length theorem
   * Alternate segment theorem
   * Circle area and circumference formulas
   * Sector and segment area calculations

2. **Detailed Theorem Explanations**
   * Each theorem has complete English explanations
   * Includes geometric principles and mathematical formulas
   * Provides foundational content for AI-assisted learning

### 🔧 Development Tool Updates

1. **Project Documentation Enhancement**
   * Added detailed README.md documentation
   * Includes project structure, running methods, and API integration guide
   * Added team information and contact details

2. **Code Comment Enhancement**
   * Added Chinese comments to key functions
   * Explained algorithm principles and implementation ideas
   * Marked future expansion points

### 📈 Next Steps

#### Short-term Plan (v3.21)
* Integrate Doubao AI API for intelligent Q&A
* Add user progress saving functionality
* Improve quiz system framework

#### Mid-term Plan (v4.0)
* Implement user login and personalized learning paths
* Add more interactive geometry tools
* Support theorem proof step-by-step display

#### Long-term Vision
* Expand to other geometric areas (triangles, polygons, etc.)
* Develop mobile applications
* Establish learning community and knowledge sharing platform

---

## Version History

### [3.10.0] - 2026-03-10
* Initial project version
* Basic HTML/CSS/JavaScript framework
* Basic carousel and card layout
* Simple chat interface prototype

### [3.0.0] - 2026-02-28
* Project launch
* Determined tech stack and overall architecture
* Completed UI design prototype
* Collected circle theorem learning materials

---

## Contribution Guidelines

Welcome to submit Issues and Pull Requests to help improve this project. Please ensure:
1. Follow existing code style
2. Add appropriate tests (if any)
3. Update relevant documentation
4. Explain the purpose and impact of changes

---

## Acknowledgments

Thanks to Beijing University of Posts and Telecommunications, School of Electronic Information Engineering for providing learning opportunities, and to the instructors for technical support. Special thanks to all classmates and test users who provided feedback for the project.

---

*Note: This changelog was originally written in Chinese for project team members and Chinese users. Now translated to English for broader accessibility.*