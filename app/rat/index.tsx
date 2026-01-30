import { router } from "expo-router"
import {View, Text, TouchableOpacity} from "react-native"
import { styles } from "./styles"

export default function Rat(){
    return(
        <View style={styles.container}>
            <Text>Vazio</Text>
            <TouchableOpacity onPress={()=> router.back()}>
                <Text>Voltar</Text>
            </TouchableOpacity>
        </View>
    )
}