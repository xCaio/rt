import { StyleSheet } from "react-native";
import { colors } from "../../constants/colors";

export const styles = StyleSheet.create({
    container:{
        width: "100%",
        backgroundColor: "#FFF",
        height: 60,
        justifyContent: "center",
        borderRadius: 8,
        elevation: 10
    },
    title:{
        fontSize: 20,
        fontWeight: "600",
        textAlign: "center",
        color: colors.orange[200]
    }
})