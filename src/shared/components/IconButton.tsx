import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, PressableProps, Text } from 'react-native';

type IconButtonProps = PressableProps & {
    name: keyof typeof Ionicons.glyphMap;
    label?: string;
    size: number;
    color: string;
};
export const IconButton = (props: IconButtonProps) => {
    const { name, size, color, ...other } = props;
    return (
        <Pressable {...other}>
            <Ionicons
                name={name}
                size={size}
                color={color}
            />
            {props?.label && <Text>{props.label}</Text>}
        </Pressable>
    );
};
