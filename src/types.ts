export interface CourseModule {
  number: number;
  title: string;
  description: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  category: string;
  enrollmentCount: number;
  trainerName: string;
  modules: CourseModule[];
}

export interface Trainer {
  name: string;
  role: string;
  image: string;
  description: string;
}

export interface SuccessStory {
  name: string;
  role: string;
  story: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  author: string;
  date: string;
  category: string;
}
