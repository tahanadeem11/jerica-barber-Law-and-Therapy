import imgEmotional from "@/assets/therapy images/AdobeStock_441937103.jpg";
import imgHealing from "@/assets/therapy images/Реабилитация.jpg";
import imgRelationships from "@/assets/therapy images/XXL_height (1).webp";
import imgGrowth from "@/assets/therapy images/iStock-1223339299.jpg";
import imgWork from "@/assets/therapy images/Why-Individual-Counseling-is-Good-For-Adults.jpg";
import imgRecovery from "@/assets/therapy images/XXL_height.webp";

export const therapy = {
  name: "Jerica Barber Therapy & Wellness Services",
  organization: "Xesus House of Prayer, Inc, 501(c)(3)",
  phone: "(716) 406-4246",
  phoneHref: "tel:+17164064246",
  email: "Therapy@jericabarber.org",
  address: ["300 International Dr, Suite 100", "Williamsville, NY 14221"],
  area: "all of New York State",
  hours: "Available 24/7 by scheduled appointment",
};

export const therapyNav = [
  { href: "#t-about", label: "About" },
  { href: "#t-services", label: "Services" },
  { href: "#t-why", label: "Why Us" },
  { href: "#t-faq", label: "FAQ" },
  { href: "#t-book", label: "Contact" },
];

export const serviceGroups = [
  {
    id: "t-emotional",
    label: "Emotional Health",
    title: "When your mind feels heavy",
    intro: "A steady, private space to talk through what you are feeling and find ways to cope.",
    image: imgEmotional,
    alt: "A man talking with a counselor on a sofa",
    services: [
      { title: "Individual Counseling", text: "Personalized support for emotional concerns, everyday challenges, coping skills and personal growth." },
      { title: "Anxiety Counseling", text: "Support for managing worry, anxious thoughts and anxiety's impact on daily life." },
      { title: "Depression Counseling", text: "Counseling addressing low mood, reduced motivation, loss of interest and emotional difficulties." },
    ],
  },
  {
    id: "t-healing",
    label: "Stress, Trauma & Grief",
    title: "Healing after hard seasons",
    intro: "Gentle support when pressure, painful experiences or loss become too much to carry alone.",
    image: imgHealing,
    alt: "A counselor comforting a client",
    services: [
      { title: "Stress Management & Burnout Support", text: "Strategies for managing pressures, reducing overwhelm and developing sustainable self-care habits." },
      { title: "Trauma Counseling", text: "Support for processing distressing experiences, understanding triggers and developing coping skills." },
      { title: "Grief & Loss Counseling", text: "Support for navigating bereavement, relationship loss and other significant losses." },
    ],
  },
  {
    id: "t-relationships",
    label: "Couples & Family",
    title: "Stronger, kinder relationships",
    intro: "Help for partners and families who want to communicate better and feel connected again.",
    image: imgRelationships,
    alt: "Two women in conversation during a counseling session",
    services: [
      { title: "Couples, Marriage & Relationship Counseling", text: "Counseling addressing communication, trust, conflict, dating concerns and emotional connection." },
      { title: "Family Counseling", text: "Support for improving family communication, addressing conflict and strengthening relationships and boundaries." },
      { title: "Communication Skills & Healthy Boundaries", text: "Help expressing needs, communicating assertively and establishing boundaries in personal and professional relationships." },
      { title: "Sexual Health & Intimacy Counseling", text: "Counseling for individuals and couples addressing erectile dysfunction, reproductive challenges, sexual confidence, intimacy and communication. Services focus on the emotional and relationship aspects, with referral for medical evaluation when appropriate." },
    ],
  },
  {
    id: "t-growth",
    label: "Growth & Transitions",
    title: "Becoming who you want to be",
    intro: "Room to understand yourself, handle change and move toward what matters to you.",
    image: imgGrowth,
    alt: "A woman speaking with a counselor in a warm, book-lined room",
    services: [
      { title: "Self-Esteem & Personal Growth", text: "Support for building confidence, reducing self-criticism and exploring identity, values and goals." },
      { title: "Life Transitions & Adjustment", text: "Support during changes such as starting school, attending college, separation, divorce, career changes, relocation and retirement." },
      { title: "Emotional Regulation & Behavior Change", text: "Strategies for understanding feelings, managing reactions and changing patterns that affect daily life or relationships." },
      { title: "Spiritual Counseling", text: "Optional exploration of faith, spirituality, meaning and personal values, guided by your beliefs and preferences." },
    ],
  },
  {
    id: "t-work",
    label: "Work, Focus & Caregiving",
    title: "Finding balance in busy lives",
    intro: "Practical support for the demands of work, attention challenges and looking after others.",
    image: imgWork,
    alt: "A client explaining something to a counselor taking notes",
    services: [
      { title: "ADHD Counseling & Executive Functioning Support", text: "Support with organization, time management, task completion, emotional regulation and attention-related challenges." },
      { title: "Work & Career Counseling", text: "Support for workplace stress, professional relationships, career decisions and work-life balance." },
      { title: "Caregiver Stress & Support", text: "Counseling addressing caregiving responsibilities, emotional strain, family dynamics and personal well-being." },
    ],
  },
  {
    id: "t-recovery",
    label: "Health & Recovery",
    title: "Support through recovery",
    intro: "Understanding and encouragement while you face health challenges or work toward change.",
    image: imgRecovery,
    alt: "A counselor listening closely to a client",
    services: [
      { title: "Coping with Chronic Illness & Health-Related Stress", text: "Support for adjusting to health challenges and managing their emotional and relationship effects." },
      { title: "Substance Use Counseling & Recovery Support", text: "Counseling exploring substance use patterns, coping strategies, motivation for change and recovery goals." },
    ],
  },
];

export const serviceCount = serviceGroups.reduce((total, group) => total + group.services.length, 0);

export const therapyFaqs = [
  { q: "Who do you work with?", a: "Jerica works with children, adolescents, adults and older adults, and offers individual, couples and family counseling, serving all of New York State." },
  { q: "How do I schedule an appointment?", a: "Appointments must be scheduled in advance. Call (716) 406-4246, email Therapy@jericabarber.org or use the Request a Callback form on this page." },
  { q: "What if I am not sure which service I need?", a: "That is completely fine. Reach out and we can talk about what you are looking for and where to begin." },
  { q: "Is faith part of counseling?", a: "Only if you want it to be. Spiritual counseling is optional and guided by your beliefs and preferences." },
  { q: "Is this a crisis or emergency service?", a: "No. If you are in crisis or thinking about harming yourself, call or text 988 (Suicide & Crisis Lifeline). In an emergency, call 911." },
];
