import { apiClient } from '@/core/api/apiClient';
import { TProduct } from '@/shared/types/product';
import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

export default function CatalogItem() {
    const params = useLocalSearchParams();
    const id = params.id as string | undefined;

    const [product, setProduct] = useState<TProduct | undefined>(undefined);

    const [isLoading, setLoading] = useState<boolean>(false);

    const fetchData = useCallback(async () => {
        setLoading(true);
        const data = await apiClient.get<TProduct, any, {}>(`/products/${id}`);

        console.log(data);
        setProduct(data);
        setLoading(false);
    }, [id]);
    useEffect(() => {
        fetchData();
    }, []);
    return (
        <View style={styles.screenContainer}>
            {isLoading ? (
                <ActivityIndicator
                    size={'large'}
                    color="#007AFF"
                />
            ) : product !== undefined ? (
                <View style={styles.productContainer}>
                    <Image
                        source={{ uri: product.logo }}
                        style={styles.productImage}
                        resizeMode="cover"
                    />
                    <View style={styles.productInfoContainer}>
                        <Text>{product.title}</Text>
                        <Text>{product.price} Р</Text>
                        <Text>{product.avg_grade}</Text>
                        <Text>{product.category}</Text>
                        <Text>{product.category}</Text>
                    </View>
                </View>
            ) : (
                <Text>Product is not fined</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        padding: 10,
    },
    productContainer: {
        flex: 1,

        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        rowGap: 20,
    },
    productImage: {
        width: '100%',
        height: 240,
    },
    productInfoContainer: {
        width: '80%',
        gap: 8,
        alignItems: 'flex-start',
    },
});
