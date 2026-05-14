import { Pressable, PressableProps, Text } from 'react-native';

export const Button = (props: PressableProps & { title: string }) => {
    const { title, ...other } = props;
    return (
        <Pressable {...other}>
            <Text>{title}</Text>
        </Pressable>
    );
};
