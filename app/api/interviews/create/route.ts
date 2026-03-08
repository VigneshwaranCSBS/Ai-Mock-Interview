import { GoogleGenAI } from "@google/genai";

import { db } from "@/firebase/admin";
import { getRandomInterviewCover } from "@/lib/utils";
const ai = new GoogleGenAI({});

export async function POST(request: Request) {
  try {
    const { role, level, type, techstack, amount, userId } =
      await request.json();

    // Validate input
    if (!role || !level || !type || !techstack || !amount || !userId) {
      return Response.json(
        {
          success: false,
          message: "Missing required fields",
        },
        { status: 400 }
      );
    }

    // Generate questions using AI
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Prepare questions for a job interview.
        The job role is ${role}.
        The job experience level is ${level}.
        The tech stack used in the job is: ${techstack.join(", ")}.
        The focus between behavioural and technical questions should lean towards: ${type}.
        The amount of questions required is: ${amount}.
        Please return only the questions, without any additional text.
        The questions are going to be read by a voice assistant so do not use "/" or "*" or any other special characters which might break the voice assistant.
        Return the questions formatted like this:
        ["Question 1", "Question 2", "Question 3"]
        
        Thank you! <3
    `,
    });

    // Parse questions
    const parsedQuestions = JSON.parse(response.text);

    // Create interview object
    const interview = {
      role: role,
      type: type,
      level: level,
      techstack: techstack,
      questions: parsedQuestions,
      userId: userId,
      finalized: true,
      coverImage: getRandomInterviewCover(),
      createdAt: new Date().toISOString(),
    };

    // Save to Firestore
    const docRef = await db.collection("interviews").add(interview);

    return Response.json(
      {
        success: true,
        message: "Interview created successfully",
        interviewId: docRef.id,
        interview: interview,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating interview:", error);
    return Response.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json(
    {
      success: true,
      message: "Interview creation API endpoint",
    },
    { status: 200 }
  );
}
