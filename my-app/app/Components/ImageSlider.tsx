'use client'
import { useEffect, useState } from 'react';
import Image from 'next/image';

interface ImageSliderConstraints {
    images: string[],
    interval: number
}

const ImageSlider: React.FC<ImageSliderConstraints> = ({ images, interval = 1000}) => {
    const [ImageIndex, setImageIndex] = useState(1);

    useEffect(() => {
        const ImageInterval = setInterval(() => {
            setImageIndex((prevImage) => (prevImage + 1) % images.length);
        }, interval);

        return () => clearInterval(ImageInterval);

    }, [images.length, interval]);

    return (
        <div className="relative h-full w-full bg-yellow-200">
            {images.map((image, index) => (
                <Image
                    key={index}
                    src={image}
                    alt={`image ${index}`}
                    width={2000}
                    height={1000}
                    loading='eager'
                    className={`absolute h-full w-full object-cover transition-opacity duration-1000 ${index === ImageIndex ? "opacity-100" : "opacity-0"}`}
                />
            ))}
        </div>

    );
};

export default ImageSlider;