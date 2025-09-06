import React from 'react';

type EditIconProps = {
  size?: number;
  className?: string;
};

export const EditIcon: React.FC<EditIconProps> = ({ size = 94, className }) => {
  return (
    <img
      src="https://img.icons8.com/3d-fluency/94/speech-bubble-and-pencil.png"
      alt="edit"
      width={size}
      height={size}
      className={className}
      loading="lazy"
    />
  );
};
