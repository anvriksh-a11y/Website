import React, { useEffect, useRef } from 'react';

interface GTMDemoVideoProps {
  ariaLabel?: string;
}

/**
 * Shared zero-latency autoplay video player for the Genquantaa GTM OS workspace demo.
 */
const GTMDemoVideo: React.FC<GTMDemoVideoProps> = ({
  ariaLabel = 'ANVRiksh Genquantaa GTM OS Product Demo',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.muted = true;
      videoEl.play().catch(() => {});
    }
  }, []);

  return (
    <video
      ref={videoRef}
      className="w-full h-full block object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/gtm_demo_poster.webp"
      aria-label={ariaLabel}
    >
      <source src="/GTM_OS_Product_Demo_web.mp4" type="video/mp4" />
      <source src="/GTM_OS_Product_Demo.mp4" type="video/mp4" />
    </video>
  );
};

export default GTMDemoVideo;
