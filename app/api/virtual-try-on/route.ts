import { NextResponse } from "next/server";

const demoResponse = {
  resultUrl: "/images/model-after.webp",
  mode: "demo" as const,
  message: "Demo preview generated."
};

type ImageFormat = "png" | "jpeg" | "webp";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function looksLikeImageUrl(value: string) {
  return value.startsWith("/") || value.startsWith("http://") || value.startsWith("https://") || value.startsWith("data:image/");
}

function looksLikeBase64Image(value: string) {
  return value.length > 160 && /^[A-Za-z0-9+/=]+$/.test(value);
}

function findImageResult(value: unknown, depth = 0): string | null {
  if (depth > 5) return null;

  if (typeof value === "string") {
    if (looksLikeImageUrl(value)) return value;
    if (looksLikeBase64Image(value)) return `data:image/png;base64,${value}`;
    return null;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findImageResult(item, depth + 1);
      if (found) return found;
    }
  }

  if (isRecord(value)) {
    const preferredKeys = ["resultUrl", "result_url", "imageUrl", "image_url", "url", "image", "output", "result", "data", "images"];

    for (const key of preferredKeys) {
      const found = findImageResult(value[key], depth + 1);
      if (found) return found;
    }

    for (const item of Object.values(value)) {
      const found = findImageResult(item, depth + 1);
      if (found) return found;
    }
  }

  return null;
}

function getImageFormat(): ImageFormat {
  const requestedFormat = process.env.OPENAI_IMAGE_FORMAT?.toLowerCase();
  if (requestedFormat === "png" || requestedFormat === "jpeg" || requestedFormat === "webp") {
    return requestedFormat;
  }

  return "webp";
}

function getOpenAiPrompt(prompt: FormDataEntryValue | null) {
  const basePrompt =
    typeof prompt === "string" && prompt.trim()
      ? prompt.trim()
      : "Ultra realistic fashion photography, studio lighting with soft shadows, high detail fabric texture, luxury editorial style, clean background, sharp focus, natural skin tones, professional pose.";

  return [
    "Create a realistic AI virtual try-on result from the uploaded references.",
    "Image 1 is the person/model photo. Image 2 is the clothing/garment reference.",
    "Preserve the person's identity, body proportions, pose direction, skin tone, and natural lighting.",
    "Place the garment from image 2 onto the person from image 1 with believable fit, fabric folds, shadows, seams, and editorial polish.",
    "Do not include watermarks, text, logos, duplicate bodies, distorted faces, extra fingers, or cartoon styling.",
    basePrompt
  ].join(" ");
}

function getOpenAiErrorMessage(error: unknown) {
  if (isRecord(error) && typeof error.message === "string") return error.message;
  if (isRecord(error) && isRecord(error.error) && typeof error.error.message === "string") return error.error.message;
  return "OpenAI image generation failed.";
}

async function createOpenAiTryOn(model: File, garment: File, prompt: FormDataEntryValue | null) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) return null;

  const outputFormat = getImageFormat();
  const payload = new FormData();
  payload.append("model", process.env.OPENAI_IMAGE_MODEL ?? "gpt-image-2");
  payload.append("image[]", model, model.name);
  payload.append("image[]", garment, garment.name);
  payload.append("prompt", getOpenAiPrompt(prompt));
  payload.append("size", process.env.OPENAI_IMAGE_SIZE ?? "1024x1536");
  payload.append("quality", process.env.OPENAI_IMAGE_QUALITY ?? "medium");
  payload.append("output_format", outputFormat);
  payload.append("background", process.env.OPENAI_IMAGE_BACKGROUND ?? "opaque");

  const response = await fetch("https://api.openai.com/v1/images/edits", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`
    },
    body: payload
  });

  const data = (await response.json()) as unknown;

  if (!response.ok) {
    return NextResponse.json({ error: getOpenAiErrorMessage(data) }, { status: response.status });
  }

  if (isRecord(data) && Array.isArray(data.data)) {
    const firstImage = data.data[0];
    if (isRecord(firstImage)) {
      const imageBase64 = firstImage.b64_json;
      if (typeof imageBase64 === "string") {
        return NextResponse.json({
          resultUrl: `data:image/${outputFormat};base64,${imageBase64}`,
          mode: "provider"
        });
      }
    }
  }

  const resultUrl = findImageResult(data);

  if (!resultUrl) {
    return NextResponse.json({ error: "OpenAI image generation did not return an image payload." }, { status: 502 });
  }

  return NextResponse.json({
    resultUrl,
    mode: "provider"
  });
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const model = formData.get("model");
  const garment = formData.get("garment");
  const prompt = formData.get("prompt");

  if (!(model instanceof File) || !(garment instanceof File)) {
    return NextResponse.json({ error: "Both model and garment image files are required." }, { status: 400 });
  }

  const endpoint = process.env.TRYON_API_ENDPOINT ?? process.env.VIRTUAL_TRYON_API_ENDPOINT;
  const apiKey = process.env.TRYON_API_KEY ?? process.env.VIRTUAL_TRYON_API_KEY;

  if (!endpoint || !apiKey) {
    const openAiResponse = await createOpenAiTryOn(model, garment, prompt);
    if (openAiResponse) return openAiResponse;

    await new Promise((resolve) => setTimeout(resolve, 900));
    return NextResponse.json(demoResponse);
  }

  const providerPayload = new FormData();
  providerPayload.append(process.env.TRYON_MODEL_FIELD ?? "model", model, model.name);
  providerPayload.append(process.env.TRYON_GARMENT_FIELD ?? "garment", garment, garment.name);
  if (typeof prompt === "string" && prompt.trim()) {
    providerPayload.append(process.env.TRYON_PROMPT_FIELD ?? "prompt", prompt.trim());
  }

  const authHeader = process.env.TRYON_API_AUTH_HEADER ?? "Authorization";
  const authPrefix = process.env.TRYON_API_AUTH_PREFIX ?? "Bearer";

  const providerResponse = await fetch(endpoint, {
    method: "POST",
    headers: {
      [authHeader]: authPrefix ? `${authPrefix} ${apiKey}` : apiKey
    },
    body: providerPayload
  });

  if (!providerResponse.ok) {
    return NextResponse.json(
      { error: "The configured virtual try-on provider returned an error." },
      { status: providerResponse.status }
    );
  }

  const contentType = providerResponse.headers.get("content-type") ?? "";

  if (contentType.startsWith("image/")) {
    const imageBuffer = Buffer.from(await providerResponse.arrayBuffer());
    return NextResponse.json({
      resultUrl: `data:${contentType};base64,${imageBuffer.toString("base64")}`,
      mode: "provider"
    });
  }

  const data = (await providerResponse.json()) as unknown;
  const resultUrl = findImageResult(data);

  if (!resultUrl) {
    return NextResponse.json({ error: "The try-on provider response did not include an image URL or image payload." }, { status: 502 });
  }

  return NextResponse.json({
    resultUrl,
    mode: "provider"
  });
}
