// src/navigation/useScreenPreloader.ts
import { useRef } from 'react';
import { preloadMap } from './preloadsMap';

export const useScreenPreloader = () => {
    const preloaded = useRef(new Set<string>());

    return (routeName?: string) => {
        const loader = routeName && preloadMap[routeName];
        if (!loader) return;

        if (!preloaded.current.has(routeName)) {
            preloaded.current.add(routeName);
            loader(); // 🔥 preload next screen
        }
    };
};
