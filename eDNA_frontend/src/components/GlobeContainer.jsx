import { useState, useRef, useEffect } from "react";
import Globe from "react-globe.gl";
import UploadCard from "./UploadCard";

export default function GlobeContainer() {
  const globeEl = useRef();

  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.3;
    }
  }, []);

  return (
    <section className="relative w-full h-screen">
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundColor="rgba(0,0,0,0)"
        width={window.innerWidth}
        height={window.innerHeight}
        enablePointerInteraction={true}
      />
      
      {/* Upload card floating over globe */}
      <UploadCard className="absolute top-1/2 right-10 transform -translate-y-1/2" />
    </section>
  );
}
