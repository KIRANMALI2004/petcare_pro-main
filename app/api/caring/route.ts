import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.api_key, // store in .env.local
  baseURL: "https://api.znapai.com/",
});

export async function POST(req: Request) {
  try {
    const { pet, breed, age,  } = await req.json();
    // const {}

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `You are an expert pet care advisor.  
Provide a detailed care guide for the following pet:  

- Species: ${pet}  
- Breed: ${breed}  
- Age: ${age} years 

The care guide must cover:  
 
1. Grooming requirements (brushing, bathing, coat/skin care).  
2. Health checkups and vaccinations relevant for this breed and age.  
3. Common health risks for this breed and how to prevent them.  
4. Mental stimulation and enrichment tips.  
5. Extra tips for overall well-being.  

Format the response clearly with headings and bullet points.
`,
        },
      ],
    });

    return NextResponse.json({
      text: response.choices[0].message?.content,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
