import React, { useRef, useEffect } from 'react';

// Define shaders for the holographic effect
const vertexShader = `
  uniform sampler2D uAudioTexture;
  uniform float uIntensity;
  uniform float uGlitchAmount;
  varying float vDisplacement;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    // Normalize displacement to a 0.0-1.0 range
    float displacement = texture2D(uAudioTexture, uv).r / 255.0;
    pos.y += displacement * uIntensity;

    // Glitch effect: horizontal shear based on vertical position
    pos.x += sin(pos.y * 20.0 + vUv.x * 10.0) * uGlitchAmount;

    vDisplacement = displacement;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform vec3 uColor;
  varying float vDisplacement;
  varying vec2 vUv;

  void main() {
    float grid = max(
      step(0.98, sin(vUv.x * 300.0)),
      step(0.98, sin(vUv.y * 300.0))
    );
    
    float edgeFade = smoothstep(0.0, 0.1, vUv.x) * (1.0 - smoothstep(0.9, 1.0, vUv.x)) *
                     smoothstep(0.0, 0.1, vUv.y) * (1.0 - smoothstep(0.9, 1.0, vUv.y));

    float opacity = (vDisplacement * 0.8 + 0.1 + grid * 0.1) * edgeFade;

    gl_FragColor = vec4(uColor, opacity);
  }
`;

interface VisualizerProps {
    analyserNode: AnalyserNode | null;
    status: 'idle' | 'listening' | 'speaking' | 'thinking' | 'connecting' | 'disconnecting' | 'error' | 'booting';
    theme: string;
}

const Visualizer: React.FC<VisualizerProps> = ({ analyserNode, status, theme }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const stateRef = useRef({
        renderer: null as any, // THREE.WebGLRenderer
        scene: null as any, // THREE.Scene
        camera: null as any, // THREE.PerspectiveCamera
        plane: null as any, // THREE.Mesh
        audioTexture: null as any, // THREE.DataTexture
        dataArray: null as Uint8Array | null,
        requestID: null as number | null,
        lastVolume: 0,
    }).current;

    // Initialize Three.js scene
    useEffect(() => {
        const THREE = window.THREE;
        if (!THREE) {
            console.error("Three.js not loaded");
            return;
        }

        const mount = mountRef.current;
        if (!mount) return;

        // Scene, Camera, Renderer
        stateRef.scene = new THREE.Scene();
        stateRef.camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        stateRef.camera.position.set(0, 5, 15);
        stateRef.camera.lookAt(0, 0, 0);

        stateRef.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        stateRef.renderer.setSize(mount.clientWidth, mount.clientHeight);
        stateRef.renderer.setPixelRatio(window.devicePixelRatio);
        mount.appendChild(stateRef.renderer.domElement);

        // Audio Data Texture
        const data = new Uint8Array(128);
        stateRef.audioTexture = new THREE.DataTexture(data, 128, 1, THREE.RedFormat, THREE.UnsignedByteType);
        stateRef.audioTexture.needsUpdate = true;

        // Plane Geometry & Material
        const geometry = new THREE.PlaneGeometry(30, 30, 127, 127);
        const material = new THREE.ShaderMaterial({
            uniforms: {
                uAudioTexture: { value: stateRef.audioTexture },
                uIntensity: { value: 10.0 },
                uColor: { value: new THREE.Color(0x22d3ee) },
                uGlitchAmount: { value: 0.0 },
            },
            vertexShader,
            fragmentShader,
            wireframe: false,
            transparent: true,
        });

        stateRef.plane = new THREE.Mesh(geometry, material);
        stateRef.plane.rotation.x = -Math.PI / 2.5;
        stateRef.scene.add(stateRef.plane);

        // Resize handler
        const handleResize = () => {
            if (mount && stateRef.camera && stateRef.renderer) {
                stateRef.camera.aspect = mount.clientWidth / mount.clientHeight;
                stateRef.camera.updateProjectionMatrix();
                stateRef.renderer.setSize(mount.clientWidth, mount.clientHeight);
            }
        };
        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            if (stateRef.requestID) cancelAnimationFrame(stateRef.requestID);
            
            if (geometry) geometry.dispose();
            if (material) material.dispose();
            if (stateRef.audioTexture) stateRef.audioTexture.dispose();
            
            if (mount && stateRef.renderer) {
                mount.removeChild(stateRef.renderer.domElement);
            }
        };
    }, [stateRef]);

    // Animation loop
    useEffect(() => {
        const THREE = window.THREE;
        if (!THREE) return;

        const themeColors: Record<string, { listening: number, speaking: number, thinking: number, idle: number }> = {
            dark: { listening: 0x22d3ee, speaking: 0xf43f5e, thinking: 0x67e8f9, idle: 0x64748b },
            light: { listening: 0x0891b2, speaking: 0xe50914, thinking: 0x38bdf8, idle: 0x94a3b8 },
            cyberpunk: { listening: 0x00f0ff, speaking: 0xff00c1, thinking: 0x38bdf8, idle: 0xa49fc8 },
        };
        
        const currentThemeColors = themeColors[theme] || themeColors.dark;

        const statusConfigs = {
            booting: { color: 0xfacc15, intensity: 5.0, speed: 0.002 },
            connecting: { color: 0xfacc15, intensity: 6.0, speed: 0.005 },
            listening: { color: currentThemeColors.listening, intensity: 10.0, speed: 0 },
            thinking: { color: currentThemeColors.thinking, intensity: 12.0, speed: 0.008 },
            speaking: { color: currentThemeColors.speaking, intensity: 15.0, speed: 0 },
            idle: { color: currentThemeColors.idle, intensity: 2.0, speed: 0.001 },
            error: { color: 0xef4444, intensity: 8.0, speed: 0.05 },
            disconnecting: { color: currentThemeColors.idle, intensity: 3.0, speed: 0.0005 },
        };
        const config = statusConfigs[status] || statusConfigs.idle;

        const animate = (time: number) => {
            stateRef.requestID = requestAnimationFrame(animate);

            // Smooth camera animation
            const targetZ = status === 'speaking' ? 13 : (status === 'idle' || status === 'disconnecting' ? 17 : 15);
            if (stateRef.camera) {
                stateRef.camera.position.z += (targetZ - stateRef.camera.position.z) * 0.05;
                stateRef.camera.lookAt(0, 0, 0);
            }

            let avgVolume = 0;
            if (analyserNode) {
                const bufferLength = analyserNode.frequencyBinCount;
                if (!stateRef.dataArray || stateRef.dataArray.length !== bufferLength) {
                    stateRef.dataArray = new Uint8Array(bufferLength);
                }
                analyserNode.getByteFrequencyData(stateRef.dataArray);
                avgVolume = stateRef.dataArray.reduce((sum, value) => sum + value, 0) / bufferLength;

                const textureData = stateRef.audioTexture.image.data;
                const step = Math.max(1, Math.floor(bufferLength / 128));
                for(let i = 0; i < 128; i++) {
                    textureData[i] = stateRef.dataArray[i * step] || 0;
                }
                stateRef.audioTexture.needsUpdate = true;
            }

            const plane = stateRef.plane;
            if (plane) {
                const material = plane.material;
                
                // Reset per-frame state
                material.uniforms.uGlitchAmount.value = 0;
                plane.position.y = 0;
                plane.rotation.z = 0;

                // Apply status-specific animations
                switch(status) {
                    case 'speaking':
                        const dynamicIntensity = config.intensity + (avgVolume / 255) * 25;
                        material.uniforms.uIntensity.value = stateRef.lastVolume + (dynamicIntensity - stateRef.lastVolume) * 0.2;
                        stateRef.lastVolume = material.uniforms.uIntensity.value;
                        break;
                    case 'listening':
                        material.uniforms.uIntensity.value = config.intensity;
                        plane.position.y = Math.sin(time * 0.0005) * 0.2; // Gentle "breathing"
                        break;
                    case 'thinking':
                        const pulse1 = Math.sin(time * config.speed * 2.5);
                        const pulse2 = Math.sin(time * config.speed * 0.75);
                        material.uniforms.uIntensity.value = config.intensity + (pulse1 * pulse2) * (config.intensity / 4);
                        break;
                    case 'booting':
                        material.uniforms.uIntensity.value = config.intensity * (Math.min(time, 1500) / 1500); // Ramp up
                        break;
                    case 'error':
                        material.uniforms.uIntensity.value = config.intensity + Math.sin(time * 0.05) * 4;
                        if (Math.random() > 0.92) { // Glitch effect
                            material.uniforms.uGlitchAmount.value = (Math.random() - 0.5) * 2;
                        }
                        break;
                    default: // idle, connecting, disconnecting
                        material.uniforms.uIntensity.value = config.intensity + Math.sin(time * config.speed) * (config.intensity / 5);
                        break;
                }
                material.uniforms.uColor.value.set(config.color);
            }
            
            if (stateRef.renderer && stateRef.scene && stateRef.camera) {
                stateRef.renderer.render(stateRef.scene, stateRef.camera);
            }
        };

        if (stateRef.requestID) cancelAnimationFrame(stateRef.requestID);
        stateRef.requestID = requestAnimationFrame(animate);

        return () => {
            if (stateRef.requestID) cancelAnimationFrame(stateRef.requestID);
        };
    }, [analyserNode, status, theme, stateRef]);

    return <div ref={mountRef} className="absolute inset-0 w-full h-full z-0" />;
};

export default React.memo(Visualizer);