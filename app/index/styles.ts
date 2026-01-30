import { StyleSheet } from "react-native";
import {colors} from "../../constants/colors"
export const styles = StyleSheet.create({
    container:{
        flex: 1,
        paddingTop: 62,
        backgroundColor: colors.orange[100],
        paddingHorizontal: 20
    },
    header:{
        width: "100%",
        paddingHorizontal: 20,
        backgroundColor: colors.orange[100],
        alignItems: "center"
        
    },
    logo:{
        width: 100,
        height: 100,
    },
    card:{
        width: "100%",
        height: 200,
        backgroundColor: "#FFF",
        flexDirection: "column",
        justifyContent: "center",
        borderRadius: 8,
        padding: 10,
        paddingHorizontal: 50,
        gap: 5,
        marginVertical: 90,
        elevation: 5
    },
    titleCard:{
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center"
    }
})