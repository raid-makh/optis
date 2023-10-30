import React, { useRef, useEffect } from "react";
import VideoJS from "video.js";

const BgVideo = ({ videoUrl }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const player = VideoJS(videoRef.current, {
      autoplay: true,
      muted: true,
    });

    return () => {
      player.play();
    };
  }, [videoUrl]);

  return (
      <video
        ref={videoRef}
        className="bg-video"
        loop
        controls={false}
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
  );
};

export default BgVideo;
