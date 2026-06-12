# EduGen AI - Component Breakdown

## Component Architecture Overview

```mermaid
graph TD
    App[App.jsx] --> Layout[Layout]
    Layout --> Header[Header]
    Layout --> Main[Main Content]
    Layout --> Footer[Footer]
    
    Main --> Home[Home/Dashboard]
    Main --> Generator[Generator View]
    
    Home --> GeneratorCard1[Lesson Plan Card]
    Home --> GeneratorCard2[Quiz Card]
    Home --> GeneratorCard3[Worksheet Card]
    
    Generator --> InputForm[Input Form]
    Generator --> ContentDisplay[Content Display]
    Generator --> ExportButton[Export Button]
    
    InputForm --> FormFields[Form Fields]
    ContentDisplay --> ContentView[Content View]
    
    style App fill:#61dafb
    style Generator fill:#ffd700
    style ContentDisplay fill:#90ee90
```

## Core Components

### 1. App.jsx
**Purpose**: Root application component and routing logic

**Responsibilities**:
- Manage global application state
- Handle navigation between views
- Provide context to child components
- Initialize services

**State**:
```javascript
{
  currentView: 'home' | 'lesson-plan' | 'quiz' | 'worksheet',
  generatedContent: null,
  isGenerating: false,
  error: null
}
```

**Structure**:
```jsx
function App() {
  const [currentView, setCurrentView] = useState('home');
  const [generatedContent, setGeneratedContent] = useState(null);

  return (
    <AppContext.Provider value={{ currentView, setCurrentView, generatedContent, setGeneratedContent }}>
      <Layout>
        {currentView === 'home' && <Home />}
        {currentView === 'lesson-plan' && <LessonPlanGenerator />}
        {currentView === 'quiz' && <QuizGenerator />}
        {currentView === 'worksheet' && <WorksheetGenerator />}
      </Layout>
    </AppContext.Provider>
  );
}
```

---

## Layout Components

### 2. Layout.jsx
**Purpose**: Main application layout wrapper

**Props**:
```javascript
{
  children: ReactNode
}
```

**Structure**:
```jsx
function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
```

### 3. Header.jsx
**Purpose**: Application header with branding and navigation

**Features**:
- Logo and app name
- Navigation menu
- Active state indication
- Responsive mobile menu

**Structure**:
```jsx
function Header() {
  const { currentView, setCurrentView } = useContext(AppContext);

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src="/logo.svg" alt="EduGen AI" className="h-8 w-8" />
            <h1 className="text-2xl font-bold text-blue-600">EduGen AI</h1>
          </div>
          <Navigation currentView={currentView} onNavigate={setCurrentView} />
        </div>
      </div>
    </header>
  );
}
```

### 4. Navigation.jsx
**Purpose**: Navigation menu component

**Props**:
```javascript
{
  currentView: string,
  onNavigate: (view: string) => void
}
```

**Structure**:
```jsx
function Navigation({ currentView, onNavigate }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'lesson-plan', label: 'Lesson Plans', icon: 'book' },
    { id: 'quiz', label: 'Quizzes', icon: 'question' },
    { id: 'worksheet', label: 'Worksheets', icon: 'document' }
  ];

  return (
    <nav className="flex space-x-4">
      {navItems.map(item => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`px-4 py-2 rounded-lg transition ${
            currentView === item.id 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
```

### 5. Footer.jsx
**Purpose**: Application footer

**Structure**:
```jsx
function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-6">
      <div className="container mx-auto px-4 text-center text-gray-600">
        <p>EduGen AI - IBM AI Builders Challenge 2026</p>
        <p className="text-sm mt-2">Powered by Google Gemini API</p>
      </div>
    </footer>
  );
}
```

---

## Generator Components

### 6. LessonPlanGenerator.jsx
**Purpose**: Lesson plan generation interface

**State**:
```javascript
{
  formData: {
    topic: string,
    grade: string,
    subject: string,
    duration: string
  },
  generatedContent: object | null,
  isGenerating: boolean,
  error: string | null
}
```

**Structure**:
```jsx
function LessonPlanGenerator() {
  const [formData, setFormData] = useState({
    topic: '',
    grade: '',
    subject: '',
    duration: '45'
  });
  const { generate, loading, error, content } = useContentGeneration('lesson-plan');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await generate(formData);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Generate Lesson Plan</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <InputForm 
            formData={formData}
            onChange={setFormData}
            onSubmit={handleSubmit}
            isLoading={loading}
          />
        </Card>

        <Card>
          {loading && <LoadingSpinner message="Generating lesson plan..." />}
          {error && <ErrorMessage message={error} />}
          {content && (
            <>
              <LessonPlanView content={content} />
              <ExportButton content={content} filename="lesson-plan" />
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
```

### 7. QuizGenerator.jsx
**Purpose**: Quiz generation interface

**Similar structure to LessonPlanGenerator with quiz-specific content**

**Additional Features**:
- Question count selector
- Difficulty level selector
- Question type preferences (MCQ, True/False, Short Answer)

### 8. WorksheetGenerator.jsx
**Purpose**: Worksheet generation interface

**Similar structure to LessonPlanGenerator with worksheet-specific content**

**Additional Features**:
- Worksheet type selector (Practice, Homework, Assessment)
- Problem count selector

### 9. GeneratorCard.jsx
**Purpose**: Reusable card for generator selection on home page

**Props**:
```javascript
{
  title: string,
  description: string,
  icon: string,
  onClick: () => void
}
```

**Structure**:
```jsx
function GeneratorCard({ title, description, icon, onClick }) {
  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
      <div className="text-center p-6">
        <div className="text-6xl mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </Card>
  );
}
```

---

## Form Components

### 10. InputForm.jsx
**Purpose**: Main input form for content generation

**Props**:
```javascript
{
  formData: object,
  onChange: (data: object) => void,
  onSubmit: (e: Event) => void,
  isLoading: boolean
}
```

**Structure**:
```jsx
function InputForm({ formData, onChange, onSubmit, isLoading }) {
  const handleChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <FormField label="Topic" required>
        <Input
          value={formData.topic}
          onChange={(e) => handleChange('topic', e.target.value)}
          placeholder="e.g., Photosynthesis"
          required
        />
      </FormField>

      <FormField label="Grade Level" required>
        <GradeSelector
          value={formData.grade}
          onChange={(value) => handleChange('grade', value)}
        />
      </FormField>

      <FormField label="Subject" required>
        <SubjectSelector
          value={formData.subject}
          onChange={(value) => handleChange('subject', value)}
        />
      </FormField>

      <FormField label="Duration (minutes)" required>
        <DurationSelector
          value={formData.duration}
          onChange={(value) => handleChange('duration', value)}
        />
      </FormField>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Generating...' : 'Generate Content'}
      </Button>
    </form>
  );
}
```

### 11. FormField.jsx
**Purpose**: Reusable form field wrapper with label and error display

**Props**:
```javascript
{
  label: string,
  error?: string,
  required?: boolean,
  children: ReactNode
}
```

### 12. GradeSelector.jsx
**Purpose**: Grade level selection dropdown

**Props**:
```javascript
{
  value: string,
  onChange: (value: string) => void
}
```

**Options**:
```javascript
const GRADES = [
  'Kindergarten',
  'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5',
  'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10',
  'Grade 11', 'Grade 12'
];
```

### 13. SubjectSelector.jsx
**Purpose**: Subject selection dropdown

**Options**:
```javascript
const SUBJECTS = [
  'Mathematics', 'Science', 'English', 'Social Studies',
  'History', 'Geography', 'Physics', 'Chemistry', 'Biology',
  'Computer Science', 'Art', 'Music', 'Physical Education'
];
```

### 14. DurationSelector.jsx
**Purpose**: Class duration selection

**Options**:
```javascript
const DURATIONS = [
  { value: '30', label: '30 minutes' },
  { value: '45', label: '45 minutes' },
  { value: '60', label: '60 minutes' },
  { value: '90', label: '90 minutes' }
];
```

---

## Display Components

### 15. ContentDisplay.jsx
**Purpose**: Main container for displaying generated content

**Props**:
```javascript
{
  content: object,
  type: 'lesson-plan' | 'quiz' | 'worksheet'
}
```

**Structure**:
```jsx
function ContentDisplay({ content, type }) {
  return (
    <div className="prose max-w-none">
      {type === 'lesson-plan' && <LessonPlanView content={content} />}
      {type === 'quiz' && <QuizView content={content} />}
      {type === 'worksheet' && <WorksheetView content={content} />}
    </div>
  );
}
```

### 16. LessonPlanView.jsx
**Purpose**: Formatted display of lesson plan content

**Content Structure**:
```javascript
{
  title: string,
  metadata: {
    grade: string,
    subject: string,
    duration: string,
    date: string
  },
  objectives: {
    knowledge: string[],
    skills: string[],
    attitudes: string[]
  },
  materials: string[],
  activities: Array<{
    name: string,
    duration: string,
    description: string,
    instructions: string[]
  }>,
  assessment: {
    formative: string[],
    summative: string[]
  },
  differentiation: {
    support: string[],
    extension: string[]
  },
  homework: string
}
```

**Structure**:
```jsx
function LessonPlanView({ content }) {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-3xl font-bold">{content.title}</h2>
        <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-gray-600">
          <div>Grade: {content.metadata.grade}</div>
          <div>Subject: {content.metadata.subject}</div>
          <div>Duration: {content.metadata.duration}</div>
          <div>Date: {content.metadata.date}</div>
        </div>
      </div>

      <SectionRenderer title="Learning Objectives" content={content.objectives} />
      <SectionRenderer title="Materials Needed" content={content.materials} />
      <SectionRenderer title="Activities" content={content.activities} />
      <SectionRenderer title="Assessment" content={content.assessment} />
      <SectionRenderer title="Differentiation" content={content.differentiation} />
      <SectionRenderer title="Homework" content={content.homework} />
    </div>
  );
}
```

### 17. QuizView.jsx
**Purpose**: Formatted display of quiz content

**Content Structure**:
```javascript
{
  title: string,
  metadata: object,
  instructions: string,
  questions: Array<{
    number: number,
    type: 'multiple-choice' | 'true-false' | 'short-answer',
    question: string,
    options?: string[],
    correctAnswer: string,
    explanation: string,
    points: number
  }>,
  totalPoints: number
}
```

### 18. WorksheetView.jsx
**Purpose**: Formatted display of worksheet content

**Content Structure**:
```javascript
{
  title: string,
  metadata: object,
  instructions: string,
  sections: Array<{
    title: string,
    problems: Array<{
      number: number,
      question: string,
      type: string,
      answer?: string
    }>
  }>
}
```

### 19. SectionRenderer.jsx
**Purpose**: Renders different types of content sections

**Props**:
```javascript
{
  title: string,
  content: any
}
```

**Handles**:
- Arrays (bullet lists)
- Objects (nested sections)
- Strings (paragraphs)
- Complex nested structures

---

## UI Components

### 20. Button.jsx
**Purpose**: Reusable button component

**Props**:
```javascript
{
  variant: 'primary' | 'secondary' | 'outline' | 'danger',
  size: 'sm' | 'md' | 'lg',
  disabled: boolean,
  onClick: () => void,
  children: ReactNode,
  type: 'button' | 'submit' | 'reset'
}
```

**Variants**:
```jsx
const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-600 text-white hover:bg-gray-700',
  outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
  danger: 'bg-red-600 text-white hover:bg-red-700'
};
```

### 21. Card.jsx
**Purpose**: Container card component

**Props**:
```javascript
{
  title?: string,
  children: ReactNode,
  className?: string
}
```

### 22. Input.jsx
**Purpose**: Text input field

**Props**:
```javascript
{
  type: string,
  value: string,
  onChange: (e: Event) => void,
  placeholder: string,
  error?: string,
  required: boolean
}
```

### 23. Select.jsx
**Purpose**: Dropdown select component

**Props**:
```javascript
{
  options: Array<{ value: string, label: string }>,
  value: string,
  onChange: (value: string) => void,
  placeholder: string
}
```

### 24. Textarea.jsx
**Purpose**: Multi-line text input

**Props**:
```javascript
{
  value: string,
  onChange: (e: Event) => void,
  rows: number,
  placeholder: string
}
```

### 25. LoadingSpinner.jsx
**Purpose**: Loading indicator

**Props**:
```javascript
{
  size: 'sm' | 'md' | 'lg',
  message?: string
}
```

**Structure**:
```jsx
function LoadingSpinner({ size = 'md', message }) {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`animate-spin rounded-full border-4 border-blue-600 border-t-transparent ${sizeClasses[size]}`} />
      {message && <p className="mt-4 text-gray-600">{message}</p>}
    </div>
  );
}
```

### 26. ErrorMessage.jsx
**Purpose**: Error display component

**Props**:
```javascript
{
  message: string,
  onRetry?: () => void
}
```

### 27. SuccessMessage.jsx
**Purpose**: Success notification

**Props**:
```javascript
{
  message: string
}
```

### 28. Modal.jsx
**Purpose**: Modal dialog component

**Props**:
```javascript
{
  isOpen: boolean,
  onClose: () => void,
  title: string,
  children: ReactNode
}
```

---

## Export Components

### 29. ExportButton.jsx
**Purpose**: Trigger PDF export

**Props**:
```javascript
{
  content: object,
  filename: string,
  format: 'pdf'
}
```

**Structure**:
```jsx
function ExportButton({ content, filename, format = 'pdf' }) {
  const { exportPDF, exporting, error } = useExport();

  const handleExport = async () => {
    await exportPDF(content, filename);
  };

  return (
    <div className="mt-6">
      <Button onClick={handleExport} disabled={exporting}>
        {exporting ? 'Exporting...' : `Export as ${format.toUpperCase()}`}
      </Button>
      {error && <ErrorMessage message={error} />}
    </div>
  );
}
```

### 30. PDFPreview.jsx
**Purpose**: Preview content before export

**Props**:
```javascript
{
  content: object,
  isOpen: boolean,
  onClose: () => void
}
```

---

## Component Interaction Flow

```mermaid
sequenceDiagram
    participant User
    participant Generator
    participant InputForm
    participant Hook
    participant Service
    participant Display

    User->>Generator: Navigate to generator
    Generator->>InputForm: Render form
    User->>InputForm: Fill form & submit
    InputForm->>Hook: Call generate()
    Hook->>Service: Request content
    Service->>Service: Format prompt
    Service->>Service: Call Gemini API
    Service-->>Hook: Return content
    Hook-->>Generator: Update state
    Generator->>Display: Render content
    Display-->>User: Show generated content
    User->>Display: Click export
    Display->>Service: Generate PDF
    Service-->>User: Download file
```

## Component Reusability Matrix

| Component | Reusable | Used By |
|-----------|----------|---------|
| Button | ✅ | All forms, export, navigation |
| Card | ✅ | All generators, home page |
| Input | ✅ | All forms |
| Select | ✅ | All forms |
| LoadingSpinner | ✅ | All generators |
| ErrorMessage | ✅ | All generators |
| FormField | ✅ | All forms |
| SectionRenderer | ✅ | All content views |
| ExportButton | ✅ | All generators |

## Styling Approach

All components use **Tailwind CSS** utility classes for styling:

```jsx
// Example: Button component
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
  Click Me
</button>
```

**Benefits**:
- Consistent design system
- No CSS file management
- Responsive by default
- Easy customization
- Small bundle size

## Accessibility Considerations

All components follow accessibility best practices:

1. **Semantic HTML**: Use proper HTML elements
2. **ARIA labels**: Add labels for screen readers
3. **Keyboard navigation**: Support tab and enter keys
4. **Focus indicators**: Visible focus states
5. **Color contrast**: WCAG AA compliant
6. **Error messages**: Clear, descriptive errors

## Performance Optimization

1. **Code Splitting**: Lazy load generator components
2. **Memoization**: Use React.memo for expensive renders
3. **Debouncing**: Debounce form inputs
4. **Virtual Scrolling**: For long content lists (future)

## Conclusion

This component architecture provides:
- **Modularity**: Small, focused components
- **Reusability**: Shared UI components
- **Maintainability**: Clear separation of concerns
- **Scalability**: Easy to add new generators
- **Testability**: Isolated, testable units

Each component has a single responsibility and can be developed, tested, and maintained independently.