import { useState, useEffect } from "react";
import { Text, View, StyleSheet } from "react-native";
import * as Speech from "expo-speech";

export default function Index() {
  const [time, setTime] = useState({
    h: "",
    m: "",
    s: "",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes();
      const s = now.getSeconds();

      setTime({ h: String(h), m: String(m), s: String(s) });

      if (m === 0 && s === 0) {
        const hour12 = h % 12 || 12;
        const ampm = h >= 12 ? "PM" : "AM";
        Speech.speak(`Boss, it's ${hour12} ${ampm}`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Ashok Bhaargaw</Text>

      <View style={styles.row}>
        <Text style={styles.time}>
          {(Number(time.h) % 12 || 12).toString().padStart(2, "0")}
        </Text>
        <Text style={styles.time}>:</Text>
        <Text style={styles.time}>{String(time.m).padStart(2, "0")}</Text>
        <Text style={styles.time}>:</Text>
        <Text style={styles.time}>{String(time.s).padStart(2, "0")}</Text>
        <Text style={styles.time}>{Number(time.h) >= 12 ? "PM" : "AM"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  title: { fontSize: 24, marginBottom: 44, color: "#fff", fontWeight: "bold" },
  row: { flexDirection: "row", gap: 10 },
  time: { fontSize: 34, color: "#fff", fontWeight: "bold" },
});
