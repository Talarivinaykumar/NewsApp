import { Image } from "expo-image";
import { Platform, StyleSheet, View, Text, StatusBar } from "react-native";
import InshortTabs from "@/components/InshortTabs";
import { Background } from "@react-navigation/elements";
//import { Context } from "@/API/Context";
import Context, { NewsContext } from "@/API/Context1";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useContext, useState } from "react";

function HomeScreen() {
  const { darkTheme } = useContext(NewsContext);
  return (
    <View
      style={{
        ...styles.Container,
        backgroundColor: darkTheme ? "#282c35" : "white",
      }}
    >
      <InshortTabs />
    </View>
  );
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
  },
});

export default () => (
  <GestureHandlerRootView>
    <Context>
      <HomeScreen />
    </Context>
  </GestureHandlerRootView>
);
