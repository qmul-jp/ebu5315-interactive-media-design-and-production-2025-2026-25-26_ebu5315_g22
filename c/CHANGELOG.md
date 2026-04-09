# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- Added a structured quiz entry flow connecting the homepage, quiz menu, quiz page, retry mode, and error collection.
- Added accordion-style topic browsing in the quiz menu for a more visual topic selection experience.
- Added multilingual interface support for English and Chinese across major UI sections.
- Added a review workflow for incorrect answers, including:
  - error collection entry
  - retry question mode
  - explanation display
  - mastered / remove actions
- Added stacked-card presentation for the error collection to make question review more interactive.
- Added smoother page and card transition effects for quiz and review flows.
- Added settings panel controls for language, font size, eye comfort, and visual assist.
- Added expanded settings button availability across multiple pages instead of limiting settings access to a single view.
- Added result feedback actions for:
  - returning to error collection
  - retrying a question
  - moving to the next question

### Changed
- Refined the homepage layout and interaction flow for the main entry buttons.
- Reworked the quiz menu into a more visually guided topic-selection experience.
- Improved quiz option card styling, hover states, and selected-answer feedback.
- Updated breadcrumb and navigation behavior between quiz-related pages for clearer user orientation.
- Improved the settings panel interaction model so it behaves more consistently site-wide.
- Optimized the error collection review experience with layered card transitions and clearer progression logic.
- Adjusted animation timing and text reveal behavior to make transitions feel less abrupt.
- Improved wrong-answer feedback flow so it connects more naturally to retry practice and review.
- Reworked parts of the error collection rendering logic to better support card promotion and requeue behavior.
- Improved UI consistency for floating card layouts and centered review panels.

### Fixed
- Fixed homepage buttons not responding in certain states.
- Fixed quiz menu navigation issues where some entry points did not trigger page transitions correctly.
- Fixed settings button inconsistencies across different pages.
- Fixed font-size control behavior that previously failed to affect the full page as intended.
- Fixed duplicated or misplaced settings gear icons appearing in incorrect positions.
- Fixed rendering failures in the error collection page that caused the review area to appear blank.
- Fixed function-name mismatches in the error collection rendering pipeline.
- Fixed page-switching errors caused by incorrect variable references in navigation logic.
- Fixed the popup "Error Collection" button failing to respond because downstream rendering logic threw errors.
- Fixed cases where stacked-card transitions visually stalled and failed to hand off interaction to the next card.
- Fixed event rebinding issues caused by dynamic re-rendering of top-layer review cards.
- Fixed several animation-related regressions introduced while optimizing card transition smoothness.

### Improved
- Improved the smoothness of card-based error review transitions.
- Improved layered-card depth presentation while keeping cards upright and centered.
- Improved gradual text appearance during page and card transitions.
- Improved usability of retry and review flows for incorrect answers.
- Improved overall navigation clarity between quiz, review, and retry modes.

### Refactored
- Refactored parts of the error collection logic to better separate:
  - card creation
  - card positioning
  - animation state handling
  - event rebinding
- Simplified animation behavior by reducing heavy visual effects during card transitions.
- Consolidated settings-related interaction logic for easier future extension and maintenance.
- Improved maintainability of page-switching and UI-refresh behavior.

### In Progress
- Expanding the settings panel with a complete dark mode theme.
- Ensuring font-size adjustment consistently affects all text across all pages and components.
- Extending visual assist mode so it changes typography globally in addition to contrast and emphasis.
- Continuing to refine motion smoothness and accessibility behavior.
