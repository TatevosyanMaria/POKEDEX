import React from 'react';
import './SkeletonCard.scss';

export const SkeletonCard: React.FC = () => (
  <div className="skeleton-card">
    <div className="skeleton-card__image" />
    <div className="skeleton-card__text" />
  </div>
);
