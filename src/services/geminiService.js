import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API with the API key from environment variables
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

/**
 * Generate a comprehensive lesson plan using Google Gemini AI
 * @param {Object} params - Lesson plan parameters
 * @param {string} params.subject - Subject area (e.g., Mathematics, Science)
 * @param {string} params.grade - Grade level (e.g., Grade 8)
 * @param {string} params.topic - Specific topic to teach
 * @param {string} params.duration - Class duration in minutes
 * @param {string} params.difficulty - Difficulty level (Easy, Medium, Hard)
 * @returns {Promise<string>} Formatted markdown lesson plan
 */
export async function generateLessonPlan({ subject, grade, topic, duration, difficulty }) {
  try {
    // Get the generative model
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Create a detailed prompt for lesson plan generation
    const prompt = `
You are an experienced educator creating a comprehensive lesson plan.

Generate a detailed lesson plan with the following specifications:
- Subject: ${subject}
- Grade Level: ${grade}
- Topic: ${topic}
- Duration: ${duration} minutes
- Difficulty: ${difficulty}

Please structure the lesson plan in the following format using markdown:

# Lesson Plan: ${topic}

## Lesson Information
- **Subject:** ${subject}
- **Grade Level:** ${grade}
- **Duration:** ${duration} minutes
- **Difficulty:** ${difficulty}

## Learning Objectives
Provide 3-5 clear, measurable learning objectives that students will achieve by the end of the lesson. Use action verbs (understand, analyze, create, evaluate, etc.).

## Introduction (${Math.round(duration * 0.15)} minutes)
Describe an engaging hook or warm-up activity to introduce the topic and activate prior knowledge. Make it relevant to students' lives.

## Teaching Activities

### Main Activity 1 (${Math.round(duration * 0.3)} minutes)
Describe the first main teaching activity with:
- Clear instructions
- Materials needed
- Step-by-step process
- Expected outcomes

### Main Activity 2 (${Math.round(duration * 0.25)} minutes)
Describe the second teaching activity with:
- Clear instructions
- Materials needed
- Step-by-step process
- Expected outcomes

### Practice Activity (${Math.round(duration * 0.15)} minutes)
Describe a guided or independent practice activity where students apply what they've learned.

## Discussion Questions
Provide 5-7 thought-provoking questions to facilitate class discussion and check understanding. Include a mix of:
- Recall questions
- Comprehension questions
- Application questions
- Analysis questions

## Assessment
Describe how you will assess student learning:
- **Formative Assessment:** Methods to check understanding during the lesson
- **Summative Assessment:** How to evaluate overall learning outcomes
- **Success Criteria:** What does mastery look like?

## Homework Assignment
Provide a meaningful homework assignment that:
- Reinforces the lesson concepts
- Takes approximately 15-20 minutes
- Includes clear instructions
- Has a specific due date format

## Materials Needed
List all materials, resources, and technology required for the lesson.

## Differentiation Strategies
Provide strategies for:
- **Support:** How to help struggling students
- **Extension:** How to challenge advanced students
- **ELL Support:** Accommodations for English Language Learners

## Closure (${Math.round(duration * 0.1)} minutes)
Describe how to wrap up the lesson, review key concepts, and preview the next lesson.

---

Make the lesson plan engaging, age-appropriate for ${grade}, and aligned with best teaching practices. Use specific examples and concrete activities.
`;

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Error generating lesson plan:', error);
    
    // Provide specific error messages
    if (error.message?.includes('API key')) {
      throw new Error('Invalid API key. Please check your VITE_GEMINI_API_KEY environment variable.');
    } else if (error.message?.includes('quota')) {
      throw new Error('API quota exceeded. Please try again later.');
    } else if (error.message?.includes('network')) {
      throw new Error('Network error. Please check your internet connection.');
    } else {
      throw new Error('Failed to generate lesson plan. Please try again.');
    }
  }
}

/**
 * Generate a quiz using Google Gemini AI
 * @param {Object} params - Quiz parameters
 * @param {string} params.subject - Subject area
 * @param {string} params.grade - Grade level
 * @param {string} params.topic - Quiz topic
 * @param {string} params.difficulty - Difficulty level
 * @returns {Promise<string>} Formatted markdown quiz
 */
export async function generateQuiz({ subject, grade, topic, difficulty }) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
Create a comprehensive quiz for ${grade} students on the topic of "${topic}" in ${subject}.
Difficulty level: ${difficulty}

Generate a quiz with the following structure in markdown format:

# Quiz: ${topic}

## Instructions
Provide clear instructions for students.

## Multiple Choice Questions (5 questions)
Create 5 multiple choice questions with 4 options each (A, B, C, D).

## True/False Questions (3 questions)
Create 3 true/false questions.

## Short Answer Questions (2 questions)
Create 2 short answer questions that require 2-3 sentence responses.

## Answer Key
Provide complete answers with brief explanations for all questions.

Make questions age-appropriate for ${grade} and aligned with the ${difficulty} difficulty level.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating quiz:', error);
    throw new Error('Failed to generate quiz. Please try again.');
  }
}

/**
 * Generate a worksheet using Google Gemini AI
 * @param {Object} params - Worksheet parameters
 * @param {string} params.subject - Subject area
 * @param {string} params.grade - Grade level
 * @param {string} params.topic - Worksheet topic
 * @param {string} params.difficulty - Difficulty level
 * @returns {Promise<string>} Formatted markdown worksheet
 */
export async function generateWorksheet({ subject, grade, topic, difficulty }) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
Create an engaging worksheet for ${grade} students on the topic of "${topic}" in ${subject}.
Difficulty level: ${difficulty}

Generate a worksheet with the following structure in markdown format:

# Worksheet: ${topic}

## Student Information
Name: _______________
Date: _______________
Class: _______________

## Instructions
Provide clear, student-friendly instructions.

## Section 1: Warm-Up (3-5 questions)
Easy questions to activate prior knowledge.

## Section 2: Practice Problems (5-7 problems)
Core practice problems aligned with the topic.

## Section 3: Application (2-3 problems)
Real-world application problems.

## Section 4: Challenge (1-2 problems)
Extension problems for advanced thinking.

## Reflection
Include 1-2 reflection questions about what students learned.

## Answer Key
Provide complete solutions with step-by-step explanations.

Make the worksheet engaging, age-appropriate for ${grade}, and aligned with the ${difficulty} difficulty level.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating worksheet:', error);
    throw new Error('Failed to generate worksheet. Please try again.');
  }
}

/**
 * Test the Gemini API connection
 * @returns {Promise<boolean>} True if connection is successful
 */
export async function testConnection() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent('Say "Hello" if you can hear me.');
    const response = await result.response;
    return response.text().length > 0;
  } catch (error) {
    console.error('Connection test failed:', error);
    return false;
  }
}

// Made with Bob
