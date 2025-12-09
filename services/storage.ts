import { Program, BlogPost, ProgressUpdate } from '../types';

const STORAGE_KEYS = {
  PROGRAMS: 'utech_programs',
  BLOGS: 'utech_blogs',
  PROGRESS: 'utech_progress',
};

// Initial Seed Data from the Prompt
const INITIAL_PROGRAMS: Program[] = [
  {
    id: '1',
    title: 'Digital Skills Academy',
    description: 'Phase 1 covers 3-month Digital Literacy. Phase 2 focuses on Career Specializations in Coding, UI/UX, Cybersecurity, Graphics Design, AI, Robotics, and IoT.',
    category: 'Technology',
    image: 'https://axonreach.com/utech/009.jpeg'
  },
  {
    id: '2',
    title: 'Climate-Smart Agriculture',
    description: 'Teaching sustainable farming techniques and home gardening to ensure food security and environmental protection.',
    category: 'Agriculture',
    image: 'https://axonreach.com/utech/018.jpeg'
  },
  {
    id: '3',
    title: 'Vocational Skills & Innovation Lab',
    description: 'Production of mosquito-repellent Vaseline, organic fertilizer, pesticides, fabrication, and household innovations.',
    category: 'Vocational',
    image: 'https://axonreach.com/utech/001.jpeg'
  },
  {
    id: '4',
    title: 'Leadership & Personal Development',
    description: 'Nurturing confidence, public speaking, and ethical leadership in young minds to prepare them for global stages.',
    category: 'Leadership',
    image: 'https://axonreach.com/utech/020.jpeg'
  }
];

const INITIAL_PROGRESS: ProgressUpdate[] = [
  {
    id: '1',
    title: 'National Prize Winner',
    description: 'A 14-year-old girl won the Cervical Cancer Awareness Competition (Zoom-based).',
    metric: '₦1,000,000 Won',
    date: '2025-10-15',
    image: 'https://axonreach.com/utech/usaina.jpeg'
  },
  {
    id: '2',
    title: 'National Digital Literacy Award',
    description: 'Secured 2nd position out of 36 states in Nigeria.',
    metric: '2nd Nationwide',
    date: '2025-08-20',
    image: 'https://axonreach.com/utech/usman.jpeg'
  },
  {
    id: '3',
    title: 'Educate to Empower Competition',
    description: 'Won by 4 outstanding students from our academy.',
    metric: '₦200,000 Grant',
    date: '2025-06-10',
    image: ''
  },
  {
    id: '4',
    title: 'Inclusive Innovation',
    description: 'Trained 62+ young learners in mosquito-repellent Vaseline production, including 41 children with disabilities.',
    metric: '62+ Trained',
    date: '2025-05-01',
    image: ''
  }
];

const INITIAL_BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'Why We Believe Every Child is Talented',
    excerpt: 'At UTech, we discover talent where society rarely looks. Read about our core philosophy.',
    content: 'We unlock hidden talents of children and teenagers—especially those often left behind. By equipping them with digital skills, we prepare them to thrive.\n\nWe believe that talent is distributed equally, but opportunity is not. Our mission is to bridge that gap by providing world-class training in technology, agriculture, and vocational skills.\n\nJoin us as we create a future where every child can become a creator, innovator, and employer.',
    date: '2025-11-01',
    author: 'Admin',
    image: 'https://axonreach.com/utech/007.jpeg'
  },
  {
    id: '2',
    title: 'The Journey from School Club to NGO',
    excerpt: 'Founded on Nov 28, 2024, as a club, we are now a registered initiative transforming lives in Jigawa.',
    content: 'UTech Skills Concept Hub began as a humble school club on November 28, 2024. Our goal was simple: to introduce children to the basics of computers.\n\nHowever, the hunger for knowledge we saw in the children inspired us to do more. After achieving national recognition and winning multiple awards, including a 1 Million Naira prize, we knew we had to expand.\n\nOn October 27, 2025, we officially registered as an independent initiative. Today, we reach children from all backgrounds—including orphans, Almajiri, girls, boys, and children with disabilities.',
    date: '2025-10-28',
    author: 'Director',
    image: 'https://axonreach.com/utech/020.jpeg'
  }
];

// Helper to initialize if empty
const initData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.PROGRAMS)) {
    localStorage.setItem(STORAGE_KEYS.PROGRAMS, JSON.stringify(INITIAL_PROGRAMS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.PROGRESS)) {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(INITIAL_PROGRESS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BLOGS)) {
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(INITIAL_BLOGS));
  }
};

// Generic Get/Set
const getItems = <T>(key: string): T[] => {
  initData();
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const saveItem = <T>(key: string, item: T) => {
  const items = getItems<T>(key);
  localStorage.setItem(key, JSON.stringify([item, ...items]));
};

const deleteItem = <T extends { id: string }>(key: string, id: string) => {
  const items = getItems<T>(key);
  const filtered = items.filter(i => i.id !== id);
  localStorage.setItem(key, JSON.stringify(filtered));
};

// Exports
export const storage = {
  getPrograms: () => getItems<Program>(STORAGE_KEYS.PROGRAMS),
  addProgram: (p: Program) => saveItem(STORAGE_KEYS.PROGRAMS, p),
  deleteProgram: (id: string) => deleteItem(STORAGE_KEYS.PROGRAMS, id),

  getProgress: () => getItems<ProgressUpdate>(STORAGE_KEYS.PROGRESS),
  addProgress: (p: ProgressUpdate) => saveItem(STORAGE_KEYS.PROGRESS, p),
  deleteProgress: (id: string) => deleteItem(STORAGE_KEYS.PROGRESS, id),

  getBlogs: () => getItems<BlogPost>(STORAGE_KEYS.BLOGS),
  getBlog: (id: string) => getItems<BlogPost>(STORAGE_KEYS.BLOGS).find(b => b.id === id),
  addBlog: (b: BlogPost) => saveItem(STORAGE_KEYS.BLOGS, b),
  deleteBlog: (id: string) => deleteItem(STORAGE_KEYS.BLOGS, id),
};