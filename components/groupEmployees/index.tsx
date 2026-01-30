import { FlatList } from "react-native";
import { employees } from "../../utils/employees";
import { Employees } from "../employees";
import { styles } from "./styles";

type Props = {
  selected: string;
  onChange: (employee: string) => void;
};

export function GroupEmployees({ selected, onChange }: Props) {
  return (
    <FlatList
      data={employees}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Employees
          name={item.name}
          icon={item.icon}
          isSelected={item.name === selected}
          onPress={() => onChange(item.name)}
        />
      )}
      showsVerticalScrollIndicator
      style={styles.container}
      contentContainerStyle={styles.content}
      showsHorizontalScrollIndicator={false}
    />
  );
}
