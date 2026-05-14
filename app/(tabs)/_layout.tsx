import { COLORS } from '@/shared/styles/colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: COLORS.blue,
                headerStyle: {
                    backgroundColor: 'black',
                },
                headerShadowVisible: false,
                headerShown: false,
                headerTintColor: '#fff',
                tabBarStyle: {
                    backgroundColor: 'white',
                },
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? 'home' : 'home-outline'}
                            color={color}
                            size={24}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="catalog"
                options={{
                    title: 'Catalog',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? 'cart' : 'cart-outline'}
                            color={color}
                            size={24}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}
