import { setDoc, doc, getDoc } from "firebase/firestore";
import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";

export async function POST(req) {
  const { userEmail, userName } = await req.json();

  try {
    // Encode email for Firestore docId (safe as string)
    const safeId = encodeURIComponent(userEmail);

    const docRef = doc(db, "users", safeId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return NextResponse.json(docSnap.data());
    } else {
      // Insert new user
      const data = {
        name: userName,
        email: userEmail,
        credits: 5,
      };

      await setDoc(docRef, data);
      return NextResponse.json(data);
    }
  } catch (e) {
    console.error("Firestore error:", e);
    return NextResponse.json(
      { error: e.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
