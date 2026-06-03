"use client";

import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { forwardRef } from "react";

type HuymlLottieProps = {
  animationData: object;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
  onComplete?: () => void;
};

export const HuymlLottie = forwardRef<LottieRefCurrentProps, HuymlLottieProps>(
  function HuymlLottie(
    { animationData, loop = false, autoplay = false, className, onComplete },
    ref,
  ) {
    return (
      <Lottie
        lottieRef={ref as never}
        animationData={animationData}
        loop={loop}
        autoplay={autoplay}
        className={className}
        onComplete={onComplete}
        rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
      />
    );
  },
);
