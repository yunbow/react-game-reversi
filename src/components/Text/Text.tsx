import React from 'react';
import styles from './Text.module.css';

export interface TextProps {
  children: React.ReactNode;
  variant?: 'title' | 'score' | 'turn' | 'winner';
  className?: string;
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'title',
  className = '',
}) => {
  return (
    <span className={`${styles.text} ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};