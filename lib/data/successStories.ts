export interface SuccessStory {
  id: string;
  studentName: string;
  image?: string;
  destination: string;
  university?: string;
  course?: string;
  testimonial: string;
  isPublished: boolean;
  isPlaceholder?: boolean;
  year?: string;
  createdAt: string;
}

/**
 * Official client success stories repository.
 * Note: Only approved stories supplied by the client are published here.
 * Placeholders are clearly marked to maintain strict authenticity without fabricated claims.
 */
export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-placeholder-1",
    studentName: "Student Success Story",
    destination: "USA",
    university: "US University",
    course: "Computer Science",
    testimonial:
      "Student success story coming soon. Real student experiences and visa milestones will be highlighted here once verified.",
    isPublished: true,
    isPlaceholder: true,
    year: "2024",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "story-placeholder-2",
    studentName: "Student Success Story",
    destination: "UK",
    university: "UK University",
    course: "Business Management",
    testimonial:
      "Student success story coming soon. Our counsellors guide students step-by-step from profile assessment to CAS and visa clearance.",
    isPublished: true,
    isPlaceholder: true,
    year: "2024",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "story-placeholder-3",
    studentName: "Student Success Story",
    destination: "Australia",
    university: "Australian University",
    course: "Data Science & IT",
    testimonial:
      "Student success story coming soon. Authentic guidance on Genuine Student (GS) compliance and university selection.",
    isPublished: true,
    isPlaceholder: true,
    year: "2024",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "story-placeholder-4",
    studentName: "Student Success Story",
    destination: "Europe / Germany",
    university: "European University",
    course: "Mechanical Engineering",
    testimonial:
      "Student success story coming soon. Assisting engineering and technology aspirants with European university pathways.",
    isPublished: true,
    isPlaceholder: true,
    year: "2024",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "story-placeholder-5",
    studentName: "Student Success Story",
    destination: "Ireland",
    university: "Irish University",
    course: "FinTech & Analytics",
    testimonial:
      "Student success story coming soon. Personalized assistance with Irish university admissions and post-study opportunities.",
    isPublished: true,
    isPlaceholder: true,
    year: "2024",
    createdAt: "2024-01-01T00:00:00Z",
  },
];
