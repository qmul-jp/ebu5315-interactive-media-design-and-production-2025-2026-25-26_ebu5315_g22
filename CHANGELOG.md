# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- Added a structured quiz entry flow connecting the homepage, quiz menu, quiz page, retry mode, and error collection.
- Added accordion-style topic browsing in the quiz menu for a more visual topic selection experience.
- Added multilingual interface support for English and Chinese across major UI sections.
- Added review workflow for incorrect answers, including:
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
- Added topic-based quiz illustrations for circle-geometry knowledge points.
- Added a clean image asset set for quiz use, with tighter crops and no extra title text inside the images.
- Added fill-in-the-blank support for Challenge questions in the main quiz flow.
- Added blank-answer input fields and styling for Challenge-mode question presentation.
- Added compatibility support for fill-in-the-blank questions inside the error collection and retry workflow.
- Added unified glass-style header support for quiz-related pages to align the quiz experience with the homepage header design.
- Added a dedicated quiz header layout patch to better coordinate fixed top navigation, quiz subbars, and centered viewport-based content.
- Added viewport-fitting adjustments for quiz and retry screens so full question content can be displayed without page scrolling in standard desktop layouts.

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
- Updated quiz visual presentation so topic diagrams can be displayed consistently inside the question layout.
- Changed Challenge questions from multiple-choice format to fill-in-the-blank format.
- Updated quiz rendering logic so Challenge questions show an answer input box instead of options.
- Updated accordion expanded-card content to display theorem descriptions rather than only theorem names.
- Adjusted figure and caption sizing so diagram presentation and explanatory text feel more balanced.
- Updated quiz and retry page layout so the fixed head and quiz subbar behave as a unified two-layer header structure.
- Rebalanced question-area proportions by enlarging the outer container slightly while scaling down diagrams, text blocks, options, and buttons for better viewport fit.
- Updated figure presentation to use a white base background with the diagram layered on top, reducing visible color mismatch around image edges.
- Reduced quiz diagram scale slightly and increased figure-caption prominence to improve readability.
- Adjusted error-collection card sizing and spacing so review cards stay visually centered while exposing more usable content area.
- Tuned action-button positioning in stacked review cards so primary actions sit higher and remain visible without scrolling.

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
- Fixed image display failures caused by incorrect topic-image mapping references.
- Fixed image fallback visibility issues by restoring proper hidden-state behavior.
- Fixed oversized whitespace inside diagram assets by replacing earlier images with tighter, cleaner versions.
- Fixed layout mismatch between image panels and question panels in the quiz page.
- Fixed error-collection crashes caused by Challenge questions no longer having option arrays after conversion to fill-in-the-blank format.
- Fixed unsafe text-picking behavior by guarding against undefined localized values.
- Fixed the visual gap between the unified top header and quiz subbar after converting quiz pages to fixed layered headers.
- Fixed duplicated breadcrumb rows below the fixed header so navigation no longer appears twice on quiz-related pages.
- Fixed quiz-page overflow that previously forced vertical scrolling and cut off buttons or lower controls on desktop screens.
- Fixed error-collection pages continuing to scroll vertically when the stacked-card review layout was intended to stay centered and fixed.
- Fixed hidden hint placeholders in stacked review cards still occupying layout space and pushing actions off-screen.
- Fixed explanation popups and hint areas competing with action buttons for vertical space in review cards.
- Fixed inconsistent diagram-area coloring by forcing white figure containers and transparent diagram image backgrounds.
- Fixed bottom action buttons being pushed too low in error-collection cards because of auto-spacing and hidden-but-still-laid-out helper blocks.

### Improved
- Improved the smoothness of card-based error review transitions.
- Improved layered-card depth presentation while keeping cards upright and centered.
- Improved gradual text appearance during page and card transitions.
- Improved usability of retry and review flows for incorrect answers.
- Improved overall navigation clarity between quiz, review, and retry modes.
- Improved quiz readability by pairing theorem questions with clearer supporting diagrams.
- Improved figure scaling and caption readability inside the quiz content area.
- Improved the consistency of Challenge-mode interaction across quiz, retry, and error-collection flows.
- Improved desktop viewport fit for quiz questions so the main figure, prompt, options, and actions are more likely to appear together within one screen.
- Improved stacked error-card readability by reducing oversized internal controls and balancing text, options, and action density.
- Improved diagram legibility in review cards by shrinking the image slightly and giving captions stronger visual weight.
- Improved fixed-header behavior so quiz, retry, and review pages feel more stable and app-like during interaction.

### Refactored
- Refactored parts of the error collection logic to better separate:
  - card creation
  - card positioning
  - animation state handling
  - event rebinding
- Simplified animation behavior by reducing heavy visual effects during card transitions.
- Consolidated settings-related interaction logic for easier future extension and maintenance.
- Improved maintainability of page-switching and UI-refresh behavior.
- Refactored Challenge-question handling so rendering and answer validation can support both multiple-choice and fill-in-the-blank structures.
- Refactored topic-image rendering to better separate image-path lookup, fallback display, and diagram presentation logic.
- Refactored quiz-page layout overrides so header behavior, viewport sizing, and figure-area presentation can be tuned independently from base component styles.
- Simplified review-card layout behavior by separating true pop-up overlays from helper elements that should not reserve space while hidden.

### In Progress
- Expanding the settings panel with a complete dark mode theme.
- Ensuring font-size adjustment consistently affects all text across all pages and components.
- Extending visual assist mode so it changes typography globally in addition to contrast and emphasis.
- Continuing to refine motion smoothness and accessibility behavior.
- Further standardizing Challenge questions so all topics use equally natural result-based fill-in-the-blank prompts.
- Continuing to polish quiz-menu accordion presentation and theorem-content display density.
- Further refining fixed-layout behavior across more screen sizes so quiz and review cards remain fully visible without manual page scrolling.