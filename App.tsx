import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
  Vibration,
} from "react-native";

import { Timer } from "./Components/Timer";
import { useEffect, useState } from "react";
import { Header } from "./Components/Header";

const colores = [
  "rgba(112, 32, 187, 0.8)",
  "rgba(32, 60, 187, 0.8)",
  "rgba(29, 170, 170, 0.8)",
  "rgba(10, 10, 10, 0.47)",
];

export default function App() {
  const [time, setTime] = useState(25 * 60);
  const [currentTime, setCurrentTime] = useState(0);
  const [customTime, setCustomTime] = useState(0);

  const [isActive, setIsActive] = useState(false);
  const [isWorking, setIsWorking] = useState(false);

  useEffect(() => {
    let interval = undefined;

    if (isActive) {
      interval = setInterval(() => {
        setTime((prevtime) => {
          if (prevtime <= 1) {
            Vibration.vibrate();
            setIsActive(false);
            setIsWorking((prev) => !prev);

            switch (currentTime) {
              case 0:
                return 25 * 60;
              case 1:
                return 5 * 60;
              case 2:
                return 15 * 60;
              case 3:
                return customTime;

              default:
                return 25 * 60;
            }
          }
          return prevtime - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, currentTime]);

  return (
    <View style={[styles.container, { backgroundColor: colores[currentTime] }]}>
      <Text style={styles.titulo}>Pomodoro</Text>

      {/* <View>
        <Text>Pomodoro</Text>
        <Text>Descanso corto</Text>
        <Text>Descanso largo</Text>
      </View> */}

      {/*<Text style={styles.tiempo}>25:00</Text>*/}

      <Header
        setTime={setTime}
        currentTime={currentTime}
        setCurrentTime={setCurrentTime}
        setCustomTime={setCustomTime}
      />
      <Timer time={time} />

      <TouchableOpacity
        onPress={() => setIsActive(!isActive)}
        style={styles.boton}
      >
        <Text style={styles.textBoton}>{isActive ? "STOP" : "START"}</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  tiempo: {
    fontSize: 60,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },

  titulo: {
    fontSize: 50,
    fontWeight: "black",
  },

  boton: {
    marginTop: 20,
    backgroundColor: "#333",
    padding: 20,
    borderRadius: 50,
    alignItems: "center",
  },

  textBoton: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});
