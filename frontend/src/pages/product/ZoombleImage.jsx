
import React, { useState, useRef } from "react";

const ZoomableImage = ({ src, alt }) => {
    const [isZoomed, setIsZoomed] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);

    const startPosition = useRef({ x: 0, y: 0 });
    const currentOffset = useRef({ x: 0, y: 0 });

    // Toggle Zoom
    const toggleZoom = () => {
        if (isDragging) return;

        setIsZoomed((prev) => !prev);

        setOffset({ x: 0, y: 0 });
        currentOffset.current = { x: 0, y: 0 };
    };

    // Start Dragging
    const handlePointerDown = (e) => {
        if (!isZoomed || e.button === 2) return;

        e.preventDefault();

        e.currentTarget.setPointerCapture(e.pointerId);

        startPosition.current = {
            x: e.clientX - currentOffset.current.x,
            y: e.clientY - currentOffset.current.y,
        };

        setIsDragging(true);
    };

    // Move Image
    const handlePointerMove = (e) => {
        if (!isDragging) return;

        const newOffset = {
            x: e.clientX - startPosition.current.x,
            y: e.clientY - startPosition.current.y,
        };

        currentOffset.current = newOffset;
        setOffset(newOffset);
    };

    // Stop Dragging
    const handlePointerUp = () => {
        setIsDragging(false);
    };

    // Prevent Right Click
    const handleContextMenu = (e) => {
        e.preventDefault();
    };

    if (!src) {
        return (
            <div className="w-full h-96 flex items-center justify-center bg-gray-100 rounded-lg text-gray-400">
                Image not available
            </div>
        );
    }

    return (
        <div
            className={`relative w-full h-[80vh] overflow-hidden rounded-lg bg-white ${
                isZoomed
                    ? isDragging
                        ? "cursor-grabbing"
                        : "cursor-grab"
                    : "cursor-zoom-in"
            }`}
            onClick={!isDragging ? toggleZoom : undefined}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onContextMenu={handleContextMenu}
            style={{ touchAction: isZoomed ? "none" : "pan-y" }}
        >
            <img
                src={src}
                alt={alt}
                draggable={false}
                className={`select-none pointer-events-none ${
                    isZoomed
                        ? "w-[200%] h-[200%] object-contain"
                        : "w-full h-full object-contain"
                }`}
                style={{
                    transform: `translate(${offset.x}px, ${offset.y}px)`,
                    transition: isDragging
                        ? "none"
                        : "transform 300ms ease",
                }}
            />

            {/* Zoom Instruction */}
            {!isZoomed && (
                <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-2 rounded-md">
                    Click to zoom
                </div>
            )}

            {isZoomed && (
                <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-2 rounded-md pointer-events-none">
                    Drag to move · Click to zoom out
                </div>
            )}
        </div>
    );
};

export default ZoomableImage;
