export const personalInfo = {
  name: "Benjamin Shrestha",
  eyebrow: "Freelance Video Editor",
  location: "Nepal (Available Worldwide)",
  headline: "Most videos get watched.\nFew get remembered.\nFewer still make someone buy.\n\nSpecializing in the gap between those three.",
  about: [
    "Views are cheap. Attention is expensive. Conversions are rare. I edit for all three, blending seamless cuts, eye-catching motion design, and pacing engineered around a single metric: watch time."
  ],
  image: "./about-image.png",
  avatar: "./about-image.png",
  email: "info@benjaminshrestha.com.np",
  whatsapp: "+977 9869009104",
  whatsappUrl: "https://wa.me/9779869009104",
  discord: "benjaminxtha",
  instagram: "https://www.instagram.com/Benjamin.Shresthaa",
  instagramHandle: "@Benjamin.Shresthaa",
  linkedin: "https://www.linkedin.com/in",
};

export const metrics = [
  { label: "Views Generated", value: "2.5M+" },
  { label: "Videos Delivered", value: "50+" },
  { label: "Brands Worked With", value: "6+" },
  { label: "Years Experience", value: "1+" },
];

export const clientAvatars = [
  { name: "Client 1", src: "./client1.png" },
  { name: "Client 2", src: "./client2.jpeg" },
  { name: "Client 3", src: "./client3.png" },
];

export const skillsAndTools = [
  { name: "Short Form Editing", category: "skill" },
  { name: "Long Form Editing", category: "skill" },
  { name: "Motion Graphics", category: "skill" },
  { name: "DaVinci Resolve", category: "tool", icon: "./davinci.svg" },
  { name: "Blackmagic Fusion", category: "tool", icon: "./Fusion.svg" },
  { name: "Adobe Photoshop", category: "tool", icon: "./photoshop.svg" },
  { name: "Figma", category: "tool", icon: "./Figma.svg" },
  { name: "Audacity", category: "tool", icon: "./Audacity.svg" },
  { name: "Canva", category: "tool", icon: "./canva.svg" },
  { name: "Affinity", category: "tool", icon: "./Affinity.svg" },
  { name: "Storytelling & Pacing", category: "skill" },
  { name: "Talking Head Videos", category: "skill" },
  { name: "SaaS Launch Videos", category: "skill" },
  { name: "Color Grading", category: "skill" },
  { name: "Sound Design", category: "skill" },
];

export const projects = [
  // --- Video Projects ---
  {
    id: "yt-storytelling",
    title: "The Art of Engaging Storytelling",
    description: "In-depth YouTube breakdown with dynamic pacing, motion graphics, and high-retention hooks.",
    youtubeId: "7fkpanzApDs",
    thumbnail: "https://img.youtube.com/vi/7fkpanzApDs/hqdefault.jpg",
    category: "Long Form",
    type: "video",
    featured: true,
    isShort: false,
  },
  {
    id: "motion-visual-hooks",
    title: "Motion Graphics & Dynamic Visuals",
    description: "Sleek animated kinetic typography, keyframe precision, and modern commercial motion graphics.",
    videoUrl: "./long2.mp4",
    thumbnail: "./thumb_long2.jpg",
    category: "Motion Graphics",
    type: "video",
    featured: true,
    isShort: false,
  },
  {
    id: "educational-explainer-reel",
    title: "Motion-Enhanced Talking Head",
    description: "Short-form explainer featuring torn-paper transitions, animated map & icon callouts, kinetic captions, and retention-focused pacing.",
    videoUrl: "./short4.mp4",
    thumbnail: "./thumb_short4.jpg",
    category: "Short Form",
    type: "video",
    featured: true,
    isShort: true,
  },
  {
    id: "cinematic-narrative",
    title: "Cinematic Narrative Edit",
    description: "Full narrative flow balancing documentary pacing, atmospheric soundscapes, and color grading.",
    videoUrl: "./long1.mov",
    thumbnail: "./thumb_long1.jpg",
    category: "Long Form",
    type: "video",
    featured: true,
    isShort: false,
  },
  {
    id: "viral-short-form",
    title: "Talking Head Short Form",
    description: "Dynamic TikTok & Instagram Reel cut with retention-focused sound design and visual overlays.",
    videoUrl: "./short3.mp4",
    thumbnail: "./thumb_short3.jpg",
    category: "Short Form",
    type: "video",
    featured: false,
    isShort: true,
  },
  {
    id: "linkwave-brand-promo",
    title: "Commercial Ads & Promo",
    description: "Commercial product showcase featuring custom transitions, branding animations, and color grading.",
    videoUrl: "./Linkwave.mp4",
    thumbnail: "./thumb_linkwave.jpg",
    category: "Motion Graphics",
    type: "video",
    featured: false,
    isShort: false,
  },

  // --- Graphic Design / Posters (Separate Artwork) ---
  {
    id: "poster-design-1",
    title: "Creative Poster Design 01",
    description: "Visual branding and graphic composition designed with Photoshop & Affinity.",
    imageUrl: "./Poster1.png",
    thumbnail: "./Poster1.png",
    category: "Posters",
    type: "image",
    featured: false,
    isShort: false,
  },
  {
    id: "poster-design-2",
    title: "Creative Poster Design 02",
    description: "High-contrast typography layout and promotional poster artwork.",
    imageUrl: "./Poster2.png",
    thumbnail: "./Poster2.png",
    category: "Posters",
    type: "image",
    featured: false,
    isShort: false,
  },
  {
    id: "poster-design-3",
    title: "Creative Poster Design 03",
    description: "Editorial graphic design showcasing visual hierarchy and color harmony.",
    imageUrl: "./Poster3.png",
    thumbnail: "./Poster3.png",
    category: "Posters",
    type: "image",
    featured: false,
    isShort: false,
  },
  {
    id: "poster-design-4",
    title: "Creative Poster Design 04",
    description: "Modern minimalist poster design for digital branding campaigns.",
    imageUrl: "./Poster4.png",
    thumbnail: "./Poster4.png",
    category: "Posters",
    type: "image",
    featured: false,
    isShort: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Alex M.",
    role: "YouTube Creator (1M+ Subs)",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    content: "Benjamin doesn't just cut footage; he builds retention. Our average view duration shot up 40% after he took over the channel's edits. Fast, reliable, and deeply creative. He just 'gets' the algorithm.",
  },
  {
    id: 2,
    name: "Sarah J.",
    role: "Founder, Tech Startup",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    content: "It's rare to find an editor who understands both the marketing objective and the art of storytelling. Benjamin delivered our campaign videos ahead of schedule, and the visual hooks were absolutely flawless.",
  },
  {
    id: 3,
    name: "Jordan T.",
    role: "Content Director",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    content: "Working with Benjamin elevated our entire content production. He brings fresh ideas, incredible attention to detail, and a genuine passion for the craft. Highly recommended.",
  },
  {
    id: 4,
    name: "Emma L.",
    role: "Marketing Manager",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    content: "Benjamin's edits consistently perform above our KPIs. He understands engagement metrics and creates content that drives real results. A true professional.",
  },
];

export const faqs = [
  {
    question: "What is your typical turnaround time?",
    answer: "For short-form videos (Reels, TikToks, Shorts), I typically deliver within 24 to 48 hours. Long-form YouTube videos usually take 3 to 6 days depending on duration and graphic complexity.",
  },
  {
    question: "Do you offer revisions?",
    answer: "Yes! Every project includes 2 rounds of complimentary revisions to ensure every cut, sound effect, and animation matches your exact vision.",
  },
  {
    question: "What do you need from me to get started?",
    answer: "I'll need your raw footage, brand assets (logos, typography, color codes), and a brief description of the style or reference videos you admire. If you need help finding references, we can brainstorm together.",
  },
  {
    question: "What tools and software do you work with?",
    answer: "I primarily work with DaVinci Resolve Studio and Blackmagic Fusion for elite post-production and motion design, alongside Adobe Photoshop, Figma, Audacity, and Canva for supporting assets.",
  },
];
