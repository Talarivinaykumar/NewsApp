import { View, Text, Dimensions, StyleSheet } from "react-native";
import React, { useContext, useState } from "react";
import { NewsContext } from "@/API/Context1";
import Carousel from "react-native-reanimated-carousel";
import SingleNews from "@/components/SingleNews";

const NewScreen = () => {
  const windowHeight = Dimensions.get("window").height;
  const windowWidth = Dimensions.get("window").width;

  const [activeIndex, setactiveIndex] = useState();

  const {
    news: { articles },
  } = useContext(NewsContext);

  console.log(articles);

  return (
    <View style={styles.carousel}>
      {articles && (
        <Carousel
          vertical
          width={windowWidth} // or any width you want
          height={windowHeight} // height of each item
          data={articles}
          loop
          autoPlay={false}
          onSnapToItem={(index) => setactiveIndex(index)}
          renderItem={({ item, index }) => (
            <SingleNews item={item} index={index} />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  carousel: {
    flex: 1,
    backgroundColor: "black",
    transform: [{ scaleY: -1 }],
  },
});

export default NewScreen;
