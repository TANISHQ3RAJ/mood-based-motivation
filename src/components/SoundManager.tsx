import React, { useEffect, useRef, useState } from 'react';
import { MoodCategory } from '../types';
import { Volume2, VolumeX } from 'lucide-react';

interface SoundManagerProps {
    mood: MoodCategory | null;
}

// Map moods to sound URLs (using free sample sounds for prototype)
// Ideally these would be local assets or hosted on a CDN
const moodSounds: Record<MoodCategory, string> = {
    'Motivation': 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=uplifting-pad-texture-113847.mp3', // Uplifting
    'Productivity': 'https://cdn.pixabay.com/download/audio/2022/03/24/audio_07885d5626.mp3?filename=soft-rain-ambient-111154.mp3', // Rain/Focus
    'Self-Confidence': 'https://cdn.pixabay.com/download/audio/2021/11/24/audio_824707963d.mp3?filename=meditation-bowl-7940.mp3', // Meditation
    'Stress Relief': 'https://cdn.pixabay.com/download/audio/2022/02/07/audio_6590ae94ba.mp3?filename=forest-wind-and-birds-6881.mp3', // Nature
    'Success': 'https://cdn.pixabay.com/download/audio/2021/09/06/audio_3334685799.mp3?filename=positive-orchestral-logo-15636.mp3', // Orchestral
    'Happiness': 'https://cdn.pixabay.com/download/audio/2022/10/25/audio_5594b79140.mp3?filename=ukulele-brisa-de-verano-125016.mp3', // Happy Ukulele
};

export const SoundManager: React.FC<SoundManagerProps> = ({ mood }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        // Create audio element if it doesn't exist
        if (!audioRef.current) {
            audioRef.current = new Audio();
            audioRef.current.loop = true;
            audioRef.current.volume = 0.3; // Low background volume
        }

        const audio = audioRef.current;

        if (mood && moodSounds[mood]) {
            // If song changed
            if (audio.src !== moodSounds[mood]) {
                audio.src = moodSounds[mood];
                if (!isMuted) {
                    audio.play().catch(e => console.log("Audio play failed (user interaction needed first):", e));
                    setIsPlaying(true);
                }
            }
        } else {
            audio.pause();
            setIsPlaying(false);
        }

        return () => {
            audio.pause();
        };
    }, [mood, isMuted]);

    useEffect(() => {
        if (audioRef.current) {
            if (isMuted) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else if (mood && moodSounds[mood]) {
                audioRef.current.play().catch(e => console.log("Audio play failed:", e));
                setIsPlaying(true);
            }
        }
    }, [isMuted, mood]);

    if (!mood) return null;

    return (
        <button
            onClick={() => setIsMuted(!isMuted)}
            className="fixed bottom-4 right-4 z-50 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:shadow-xl transition-all text-pastel-primary"
            title={isMuted ? "Unmute Ambient Sound" : "Mute Ambient Sound"}
        >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} className={isPlaying ? "animate-pulse" : ""} />}
        </button>
    );
};
