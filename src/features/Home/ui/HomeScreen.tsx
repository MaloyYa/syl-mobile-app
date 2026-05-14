import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <Text>Hello From Home</Text>
            <Link
                href="/catalog"
                style={styles.link}>
                Go to Catalog
            </Link>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
    },
    link: {
        fontSize: 20,
        textDecorationLine: 'underline',
        color: 'lightblue',
    },
});
