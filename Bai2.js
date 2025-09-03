import React from "react";
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.logoWrap}>
        <View style={styles.logoOuter}>
          <View style={styles.logoInner} />
        </View>
      </View>

      <Text style={styles.titleTop}>GROW</Text>
      <Text style={styles.titleBottom}>YOUR BUSINESS</Text>

      <Text style={styles.subtitle}>
        We will help you to grow your business using{"\n"}online server
      </Text>

      <View style={styles.buttonsRow}>
        <TouchableOpacity activeOpacity={0.8} style={[styles.btn, styles.btnPrimary]}>
          <Text style={styles.btnTextDark}>LOGIN</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} style={[styles.btn, styles.btnOutline]}>
          <Text style={styles.btnTextDark}>SIGN UP</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity style={styles.linkWrap}>
        <Text style={styles.linkText}>HOW WE WORK?</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const CYAN = "#00C6E6";
const YELLOW = "#FFC400";
const BLACK = "#111";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CYAN,
    alignItems: "center",
    paddingHorizontal: 24,
  },

  logoWrap: {
    marginTop: 48,
    marginBottom: 12,
    padding: 6,
    borderRadius: 12,
  },
  logoOuter: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 14,
    borderColor: BLACK,
    alignItems: "center",
    justifyContent: "center",
  },
  logoInner: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: CYAN,
  },

  titleTop: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: "800",
    color: BLACK,
    letterSpacing: 1.2,
  },
  titleBottom: {
    fontSize: 22,
    fontWeight: "800",
    color: BLACK,
    letterSpacing: 1.2,
  },
  subtitle: {
    marginTop: 18,
    textAlign: "center",
    color: BLACK,
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
    opacity: 0.9,
  },

  buttonsRow: {
    flexDirection: "row",
    gap: 20,
    marginTop: 36,
  },
  btn: {
    minWidth: 132,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: BLACK,
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  btnPrimary: {
    backgroundColor: YELLOW,
  },
  btnOutline: {
    backgroundColor: YELLOW,
  },
  btnTextDark: {
    color: BLACK,
    fontWeight: "900",
    letterSpacing: 1,
  },

  linkWrap: {
    marginTop: 28,
  },
  linkText: {
    fontSize: 16,
    fontWeight: "700",
    color: BLACK,
  },
});
