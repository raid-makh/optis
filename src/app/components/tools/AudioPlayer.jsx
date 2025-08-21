import React, { useState, useRef, useEffect } from 'react';

const AudioPlayer = () => {
    const [audioUrl, setAudioUrl] = useState('');
    const audioRef = useRef(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Ensure that we are on the client side
        if (typeof window !== 'undefined') {
            // Play audio on component mount
            handlePlay();
        }
    }, []);

    const getAudioType = (url) => {
        // Extract file extension from the URL
        const fileExtension = url.split('.').pop().toLowerCase();

        // Map common file extensions to their corresponding MIME types
        const mimeTypes = {
            mp3: 'audio/mp3',
            ogg: 'audio/ogg',
            wav: 'audio/wav',
            // Add more as needed
        };

        // Return the corresponding MIME type or a default value
        return mimeTypes[fileExtension] || 'audio/*';
    };

    const handlePlay = () => {
        if (audioRef.current) {
            audioRef.current.load(); // Reload the audio element

            const playPromise = audioRef.current.play();

            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        // Playback started
                        // You can update UI or perform any actions here
                    })
                    .catch((err) => {
                        setError(`Error playing audio: ${err.message}`);
                    });
            }
        }
    };

    const handleStop = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            //audioRef.current.currentTime = 0;
        }
    };

    const handleReplay = () => {
        handleStop();
        handlePlay();
    };

    const handleUrlChange = (e) => {
        setAudioUrl(e.target.value);
        setError(null);
    };

    const audioType = getAudioType(audioUrl);

    return (
        <div className=" absolute font-poppins top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] flex flex-col gap-5 items-center justify-center md:w-[400px] ">
            <label className='flex flex-col justify-center items-center'>
                <span className='text-3xl text-customGreen font-bold text-border-sm-white'>
                    Audio URL:
                </span>
                <input type="text" value={audioUrl} onChange={handleUrlChange}
                    className='w-full p-1 px-2 rounded-full border-2 border-customGreen outline-none font-poppins font-light tracking-wide bg-white/50'
                />
            </label>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div className='flex gap-5'>
                <button onClick={handlePlay} disabled={!audioUrl}>
                    Play
                </button>
                <button onClick={handleStop} disabled={!audioUrl}>
                    Stop
                </button>
                <button onClick={handleReplay} disabled={!audioUrl}>
                    Replay
                </button>
            </div>
            {audioUrl && (
                <audio ref={audioRef} controls onError={() => setError('Error loading audio')}>
                    <source src={audioUrl} type={audioType} />
                    Your browser does not support the audio element.
                </audio>
            )}
        </div>
    );
};

export default AudioPlayer;
