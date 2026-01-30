import React from 'react';
import { motion } from 'framer-motion';

const Background = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            overflow: 'hidden',
            pointerEvents: 'none',
            background: 'var(--bg)'
        }}>
            {/* Animated Ornaments */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: [0.05, 0.1, 0.05],
                        scale: [1, 1.2, 1],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: 20 + i * 5,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        width: '300px',
                        height: '300px',
                        border: '1px solid var(--gold)',
                        opacity: 0.1,
                        borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
                        filter: 'blur(80px)',
                    }}
                />
            ))}

            {/* Floating Particles */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={`p-${i}`}
                    initial={{ y: '100vh', opacity: 0 }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, 0.5, 0],
                        x: `${(Math.random() - 0.5) * 200}px`
                    }}
                    transition={{
                        duration: 10 + Math.random() * 20,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 20
                    }}
                    style={{
                        position: 'absolute',
                        left: `${Math.random() * 100}%`,
                        width: '2px',
                        height: '2px',
                        background: 'var(--gold)',
                        borderRadius: '50%',
                        boxShadow: '0 0 10px var(--gold)'
                    }}
                />
            ))}

            {/* Radial Gradient Glows */}
            <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(2,6,23,0.4) 100%)'
            }} />
        </div>
    );
};

export default Background;
