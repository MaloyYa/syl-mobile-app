import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/shared/components/ProductCard';
import { TProduct } from '@/shared/types/product';

export default function CatalogScreen() {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [products, setProducts] = useState<Array<TProduct>>([]);

    const fetchProduct = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('https://api.fixvolvv.ru/api/v1/products/?price_max=20000&page=1&limit=50');
            const data = (await response.json()) as TProduct[];
            console.log('Response data:', JSON.stringify(data, null, 2));

            setProducts(data);
        } catch (err) {
            // Логируем ошибку и показываем дружелюбное сообщение
            // eslint-disable-next-line no-console
            console.error('Fetch products error:', err);
            // @ts-ignore
            alert(err?.message ?? 'Ошибка загрузки товаров. Проверьте соединение.');
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        fetchProduct();
    }, []);
    return (
        <SafeAreaView style={styles.container}>
            {isLoading ? (
                <ActivityIndicator
                    size="large"
                    color="#007AFF"
                    style={styles.activityIndicator}
                />
            ) : (
                <FlatList
                    data={products}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <ProductCard product={item} />}
                    columnWrapperStyle={styles.columnWrapper}
                    style={{ flex: 1, width: '100%' }}
                    ListEmptyComponent={<Text style={styles.empty}>Товаров нет</Text>}
                    numColumns={2}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',

        justifyContent: 'center',
        alignItems: 'center',
    },
    columnWrapper: {
        paddingHorizontal: 5,
        gap: 12,
        marginBottom: 12,
    },
    activityIndicator: {
        alignContent: 'center',
    },
    empty: {
        fontSize: 20,
        textAlign: 'center',
    },
});
