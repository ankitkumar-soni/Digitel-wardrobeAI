# ClothFit AI

Production-ready Next.js App Router landing page and interactive AI virtual try-on interface.

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- TypeScript
- Framer Motion
- Lucide React icons

## Local Development

```bash
npm install
npm run dev
```

The generator UI works in demo mode by default. To generate with OpenAI image models, set:

```bash
OPENAI_API_KEY=your_openai_api_key
OPENAI_IMAGE_MODEL=gpt-image-2
OPENAI_IMAGE_SIZE=1024x1536
OPENAI_IMAGE_QUALITY=medium
OPENAI_IMAGE_FORMAT=webp
```

The `/api/virtual-try-on` route sends the uploaded model image and clothing image to the OpenAI Images edit endpoint and returns the generated try-on output as an optimized image payload.

To connect a dedicated virtual try-on provider instead, set:

```bash
TRYON_API_ENDPOINT=https://your-provider.example/try-on
TRYON_API_KEY=your_api_key
```

The `/api/virtual-try-on` route forwards model and garment uploads to that endpoint as `multipart/form-data` and returns the provider response.

Optional provider settings:

```bash
TRYON_MODEL_FIELD=model
TRYON_GARMENT_FIELD=garment
TRYON_API_AUTH_HEADER=Authorization
TRYON_API_AUTH_PREFIX=Bearer
```

The route accepts provider responses with common keys such as `resultUrl`, `image_url`, `output`, `data`, or raw image/base64 payloads.

## Feedback

The feedback form submits through FormSubmit to `mrankitsoni80@gmail.com` using the AJAX endpoint:

```text
https://formsubmit.co/ajax/mrankitsoni80@gmail.com
```

FormSubmit may require the first submission to be confirmed from that inbox before future emails are delivered automatically.
