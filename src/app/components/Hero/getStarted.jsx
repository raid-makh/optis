import React, { useRef, useEffect} from 'react';

const ImageSequenceAnimation = () => {
  const imageRef = useRef(null);
  const totalFrames = 30;
  const frameRate = 24;
  const frameDuration = 1000 / frameRate;

  let currentFrame = 1;
  let animationFrameId = null;
  let reverseFrameId = null;

  const imageCache = {};

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `./Sequence/${String(i).padStart(4, '0')}.png`;
      imageCache[i] = img;
    }
  




  const playForward = () => {

    cancelAnimationFrame(reverseFrameId);


    const animateForward = () => {
      if (currentFrame < totalFrames) {
        currentFrame++;
        imageRef.current.style.backgroundImage = `url(${imageCache[currentFrame].src})`;
        animationFrameId = requestAnimationFrame(animateForward);
      }
    };
    animateForward();
  };

  const playBackward = () => {

    cancelAnimationFrame(animationFrameId);


    const animateBackward = () => {
      if (currentFrame > 1) {
        currentFrame--;
        imageRef.current.style.backgroundImage = `url(${imageCache[currentFrame].src})`;
        reverseFrameId = requestAnimationFrame(animateBackward);
      }
    };
    animateBackward();
  };

  const stopAnimation = () => {

    cancelAnimationFrame(animationFrameId);
    cancelAnimationFrame(reverseFrameId);
  };


  

  return (
    <div
      onMouseEnter={playForward}
      onMouseLeave={playBackward}
      onMouseOut={stopAnimation}
      style={{
        width: '100%',
        height: '100%',
        backgroundSize: 'cover',
        backgroundImage: `url(${imageCache[currentFrame].src})`,
      }}
      ref={imageRef}
    ></div>
  );
};

export default ImageSequenceAnimation;
