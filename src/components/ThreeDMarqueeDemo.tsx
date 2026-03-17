"use client";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";

export function ThreeDMarqueeDemo() {
    const cartoonImages = [
        "/images/anim_1.png",
        "/images/anim_2.png",
        "/images/anim_3.png",
        "/images/anim_4.png",
        "/images/anim_5.png"
    ];

    // Duplicate the images to ensure we have enough to fill all 4 columns nicely
    const images = [...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages, ...cartoonImages];
    const images1 = [
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
        "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*J7vyY3EjY46AlduMvr9FbQ.png",
    ];
    return (
        <div
            className="mx-auto my-10 max-w-7xl rounded-3xl bg-gray-950/5 p-2 ring-1 ring-neutral-700/10 dark:bg-neutral-800">
            <ThreeDMarquee images={images} />
        </div>
    );
}
