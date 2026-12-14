"use client";

import {
  domAnimation,
  LazyMotion,
  m,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";

/**
 * The webinar pages' gentle fade-in. Each one brings the animation with it,
 * so the website's layout needs no provider (without one, framer-motion's
 * light version would leave these pages invisible).
 */
function MovingDiv(props: HTMLMotionProps<"div">) {
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div {...props} />
    </LazyMotion>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <MovingDiv
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduce ? 0.2 : 0.5, delay, ease: EASE }}
    >
      {children}
    </MovingDiv>
  );
}

export function SlideUp({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <MovingDiv
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduce ? 0.2 : 0.55, delay, ease: EASE }}
    >
      {children}
    </MovingDiv>
  );
}
