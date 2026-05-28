"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

export default function PaddlePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans overflow-hidden">
        {/* Navigation / Header */}
        <div className="absolute top-8 left-0 w-full flex justify-between px-8 text-white/80 z-50 pointer-events-none">
            <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-widest text-white">KYRO</span>
                <span className="text-[#f40076] font-black text-xl italic">CR01</span>
            </div>
            <div className="text-xs tracking-[0.2em] uppercase text-white/50 pt-2 hidden sm:block">
                Exact Engineered Performance
            </div>
        </div>

        {/* Viewer Section */}
        <div className="w-full h-screen flex flex-col items-center justify-center relative">
            
            {/* Dark Studio Background Lighting */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[800px] h-[800px] bg-white rounded-full mix-blend-overlay filter blur-[200px] opacity-5"></div>
                <div className="absolute w-[600px] h-[600px] bg-[#4ade80] rounded-full mix-blend-screen filter blur-[200px] opacity-5 translate-x-32 -translate-y-32"></div>
                <div className="absolute w-[600px] h-[600px] bg-[#f40076] rounded-full mix-blend-screen filter blur-[200px] opacity-5 -translate-x-32 translate-y-32"></div>
            </div>

            <ProductViewer />
            
        </div>
    </div>
  );
}

const ProductViewer = () => {
    // We use a continuous drag value mapped to rotation
    const dragX = useMotionValue(0);
    // 1 pixel drag = 0.8 degrees rotation
    const rotateY = useTransform(dragX, (x) => x * 0.8);
    // Smooth the rotation with a spring
    const smoothRotateY = useSpring(rotateY, { damping: 20, stiffness: 100 });
    
    const [isHovered, setIsHovered] = useState(false);

    // Initial spin animation
    useEffect(() => {
        // Spin it 360 degrees when it loads
        dragX.set(450);
    }, [dragX]);

    return (
        <div 
            className="relative flex flex-col items-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative w-[300px] md:w-[400px] aspect-[1/2] flex items-center justify-center cursor-grab active:cursor-grabbing group perspective-[1500px]">
                
                {/* Drag capture area */}
                <motion.div
                    drag="x"
                    dragElastic={0}
                    style={{ x: 0 }} // Keep invisible drag element in place
                    onDrag={(e, info) => {
                        // Incrementally add to the rotation value
                        dragX.set(dragX.get() + info.delta.x);
                    }}
                    className="absolute inset-0 z-50"
                />

                {/* Voxel 3D Object */}
                <motion.div 
                    className="w-[190px] h-[417px] relative pointer-events-none"
                    style={{ 
                        rotateY: smoothRotateY,
                        transformStyle: "preserve-3d" 
                    }}
                >
                    {/* Render 16 layers to create the true 16mm thickness */}
                    {Array.from({ length: 16 }).map((_, i) => (
                        <PaddleSVG key={i} layerIndex={i} totalLayers={16} />
                    ))}
                </motion.div>
            </div>

            {/* Instruction / UI */}
            <div className={`mt-8 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-40'}`}>
                <div className="flex items-center gap-4 text-xs tracking-[0.3em] uppercase text-white/50">
                    <div className="w-8 md:w-12 h-[1px] bg-gradient-to-r from-transparent to-white/30" />
                    <span>Drag to Rotate 360°</span>
                    <div className="w-8 md:w-12 h-[1px] bg-gradient-to-l from-transparent to-white/30" />
                </div>
            </div>
        </div>
    );
};

// Exact SVG Replica of the Kyro CR01
const PaddleSVG = ({ layerIndex, totalLayers }: { layerIndex: number, totalLayers: number }) => {
    const isFront = layerIndex === totalLayers - 1;
    const isBack = layerIndex === 0;
    const isCore = !isFront && !isBack;
    
    // Z translation centers the paddle around 0
    const zTranslate = layerIndex - (totalLayers / 2);

    // Precise SVG path mapping the exact shape
    const paddlePath = "M 79 281 C 40 270, 10 230, 5 180 L 0 100 C 0 40, 30 10, 60 5 L 130 5 C 160 10, 190 40, 190 100 L 185 180 C 180 230, 150 270, 111 281 L 111 400 L 115 407 C 115 417, 105 417, 95 417 C 85 417, 75 417, 75 407 L 79 400 Z";

    return (
        <svg 
            width="100%" 
            height="100%" 
            viewBox="0 0 190 417" 
            className="absolute inset-0 drop-shadow-2xl" 
            style={{ 
                transform: `translateZ(${zTranslate}px)`, 
                backfaceVisibility: isCore ? "visible" : "hidden" 
            }}
        >
            <defs>
                {/* Photorealistic Carbon Fiber Texture */}
                <pattern id="carbon" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <rect width="6" height="6" fill="#18181b" />
                    <line x1="0" y1="0" x2="0" y2="6" stroke="#27272a" strokeWidth="3" />
                    <line x1="3" y1="0" x2="3" y2="6" stroke="#09090b" strokeWidth="1" />
                </pattern>
                
                {/* Grip Tape Perforations */}
                <pattern id="grip-dots" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
                    <circle cx="2" cy="2" r="0.6" fill="#333" />
                    <circle cx="5" cy="5" r="0.6" fill="#333" />
                </pattern>

                {/* Studio Light Glare */}
                <linearGradient id="glare" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="white" stopOpacity="0.25" />
                    <stop offset="20%" stopColor="white" stopOpacity="0" />
                </linearGradient>
            </defs>
            
            {/* --- CORE LAYERS (Forms the 16mm thick edge guard and honeycomb core) --- */}
            {isCore && (
                <g>
                    {/* Outer Green Edge Guard */}
                    <path d={paddlePath} fill="#4ade80" />
                    {/* Inner Black Core */}
                    <path d={paddlePath} fill="#0a0a0a" transform="scale(0.96) translate(3.8, 8)" />
                    {/* Solid Handle Core */}
                    <rect x="79" y="281" width="32" height="136" fill="#e5e7eb" />
                </g>
            )}

            {/* --- FRONT & BACK FACES --- */}
            {(isFront || isBack) && (
                <g transform={isBack ? "scale(-1, 1) translate(-190, 0)" : ""}>
                    
                    {/* Carbon Face with Green Edge Guard Trim */}
                    <path d={paddlePath} fill="url(#carbon)" stroke="#4ade80" strokeWidth="4" />
                    
                    {/* Background Pink Angular Lines & Accents */}
                    <g opacity="0.9">
                        <line x1="-10" y1="180" x2="210" y2="70" stroke="#f40076" strokeWidth="1.5" />
                        <line x1="-5" y1="195" x2="210" y2="85" stroke="#f40076" strokeWidth="4" />
                        <line x1="10" y1="215" x2="210" y2="115" stroke="#f40076" strokeWidth="1" />
                        
                        {/* Right Bottom Corner Chevron Accents */}
                        <path d="M 140,215 L 180,175 L 180,155 L 140,195 Z" fill="#f40076" opacity="0.1" />
                        <path d="M 145,210 L 180,175" fill="none" stroke="#f40076" strokeWidth="2" />
                        <path d="M 135,210 L 175,170" fill="none" stroke="#f40076" strokeWidth="0.5" />
                    </g>

                    {/* The BIG K LOGO */}
                    <g transform="translate(15, -10)">
                        {/* Solid Pink Stem (Left Side) */}
                        <polygon points="45,220 75,75 95,75 65,220" fill="#f40076" />
                        
                        {/* White Outlines (Right Side Arms) */}
                        <path d="M 90,135 L 160,75 L 180,75 L 105,145 L 160,220 L 135,220 L 85,150" fill="none" stroke="white" strokeWidth="3" strokeLinejoin="round" />
                        
                        {/* Inner Pink Lines (Right Side Arms) */}
                        <path d="M 95,135 L 155,80" fill="none" stroke="#f40076" strokeWidth="2" strokeLinecap="round" />
                        <path d="M 105,145 L 150,210" fill="none" stroke="#f40076" strokeWidth="2" strokeLinecap="round" />
                    </g>
                    
                    {/* Top Right "KYRO" Text */}
                    <text x="125" y="45" fill="#f40076" fontSize="11" fontStyle="italic" fontWeight="bold" letterSpacing="2" transform="rotate(-15, 125, 45)">KYRO</text>
                    
                    {/* Right Edge "KYRO" Text (Green) */}
                    <text x="160" y="180" fill="#4ade80" fontSize="10" fontWeight="bold" letterSpacing="4" transform="rotate(-65, 160, 180)">KYRO</text>

                    {/* Bottom Left Small Brand Cluster */}
                    <g transform="translate(50, 220)">
                        <text x="0" y="0" fill="#f40076" fontSize="26" fontStyle="italic" fontWeight="900" style={{fontFamily: "Arial, sans-serif"}}>K</text>
                        <text x="-2" y="14" fill="#f40076" fontSize="8" fontWeight="900" letterSpacing="1">KYRO</text>
                        <text x="2" y="26" fill="#f40076" fontSize="7" fontWeight="bold" letterSpacing="1" opacity="0.9">CR01</text>
                    </g>

                    {/* Light Glare for Photorealism */}
                    <path d={paddlePath} fill="url(#glare)" />

                    {/* --- HANDLE & THROAT --- */}
                    {/* Rubber Collar Ring */}
                    <rect x="77" y="281" width="36" height="14" fill="#0a0a0a" rx="2" />
                    <rect x="77" y="281" width="36" height="2" fill="#333" /> {/* Highlight */}
                    <text x="95" y="291" fill="white" fontSize="6" fontWeight="bold" textAnchor="middle" letterSpacing="2">KYRO</text>
                    
                    {/* Handle Base & Tape */}
                    <rect x="79" y="295" width="32" height="105" fill="#f1f5f9" />
                    <rect x="79" y="295" width="32" height="105" fill="url(#grip-dots)" opacity="0.6" />
                    
                    {/* Spiral Grip Tape Lines */}
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                        <path 
                            key={i} 
                            d={`M 79 ${295 + i * 14} Q 95 ${303 + i * 14} 111 ${290 + i * 14}`} 
                            stroke="#cbd5e1" 
                            fill="none" 
                            strokeWidth="2" 
                        />
                    ))}
                    
                    {/* Handle Shadow for Depth */}
                    <rect x="105" y="295" width="6" height="105" fill="black" opacity="0.1" />
                    <rect x="79" y="295" width="4" height="105" fill="white" opacity="0.5" />

                    {/* End Cap */}
                    <path d="M 79 400 L 111 400 L 115 407 C 115 417, 105 417, 95 417 C 85 417, 75 417, 75 407 L 79 400 Z" fill="#0a0a0a" />
                    <path d="M 79 400 L 111 400 L 115 407 C 115 412, 105 412, 95 412 C 85 412, 75 412, 75 407 Z" fill="#222" /> {/* End cap highlight */}
                </g>
            )}
        </svg>
    );
};
