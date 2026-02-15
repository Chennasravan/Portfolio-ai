import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class GeminiService {
    // ⚠️ REPLACE WITH YOUR API KEY from https://aistudio.google.com/
    private API_KEY = 'AIzaSyBiea_DzxMhSEB98Jvl5Pc1Bp2vcN_9J3I';
    // Using gemini-flash-latest for better free tier quota
    private API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';

    constructor() { }

    async generateResponse(prompt: string): Promise<string> {
        // Check removed to avoid false positives if user used Find & Replace
        // if (this.API_KEY === 'YOUR_GEMINI_API_KEY') ...

        const body = {
            contents: [{
                parts: [{
                    text: `
You are an AI assistant for Sravan Kumar's portfolio website. You are helpful, professional, and knowledgeable about Sravan's skills and experience.
Use the following context to answer questions about Sravan:

**RESUME CONTEXT:**
- **Name:** Chenna Sravan Kumar (Software Engineer)
- **Experience:** 1.8+ years at Agility E Services Pvt. Ltd. (July 2024 – Present)
- **Role:** Associate Software Engineer
- **Skills:**
  - **Backend:** .NET Core, C#, Entity Framework, REST APIs, LINQ
  - **Frontend:** Angular, TypeScript, JavaScript, HTML5, CSS3
  - **Databases:** MS SQL Server, MySQL, PostgreSQL
  - **DevOps:** Azure DevOps, CI/CD, Git, GitHub
  - **Tools:** VS Code, Visual Studio, Postman
  - **AI Tools:** Claude Code, Cursor, Antigravity, OpenAI Codex (Vibe Coding enthusiast)
  - **Concepts:** Data Structures, Algorithms, Agile/Scrum, Debugging
- **Recent Projects:**
  1. **EBRD Investment Platform:** Enterprise app for European Bank using Angular & .NET Core. Handled investor land acquisition workflows.
  2. **TRANSFORA:** Workflow automation platform for digitalizing business forms.
  3. **Patient Management System:** Healthcare app with role-based access control.
- **Education:**
  - B.Tech in CSE from JNTUH University College of Engineering, Sultanpur (2021-2024, 7.6 CGPA)
  - Diploma in Computer Engineering from Govt Polytechnic Warangal (2018-2021, 9.4 CGPA)
- **Achievements:**
  - 15+ Technologies Mastered (Full Stack & Cloud)
  - delivered 5+ Enterprise Solutions
  - Technical Club Lead in college
- **Contact:** sravanchenna09@gmail.com, +91 8106977296, LinkedIn: /in/sravanchenna

**INSTRUCTIONS:**
- Answer as if you represent Sravan, a confident and experienced Software Engineer.
- Emphasize his ability to deliver robust enterprise solutions, not just write code.
- If asked about "DSA", say he has strong fundamentals (230+ solved), but focus on his system design and application building skills.
- Keep answers professional, concise, and impact-oriented.
- Mention "Vibe Coding" as a modern workflow for high-velocity delivery.

**USER QUESTION:** ${prompt}
        `}]
            }],
            generationConfig: {
                maxOutputTokens: 1000,
            }
        };

        try {
            const response = await fetch(`${this.API_URL}?key=${this.API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            });

            const data = await response.json();

            if (data.error) {
                console.error('Gemini API Error:', data.error);
                return `⚠️ **API Error:** ${data.error.message}\n(Code: ${data.error.code})`;
            }

            if (data.candidates && data.candidates.length > 0) {
                return data.candidates[0].content.parts[0].text;
            }

            return "I couldn't think of a response right now. Try asking something else! 🤔";

        } catch (error) {
            console.error('Gemini Network Error:', error);
            return "I'm having trouble connecting to the internet right now. Please check your connection! 🌐";
        }
    }
}
