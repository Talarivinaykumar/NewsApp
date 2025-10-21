import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import {
  AntDesign,
  MaterialCommunityIcons,
  SimpleLineIcons,
} from "@expo/vector-icons";
import { NewsContext } from "@/API/Context1";

const TopNavigation = ({ index, setIndex }) => {
  const { fetchNews, darkTheme, setDarkTheme } = React.useContext(NewsContext);

  return (
    <View
      style={{
        ...style.Container,
        backgroundColor: darkTheme ? "#282c35" : "white",
      }}
    >
      {index === 0 ? (
        <TouchableOpacity
          style={style.left}
          onPress={() => setDarkTheme(!darkTheme)}
        >
          <Text
            style={{ ...style.text, color: darkTheme ? "lightgrey" : "black" }}
          >
            <MaterialCommunityIcons
              name="theme-light-dark"
              size={24}
              color="#007FFF"
            />
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={style.left}
          onPress={() => setIndex(index === 0 ? 1 : 0)}
        >
          <SimpleLineIcons name="arrow-left" size={15} color="#007FFF" />
          <Text
            style={{ ...style.left, color: darkTheme ? "lightgrey" : "white" }}
          >
            Discover
          </Text>
        </TouchableOpacity>
      )}

      <Text style={{ ...style.center, color: darkTheme ? "white" : "black" }}>
        {index ? "All News" : "Discover"}
      </Text>

      {index ? (
        <TouchableOpacity
          style={style.right}
          onPress={() => fetchNews("general")}
        >
          <Text style={style.text}>
            <AntDesign name="reload" size={24} color="#007FFF" />
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={style.left}
          onPress={() => setIndex(index === 0 ? 1 : 0)}
        >
          <Text style={{ ...style.text, color: darkTheme ? "white" : "black" }}>
            All News
          </Text>
          <SimpleLineIcons name="arrow-right" size={15} color="#007FFF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const style = StyleSheet.create({
  Container: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    alignItems: "center",
    borderBottomColor: "black",
    borderBottomWidth: 0.5,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    width: 80,
    justifyContent: "space-between",
  },
  text: {
    fontSize: 16,
  },
  right: {
    width: 80,
    alignItems: "flex-end",
  },
  center: {
    paddingBottom: 6,
    borderBottomColor: "#007FFF",
    borderBottomWidth: 5,
    borderRadius: 10,
    fontSize: 16,
    fontWeight: "700",
  },
});

export default TopNavigation;
