import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const VantaNet = () => {
    const vantaRef = useRef<HTMLDivElement>(null);
    const [vantaEffect, setVantaEffect] = useState<any>(null);

    // Initialization Effect
    useEffect(() => {
        (window as any).THREE = THREE;

        const initVanta = () => {
            // @ts-ignore
            if (window.VANTA && window.VANTA.NET && vantaRef.current && !vantaEffect) {
                try {
                    const effect = (window as any).VANTA.NET({
                        el: vantaRef.current,
                        THREE: THREE,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        scale: 1.00,
                        scaleMobile: 1.00,
                        color: 0x22d3ee,
                        backgroundColor: 0x000000, // Absolute Black
                        points: 12.00,
                        maxDistance: 24.00,
                        spacing: 20.00,
                        showDots: true
                    });
                    setVantaEffect(effect);
                } catch (err) {
                    console.error("Vanta initialization failed:", err);
                }
                return;
            }

            const scriptID = 'vanta-net-script';
            if (!document.getElementById(scriptID)) {
                const script = document.createElement('script');
                script.id = scriptID;
                script.src = 'https://cdn.jsdelivr.net/gh/tengbao/vanta/dist/vanta.net.min.js';
                script.onload = () => initVanta();
                document.head.appendChild(script);
            } else {
                const timer = setTimeout(initVanta, 100);
                return () => clearTimeout(timer);
            }
        };

        initVanta();

        return () => {
            if (vantaEffect) vantaEffect.destroy();
        };
    }, []);

    return (
        <div ref={vantaRef} className="absolute inset-0 w-full h-full min-h-screen bg-black">
            <div className="absolute inset-0 pointer-events-none z-[5] bg-black/60"></div>
        </div>
    );
};

export default VantaNet;
