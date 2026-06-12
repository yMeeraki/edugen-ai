# EduGen AI - System Architecture

## Overview
EduGen AI is a client-side React application that leverages Google's Gemini API to generate comprehensive educational content for teachers. The architecture is designed for simplicity, performance, and easy deployment on Vercel.

## Architecture Diagram

```mermaid
graph TB
    subgraph "Client Browser"
        UI[React UI Components]
        State[React State Management]
        API[API Service Layer]
        Export[Export Service]
    end
    
    subgraph "External Services"
        Gemini[Google Gemini API]
        Vercel[Vercel Hosting]
    end
    
    UI --> State
    State --> API
    API --> Gemini
    State --> Export
    Vercel -.hosts.-> UI
    
    style UI fill:#61dafb
    style Gemini fill:#4285f4
    style Vercel fill:#000000
```

## System Components

### 1. Frontend Layer (React + Tailwind CSS)

**Purpose**: User interface and interaction handling

**Key Responsibilities**:
- Render responsive UI components
- Handle user input and form validation
- Display generated content
- Manage loading and error states
- Trigger content generation and export

**Technologies**:
- React 19.2.6 (UI framework)
- Tailwind CSS (styling)
- Vite (build tool)

### 2. State Management

**Purpose**: Application state coordination

**Key Responsibilities**:
- Store user input parameters (topic, grade, subject, duration)
- Cache generated content
- Manage UI state (loading, errors, active generator)
- Handle form state

**Implementation**:
- React useState and useContext hooks
- Custom hooks for shared logic
- No external state library needed for MVP

### 3. API Service Layer

**Purpose**: Communication with Gemini API

**Key Responsibilities**:
- Format prompts for different content types
- Make API requests to Gemini
- Parse and structure API responses
- Handle API errors and retries
- Manage API key securely

**Structure**:
```javascript
services/
├── gemini.js          // Core Gemini API client
├── prompts.js         // Prompt templates
└── contentParser.js   // Response parsing utilities
```

### 4. Export Service

**Purpose**: Generate downloadable files

**Key Responsibilities**:
- Convert generated content to PDF format
- Format content for printing
- Handle file downloads

**Technologies**:
- jsPDF or html2pdf.js for PDF generation
- Browser download API

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant State
    participant API
    participant Gemini
    participant Export

    User->>UI: Enter topic & parameters
    UI->>State: Update form state
    User->>UI: Click Generate
    UI->>State: Set loading state
    State->>API: Request content generation
    API->>Gemini: Send formatted prompt
    Gemini-->>API: Return generated content
    API-->>State: Update with parsed content
    State-->>UI: Render generated content
    UI-->>User: Display results
    
    User->>UI: Click Export PDF
    UI->>Export: Generate PDF
    Export->>Export: Format content
    Export-->>User: Download PDF file
```

## Content Generation Flow

### Input Parameters
```javascript
{
  topic: string,           // e.g., "Photosynthesis"
  grade: string,           // e.g., "Grade 8"
  subject: string,         // e.g., "Biology"
  duration: string,        // e.g., "45 minutes"
  contentType: string      // "lesson-plan" | "quiz" | "worksheet"
}
```

### Prompt Engineering Strategy

Each content type uses a specialized prompt template:

1. **Lesson Plan Prompt**:
   - Learning objectives (knowledge, skills, attitudes)
   - Detailed activities with timing
   - Assessment strategies
   - Differentiation approaches
   - Required resources

2. **Quiz Prompt**:
   - Multiple choice questions
   - Short answer questions
   - True/False questions
   - Answer key with explanations
   - Difficulty levels

3. **Worksheet Prompt**:
   - Practice problems
   - Fill-in-the-blanks
   - Matching exercises
   - Critical thinking questions
   - Answer key

### Output Structure
```javascript
{
  id: string,
  timestamp: Date,
  parameters: InputParameters,
  content: {
    title: string,
    sections: Array<{
      heading: string,
      content: string | Array
    }>,
    metadata: object
  },
  status: "success" | "error"
}
```

## Security Considerations

### API Key Management
- Store Gemini API key in environment variables
- Use Vite's `import.meta.env` for access
- Never commit `.env` files to version control
- Rotate keys regularly

### Input Validation
- Sanitize user inputs before sending to API
- Limit input length to prevent abuse
- Validate grade levels and subjects against allowed lists

### Rate Limiting
- Implement client-side request throttling
- Show appropriate messages for rate limit errors
- Consider implementing request queuing

## Performance Optimization

### Code Splitting
```javascript
// Lazy load generator components
const LessonPlanGenerator = lazy(() => import('./components/generators/LessonPlanGenerator'));
const QuizGenerator = lazy(() => import('./components/generators/QuizGenerator'));
const WorksheetGenerator = lazy(() => import('./components/generators/WorksheetGenerator'));
```

### Caching Strategy
- Cache generated content in component state
- Prevent duplicate API calls for same parameters
- Clear cache on parameter changes

### Bundle Optimization
- Tree-shake unused Tailwind classes
- Minimize dependencies
- Use production builds for deployment

## Deployment Architecture

```mermaid
graph LR
    subgraph "Development"
        Dev[Local Development]
        Git[Git Repository]
    end
    
    subgraph "CI/CD"
        GH[GitHub]
        Vercel[Vercel Build]
    end
    
    subgraph "Production"
        CDN[Vercel CDN]
        Users[End Users]
    end
    
    Dev --> Git
    Git --> GH
    GH --> Vercel
    Vercel --> CDN
    CDN --> Users
    
    style Vercel fill:#000000
    style CDN fill:#000000
```

### Vercel Configuration
```javascript
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "env": {
    "VITE_GEMINI_API_KEY": "@gemini-api-key"
  }
}
```

## Scalability Considerations

### Current Architecture (MVP)
- Client-side only
- No backend infrastructure
- Suitable for 100-1000 concurrent users
- Limited by Gemini API quotas

### Future Enhancements (Post-MVP)
1. **Backend API Layer**
   - Node.js/Express server
   - API key management
   - Request queuing and rate limiting
   - Usage analytics

2. **Database Integration**
   - User authentication (Firebase/Supabase)
   - Content history storage
   - Template library

3. **Advanced Features**
   - PDF upload and text extraction
   - Collaborative editing
   - Template customization
   - Multi-language support

## Error Handling Strategy

### API Errors
```javascript
try {
  const content = await generateContent(params);
  return { success: true, data: content };
} catch (error) {
  if (error.status === 429) {
    return { success: false, error: "Rate limit exceeded. Please try again later." };
  } else if (error.status === 401) {
    return { success: false, error: "API authentication failed." };
  } else {
    return { success: false, error: "Failed to generate content. Please try again." };
  }
}
```

### User-Facing Error Messages
- Clear, actionable error messages
- Retry mechanisms for transient failures
- Fallback UI states
- Error logging for debugging

## Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend Framework | React 19.2.6 | UI components and state management |
| Styling | Tailwind CSS | Responsive, utility-first styling |
| Build Tool | Vite 8.0.12 | Fast development and optimized builds |
| AI Engine | Google Gemini API | Content generation |
| PDF Export | jsPDF / html2pdf.js | Document generation |
| Hosting | Vercel | Static site hosting and CDN |
| Version Control | Git/GitHub | Source code management |

## Development Workflow

```mermaid
graph LR
    A[Local Development] --> B[Git Commit]
    B --> C[Push to GitHub]
    C --> D[Vercel Auto-Deploy]
    D --> E[Preview URL]
    E --> F{Review}
    F -->|Approved| G[Merge to Main]
    F -->|Changes Needed| A
    G --> H[Production Deploy]
```

## API Integration Details

### Gemini API Configuration
```javascript
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

// Generation config
const generationConfig = {
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
  maxOutputTokens: 2048,
};
```

### Request/Response Format
```javascript
// Request
const prompt = `Generate a comprehensive lesson plan for ${topic}...`;
const result = await model.generateContent(prompt);
const response = await result.response;
const text = response.text();

// Response parsing
const parsedContent = parseGeneratedContent(text);
```

## Monitoring and Analytics

### Key Metrics to Track
- Generation success rate
- Average generation time
- Error rates by type
- User engagement (generations per session)
- Export usage

### Implementation (Optional)
- Google Analytics for user behavior
- Custom event tracking for feature usage
- Error logging service (Sentry)

## Conclusion

This architecture provides a solid foundation for the EduGen AI MVP, focusing on:
- **Simplicity**: Client-side only, easy to deploy
- **Performance**: Fast load times, optimized builds
- **Scalability**: Clear path for future enhancements
- **Maintainability**: Clean separation of concerns
- **User Experience**: Responsive, intuitive interface

The design prioritizes rapid development and deployment for the IBM AI Builders Challenge while maintaining code quality and extensibility for future growth.