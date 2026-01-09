import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "../../navigation/AppNavigation";
import { styles } from "./styles";
import { useQuery } from "@tanstack/react-query";

const HomeScreen = () => {
    console.log('HomeScreen- Inside');
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const { isPending, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: async () => {
            const res = await fetch('https://api.github.com/repos/TanStack/query');
            if (!res.ok) {
                throw new Error('Network response was not ok');
            }
            return res.json();
        },
    });

    if (isPending) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text>Loading...</Text>
            </View>
        );
    }

    if (error instanceof Error) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>
                    An error has occurred: {error.message}
                </Text>
            </View>
        );
    }
    return (
        <View style={styles.container}>
            <Text>TanStack Query</Text>
            <View style={styles.card}>
                <Text style={styles.title}>{data.name}</Text>
                <Text style={styles.description}>{data.description}</Text>

                <View style={styles.stats}>
                    <Text>👀 {data.subscribers_count}</Text>
                    <Text>✨ {data.stargazers_count}</Text>
                    <Text>🍴 {data.forks_count}</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SettingScreen')}>
                <Text style={{ color: 'white' }}>Go to SettingScreen</Text>
            </TouchableOpacity>
        </View>
    );
};
export default HomeScreen;