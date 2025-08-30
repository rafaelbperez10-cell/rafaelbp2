import React from 'react';
import { Star } from 'lucide-react';
import BaseCard from './base-card';

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  content: string;
  rating?: number;
  avatar?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  role,
  company,
  content,
  rating = 5,
  avatar
}) => {
  // Create initials from name
  const getInitials = (fullName: string) => {
    return fullName
      .split(' ')
      .map(word => word.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <BaseCard className="h-full">
      <div className="flex flex-col h-full">
        {/* Rating */}
        <div className="flex mb-4">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} size={16} className="text-accent fill-current" />
          ))}
        </div>

        {/* Content */}
        <blockquote className="text-muted-foreground leading-relaxed mb-6 flex-grow">
          "{content}"
        </blockquote>

        {/* Author */}
        <div className="flex items-center">
          {avatar ? (
            <img 
              src={avatar} 
              alt={name}
              className="w-12 h-12 rounded-full mr-4 object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-full mr-4 bg-accent/10 border-2 border-accent flex items-center justify-center">
              <span className="text-accent font-semibold text-sm">
                {getInitials(name)}
              </span>
            </div>
          )}
          <div>
            <p className="font-semibold text-foreground">{name}</p>
            <p className="text-sm text-muted-foreground">
              {role} • {company}
            </p>
          </div>
        </div>
      </div>
    </BaseCard>
  );
};

export default TestimonialCard;