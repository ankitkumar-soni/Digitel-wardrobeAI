"use client";

import { Loader2, MessageSquareHeart, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

type FormState = "idle" | "submitting" | "success" | "error";

const formSubmitEmail = "mrankitsoni80@gmail.com";
const formSubmitAction = `https://formsubmit.co/${formSubmitEmail}`;
const formSubmitAjaxAction = `https://formsubmit.co/ajax/${formSubmitEmail}`;

export function FeedbackForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(formSubmitAjaxAction, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Feedback could not be submitted.");
      }

      form.reset();
      setState("success");
      setMessage("Thanks for the feedback. It was submitted through FormSubmit.");
    } catch {
      setState("error");
      setMessage("Please try again. Something went wrong while submitting feedback.");
    }
  }

  return (
    <GlassCard glow className="mx-auto max-w-3xl p-5 sm:p-7">
      <div className="mb-6 flex flex-col items-center gap-3 text-center sm:mb-8">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-200/10 text-cyan-100">
          <MessageSquareHeart className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl font-semibold text-white">Share product feedback</h3>
          <p className="text-sm text-slate-400">Tell us what to improve in the try-on experience.</p>
        </div>
      </div>

      <form action={formSubmitAction} method="POST" onSubmit={submitFeedback} className="grid gap-4">
        <input type="hidden" name="_subject" value="New ClothFit AI feedback" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Name
            <input
              name="name"
              required
              autoComplete="name"
              className="h-12 rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50 focus:ring-4 focus:ring-cyan-200/10"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Email
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="h-12 rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50 focus:ring-4 focus:ring-cyan-200/10"
              placeholder="you@example.com"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          Experience
          <select
            name="rating"
            defaultValue="Loved it"
            className="h-12 rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-white outline-none transition focus:border-cyan-200/50 focus:ring-4 focus:ring-cyan-200/10"
          >
            <option>Loved it</option>
            <option>Good, needs polish</option>
            <option>Found an issue</option>
            <option>Feature request</option>
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          Feedback
          <textarea
            name="message"
            required
            minLength={8}
            rows={5}
            className="resize-none rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50 focus:ring-4 focus:ring-cyan-200/10"
            placeholder="What should we improve?"
          />
        </label>

        <Button type="submit" size="lg" className="w-full justify-self-center sm:w-auto" disabled={state === "submitting"}>
          {state === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Submitting
            </>
          ) : (
            <>
              Submit Feedback
              <Send className="h-5 w-5" aria-hidden="true" />
            </>
          )}
        </Button>

        {message ? (
          <p className={state === "error" ? "text-sm text-amber-200" : "text-sm text-cyan-100"} role="status">
            {message}
          </p>
        ) : null}

        <p className="text-center text-xs leading-5 text-slate-500">Feedback is sent to {formSubmitEmail} using FormSubmit.</p>
      </form>
    </GlassCard>
  );
}
