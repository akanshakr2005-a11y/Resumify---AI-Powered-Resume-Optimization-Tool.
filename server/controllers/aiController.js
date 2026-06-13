import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";

// controller for enhancing a resume's professional summary
// POST: /api/ai/enhance-pro-sum
export const enhanceProfessionalSummary = async (req, res) => {
    try {
        const { userContent } = req.body;

        if(!userContent){
            return res.status(400).json({message: 'Missing required fields'})
        }

       const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                { role: "system", content: "You are an expert in resume writing. Your task is to enhance the professional summary of a resume. The summary should be 1-2 sentences also highlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly. and only return text no options or anything else." },
                {
                    role: "user",
                    content: userContent,
                },
    ],
        })

        const enhancedContent = response.choices[0].message.content;
        return res.status(200).json({enhancedContent})
    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}

// controller for enhancing a resume's job description
// POST: /api/ai/enhance-job-desc
export const enhanceJobDescription = async (req, res) => {
    try {
        const { userContent } = req.body;

        if(!userContent){
            return res.status(400).json({message: 'Missing required fields'})
        }

       const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                { role: "system",
                 content: "You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be only in 1-2 sentence also highlighting key responsibilities and achievements. Use action verbs and quantifiable results where possible. Make it ATS-friendly. and only return text no options or anything else." },
                {
                    role: "user",
                    content: userContent,
                },
    ],
        })

        const enhancedContent = response.choices[0].message.content;
        return res.status(200).json({enhancedContent})
    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}

// controller for uploading a resume to the database
// POST: /api/ai/upload-resume
export const uploadResume = async (req, res) => {
    try {
       
        const {resumeText, title} = req.body;
        const userId = req.userId;

        if(!resumeText){
            return res.status(400).json({message: 'Missing required fields'})
        }

        const systemPrompt = "You are an expert AI Agent to extract data from resume."

        const userPrompt = `extract data from this resume: ${resumeText}
        
        Provide data in the following JSON format with no additional text before or after:

        {
        professional_summary: { type: String, default: '' },
        skills: [{ type: String }],
        personal_info: {
            image: {type: String, default: '' },
            full_name: {type: String, default: '' },
            profession: {type: String, default: '' },
            email: {type: String, default: '' },
            phone: {type: String, default: '' },
            location: {type: String, default: '' },
            linkedin: {type: String, default: '' },
            website: {type: String, default: '' },
        },
        experience: [
            {
                company: { type: String },
                position: { type: String },
                start_date: { type: String },
                end_date: { type: String },
                description: { type: String },
                is_current: { type: Boolean },
            }
        ],
        project: [
            {
                name: { type: String },
                type: { type: String },
                description: { type: String },
            }
        ],
        education: [
            {
                institution: { type: String },
                degree: { type: String },
                field: { type: String },
                graduation_date: { type: String },
                gpa: { type: String },
            }
        ],          
        }
        `;

       const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                { role: "system",
                 content: systemPrompt },
                {
                    role: "user",
                    content: userPrompt,
                },
        ],
        response_format: {type:  'json_object'}
        })

        const extractedData = response.choices[0].message.content;
        const parsedData = JSON.parse(extractedData)
        const newResume = await Resume.create({userId, title, ...parsedData})

        res.json({resumeId: newResume._id})
    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}

// controller for analyzing a resume score
// POST: /api/ai/analyze-resume
export const analyzeResume = async (req, res) => {
    try {
        const { resumeText, targetRole = "General role", title = "Uploaded Resume" } = req.body;

        if(!resumeText){
            return res.status(400).json({message: 'Missing required fields'})
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {
                    role: "system",
                    content: `You are an extremely strict, honest, and objective ATS resume reviewer. Score the resume for the target role and return only valid JSON. 
Do NOT sugarcoat scores. Most recruiters reject resumes within 6 seconds. If a resume has weak content, lacks concrete numbers or percentages, contains spelling/grammatical issues, has poor formatting, or lacks skills relevant to the target role, you must grade it critically with low scores (e.g., 20-50%). Only award high scores (80-100%) if the resume is highly detailed, quantitative, professionally written, and extremely well-formatted.

Use this exact JSON shape:
{
  "companyName": "Resume Review",
  "jobTitle": "target role",
  "feedback": {
    "overallScore": 75,
    "ATS": { "score": 75, "tips": ["tip 1", "tip 2", "tip 3"] },
    "toneAndStyle": { "score": 75, "tips": ["tip 1", "tip 2", "tip 3"] },
    "content": { "score": 75, "tips": ["tip 1", "tip 2", "tip 3"] },
    "structure": { "score": 75, "tips": ["tip 1", "tip 2", "tip 3"] },
    "skills": { "score": 75, "tips": ["tip 1", "tip 2", "tip 3"] }
  }
}
Scores must be numbers from 0 to 100. Tips must be short, highly specific, actionable, and honest suggestions for improvement.`
                },
                {
                    role: "user",
                    content: `Target role: ${targetRole}
Resume title: ${title}
Resume text:
${resumeText}`,
                },
            ],
            response_format: {type: 'json_object'}
        })

        const parsedData = JSON.parse(response.choices[0].message.content)

        // Ensure overallScore is mathematically correct average of the 5 section scores
        if (parsedData.feedback) {
            const keys = ["ATS", "toneAndStyle", "content", "structure", "skills"];
            let sum = 0;
            let count = 0;
            keys.forEach(key => {
                if (parsedData.feedback[key] && typeof parsedData.feedback[key].score === 'number') {
                    sum += parsedData.feedback[key].score;
                    count++;
                }
            });
            if (count > 0) {
                parsedData.feedback.overallScore = Math.round(sum / count);
            }
        }

        return res.status(200).json({
            analysis: {
                id: Date.now().toString(),
                companyName: parsedData.companyName || "Resume Review",
                jobTitle: parsedData.jobTitle || targetRole,
                imagePath: "/images/resume_01.png",
                resumePath: "",
                feedback: parsedData.feedback,
            }
        })
    } catch (error) {
        return res.status(400).json({message: error.message})
    }
}

