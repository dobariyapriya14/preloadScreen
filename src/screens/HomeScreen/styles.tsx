import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        padding: 10,
        backgroundColor: 'red',
        borderRadius: 15,
    },
    container: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        padding: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    description: {
        marginVertical: 8,
    },
    stats: {
        marginTop: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    error: {
        color: 'red',
    },
})