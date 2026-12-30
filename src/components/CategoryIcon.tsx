import React from 'react';
import { Palette, Scissors, Feather, Code2 } from 'lucide-react';
import { CategoryId } from '../types';

interface CategoryIconProps {
  category: CategoryId;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  category,
  className = 'h-5 w-5',
}) => {
  switch (category) {
    case 'art':
      return <Palette className={className} aria-hidden="true" />;
    case 'crafts':
      return <Scissors className={className} aria-hidden="true" />;
    case 'writing':
      return <Feather className={className} aria-hidden="true" />;
    case 'coding':
      return <Code2 className={className} aria-hidden="true" />;
  }
};
