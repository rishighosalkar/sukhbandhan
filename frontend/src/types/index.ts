export interface Profile {
  id: string;
  name: string;
  age: number;
  location: string;
  profession: string;
  image: string;
  verified: boolean;
}

export interface TestimonialCardData {
  id: string;
  coupleNames: string;
  location: string;
  message: string;
}

export interface HowItWorksStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  onClick?: () => void;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}
