import { NextResponse } from "next/server";

const formSubmitEmail = "mrankitsoni80@gmail.com";
const formSubmitAjaxAction = `https://formsubmit.co/ajax/${formSubmitEmail}`;

type FeedbackPayload = {
  name?: string;
  email?: string;
  rating?: string;
  message?: string;
};

export async function POST(request: Request) {
  let payload: FeedbackPayload;

  try {
    payload = (await request.json()) as FeedbackPayload;
  } catch {
    return NextResponse.json({ error: "Invalid feedback payload." }, { status: 400 });
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const rating = payload.rating?.trim();
  const message = payload.message?.trim();

  if (!name || !email || !message || message.length < 8) {
    return NextResponse.json({ error: "Name, email, and feedback message are required." }, { status: 400 });
  }

  const response = await fetch(formSubmitAjaxAction, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      name,
      email,
      rating: rating ?? "Not selected",
      message,
      _subject: "New ClothFit AI feedback",
      _template: "table",
      _captcha: "false"
    })
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Feedback delivery failed." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
