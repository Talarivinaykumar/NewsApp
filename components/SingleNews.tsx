import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import React, { useContext } from "react";
import { ImageBackground } from "expo-image";
import { NewsContext } from "@/API/Context1";

const windowHeight = Dimensions.get("window").height;
const windowWidth = Dimensions.get("window").width;

const SingleNews = ({ item, index }) => {
  const { darkTheme } = useContext(NewsContext);

  return (
    <View
      style={{
        height: windowHeight,
        width: windowWidth,
        // backgroundColor: "red",
        transform: [{ scaleY: -1 }],
      }}
    >
      <Image
        source={{ uri: item.urlToImage }}
        style={{ height: "45%", resizeMode: "cover", width: windowWidth }}
      />
      <View
        style={{
          ...styles.description,
          backgroundColor: darkTheme ? "#282c35" : "white",
        }}
      >
        <Text
          style={{ ...styles.tittle, color: darkTheme ? "white" : "black" }}
        >
          {item.title}
        </Text>
        <Text
          style={{ ...styles.content, color: darkTheme ? "white" : "black" }}
        >
          {item.description}
        </Text>
        <Text style={{ color: darkTheme ? "white" : "black" }}>
          short by <Text>{item.author ?? "unknown"}</Text>
        </Text>
        <ImageBackground
          blurRadius={30}
          style={styles.footer}
          source={{ uri: item.urlToImage }}
        >
          <TouchableOpacity onPress={() => Linking.openURL(item.url)}>
            <Text
              style={{ fontSize: 15, color: darkTheme ? "white" : "black" }}
            >
              '{item?.content?.slice(0, 45)}...'
            </Text>
            <Text
              style={{
                fontSize: 17,
                fontWeight: "bold",
                color: darkTheme ? "white" : "black",
              }}
            >
              Read more
            </Text>
          </TouchableOpacity>
        </ImageBackground>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tittle: {
    fontSize: 25,
    fontWeight: "bold",
    paddingBottom: 10,
    color: "white",
  },
  content: {
    fontSize: 18,
    paddingBottom: 10,
  },

  footer: {
    height: 80,
    width: windowWidth,
    position: "absolute",
    bottom: 0,
    backgroundColor: "d7b669",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  description: {
    padding: 15,
    flex: 1,
  },
});

export default SingleNews;
