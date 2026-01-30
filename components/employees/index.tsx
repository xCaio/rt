import { MaterialIcons } from "@expo/vector-icons";
import { Text, Pressable, PressableProps } from "react-native";
import { colors } from "../../constants/colors";
import { styles } from "./styles";

type Props = PressableProps &{
    name: string
    icon: keyof typeof MaterialIcons.glyphMap
    isSelected: boolean
}

export function Employees({name, icon, isSelected, ...rest}:Props){
    const color = isSelected?colors.orange[200] : colors.black[100]
    return(
        <Pressable style={styles.container} {...rest}>
            <MaterialIcons name={icon} size={20} color={color}/>
            <Text style={[styles.name, {color}]}>{name}</Text>
        </Pressable>
    )
}