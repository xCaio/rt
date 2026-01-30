import { useState } from "react"
import {Image, Text, View} from "react-native"
import { styles } from "./styles"
import { Employees } from "../../components/employees"
import { GroupEmployees } from "../../components/groupEmployees"
import { Button } from "../../components/button"
import { useRouter } from "expo-router"

export default function Index(){
    const [employee, setEmployee] =useState("")
    const router = useRouter()
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image style={styles.logo} source={require("../../assets/images/icon.png")} />
            </View>
            <View style={styles.card}>
                <Text style={styles.titleCard}>TÉCNICO</Text>
                <GroupEmployees onChange={setEmployee} selected={employee}/>
            </View>
                <Button title="+ NOVA RAT" onPress={() => router.push("/rat")}/>
        </View>
    )
}