// Task 02, part 2 solution.
import { useEffect, useRef, useState } from "react";

export function useInView<T extends Element>(rootMargin = "200px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [inView, rootMargin]);
  return [ref, inView] as const;
}

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export function LazyImage({ src, alt, width, height }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>();
  if (!inView) return <div className="placeholder" ref={ref} aria-hidden="true" />;
  return <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
}
