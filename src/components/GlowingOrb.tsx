import React from 'react';

interface GlowingOrbProps {
  size?: number;
  speaking?: boolean;
}

export const GlowingOrb: React.FC<GlowingOrbProps> = ({
  size = 42,
  speaking = false,
}) => {
  return (
    <img
      src="/synara-logo.jpg"
      alt="Synara"
      className={`synara-logo ${speaking ? 'speaking' : ''}`}
      style={{ width: size, height: size }}
    />
  );
};
