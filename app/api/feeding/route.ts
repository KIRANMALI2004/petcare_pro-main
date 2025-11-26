import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.api_key, // store in .env.local
  baseURL: "https://api.znapai.com/",
});

export async function POST(req: Request) {
  try {
    const { pet, breed, age, gender, allergies } = await req.json();
    // const {}

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Generate a detailed feeding guide for a ${pet} (${breed}), age ${age}, gender ${gender}, considering allergies: ${allergies}.  

### Instructions:
- Respond in **Markdown format**.
- Structure output with clear sections: 
  1. **Overview** (nutritional needs for this pet type)
  2. **Daily Nutritional Requirements** (protein, fat, carbs/taurine, vitamins, minerals, water — with recommended daily amounts in grams, %, or mg/kg)
  3. **Food Sources** (examples of natural and commercial food sources that provide these nutrients)
  4. **Life Stage Adjustments** (puppy/kitten, adult, pregnant/lactating, senior)
  5. **Special Considerations** (based on breed, allergies, or health risks)
  6. **Sample Daily Feeding Plan** (practical meal breakdown)

- For **dogs**, emphasize: protein, fat, carbohydrates, amino acids, vitamins (A, D, E, B-complex), minerals, and water.  
- For **cats**, emphasize: protein, fat, taurine, amino acids, vitamins (A, D, E, B-complex), minerals, and water.  

Make it clear, concise, and practical for pet owners to follow and don't add overview and give recommadation for them all of these.`,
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
