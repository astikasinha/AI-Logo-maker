import { db } from "@/app/configs/FirebaseConfig";
import { NextResponse } from "next/server";
import { setDoc, doc } from "firebase/firestore";
import axios from "axios";

export async function POST(req) {
  try {
    const { prompt, email, title, desc } = await req.json();

    // Generate AI Text Prompt for Logo
    const AiPromptResult = await AIPrompt.sendMessage(prompt);
    const textResponse = await AiPromptResult.response.text();
    const parsedResponse = JSON.parse(textResponse);
    const AIPrompt = parsedResponse.prompt;

    // Generate logo from AI Model
    const response = await axios.post(
      "https://router.huggingface.co/fal-ai/fal-ai/flux-lora",
      AIPrompt,
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGING_FACE_API_KEY}`,
          "Content-Type": "application/json",
        },
        responseType: "arraybuffer",
      }
    );

    // Convert to base64 image
    const buffer = Buffer.from(response.data, "binary");
    const base64Image = buffer.toString("base64");
    const base64ImageWithMime = `data:image/png;base64,${base64Image}`;

    // Save to Firebase
    await setDoc(doc(db, "users", email, "logos", Date.now().toString()), {
      image: base64ImageWithMime,
      title: title,
      desc: desc,
    });

    return NextResponse.json({ image: base64ImageWithMime });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: e.message || e });
  }
}
