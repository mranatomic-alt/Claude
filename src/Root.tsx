import React from 'react';
import { Composition } from 'remotion';
import { PromoVideo } from './PromoVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AcademicMathsPromo"
        component={PromoVideo}
        durationInFrames={360} // 15 segundos
        fps={24}
        width={1080}
        height={1920} // Formato vertical 9:16
      />
    </>
  );
};
