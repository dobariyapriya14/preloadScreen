import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "../../navigation/AppNavigation";
import { styles } from "./styles";
console.log('HomeScreen- OutSide');

const HomeScreen = () => {
    console.log('HomeScreen- Inside');
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <View style={styles.container}>
            <Text>HomeScreen</Text>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SettingScreen')}>
                <Text style={{ color: 'white' }}>Go to SettingScreen</Text>
            </TouchableOpacity>
        </View>
    );
};
export default HomeScreen;