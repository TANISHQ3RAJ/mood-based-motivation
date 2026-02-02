import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import { Share2, Loader2, Check } from 'lucide-react';
import { Button } from './ui/Button';

interface ShareButtonProps {
    targetRef: React.RefObject<HTMLDivElement>;
    quoteText: string;
}

export const ShareButton: React.FC<ShareButtonProps> = ({ targetRef, quoteText }) => {
    const [isSharing, setIsSharing] = useState(false);
    const [shared, setShared] = useState(false);

    const handleShare = async () => {
        if (!targetRef.current) return;

        setIsSharing(true);
        try {
            const canvas = await html2canvas(targetRef.current, {
                backgroundColor: null, // Transparent background if possible, or force a color
                scale: 2, // Reting quality
                logging: false,
                useCORS: true, // For cross-origin images if any
            });

            const image = canvas.toDataURL("image/png");
            const link = document.createElement("a");
            link.href = image;
            link.download = `daily-motivation-${quoteText.slice(0, 20).replace(/\s+/g, '-')}.png`;
            link.click();

            setShared(true);
            setTimeout(() => setShared(false), 2000);
        } catch (error) {
            console.error("Sharing failed:", error);
        } finally {
            setIsSharing(false);
        }
    };

    return (
        <Button
            onClick={handleShare}
            variant="secondary"
            className="w-full sm:w-auto transition-all duration-300"
            disabled={isSharing}
        >
            {isSharing ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : shared ? (
                <Check className="w-4 h-4 mr-2 text-green-500" />
            ) : (
                <Share2 className="w-4 h-4 mr-2" />
            )}
            {isSharing ? 'Generating...' : shared ? 'Downloaded!' : 'Share Quote'}
        </Button>
    );
};
