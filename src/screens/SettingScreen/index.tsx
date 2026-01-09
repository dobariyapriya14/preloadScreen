import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "../../navigation/AppNavigation";
import { styles } from "./styles";

console.log('SettingScreen Outside');
const SettingScreen = () => {
    console.log('SettingScreen Inside');
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <View style={styles.container}>
            <Text>SettingScreen</Text>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('HomeScreen')}>
                <Text style={{ color: 'white' }}>Go to HomeScreen</Text>
            </TouchableOpacity>
        </View>
    );
};


export default SettingScreen;