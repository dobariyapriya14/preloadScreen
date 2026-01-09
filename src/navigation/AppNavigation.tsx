import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { AppRegistry } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SettingScreen from '../screens/SettingScreen';
import { useScreenPreloader } from './useScreenPreloader';

export type RootStackParamList = {
    LoginScreen: undefined;
    HomeScreen: undefined;
    SettingScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigation = () => {
    const navigationRef = useNavigationContainerRef<RootStackParamList>();
    const handleScreenChange = () => {
        const routeName = navigationRef.getCurrentRoute()?.name;
        if (routeName) {
            // @ts-ignore
            const component = AppRegistry.getRunnable(routeName)?.component;
            // @ts-ignore
            component?.preload?.();
        }
    };

    return (
        <NavigationContainer
            ref={navigationRef}
            onReady={handleScreenChange}
            onStateChange={handleScreenChange}
        >
            <Stack.Navigator initialRouteName="LoginScreen" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="LoginScreen" component={LoginScreen} />
                <Stack.Screen name="HomeScreen" component={HomeScreen} />
                <Stack.Screen name="SettingScreen" component={SettingScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigation;
