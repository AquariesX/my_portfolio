export type ProjectCategory =
  | "Mobile / Flutter"
  | "Full-Stack Web"
  | "AI / ML";

export type ProjectScreenshot = {
  id: string;
  title: string;
  caption: string;
  assetPath: string;
  imageUrl: string | null;
  highlights: string[];
};

export type ArchitectureNode = {
  layer: string;
  label: string;
  detail: string;
};

export type ChallengeSolution = {
  challenge: string;
  solution: string;
};

export type ProjectItem = {
  id: string;
  shortTitle: string;
  title: string;
  category: ProjectCategory;
  description: string;
  longDescription: string;
  role: string;
  duration?: string;
  status: string;
  technologies: string[];
  screenshots: ProjectScreenshot[];
  architecture: ArchitectureNode[];
  features: string[];
  challenges: ChallengeSolution[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  accentGradient: string;
  previewTag: string;
};

export const PROJECT_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Mobile / Flutter",
  "Full-Stack Web",
  "AI / ML",
];

export const projectsData: ProjectItem[] = [
  {
    id: "stitcho",
    shortTitle: "Stitcho",
    title: "Stitcho Tailoring App",
    category: "Mobile / Flutter",
    description:
      "Custom tailoring management app connecting customers with tailors for measurements, orders, and delivery tracking.",
    longDescription:
      "A full-featured Flutter mobile app for on-demand tailoring services. Features include customer onboarding, tailor profiles, measurement capture, order tracking, push notifications, and in-app payments.",
    role: "Flutter Mobile Developer",
    status: "Private / Completed",
    technologies: ["Flutter", "Dart", "Firebase", "Provider", "Google Maps"],
    screenshots: [
      {
        id: "stitcho-onboarding",
        title: "Customer Onboarding & Tailor Profiles",
        caption:
          "Browse verified tailor profiles, service categories, and location details.",
        assetPath: "/images/projects/stitcho/tailor-profiles.png",
        imageUrl: null,
        highlights: ["Customer Onboarding", "Tailor Discovery", "Google Maps"],
      },
      {
        id: "stitcho-measurements",
        title: "Measurement Capture & Order Flow",
        caption:
          "Structured measurement capture and custom tailoring order configuration.",
        assetPath: "/images/projects/stitcho/measurements.png",
        imageUrl: null,
        highlights: ["Measurement Forms", "Provider State", "Firebase Sync"],
      },
      {
        id: "stitcho-tracking",
        title: "Order Tracking & In-App Payments",
        caption:
          "Live order progress updates, push notifications, and payment checkout.",
        assetPath: "/images/projects/stitcho/order-tracking.png",
        imageUrl: null,
        highlights: ["Status Timeline", "Push Notifications", "In-App Payments"],
      },
    ],
    architecture: [
      {
        layer: "Mobile Client",
        label: "Flutter + Dart",
        detail: "Cross-platform UI with responsive forms and order screens",
      },
      {
        layer: "State Management",
        label: "Provider",
        detail: "Reactive state separation for auth, measurements, and orders",
      },
      {
        layer: "Backend & Auth",
        label: "Firebase",
        detail: "Authentication, real-time order updates, and push notifications",
      },
      {
        layer: "Location Services",
        label: "Google Maps",
        detail: "Tailor location mapping and delivery distance support",
      },
    ],
    features: [
      "Customer onboarding and tailor profile browsing",
      "Digital measurement capture per garment order",
      "Real-time order status tracking",
      "Push notifications for order updates",
      "In-app payments integration",
      "Location discovery powered by Google Maps",
    ],
    challenges: [
      {
        challenge:
          "Keeping multi-step garment measurements, order status, and user sessions synchronized cleanly across screens.",
        solution:
          "Structured state around Provider models backed by Firebase listeners so measurement updates and order transitions stay consistent.",
      },
      {
        challenge:
          "Coordinating physical tailor discovery and order delivery milestones inside a single mobile workflow.",
        solution:
          "Integrated Google Maps for location context alongside push notifications for milestone updates.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    featured: true,
    accentGradient: "from-kiwi/15 via-emerald-500/10 to-transparent",
    previewTag: "FLUTTER · MOBILE APP",
  },
  {
    id: "ai-skincare",
    shortTitle: "AI Skincare",
    title: "AI Skincare Analysis",
    category: "AI / ML",
    description:
      "AI-powered skincare app that analyzes facial images to detect skin conditions and recommend personalized products.",
    longDescription:
      "Leverages machine learning models to analyze skin type, detect conditions like acne or dryness, and provide data-driven product recommendations. Built with Flutter frontend and Python ML backend.",
    role: "Flutter & API Integration Developer",
    status: "Private / Completed",
    technologies: ["Flutter", "Python", "TensorFlow", "REST API", "Firebase"],
    screenshots: [
      {
        id: "skincare-scan",
        title: "Facial Image Capture & Upload",
        caption:
          "Guided camera/image submission from Flutter mobile client to the ML inference API.",
        assetPath: "/images/projects/ai-skincare/facial-scan.png",
        imageUrl: null,
        highlights: ["Image Capture", "REST Upload", "Loading Feedback"],
      },
      {
        id: "skincare-diagnosis",
        title: "Skin Condition Detection Output",
        caption:
          "TensorFlow model classification of skin type and conditions like acne or dryness.",
        assetPath: "/images/projects/ai-skincare/analysis-result.png",
        imageUrl: null,
        highlights: ["TensorFlow Model", "Skin Type", "Condition Detection"],
      },
      {
        id: "skincare-products",
        title: "Personalized Product Recommendations",
        caption:
          "Data-driven product matching linked to detected skin profile.",
        assetPath: "/images/projects/ai-skincare/recommendations.png",
        imageUrl: null,
        highlights: ["Product Matching", "Firebase Storage", "Routine View"],
      },
    ],
    architecture: [
      {
        layer: "Mobile Frontend",
        label: "Flutter",
        detail: "Image capture, scan workflow, and recommendation UI",
      },
      {
        layer: "API Bridge",
        label: "REST API",
        detail: "Image payload transport and structured JSON inference responses",
      },
      {
        layer: "ML Engine",
        label: "Python + TensorFlow",
        detail: "Skin type classification and acne/dryness condition detection",
      },
      {
        layer: "Auth & Persistence",
        label: "Firebase",
        detail: "User accounts, scan history, and recommendation records",
      },
    ],
    features: [
      "Facial image analysis via TensorFlow ML backend",
      "Skin type classification and condition detection (acne, dryness)",
      "Data-driven personalized product recommendations",
      "Cross-platform Flutter mobile interface",
      "Firebase user authentication and history storage",
    ],
    challenges: [
      {
        challenge:
          "Running heavy TensorFlow skin analysis models without bloating the mobile app binary or blocking the UI.",
        solution:
          "Offloaded model inference to a Python REST API backend while keeping Flutter focused on image capture and responsive result rendering.",
      },
      {
        challenge:
          "Translating raw model predictions into actionable, user-friendly skincare recommendations.",
        solution:
          "Mapped detected skin conditions and skin types to structured recommendation rules persisted alongside user profiles in Firebase.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    featured: true,
    accentGradient: "from-kiwi/20 via-lime-400/10 to-transparent",
    previewTag: "VISION ML · MOBILE + PYTHON",
  },
  {
    id: "handcraft-store",
    shortTitle: "Handcraft Store",
    title: "E-commerce Handcraft Store",
    category: "Full-Stack Web",
    description:
      "Full-stack e-commerce platform for handcrafted products with admin dashboard, cart, and payment integration.",
    longDescription:
      "A complete e-commerce solution built with Next.js and MySQL. Includes product catalog, shopping cart, checkout with Stripe, order management, and a full-featured admin panel for inventory control.",
    role: "Full-Stack Next.js Developer",
    status: "Private / Completed",
    technologies: ["Next.js", "TypeScript", "MySQL", "Tailwind CSS", "Stripe"],
    screenshots: [
      {
        id: "handcraft-catalog",
        title: "Product Catalog & Storefront",
        caption:
          "Responsive Next.js storefront showcasing handcrafted product listings.",
        assetPath: "/images/projects/handcraft-store/catalog.png",
        imageUrl: null,
        highlights: ["Product Catalog", "Tailwind CSS", "Responsive Grid"],
      },
      {
        id: "handcraft-checkout",
        title: "Shopping Cart & Stripe Checkout",
        caption:
          "Interactive cart management connected to Stripe payment processing.",
        assetPath: "/images/projects/handcraft-store/checkout.png",
        imageUrl: null,
        highlights: ["Shopping Cart", "Stripe Checkout", "Order Creation"],
      },
      {
        id: "handcraft-admin",
        title: "Admin Inventory & Order Dashboard",
        caption:
          "Dedicated admin interface for product inventory control and order tracking.",
        assetPath: "/images/projects/handcraft-store/admin-dashboard.png",
        imageUrl: null,
        highlights: ["Inventory Control", "Order Management", "MySQL CRUD"],
      },
    ],
    architecture: [
      {
        layer: "Web UI & Routing",
        label: "Next.js + Tailwind CSS",
        detail: "Storefront catalog, cart drawer, and admin dashboard pages",
      },
      {
        layer: "Type-Safe Logic",
        label: "TypeScript",
        detail: "Shared product, cart, and order contracts across client & API",
      },
      {
        layer: "Database",
        label: "MySQL",
        detail: "Relational storage for products, inventory, and customer orders",
      },
      {
        layer: "Payments",
        label: "Stripe",
        detail: "Secure card checkout and payment confirmation flow",
      },
    ],
    features: [
      "Browseable handcrafted product catalog",
      "Persistent shopping cart workflow",
      "Stripe payment checkout integration",
      "Order management and fulfillment tracking",
      "Full-featured admin panel for inventory control",
    ],
    challenges: [
      {
        challenge:
          "Keeping product inventory accurate between shopping cart checkouts and admin stock updates.",
        solution:
          "Backed product and order records with relational MySQL schemas and type-safe Next.js server handlers.",
      },
      {
        challenge:
          "Delivering both a fast customer storefront and a complete inventory management panel in one codebase.",
        solution:
          "Separated public catalog/checkout routes from admin inventory views using Next.js App Router and Tailwind CSS.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    featured: true,
    accentGradient: "from-kiwi/15 via-amber-400/10 to-transparent",
    previewTag: "NEXT.JS · FULL-STACK WEB",
  },
  {
    id: "medicare-ai",
    shortTitle: "Medicare AI",
    title: "Medicare AI Prediction",
    category: "AI / ML",
    description:
      "AI-powered disease prediction system that analyzes patient symptoms and medical history to suggest potential diagnoses.",
    longDescription:
      "A healthcare platform combining machine learning with a clean Next.js interface. Doctors and patients input symptoms, and the model predicts likely conditions with confidence scores and suggested next steps.",
    role: "Full-Stack Web & ML Integration Developer",
    status: "Private / Completed",
    technologies: ["Next.js", "Python", "scikit-learn", "MySQL", "REST API"],
    screenshots: [
      {
        id: "medicare-symptoms",
        title: "Symptom & Medical History Input",
        caption:
          "Structured Next.js intake interface for doctors and patients to submit symptoms.",
        assetPath: "/images/projects/medicare-ai/symptom-intake.png",
        imageUrl: null,
        highlights: ["Symptom Input", "Medical History", "Next.js UI"],
      },
      {
        id: "medicare-prediction",
        title: "Disease Prediction & Confidence Scores",
        caption:
          "scikit-learn classification output showing predicted conditions and confidence levels.",
        assetPath: "/images/projects/medicare-ai/prediction-results.png",
        imageUrl: null,
        highlights: ["scikit-learn", "Confidence Scores", "Next Steps"],
      },
      {
        id: "medicare-records",
        title: "Prediction History & MySQL Storage",
        caption:
          "Relational persistence of submitted symptom checks and diagnostic suggestions.",
        assetPath: "/images/projects/medicare-ai/records.png",
        imageUrl: null,
        highlights: ["REST API", "MySQL Storage", "Doctor Review"],
      },
    ],
    architecture: [
      {
        layer: "Web Interface",
        label: "Next.js",
        detail: "Symptom intake forms, confidence score cards, and guidance UI",
      },
      {
        layer: "Service Layer",
        label: "REST API",
        detail: "Connects Next.js frontend with Python prediction endpoints",
      },
      {
        layer: "Prediction Model",
        label: "Python + scikit-learn",
        detail: "Evaluates symptom vectors and outputs ranked confidence scores",
      },
      {
        layer: "Database",
        label: "MySQL",
        detail: "Stores patient symptom records and prediction logs",
      },
    ],
    features: [
      "Symptom and medical history input interface for doctors & patients",
      "Machine learning disease prediction via scikit-learn",
      "Ranked condition results with confidence scores",
      "Suggested next-step guidance per prediction",
      "MySQL persistence via REST API integration",
    ],
    challenges: [
      {
        challenge:
          "Presenting probabilistic healthcare ML outputs clearly without overwhelming doctors or patients.",
        solution:
          "Surfaced confidence scores alongside clear suggested next steps inside structured Next.js result cards.",
      },
      {
        challenge:
          "Bridging a Next.js web application with a Python scikit-learn inference service and MySQL database.",
        solution:
          "Designed a clean REST API contract separating UI validation, model prediction, and MySQL record persistence.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    featured: true,
    accentGradient: "from-kiwi/20 via-teal-400/10 to-transparent",
    previewTag: "HEALTHCARE AI · NEXT.JS + ML",
  },
];
