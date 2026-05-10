import {
  BadgeCheck,
  Bolt,
  Clock3,
  Download,
  Images,
  Layers3,
  MonitorSmartphone,
  ScanFace,
  Shirt,
  ShieldCheck,
  Sparkles,
  WandSparkles,
  Zap
} from "lucide-react";

export const siteConfig = {
  name: "ClothFit AI",
  url: "https://clothfit.ai",
  description:
    "Upload a model and garment image to generate realistic AI virtual try-on previews, compare before and after results, and download polished HD outputs."
};

export const navItems = [
  { href: "#generator", label: "Try-On Studio" },
  { href: "#collections", label: "Collections" },
  { href: "#prompts", label: "Prompts" },
  { href: "#features", label: "Features" },
  { href: "#showcase", label: "Showcase" },
  { href: "#faq", label: "FAQ" }
];

export const trustSignals = ["No design skills needed", "Private uploads", "HD downloads", "Mobile-ready"];

export const painPoints = [
  {
    title: "Online shopping feels uncertain",
    description: "Flat product photos rarely show how the garment will sit, drape, or match your personal style."
  },
  {
    title: "Fit visualization is broken",
    description: "Size charts and generic model shots make it difficult to imagine a realistic outfit before buying."
  },
  {
    title: "Returns quietly drain revenue",
    description: "Fashion brands lose margin when customers order multiple sizes just to discover what works."
  },
  {
    title: "Creative decisions take too long",
    description: "Creators, stylists, and shoppers need faster ways to test looks before committing to a shoot or purchase."
  }
];

export const solutionSteps = [
  {
    title: "Upload your model",
    description: "Start with a model, creator, customer, or mannequin image in a clean pose.",
    icon: ScanFace
  },
  {
    title: "Add the garment",
    description: "Upload a product shot, flat lay, or ecommerce image of the clothing item.",
    icon: Layers3
  },
  {
    title: "Generate the try-on",
    description: "AI preserves body pose and lighting while rendering realistic fabric fit and shadows.",
    icon: WandSparkles
  }
];

export const features = [
  {
    title: "AI Virtual Try-On",
    description: "Render realistic outfit previews from model and clothing uploads in a guided workflow.",
    icon: Sparkles
  },
  {
    title: "HD Output Generation",
    description: "Create crisp final assets ready for lookbooks, campaigns, product pages, and social drops.",
    icon: Images
  },
  {
    title: "Before/After Comparison",
    description: "Use a tactile slider to inspect fit, silhouette, and styling differences instantly.",
    icon: Layers3
  },
  {
    title: "One-Click Download",
    description: "Save polished outputs without hunting through processing queues or hidden menus.",
    icon: Download
  },
  {
    title: "Fast AI Processing",
    description: "A premium processing flow keeps the experience focused, clear, and conversion-friendly.",
    icon: Zap
  },
  {
    title: "Mobile Friendly",
    description: "Upload, preview, compare, and download from any modern phone or desktop browser.",
    icon: MonitorSmartphone
  },
  {
    title: "Multiple Outfit Testing",
    description: "Explore jacket, dress, outerwear, and styling alternatives before investing in production.",
    icon: BadgeCheck
  },
  {
    title: "Smart Fashion Visualization",
    description: "Help shoppers and creators move from uncertainty to confident fashion decisions.",
    icon: Bolt
  }
];

export const metrics = [
  { value: "2.4M+", label: "AI outfits generated" },
  { value: "48K+", label: "Fashion creators onboard" },
  { value: "91%", label: "Reported shopping confidence" },
  { value: "38%", label: "Average return-risk reduction" }
];

export const testimonials = [
  {
    name: "Mira Shah",
    role: "Fashion creator",
    quote:
      "ClothFit lets me test campaign looks before I book a studio day. The before-and-after slider makes client approvals dramatically easier.",
    initials: "MS"
  },
  {
    name: "Jordan Lee",
    role: "DTC apparel founder",
    quote:
      "We use virtual try-on previews for drops and ads. Customers understand the silhouette faster, and our product pages feel more premium.",
    initials: "JL"
  },
  {
    name: "Camille Rivera",
    role: "Stylist and image consultant",
    quote:
      "The workflow feels polished but simple. I can upload a client photo, test a jacket, and send a confident recommendation in minutes.",
    initials: "CR"
  }
];

export const faqs = [
  {
    question: "How does AI virtual try-on work?",
    answer:
      "Upload a model image and a clothing image. The try-on API analyzes pose, garment structure, lighting, and fabric cues, then returns a generated image that shows the clothing on the model."
  },
  {
    question: "Which image formats are supported?",
    answer:
      "The interface accepts common web image formats including JPG, PNG, and WebP. For best results, use clear, well-lit images with the garment fully visible."
  },
  {
    question: "How long does processing take?",
    answer:
      "Demo mode shows the full processing flow in a few seconds. Real API processing time depends on the provider, image size, and output quality settings."
  },
  {
    question: "Can I download HD outputs?",
    answer:
      "Yes. Generated results include a download action, and the API route is structured to support provider-returned HD image URLs."
  },
  {
    question: "Does it work on mobile?",
    answer:
      "Yes. The full landing page, upload flow, comparison slider, and download controls are responsive for mobile, tablet, and desktop layouts."
  },
  {
    question: "Are uploads private?",
    answer:
      "The UI is built with privacy-forward messaging, and the API route avoids storing images locally. Final privacy behavior depends on the connected try-on provider and your data retention settings."
  }
];

export const processHighlights = [
  { label: "Pose lock", icon: ShieldCheck },
  { label: "Fabric realism", icon: Sparkles },
  { label: "Fast preview", icon: Clock3 }
];

export const audienceCollections = [
  {
    id: "men",
    eyebrow: "Men's generation",
    title: "Menswear try-on studio",
    description:
      "Generate sharp outfit previews for streetwear, office fits, jackets, denim, and occasion looks with fast visual comparison.",
    image: "/images/menswear-tryon-studio.webp",
    imageAlt: "Menswear virtual try-on before and after AI jacket result",
    accent: "from-cyan-200/25 to-blue-500/10",
    icon: Shirt,
    cta: "Generate Men's Look",
    clothing: [
      { name: "Tech bomber jacket", detail: "Outerwear, streetwear, launch drops" },
      { name: "Smart casual blazer", detail: "Office, events, premium catalog" },
      { name: "Denim and sneaker set", detail: "Everyday styling and fit checks" }
    ]
  },
  {
    id: "women",
    eyebrow: "Women's generation",
    title: "Women's outfit image lab",
    description:
      "Create polished previews for dresses, jackets, tops, co-ords, and creator-ready styling decisions before the shoot.",
    image: "/images/model-after.webp",
    imageAlt: "Women's AI virtual try-on outfit preview",
    accent: "from-fuchsia-300/20 to-cyan-200/10",
    icon: Sparkles,
    cta: "Generate Women's Look",
    clothing: [
      { name: "Cropped metallic jacket", detail: "Creator campaigns and product pages" },
      { name: "Evening dress preview", detail: "Occasion styling and silhouette checks" },
      { name: "Top and trouser set", detail: "Ecommerce merchandising variants" }
    ]
  },
  {
    id: "kids",
    eyebrow: "Kids generation",
    title: "Kidswear outfit preview",
    description:
      "Preview playful, practical kidswear combinations with parent-friendly styling, catalog-ready visuals, and safe product-focused imagery.",
    image: "/images/garment-jacket.webp",
    imageAlt: "Kidswear clothing product preview for AI try-on",
    accent: "from-emerald-300/18 to-cyan-200/10",
    icon: BadgeCheck,
    cta: "Generate Kidswear Look",
    clothing: [
      { name: "School-day layers", detail: "Comfortable tops, joggers, and jackets" },
      { name: "Playwear set", detail: "Durable outfits for active movement" },
      { name: "Occasion outfit", detail: "Neat event looks and family photos" }
    ]
  }
];

export const masterStyleSettings = [
  "Ultra realistic fashion photography",
  "Studio lighting with soft shadows",
  "High detail fabric texture",
  "Luxury editorial style",
  "Clean background or modern fashion runway",
  "Sharp focus, 8k quality",
  "Natural skin tones",
  "Professional pose",
  "Fashion magazine composition"
];

export const qualityBoosters = [
  "Ultra realistic",
  "Professional fashion photography",
  "8k resolution",
  "Editorial magazine style",
  "Hyper detailed",
  "Realistic fabric texture",
  "Cinematic lighting",
  "Luxury fashion campaign",
  "Sharp focus",
  "Premium styling",
  "Photorealistic",
  "High fashion aesthetic"
];

export const negativePrompt =
  "low quality, blurry, extra fingers, distorted face, bad anatomy, duplicate body parts, unrealistic clothing texture, watermark, text, logo, cropped image, poor lighting, low resolution, cartoon, oversaturated";

export const universalPromptTemplates = [
  {
    title: "Men Template",
    prompt:
      "[Age] man wearing [clothing type], [color palette], [fashion style], [background], [lighting], [pose], realistic fashion photography, ultra detailed, luxury editorial style"
  },
  {
    title: "Women Template",
    prompt:
      "[Age] woman wearing [dress/outfit], [accessories], [background], [lighting], fashion editorial photography, realistic fabric texture, premium style, ultra detailed"
  },
  {
    title: "Kids Template",
    prompt:
      "Child model wearing [outfit], cheerful expression, [background], bright lighting, kids fashion photography, realistic details, colorful aesthetic"
  }
];

export const fashionPromptCategories = [
  {
    id: "men-prompts",
    title: "Men Image Generation",
    description: "Prompt presets for casual, formal, seasonal, and gym menswear campaigns.",
    prompts: [
      {
        name: "Casual Wear",
        prompt:
          "Stylish male model wearing oversized hoodie, slim fit jeans, white sneakers, silver wrist watch, streetwear fashion, urban background, confident pose, cinematic lighting, realistic fabric texture, premium fashion photography, ultra detailed"
      },
      {
        name: "Formal Wear",
        prompt:
          "Elegant man wearing black tailored tuxedo, white dress shirt, luxury tie, polished leather shoes, modern gentleman style, luxury hotel background, premium fashion editorial shoot, soft studio lighting, ultra realistic"
      },
      {
        name: "Summer Wear",
        prompt:
          "Young man wearing linen shirt, beige shorts, sunglasses, casual summer sandals, beach resort background, vacation fashion style, bright natural lighting, clean aesthetic, fashion photography"
      },
      {
        name: "Winter Wear",
        prompt:
          "Handsome man wearing long wool coat, turtleneck sweater, dark trousers, leather boots, winter street fashion, snowy city background, cinematic cold lighting, luxury winter collection"
      },
      {
        name: "Gym Wear",
        prompt:
          "Athletic man wearing modern gym outfit, compression t-shirt, joggers, sports shoes, fitness studio background, energetic pose, realistic muscles, sports fashion campaign"
      }
    ]
  },
  {
    id: "women-prompts",
    title: "Women Image Generation",
    description: "Editorial presets for casual fashion, dresses, office looks, traditional wear, and fitness.",
    prompts: [
      {
        name: "Casual Fashion",
        prompt:
          "Beautiful woman wearing oversized sweatshirt, denim jeans, trendy sneakers, minimal jewelry, modern street fashion, soft daylight, urban aesthetic, fashion editorial photography, ultra realistic"
      },
      {
        name: "Luxury Dress",
        prompt:
          "Elegant woman wearing luxury evening gown, high heels, diamond accessories, glamorous makeup, luxury ballroom background, cinematic lighting, fashion magazine style, highly detailed fabric texture"
      },
      {
        name: "Office Wear",
        prompt:
          "Professional woman wearing fitted blazer, pencil skirt, formal heels, classy handbag, modern office background, business fashion photography, confident pose, clean luxury style"
      },
      {
        name: "Traditional Wear",
        prompt:
          "Beautiful woman wearing detailed traditional outfit, elegant embroidery, matching jewelry, cultural fashion photography, rich fabric details, royal background, warm lighting, ultra detailed"
      },
      {
        name: "Summer Fashion",
        prompt:
          "Young woman wearing floral summer dress, sunglasses, stylish handbag, beachside background, vacation aesthetic, bright sunlight, lifestyle fashion photography, realistic details"
      },
      {
        name: "Winter Fashion",
        prompt:
          "Stylish woman wearing long winter coat, knitted scarf, leather boots, cold weather fashion, snowy urban street, cinematic winter lighting, luxury fashion campaign"
      },
      {
        name: "Fitness Wear",
        prompt:
          "Fit woman wearing modern activewear set, sports leggings, crop top, running shoes, gym environment, energetic fashion pose, fitness campaign photography, ultra realistic"
      }
    ]
  },
  {
    id: "kids-prompts",
    title: "Kids Image Generation",
    description: "Safe, cheerful, product-focused presets for boys, girls, traditional, winter, and party kidswear.",
    prompts: [
      {
        name: "Boys Casual Wear",
        prompt:
          "Young boy child model wearing colorful hoodie, denim jeans, sporty sneakers, playful pose, bright studio lighting, kids fashion photography, cheerful mood, ultra realistic details"
      },
      {
        name: "Girls Casual Wear",
        prompt:
          "Young girl child model wearing stylish frock, white sneakers, hair accessories, smiling pose, modern kids fashion shoot, bright pastel background, soft lighting, highly detailed"
      },
      {
        name: "Traditional Kids Wear",
        prompt:
          "Happy children wearing elegant traditional outfits, festive fashion photography, colorful fabrics, joyful expressions, cultural celebration background, warm lighting, ultra detailed textures"
      },
      {
        name: "Winter Kids Fashion",
        prompt:
          "Kids wearing winter jackets, wool caps, scarves, boots, snowy outdoor background, playful fashion campaign, realistic winter clothing details, soft cinematic lighting"
      },
      {
        name: "Party Wear",
        prompt:
          "Kids wearing luxury party outfits, formal shoes, elegant styling, birthday celebration background, premium kids fashion photography, bright colorful lighting"
      }
    ]
  },
  {
    id: "product-prompts",
    title: "E-Commerce Product Shots",
    description: "Clean catalog-ready prompt presets for product-only clothing and accessories.",
    prompts: [
      {
        name: "T-Shirt Product Shot",
        prompt:
          "Minimal fashion product photography of premium t-shirt, front and back view, clean white background, realistic cotton texture, soft studio lighting, ecommerce catalog style, ultra sharp details"
      },
      {
        name: "Hoodie Product Shot",
        prompt:
          "Premium oversized hoodie product photography, realistic fabric folds, front side and back side, isolated background, fashion ecommerce style, professional lighting setup"
      },
      {
        name: "Dress Product Shot",
        prompt:
          "Luxury women dress product photography, elegant fabric flow, clean studio background, premium ecommerce catalog image, ultra realistic texture details"
      },
      {
        name: "Shoes Product Shot",
        prompt:
          "Modern sneakers product photography, luxury sports shoe design, isolated clean background, dramatic studio lighting, realistic material texture, ecommerce fashion branding"
      }
    ]
  },
  {
    id: "runway-prompts",
    title: "Runway Fashion",
    description: "Fashion-week style prompts for cinematic runway campaigns.",
    prompts: [
      {
        name: "Men Runway Fashion",
        prompt:
          "Male runway model walking on luxury fashion runway, designer clothing collection, dramatic fashion week lighting, luxury audience background, editorial style photography, cinematic atmosphere"
      },
      {
        name: "Women Runway Fashion",
        prompt:
          "Female runway model wearing haute couture dress, luxury fashion week event, dramatic catwalk lighting, premium editorial photography, realistic fabric movement, high fashion atmosphere"
      }
    ]
  },
  {
    id: "social-prompts",
    title: "Social Media Fashion",
    description: "Fast presets for Instagram posts and fashion reel thumbnails.",
    prompts: [
      {
        name: "Instagram Fashion Post",
        prompt:
          "Modern influencer fashion photography, trendy outfit styling, aesthetic composition, luxury lifestyle background, instagram fashion content, soft natural lighting, ultra realistic"
      },
      {
        name: "Fashion Reel Thumbnail",
        prompt:
          "Stylish fashion content creator wearing trendy clothes, vibrant background, cinematic lighting, engaging social media thumbnail style, premium aesthetic, highly detailed"
      }
    ]
  }
];
