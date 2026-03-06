import {
  View, StyleSheet,TouchableOpacity,Text,TextInput,} from "react-native";
import React, { useState } from "react";

const options = ["Pomodoro", "Descanso corto", "Descanso largo", "Custom"];

interface Props {
  setTime: React.Dispatch<React.SetStateAction<number>>;
  currentTime: number;
  setCurrentTime: React.Dispatch<React.SetStateAction<number>>;
  setCustomTime: React.Dispatch<React.SetStateAction<number>>;
}
export const Header = ({ setTime, currentTime, setCurrentTime, setCustomTime }: Props) => {
  const [customValue, setCustomValue] = useState("");

  const handleCustomChange = (text: string) => {
    setCustomValue(text);
    const num = parseInt(text);
    if (!isNaN(num)) {
      setCustomTime(num * 60);
      if (currentTime === 3) setTime(num * 60);
    }
  };

  function handlePress(index: number): void {
    const newTime = index === 0 ? 25 : index === 1 ? 5 : index === 2 ? 15 : parseInt(customValue);
    setCurrentTime(index);
    setTime(newTime * 60);
    if (index === 3) setCustomTime(newTime * 60);
  }

  return (
    <View style={styles.container}>
      <View style={styles.containerButtons}>
        {options.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handlePress(index)}
            style={[
              styles.itemStyle,
              currentTime !== index && { borderColor: "transparent" },
            ]}
          >
            {index === 3 ? (
              <TextInput
                onChangeText={handleCustomChange}
                value={customValue}
                keyboardType="numeric"
                placeholder="Custom"
                style={styles.input}
                
              />
            ) : (
              <Text style={{ fontWeight: "bold" }}>{item}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    alignItems: "center",

    marginTop: 10,
    marginVertical: 20,
  },
  containerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },

  itemStyle: {
    borderWidth: 3,
    padding: 5,
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 15,
    alignItems: "center",
    borderColor: "white",
  },
  input: {
    fontWeight: "bold",
     textAlign: "center",
      width: "100%"
  },
});
