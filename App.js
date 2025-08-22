import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Platform,
  Image,
  TouchableOpacity,
} from "react-native";

import colors from "./assets/img/styles/colors";
import Constants from "expo-constants";

import Entypo from "@expo/vector-icons/Entypo";
import EvilIcons from "@expo/vector-icons/EvilIcons";

export default function App() {
  console.log(Constants.statusBarHeight);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.ScrollView}>
        {/* <Text style={{ color: "white" }}>Bonjour</Text>*/}
        <View style={styles.header}>
          <Image
            style={styles.logo}
            source={require("./assets/img/logo.png")}
          />
        </View>
        <View style={styles.topPart}>
          <Text style={[styles.white, styles.title]}>Interstellar</Text>
          <View style={styles.line}>
            <Text style={styles.lightGrey}>2014</Text>
            <Text style={styles.lightGrey}>PG-13</Text>
            <Text style={styles.lightGrey}>2h 49min</Text>
            <Text style={styles.lightGrey}>Adventyre, Drama, Sci-Fi</Text>
          </View>
          <View style={styles.coverView}>
            <Image
              style={styles.coverImage}
              source={require("./assets/img/interstellarAffiche.jpg")}
            />
            <View style={styles.coverRight}>
              <Text style={styles.white}>
                A team of explorers travel through a wormhole in space in an
                attempt to ensure humanity's survival.
              </Text>
              <TouchableOpacity style={styles.buttonAdd}>
                <Text style={styles.white}> + ADD TO WATCHLIST</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.iconView}>
            <View style={styles.iconBlock}>
              <Entypo name="star" size={24} color={colors.yellow} />
              <Text style={styles.white}>8.6/10</Text>
              <Text style={styles.lightGrey}>1.1 M</Text>
            </View>
            <View style={styles.iconBlock}>
              <EvilIcons name="star" size={24} color="white" />
              <Text style={styles.white}>RATE THIS</Text>
            </View>
            <View style={styles.iconBlock}>
              <Text style={[styles.white, styles.number]}>74</Text>
              <Text style={styles.white}>Metascore</Text>
              <Text numberOfLines={1} style={styles.lightGrey}>
                46 critic reviews
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.bottomPart}>
          <View style={styles.rightBottomPart}>
            <Text style={[styles.white, styles.title]}>Top Billed Cast</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>SEE ALL</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={styles.carouselBlock}>
              <Image
                style={styles.imagesCarousel}
                source={require("./assets/img/matthewMcConaughey.jpg")}
              />
              <View>
                <Text numberOfLines={1} style={styles.white}>
                  Matthew McConaughey
                </Text>
                <Text style={styles.lightGrey}>Cooper</Text>
              </View>
            </View>
            <View style={styles.carouselBlock}>
              <Image
                style={styles.imagesCarousel}
                source={require("./assets/img/anneHathaway.webp")}
              />
              <View>
                <Text numberOfLines={1} style={styles.white}>
                  Anne Hathaway
                </Text>
                <Text style={styles.lightGrey}>Brand</Text>
              </View>
            </View>
            <View style={styles.carouselBlock}>
              <Image
                style={styles.imagesCarousel}
                source={require("./assets/img/jessicaChastain.webp")}
              />
              <View>
                <Text numberOfLines={1} style={styles.white}>
                  Jessica Chastain
                </Text>
                <Text style={styles.lightGrey}>Murph</Text>
              </View>
            </View>

            <View style={styles.carouselBlock}>
              <Image
                style={styles.imagesCarousel}
                source={require("./assets/img/mattDamon.jpg")}
              />
              <View>
                <Text numberOfLines={1} style={styles.white}>
                  Matt Damon
                </Text>
                <Text style={styles.lightGrey}>Dr Mann</Text>
              </View>
            </View>
            <View style={styles.carouselBlock}>
              <Image
                style={styles.imagesCarousel}
                source={require("./assets/img/TimotheeChalamet.jpg")}
              />
              <View>
                <Text numberOfLines={1} style={styles.white}>
                  Timothee Chalamet
                </Text>
                <Text style={styles.lightGrey}>Tom Cooper</Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  white: {
    color: "white",
  },
  lightGrey: {
    color: colors.lightGrey,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  ScrollView: {
    paddingTop: Platform.OS === "android" ? Constants.statusBarHeight : 0,
  },
  header: {
    height: 60,
    backgroundColor: colors.grey,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  logo: {
    height: 50,
    width: 100,
  },
  topPart: {
    backgroundColor: colors.darkGrey,
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "300",
  },
  line: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "93%",
    marginBottom: 20,
  },
  coverImage: {
    height: 150,
    width: 100,
    marginRight: 10,
  },
  coverView: {
    flexDirection: "row",
  },
  coverRight: {
    width: "68%",
  },
  buttonAdd: {
    backgroundColor: colors.blue,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 5,
    marginTop: 10,
  },
  iconView: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  iconBlock: {
    width: 100,
    alignItems: "center",
  },
  number: {
    backgroundColor: colors.green,
    padding: 2,
  },
  bottomPart: {
    backgroundColor: colors.darkGrey,
    padding: 20,
    marginTop: 20,
  },
  seeAll: {
    color: colors.blue,
  },
  rightBottomPart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  carouselBlock: {
    height: 250,
    width: 150,
    marginRight: 10,
    marginTop: 10,
  },
  imagesCarousel: {
    width: "100%",
    height: "80%",
  },
});
