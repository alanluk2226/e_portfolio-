export const workExperience = [
  {
    company: 'Starrycraze Technology Limited',
    role: 'AI & Full Stack Engineer Intern (HKSTP YSIP Scheme)',
    period: 'Mar 2026 – Jul 2026',
    location: 'Hong Kong SAR',
    note:
      'Backed by CityU HK Tech 300, HKUST Entrepreneurship Center, NVIDIA Inception, ElevenLabs, AWS, Google Cloud and Microsoft for Startups.',
    bullets: [
      'AI Automation & Content Pipeline: Independently designed and deployed a multi-API content pipeline (LLM orchestration, TTS, automated edit/dub/subtitle/asset sourcing) and a Discord bot for human-in-the-loop approval — owning ongoing feature development while another intern used the bot to produce videos. Together we scaled daily output 3× via rate-limit management, contributing to 110K+ YouTube views and 120+ subscribers within 1.5 months.',
      '3D Web Development & Frontend: Built and shipped an interactive 3D landing page (starrycraze.com) using Three.js and Next.js, with custom CSS animations and fully responsive UI/UX across devices.',
      'Full-Stack Analytics & i18n: Implemented AI-powered search graph summarization for the internal analytics dashboard and delivered full-stack multilanguage support (Traditional / Simplified Chinese + English).',
      'System Architecture & Documentation: Authored clear technical documentation covering system architecture and automation pipelines, significantly reducing onboarding time for new developers.',
    ],
    relatedHref: '#projects',
    relatedLabel: 'View related project',
  },
  {
    company: 'Hong Kong Science & Technology Parks',
    role: 'Talent Foundry — Programme Participant',
    period: 'Sep 2025 — Aug 2026',
    location: 'Bootcamp',
    bullets: [
      'Ecosystem Networking & Founder Engagement: Actively connected with tech startup founders, industry mentors, and peers across the HKSTP ecosystem to build a professional network and discuss real-world tech implementations.',
      'Continuous Technical Upskilling: Participated in specialized workshops and technical seminars hosted by industry giants including AWS and NVIDIA, successfully earning credentials in Generative AI, Deep Learning, and NLP.',
      'Hands-on Innovation & Hackathons: Engaged in immersive hackathons and hands-on workshops (e.g., HKSTP Techathon+), mastering cutting-edge skills in AI Agents, Kiro, and cloud-native integration.',
    ],
    relatedHref: 'https://www.hkstp.org/en/talent/early-career-and-internship/talent-foundry',
    relatedLabel: 'Programme page',
  },
]

export type ProjectCategory = 'Internship' | 'School' | 'Personal' | 'Bootcamp' | 'Reference'

export const referenceLetters = [
  {
    title: 'Academic Reference — Dr Jimmy S. Ren (HKMU)',
    category: 'Reference' as ProjectCategory,
    tags: [
      'Academic',
      'FYP Supervisor',
      'Diffusion Models',
      'VAE',
      'World’s Top 2% Scientists',
    ],
    images: [
      {
        src: '/assets/images/reference-letter-jimmy-ren.png',
        alt: 'Academic reference letter from Dr Jimmy S. Ren, Assistant Professor at HKMU',
      },
    ],
    description:
      'Academic recommendation from Dr Jimmy S. Ren (Assistant Professor, Department of Electronic Engineering and Computer Science, Hong Kong Metropolitan University) — Final Year Project supervisor for “Investigating Generative Vision AI through Diffusion Models: Image Generation and Inpainting.” Mentorship focused on VAEs and diffusion models for image generation and inpainting (DDPMs, U-Net, PyTorch). Dr Ren is listed among the World’s Top 2% Most-Cited Scientists.',
    credentials: 'Issued 5 November 2026 · Dr Jimmy S. Ren, Assistant Professor, HKMU',
    links: [
      { label: 'View PDF', href: '/assets/documents/Academic_Reference_Letter_Jimmy_S_Ren.pdf' },
    ],
  },
  {
    title: 'Reference Letter — Starrycraze Technology Limited',
    category: 'Reference' as ProjectCategory,
    tags: ['Internship', 'AI & Full-Stack', 'Tracy Wong', 'Founder'],
    images: [
      {
        src: '/assets/images/reference-letter-alan-luk.png',
        alt: 'Reference letter from Tracy Wong, Founder of Starrycraze Technology Limited',
      },
    ],
    description:
      'Letter of recommendation from Tracy Wong, Founder of Starrycraze Technology Limited, covering Alan’s AI & Full-Stack Engineer Internship (Mar 2026 – Jul 2026): Discord content automation, the starrycraze.com 3D landing page, AI analytics features, and technical documentation.',
    credentials: 'Issued 14 October 2026 · Tracy Wong, Founder',
    links: [
      { label: 'View PDF', href: '/assets/documents/Reference_Letter_Alan_Luk.pdf' },
    ],
  },
]

export const myProjects = [
{
    title: 'Pop Culture Auto-Post Bot',
    category: 'Internship' as ProjectCategory,
    tags: [
      'Internship',
      'Solo Project',
      'Discord Bot',
      'Human Approval',
      'Video Automation',
      'LLM',
    ],
    images: [
      { src: '/assets/images/discord-logo.png', alt: 'Discord — review and publishing channel (internal UI omitted)' },
    ],
    description:
      'Solo-built at Starrycraze Technology Limited: an end-to-end Discord content bot with human-in-the-loop approval. I designed and shipped the multi-API pipeline — automated editing, dubbing, subtitles, news/image/video sourcing, and a virtual host layer — and kept building new features while another intern used the bot to produce videos. Together we scaled output and reached 110K+ YouTube views and 125 subscribers organically within 1.5 months.',
    credentials: null,
    links: [],
  },
{
    title: 'HK City Live',
    category: 'Personal' as ProjectCategory,
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'YOLOv10',
      'ONNX',
      'Leaflet',
      'Gemini',
      'OSRM',
      'Vercel',
    ],
    images: [
      { src: '/assets/images/hklive/01-home.png', alt: 'HK City Live home dashboard' },
      { src: '/assets/images/hklive/18-cctv-congestion.png', alt: 'HK City Live CCTV congestion estimation with YOLO boxes' },
      { src: '/assets/images/hklive/19-cctv-yolo-boxes.png', alt: 'HK City Live CCTV vehicle detection green boxes' },
      { src: '/assets/images/hklive/20-cctv-low-sample.png', alt: 'HK City Live CCTV low-sample congestion caveat' },
      { src: '/assets/images/hklive/21-cctv-lights-estimate.png', alt: 'HK City Live CCTV likely waiting at lights estimate' },
      { src: '/assets/images/hklive/02-bus.png', alt: 'HK City Live bus overview' },
      { src: '/assets/images/hklive/03-bus-route.png', alt: 'HK City Live bus route with ETA' },
      { src: '/assets/images/hklive/04-tram.png', alt: 'HK City Live tram arrivals' },
      { src: '/assets/images/hklive/05-ferry.png', alt: 'HK City Live ferry departures' },
      { src: '/assets/images/hklive/06-taxi.png', alt: 'HK City Live taxi stands map' },
      { src: '/assets/images/hklive/07-light-rail.png', alt: 'HK City Live light rail ETA' },
      { src: '/assets/images/hklive/08-light-rail-trip.png', alt: 'HK City Live light rail trip planner' },
      { src: '/assets/images/hklive/09-mtr.png', alt: 'HK City Live MTR station ETA' },
      { src: '/assets/images/hklive/10-mtr-trip.png', alt: 'HK City Live MTR trip assistant' },
      { src: '/assets/images/hklive/11-medical.png', alt: 'HK City Live hospital waiting times' },
      { src: '/assets/images/hklive/12-weather.png', alt: 'HK City Live weather snapshot' },
      { src: '/assets/images/hklive/13-weather-forecast.png', alt: 'HK City Live 9-day forecast and radar' },
      { src: '/assets/images/hklive/14-cctv.png', alt: 'HK City Live road CCTV' },
      { src: '/assets/images/hklive/15-parking.png', alt: 'HK City Live parking vacancy' },
      { src: '/assets/images/hklive/16-venues.png', alt: 'HK City Live LCSD venues' },
      { src: '/assets/images/hklive/17-toilets.png', alt: 'HK City Live venues and toilets' },
    ],
    description:
      "HK City Live is a production web app that turns Hong Kong's public open data into a practical daily dashboard — transit ETAs, weather and traffic alerts, hospital waiting times, road CCTV, parking vacancy, and leisure facilities in one place. Upstream APIs are proxied and normalized by Next.js route handlers; Gemini proposes MTR and bus options for A-to-B trips; maps use Leaflet (Google tiles / OSM fallback) with OSRM line shapes and optional Upstash/Vercel KV cache. New: optional CCTV congestion estimation (off by default — enable from the CCTV panel). Once on, a quantized YOLOv10n ONNX model (~2.6MB) runs in-browser via onnxruntime-web (640×640) to draw green vehicle boxes and a jam %, splitting “likely waiting at lights” vs “possible incident/blockage”; fewer than 8 boxes shows a low-sample caveat. Cross-Harbour Tunnel Kowloon entrance (K107F) uses a custom driveable ROI (flyovers excluded) with a second pass on queues. Congestion uses box overlap/displacement across two frames plus density; model load failure falls back to contour analysis. Browsing CCTV alone does not download the model. Tech: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Leaflet, OSRM, Gemini, YOLOv10n/ONNX Runtime Web, Upstash/Vercel KV, Vercel serverless (hnd1).",
    credentials: null,
    links: [
      { label: 'Live Demo', href: 'https://hk-city-live.vercel.app/' },
    ],
  },
{
    title: 'StarryCraze Landing Page',
    category: 'Internship' as ProjectCategory,
    tags: ['Internship', 'Three.js', 'JavaScript', 'Landing Page', 'Responsive UI'],
    images: [
      { src: '/assets/images/starrycraze-landing.png', alt: 'StarryCraze landing page with Three.js hero' },
    ],
    description:
      'Company marketing site for StarryCraze — an entertainment AI agent product. Built an interactive landing experience with Three.js visuals, clear product storytelling, and responsive layout to introduce star tracking and messaging-app entry points.',
    credentials: null,
    links: [
      { label: 'Live Site', href: 'https://starrycraze.com/' },
    ],
  },
  {
    title: 'Cantonese–English Whisper with LoRA',
    category: 'School' as ProjectCategory,
    tags: [
      'LLM',
      'Whisper',
      'LoRA',
      'Speech Recognition',
      'Hugging Face',
      'PyTorch',
    ],
    images: [
      { src: '/assets/images/whisper-lora/01-mer.png', alt: 'DeepSeek MER results on 1,215 test sentences' },
      { src: '/assets/images/whisper-lora/02-examples-a.png', alt: 'Whisper vs LoRA vs LLM rewrite examples A' },
      { src: '/assets/images/whisper-lora/03-examples-b.png', alt: 'Whisper vs LoRA vs LLM rewrite examples B' },
      { src: '/assets/images/whisper-lora/04-example-926.png', alt: 'Example transcript comparison — sentence 926' },
      { src: '/assets/images/whisper-lora/05-example-290.png', alt: 'Example transcript comparison — sentence 290' },
    ],
    description:
      'LLM + speech pipeline: freeze openai/whisper-small and train a LoRA adapter on the Mixed Cantonese and English (MCE) dataset from Hugging Face for mixed-language transcription (decode with language=zh). On a held-out test set cleaned of simplified-character references (1,215 utterances), MER drops from 43.48% (baseline Whisper-small) to 15.90% with LoRA + a fixed topic prompt (~0.73% trainable params, 3.85 GB peak VRAM, 16.8 min on RTX 4070). Optional LLM rewrite of LoRA drafts further reaches 13.95% MER with DeepSeek (Qwen rewrite: 18.22%) — LLMs only edit text, they do not hear audio.',
    credentials: null,
    links: [
      { label: 'GitHub', href: 'https://github.com/alanluk2226/4330_Whisper_LoRA_LLM' },
      { label: 'Demo', href: 'https://quick-lyra-lt9n889.tmp.now' },
    ],
  },
{
    title: 'Diffusion Models for Image Generation and Inpainting',
    category: 'School' as ProjectCategory,
    tags: ['School', 'Deep Learning', 'VAE', 'Diffusion Models', 'PyTorch', 'In progress'],
    images: [
      {
        src: '/assets/images/fyp-diffusion-cover.svg',
        alt: 'Final Year Project cover — Diffusion Models for Image Generation and Inpainting',
      },
    ],
    description:
      'Final Year Project · Supervisor: Dr. Jimmy REN Sijie. Studying the theory and mathematics of VAEs and diffusion models in PyTorch; completed VAE theory and trained a VAE on MNIST, targeting high-fidelity image generation and inpainting (U-Net, VAEs, diffusion).',
    credentials: 'Status: In progress · Sep 2026 – Apr 2027 (Expected)',
    links: [
      { label: 'GitHub', href: 'https://github.com/alanluk2226/DiffusionModels' },
    ],
  },
{
    title: 'WorkHard — Fitness Platform',
    category: 'Personal' as ProjectCategory,
    tags: ['Node.js', 'Express', 'MongoDB', 'EJS', 'REST API', 'Render'],
    images: [
      { src: '/assets/images/workout.png', alt: 'WorkHard dashboard' },
      { src: '/assets/images/workout2.png', alt: 'WorkHard courses' },
      { src: '/assets/images/workout3.png', alt: 'WorkHard workout tracking' },
      { src: '/assets/images/workout4.png', alt: 'WorkHard analytics' },
      { src: '/assets/images/workout5.png', alt: 'WorkHard mobile view' },
      { src: '/assets/images/Mongodb1.png', alt: 'MongoDB schema overview' },
      { src: '/assets/images/mongodb2.png', alt: 'MongoDB collections' },
      { src: '/assets/images/mongodb3.png', alt: 'MongoDB query view' },
      { src: '/assets/images/mongodb4.png', alt: 'MongoDB data model' },
      { src: '/assets/images/API1.png', alt: 'API endpoint overview' },
      { src: '/assets/images/API2.png', alt: 'API authentication' },
      { src: '/assets/images/API3.png', alt: 'API course routes' },
      { src: '/assets/images/API4.png', alt: 'API workout routes' },
      { src: '/assets/images/API5.png', alt: 'API admin routes' },
    ],
    description:
      'Full-stack fitness platform with authentication, course enrollment, workout CRUD, progress analytics, and an admin console for courses, coaches, and users. Built with a responsive UI so the timetable and core flows work on mobile.',
    credentials:
      'Demo — user: test123456 / 123456\nDemo — admin: admin123456 / 123456\nNote: avoid “Remember me” on the admin login.',
    links: [
      { label: 'Live Demo', href: 'https://workhard-b5zs.onrender.com/' },
      { label: 'GitHub', href: 'https://github.com/alanluk2226/Workhard' },
    ],
  },
{
    title: 'HKschool — School Directory App',
    category: 'School' as ProjectCategory,
    tags: ['React Native', 'Mobile', 'Group Project'],
    images: [
      { src: '/assets/images/Mobileapp1.png', alt: 'HKschool home screen' },
      { src: '/assets/images/Mobileapp2.png', alt: 'HKschool school list' },
      { src: '/assets/images/Mobileapp3.png', alt: 'HKschool search' },
      { src: '/assets/images/Mobileapp4.png', alt: 'HKschool school detail' },
      { src: '/assets/images/Mobileapp5.png', alt: 'HKschool filters' },
      { src: '/assets/images/Mobileapp6.png', alt: 'HKschool map view' },
      { src: '/assets/images/Mobileapp7.png', alt: 'HKschool favorites' },
      { src: '/assets/images/Mobileapp8.png', alt: 'HKschool profile' },
      { src: '/assets/images/Mobileapp9.png', alt: 'HKschool settings' },
    ],
    description:
      'Mobile app for browsing Hong Kong school information. Built as a group project with a focus on clear navigation, searchable listings, and practical day-to-day usability.',
    credentials: null,
    links: [
      { label: 'GitHub', href: 'https://github.com/alanluk2226/COMP3130_MobileAppDevelopment' },
    ],
  },
{
    title: 'Course Portal — Spring Boot Web App',
    category: 'School' as ProjectCategory,
    tags: ['Spring Boot', 'Spring Security', 'MVC', 'JSP', 'H2'],
    images: Array.from({ length: 16 }, (_, i) => ({
      src: `/assets/images/webdev${i + 1}.png`,
      alt: `Course portal screenshot ${i + 1}`,
    })),
    description:
      'Role-based online course portal with teacher and student flows. Implements authentication, authorization, and MVC structure with Spring Boot, Spring Security, and an H2 database.',
    credentials:
      'Teacher: teacher / teacher123\nStudent: student1 / student123',
    links: [
      { label: 'GitHub', href: 'https://github.com/alanluk2226/Copy-of-COMP3800' },
    ],
  },
]

export const otherProjects = [
  {
    title: 'bot1 — Fly Brain Steering on a Quadruped',
    category: 'Personal' as ProjectCategory,
    tags: [
      'Research',
      'In progress',
      'FlyWire',
      'Neuroscience',
      'Robotics',
      'ESP32',
    ],
    images: [
      { src: '/assets/images/bot1/robot.jpg', alt: 'Four-legged robot with ESP32 and eight servos' },
    ],
    description:
      'In-progress research: run a real fruit-fly heading / steering circuit on a quadruped — computer as brain, robot as body. Neurons come from the FlyWire Codex FAFB connectome (167 cells: EPG, PEN, PEG, PFL, DNa01/02 and 1,968 synapses). The PC reads the EPG compass and keeps a smooth walk while curving until heading error falls; the ESP32 only drives eight servos. Status: in progress.',
    credentials: 'Status: In progress',
    links: [
      { label: 'GitHub', href: 'https://github.com/alanluk2226/bot1' },
      { label: 'Brain view', href: 'https://temporary-nimble-pumice-vgp2mlx.vercel.app' },
    ],
  },
  {
    title: 'AI Phishing Detection Assistant',
    category: 'Bootcamp' as ProjectCategory,
    tags: ['NVIDIA', 'HKSTP', 'AI/ML', 'Email Security', 'NLP'],
    images: [{ src: '/assets/images/Project.png', alt: 'AI phishing detection proposal overview' }],
    description:
      'Proposal written during an NVIDIA workshop opportunity in HKSTP Talent Foundry: an AI assistant that scores email phishing risk and recommends flag, quarantine, or allow actions. Focused on structured feature extraction and reducing false positives.',
    links: [
      { label: 'View Proposal (PDF)', href: '/assets/documents/Project_Proposal.pdf' },
    ],
  },
  {
    title: 'Android Security Lab — Controlled APK Analysis',
    category: 'Personal' as ProjectCategory,
    tags: ['Kali Linux', 'Metasploit', 'VMware', 'Security Research'],
    images: [
      { src: '/assets/images/Attack1.png', alt: 'Security lab environment setup' },
      { src: '/assets/images/Attack2.png', alt: 'Payload generation in isolated VM' },
      { src: '/assets/images/Attack3.png', alt: 'Analysis and mitigation notes' },
    ],
    description:
      'Controlled lab study of how malicious Android payloads are generated and delivered in an isolated VMware environment. Purpose: understand common attack paths and strengthen defensive awareness — not for real-world use.',
    credentials: null,
    links: [
      { label: 'GitHub', href: 'https://github.com/alanluk2226/Simple-attack' },
    ],
  },
]

export const certificates = [
  {
    title: 'NVIDIA — Transformer Architecture',
    tags: ['NVIDIA', 'Transformers', 'NLP'],
    images: [{ src: '/assets/images/Nvidia2.png', alt: 'NVIDIA Transformer Architecture certificate' }],
    description:
      'Study of how transformers tokenize language, build contextual representations with attention, and generate sequences — useful foundation for NLP and applied AI work.',
    links: [
      { label: 'View Certificate', href: 'https://learn.nvidia.com/certificates?id=YjOGbXNIRNW_sCjce-pZMg' },
    ],
  },
  {
    title: 'NVIDIA — Deep Learning Fundamentals',
    tags: ['NVIDIA', 'Deep Learning', 'Python'],
    images: [{ src: '/assets/images/Nvidia1.png', alt: 'NVIDIA Deep Learning certificate' }],
    description:
      'Hands-on training covering neural network basics and model training in Python, including an image classification exercise that grounded later AI coursework.',
    links: [
      { label: 'View Certificate', href: 'https://learn.nvidia.com/certificates?id=vpB4tLPKTf6P5H6tpWq0Mw' },
    ],
  },
  {
    title: 'HYAB Youth Start-up Internship Programme 2026',
    tags: ['HKSTP', 'HYAB', 'Internship'],
    images: [
      {
        src: '/assets/images/hyab-internship-2026.jpg',
        alt: 'HYAB Youth Start-up Internship Programme 2026 Certificate of Completion',
      },
    ],
    description:
      'Certificate of Completion from Hong Kong Science and Technology Parks Corporation (HKSTP) for successfully completing the HYAB Youth Start-up Internship Programme 2026. Highly selective placement (about 43 applicants per seat). Issued 12 August 2026.',
    links: [],
  },
  {
    title: 'AWS Cloud Quest — Generative AI Practitioner',
    tags: ['AWS', 'Generative AI', 'Machine Learning', 'Prompt Engineering'],
    images: [
      {
        src: '/assets/images/aws-cloud-quest-genai.jpg',
        alt: 'AWS Cloud Quest Generative AI Practitioner training badge',
      },
    ],
    description:
      'AWS Cloud Quest training badge for Generative AI Practitioner. Covered generative AI fundamentals, prompt engineering, and applied cloud workflows. Issued August 2026.',
    links: [
      {
        label: 'View Credential',
        href: 'https://www.credly.com/badges/3a4588a8-c6ca-4ca5-972e-ac80e908ce14',
      },
    ],
  },
  {
    title: 'HKSTP Techathon+ 2026 Technical Hands-on Workshop',
    tags: ['AWS', 'HKSTP', 'Cloud Computing', 'Full-Stack'],
    images: [
      {
        src: '/assets/images/hkstp-techathon-workshop.jpg',
        alt: 'HKSTP Techathon+ 2026 Technical Hands-on Workshop Certificate of Attendance',
      },
    ],
    description:
      'Certificate of Attendance for the HKSTP Techathon+ 2026 Technical Hands-on Workshop hosted with Amazon Web Services (AWS). Focused on cloud-native and full-stack skills. Issued 28 November 2025.',
    links: [],
  },
  {
    title: 'AI Application Design Award',
    tags: ['Secondary School', 'AI', 'Merit Award'],
    images: [
      {
        src: '/assets/images/ai-application-design-award.png',
        alt: 'AI Application Design Award — Merit / excellence certificate',
      },
    ],
    description:
      'Merit award in an AI Application Design competition during secondary school.',
    links: [
      { label: 'View Certificate', href: '/assets/documents/AI_Application_Design_Award.pdf' },
    ],
  },
]
