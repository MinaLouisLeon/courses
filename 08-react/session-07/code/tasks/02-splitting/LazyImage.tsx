// Task 02, part 2: an image that only starts loading when it's about to scroll into view.
//  - useInView(): give the returned ref to an element; `inView` turns true the first time an IntersectionObserver
//    (with the given rootMargin) reports it intersecting. Then disconnect the observer. Disconnect on unmount too.
//  - LazyImage: until in view, render <div className="placeholder" ref={ref} aria-hidden="true" />;
//    then <img src alt width height loading="lazy" decoding="async" />.
import { useRef, useState } from "react";

export function useInView<T extends Element>(rootMargin = "200px") {
  const ref = useRef<T>(null);
  const [inView] = useState(false); // TODO
  void rootMargin;
  return [ref, inView] as const;
}

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export function LazyImage({ src, alt, width, height }: Props) {
  const [ref] = useInView<HTMLDivElement>();
  void src; void alt; void width; void height; // TODO
  return <div className="placeholder" ref={ref} aria-hidden="true" />;
}
