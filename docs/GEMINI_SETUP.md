# Gemini API Integration Setup Guide

## Overview
This guide will help you set up Google Gemini API integration for EduGen AI.

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Google account

## Step 1: Get Your Gemini API Key

1. **Visit Google AI Studio**
   - Go to [https://ai.google.dev/](https://ai.google.dev/)
   - Click on "Get API Key" or "Get Started"

2. **Sign in with Google**
   - Use your Google account to sign in

3. **Create API Key**
   - Navigate to "Get API Key" section
   - Click "Create API Key"
   - Copy your API key (keep it secure!)

## Step 2: Install Dependencies

The `@google/generative-ai` package has already been installed:

```bash
npm install @google/generative-ai
```

## Step 3: Configure Environment Variables

1. **Copy the example file**
   ```bash
   cp .env.example .env
   ```

2. **Edit the .env file**
   ```bash
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Replace placeholder**
   - Replace `your_actual_api_key_here` with your actual Gemini API key
   - Never commit the `.env` file to version control

## Step 4: Verify Setup

The geminiService.js file is already configured and includes:

### Available Functions

1. **generateLessonPlan(params)**
   ```javascript
   import { generateLessonPlan } from './services/geminiService';
   
   const lessonPlan = await generateLessonPlan({
     subject: 'Mathematics',
     grade: 'Grade 8',
     topic: 'Pythagorean Theorem',
     duration: '45',
     difficulty: 'Medium'
   });
   ```

2. **generateQuiz(params)**
   ```javascript
   import { generateQuiz } from './services/geminiService';
   
   const quiz = await generateQuiz({
     subject: 'Science',
     grade: 'Grade 7',
     topic: 'Photosynthesis',
     difficulty: 'Easy'
   });
   ```

3. **generateWorksheet(params)**
   ```javascript
   import { generateWorksheet } from './services/geminiService';
   
   const worksheet = await generateWorksheet({
     subject: 'English',
     grade: 'Grade 6',
     topic: 'Grammar',
     difficulty: 'Medium'
   });
   ```

4. **testConnection()**
   ```javascript
   import { testConnection } from './services/geminiService';
   
   const isConnected = await testConnection();
   console.log('API Connected:', isConnected);
   ```

## Step 5: Test the Integration

1. **Start the development server**
   ```bash
   npm run dev
   ```

2. **Open your browser**
   - Navigate to `http://localhost:5173`

3. **Test a generator**
   - Fill in the form
   - Click "Generate"
   - Wait for the AI response

## Troubleshooting

### Error: "Invalid API key"
- **Solution**: Check that your API key is correctly set in `.env`
- Ensure the variable name is `VITE_GEMINI_API_KEY`
- Restart the development server after changing `.env`

### Error: "API quota exceeded"
- **Solution**: You've reached the free tier limit
- Wait for the quota to reset (usually daily)
- Consider upgrading to a paid plan

### Error: "Network error"
- **Solution**: Check your internet connection
- Verify that Google AI services are accessible in your region
- Check if a firewall is blocking the requests

### Error: "Module not found"
- **Solution**: Reinstall dependencies
  ```bash
  npm install
  ```

## API Limits (Free Tier)

- **Requests per minute**: 60
- **Requests per day**: 1,500
- **Tokens per request**: 32,000 input + 8,000 output

## Best Practices

1. **Never commit API keys**
   - Always use environment variables
   - Add `.env` to `.gitignore`

2. **Handle errors gracefully**
   - The service includes error handling
   - Show user-friendly messages

3. **Implement rate limiting**
   - Add delays between requests if needed
   - Cache responses when possible

4. **Monitor usage**
   - Keep track of API calls
   - Set up alerts for quota limits

## Security Considerations

1. **Environment Variables**
   - Use `VITE_` prefix for client-side variables
   - Never expose API keys in client code
   - For production, use Vercel environment variables

2. **API Key Rotation**
   - Rotate keys regularly
   - Revoke old keys when no longer needed

3. **Rate Limiting**
   - Implement client-side throttling
   - Add server-side rate limiting for production

## Production Deployment

### Vercel Setup

1. **Add environment variable in Vercel**
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add `VITE_GEMINI_API_KEY` with your API key

2. **Deploy**
   ```bash
   npm run build
   vercel --prod
   ```

## Additional Resources

- [Gemini API Documentation](https://ai.google.dev/docs)
- [Google AI Studio](https://ai.google.dev/studio)
- [Pricing Information](https://ai.google.dev/pricing)
- [API Reference](https://ai.google.dev/api)

## Support

If you encounter issues:
1. Check the [Gemini API Status](https://status.cloud.google.com/)
2. Review error messages in browser console
3. Verify API key is valid and active
4. Check network requests in DevTools

## Next Steps

After successful setup:
1. ✅ Test all three generators (Lesson Plan, Quiz, Worksheet)
2. ✅ Implement error handling in UI components
3. ✅ Add loading states for better UX
4. ✅ Test with various topics and grade levels
5. ✅ Optimize prompts for better results

---

**Setup Complete!** 🎉

Your Gemini API integration is now ready to generate educational content.