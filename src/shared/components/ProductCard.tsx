import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../styles/colors';

import { TProduct } from '../types/product';
import { IconButton } from './IconButton';

type TProductProps = {
    product: TProduct;
};
export const ProductCard = ({ product }: TProductProps) => {
    return (
        <Link
            href={`/catalog/${product.id}`}
            style={styles.mainContainer}>
            <Image
                source={{ uri: product.logo }}
                resizeMode="cover"
                style={styles.image}
            />
            <View style={styles.infoContainer}>
                <Text style={styles.text}>{product.title}</Text>
                <View style={styles.gradeContainer}>
                    <Ionicons
                        name="star-sharp"
                        color={COLORS.blue}
                        size={18}
                    />
                    <Text style={styles.text}>{product.avg_grade}</Text>
                </View>
                <View style={styles.footerContainer}>
                    <Text style={[styles.text, styles.priceText]}>{product.price} Р</Text>
                    <IconButton
                        name="heart-outline"
                        color="lightgreen"
                        size={28}
                        onPress={() => alert(product.id)}
                    />
                </View>
            </View>
        </Link>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        padding: 5,
        width: '50%',
        backgroundColor: '#ffffff',
        borderRadius: 12,
        flex: 1,
    },
    text: {
        color: 'black',
        fontWeight: 500,
        textAlign: 'center',
        fontSize: 14,
    },
    priceText: {
        fontSize: 18,
        fontWeight: 700,
    },
    gradeContainer: {
        flexDirection: 'row',
        gap: 5,
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 90,
        borderRadius: 8,
    },
    infoContainer: {
        gap: 5,
        width: '100%',
        alignItems: 'flex-start',
    },
    footerContainer: {
        width: '100%',
        padding: '2%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 15,
    },
});
