
import { NextResponse } from "next/server";
import { AIDesignIdea } from "@/app/configs/AiModel";
export async function POST(req) {
    
    const {prompt}=await req.json();

    try{
        const result = await AIDesignIdea.sendMessage(prompt);
        const responseText = await result.response.text();
        return NextResponse.json(JSON.parse(responseText));
    }
    catch(e)
    {
        console.error("Error in /api/ai-design-ideas:", e);
        return NextResponse.json({error: e.message || e.toString()}, { status: 500 });
    }

}