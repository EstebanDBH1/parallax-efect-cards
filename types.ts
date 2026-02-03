export interface Project {
  title: string;
  description: string;
  src: string;
  link: string;
  color: string;
  year: number;
  category: string;
  tags: string[];
}

export interface CardProps {
  i: number;
  project: Project;
  progress: any; // MotionValue<number>
  range: [number, number];
  targetScale: number;
}