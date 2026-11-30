'use client';

import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';

type CustomScrollAreaProps = {
  children: React.ReactNode;
  maxHeight?: number | string;
  className?: string;
};

export default function CustomScrollArea({
  children,
  maxHeight = 200,
  className = '',
}: CustomScrollAreaProps) {
  return (
    <SimpleBar
      style={{ maxHeight }}
      autoHide={false}
      className={className}
    >
      {children}
    </SimpleBar>
  );
}
