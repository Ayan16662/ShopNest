import { useEffect, useRef } from 'react';

export const useInfiniteScroll = (callback, hasMore) => {
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && hasMore) callback(); },
      { threshold: 0.1 }
    );
    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [callback, hasMore]);

  return observerRef;
};
