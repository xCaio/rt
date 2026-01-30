import {MaterialIcons} from "@expo/vector-icons"

type Employee ={
    id: string
    name: string
    icon: keyof typeof MaterialIcons.glyphMap
}

export const employees: Employee[] =[
    {id: "1", name: "Bruno Silva", icon: "person"},
    {id: "2", name: "Bruno Munerato", icon: "person"},
    {id: "3", name: "Caio", icon: "person"},
    {id: "4", name: "Carlos", icon: "person"},
    {id: "5", name: "Elson", icon: "person"},
    {id: "6", name: "Guilherme", icon: "person"},
    {id: "7", name: "José", icon: "person"},
    {id: "8", name: "Luiz", icon: "person"},
    {id: "9", name: "Pedro", icon: "person"},
    {id: "10", name: "Vitor", icon: "person"}
]