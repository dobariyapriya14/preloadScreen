
// src/navigation/preloadMap.ts
export const preloadMap: Record<string, () => Promise<any>> = {
    LoginScreen: () => import('../screens/HomeScreen'),
    HomeScreen: () => import('../screens/SettingScreen'),
};
