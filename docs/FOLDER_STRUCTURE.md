# EduGen AI - React Folder Structure

## Complete Project Structure

```
edugen-ai/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── hero.png
│   │   │   ├── lesson-plan-icon.svg
│   │   │   ├── quiz-icon.svg
│   │   │   └── worksheet-icon.svg
│   │   └── fonts/
│   │       └── (custom fonts if needed)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navigation.jsx
│   │   │   └── Layout.jsx
│   │   ├── generators/
│   │   │   ├── LessonPlanGenerator.jsx
│   │   │   ├── QuizGenerator.jsx
│   │   │   ├── WorksheetGenerator.jsx
│   │   │   └── GeneratorCard.jsx
│   │   ├── forms/
│   │   │   ├── InputForm.jsx
│   │   │   ├── FormField.jsx
│   │   │   ├── GradeSelector.jsx
│   │   │   ├── SubjectSelector.jsx
│   │   │   └── DurationSelector.jsx
│   │   ├── display/
│   │   │   ├── ContentDisplay.jsx
│   │   │   ├── LessonPlanView.jsx
│   │   │   ├── QuizView.jsx
│   │   │   ├── WorksheetView.jsx
│   │   │   └── SectionRenderer.jsx
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Textarea.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── SuccessMessage.jsx
│   │   │   └── Modal.jsx
│   │   └── export/
│   │       ├── ExportButton.jsx
│   │       └── PDFPreview.jsx
│   ├── services/
│   │   ├── gemini.js
│   │   ├── prompts.js
│   │   ├── contentParser.js
│   │   └── pdfExport.js
│   ├── hooks/
│   │   ├── useContentGeneration.js
│   │   ├── useFormValidation.js
│   │   └── useExport.js
│   ├── context/
│   │   └── AppContext.jsx
│   ├── utils/
│   │   ├── constants.js
│   │   ├── validators.js
│   │   └── formatters.js
│   ├── styles/
│   │   └── custom.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── docs/
│   ├── ARCHITECTURE.md
│   ├── FOLDER_STRUCTURE.md
│   ├── COMPONENTS.md
│   └── ROADMAP.md
├── .env.example
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Directory Breakdown

### `/public`
Static assets served directly by Vite.

**Files**:
- `favicon.svg` - Application favicon
- `icons.svg` - SVG sprite for icons

### `/src/assets`
Application assets like images, fonts, and media files.

**Subdirectories**:
- `images/` - Images, illustrations, icons
- `fonts/` - Custom font files (if needed)

### `/src/components`
React components organized by feature and responsibility.

#### `/components/layout`
Layout and navigation components.

| Component | Purpose | Props |
|-----------|---------|-------|
| `Layout.jsx` | Main layout wrapper | `children` |
| `Header.jsx` | Application header with logo and nav | - |
| `Navigation.jsx` | Main navigation menu | `activeTab` |
| `Footer.jsx` | Application footer | - |

#### `/components/generators`
Content generator components for each type.

| Component | Purpose | Props |
|-----------|---------|-------|
| `LessonPlanGenerator.jsx` | Lesson plan generation UI | `onGenerate` |
| `QuizGenerator.jsx` | Quiz generation UI | `onGenerate` |
| `WorksheetGenerator.jsx` | Worksheet generation UI | `onGenerate` |
| `GeneratorCard.jsx` | Reusable generator card | `title`, `icon`, `description`, `onClick` |

#### `/components/forms`
Form components and input fields.

| Component | Purpose | Props |
|-----------|---------|-------|
| `InputForm.jsx` | Main input form container | `onSubmit`, `contentType` |
| `FormField.jsx` | Reusable form field wrapper | `label`, `error`, `children` |
| `GradeSelector.jsx` | Grade level dropdown | `value`, `onChange` |
| `SubjectSelector.jsx` | Subject selection dropdown | `value`, `onChange` |
| `DurationSelector.jsx` | Duration selection | `value`, `onChange` |

#### `/components/display`
Components for displaying generated content.

| Component | Purpose | Props |
|-----------|---------|-------|
| `ContentDisplay.jsx` | Main content display container | `content`, `type` |
| `LessonPlanView.jsx` | Formatted lesson plan display | `content` |
| `QuizView.jsx` | Formatted quiz display | `content` |
| `WorksheetView.jsx` | Formatted worksheet display | `content` |
| `SectionRenderer.jsx` | Renders content sections | `section` |

#### `/components/ui`
Reusable UI components (design system).

| Component | Purpose | Props |
|-----------|---------|-------|
| `Button.jsx` | Styled button component | `variant`, `size`, `onClick`, `disabled`, `children` |
| `Card.jsx` | Card container | `title`, `children`, `className` |
| `Input.jsx` | Text input field | `type`, `value`, `onChange`, `placeholder`, `error` |
| `Select.jsx` | Dropdown select | `options`, `value`, `onChange`, `placeholder` |
| `Textarea.jsx` | Multi-line text input | `value`, `onChange`, `rows`, `placeholder` |
| `LoadingSpinner.jsx` | Loading indicator | `size`, `message` |
| `ErrorMessage.jsx` | Error display | `message`, `onRetry` |
| `SuccessMessage.jsx` | Success notification | `message` |
| `Modal.jsx` | Modal dialog | `isOpen`, `onClose`, `title`, `children` |

#### `/components/export`
Export functionality components.

| Component | Purpose | Props |
|-----------|---------|-------|
| `ExportButton.jsx` | Export trigger button | `content`, `filename`, `format` |
| `PDFPreview.jsx` | PDF preview modal | `content`, `isOpen`, `onClose` |

### `/src/services`
Business logic and external service integrations.

| File | Purpose | Key Functions |
|------|---------|---------------|
| `gemini.js` | Gemini API client | `initializeGemini()`, `generateContent()`, `handleAPIError()` |
| `prompts.js` | Prompt templates | `getLessonPlanPrompt()`, `getQuizPrompt()`, `getWorksheetPrompt()` |
| `contentParser.js` | Parse API responses | `parseLessonPlan()`, `parseQuiz()`, `parseWorksheet()` |
| `pdfExport.js` | PDF generation | `exportToPDF()`, `formatForPDF()` |

### `/src/hooks`
Custom React hooks for shared logic.

| Hook | Purpose | Returns |
|------|---------|---------|
| `useContentGeneration.js` | Handle content generation | `{ generate, loading, error, content }` |
| `useFormValidation.js` | Form validation logic | `{ validate, errors, isValid }` |
| `useExport.js` | Export functionality | `{ exportPDF, exporting, error }` |

### `/src/context`
React Context for global state management.

| File | Purpose | Provides |
|------|---------|----------|
| `AppContext.jsx` | Global app state | `{ currentGenerator, generatedContent, setCurrentGenerator, setGeneratedContent }` |

### `/src/utils`
Utility functions and constants.

| File | Purpose | Exports |
|------|---------|---------|
| `constants.js` | App constants | `GRADES`, `SUBJECTS`, `DURATIONS`, `CONTENT_TYPES` |
| `validators.js` | Validation functions | `validateTopic()`, `validateGrade()`, `validateSubject()` |
| `formatters.js` | Formatting utilities | `formatDate()`, `formatDuration()`, `sanitizeInput()` |

### `/src/styles`
Additional CSS styles (beyond Tailwind).

| File | Purpose |
|------|---------|
| `custom.css` | Custom styles, animations, overrides |

### Root Files

| File | Purpose |
|------|---------|
| `App.jsx` | Main application component |
| `main.jsx` | Application entry point |
| `index.css` | Global styles and Tailwind imports |
| `.env.example` | Environment variable template |
| `.env` | Environment variables (not committed) |
| `tailwind.config.js` | Tailwind CSS configuration |
| `postcss.config.js` | PostCSS configuration |
| `vite.config.js` | Vite build configuration |
| `README.md` | Project documentation |

## File Naming Conventions

### Components
- **PascalCase** for component files: `LessonPlanGenerator.jsx`
- **PascalCase** for component names: `function LessonPlanGenerator() {}`

### Services & Utilities
- **camelCase** for service files: `gemini.js`, `contentParser.js`
- **camelCase** for function names: `generateContent()`, `parseResponse()`

### Hooks
- **camelCase** with `use` prefix: `useContentGeneration.js`
- Hook function names match file names: `function useContentGeneration() {}`

### Constants
- **SCREAMING_SNAKE_CASE** for constants: `CONTENT_TYPES`, `API_ENDPOINTS`

## Import Organization

Standard import order for all files:

```javascript
// 1. External dependencies
import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

// 2. Internal components
import Button from '../ui/Button';
import Card from '../ui/Card';

// 3. Hooks
import useContentGeneration from '../../hooks/useContentGeneration';

// 4. Services
import { generateContent } from '../../services/gemini';

// 5. Utils and constants
import { GRADES, SUBJECTS } from '../../utils/constants';
import { validateTopic } from '../../utils/validators';

// 6. Styles
import './styles.css';
```

## Component Structure Template

```javascript
import { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * ComponentName - Brief description
 * 
 * @param {Object} props - Component props
 * @param {string} props.propName - Prop description
 */
function ComponentName({ propName }) {
  // 1. State declarations
  const [state, setState] = useState(null);

  // 2. Custom hooks
  const { data, loading } = useCustomHook();

  // 3. Effects
  useEffect(() => {
    // Effect logic
  }, []);

  // 4. Event handlers
  const handleEvent = () => {
    // Handler logic
  };

  // 5. Render helpers
  const renderSection = () => {
    // Render logic
  };

  // 6. Main render
  return (
    <div className="component-name">
      {/* Component JSX */}
    </div>
  );
}

// PropTypes validation
ComponentName.propTypes = {
  propName: PropTypes.string.isRequired,
};

// Default props
ComponentName.defaultProps = {
  propName: 'default value',
};

export default ComponentName;
```

## Code Organization Best Practices

### 1. Single Responsibility
Each component should have one clear purpose.

### 2. Composition Over Inheritance
Build complex UIs from simple, reusable components.

### 3. Props Drilling Prevention
Use Context for deeply nested state, but keep it minimal.

### 4. Separation of Concerns
- Components handle UI
- Services handle business logic
- Hooks handle reusable stateful logic
- Utils handle pure functions

### 5. File Size Guidelines
- Components: < 200 lines
- Services: < 300 lines
- If larger, consider splitting

## Testing Structure (Future Enhancement)

```
src/
├── components/
│   └── __tests__/
│       ├── LessonPlanGenerator.test.jsx
│       └── QuizGenerator.test.jsx
├── services/
│   └── __tests__/
│       ├── gemini.test.js
│       └── contentParser.test.js
└── hooks/
    └── __tests__/
        └── useContentGeneration.test.js
```

## Build Output Structure

```
dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [image-files]
├── index.html
└── favicon.svg
```

## Environment Variables

```bash
# .env.example
VITE_GEMINI_API_KEY=your_api_key_here
VITE_APP_NAME=EduGen AI
VITE_APP_VERSION=1.0.0
```

## Conclusion

This folder structure provides:
- **Clear organization** by feature and responsibility
- **Scalability** for future enhancements
- **Maintainability** through consistent patterns
- **Developer experience** with logical grouping
- **Performance** through code splitting opportunities

The structure follows React best practices and is optimized for the Vite build system, ensuring fast development and production builds.