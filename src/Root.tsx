// src/Root.tsx
import React from 'react';
import { Composition } from 'remotion';
import { Film } from './Film';
import { FPS, W, H, TOTAL } from './config';
export const Root: React.FC = () => (
  <Composition id="Film" component={Film} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />
);