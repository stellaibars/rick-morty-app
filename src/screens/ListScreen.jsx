import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import Character from "../components/Character";
import localData from "../data/data.json";
import Colors from "../common/Colors";

const ListScreen = ({ navigation }) => {
  const [characters, setCharacters] = useState([]);

  // Data -- Local file to prevent API calls.
  useEffect(() => {
    setCharacters(localData.results ?? []);
  }, []);

  const separator = () => <View style={styles.separator} />;

  if (characters.length === 0) {
    return (
      <View style={styles.nodataContainer}>
        <Image
          style={styles.nodataImage}
          source={require("../../assets/notfound.png")}
          accessibilityLabel="No data found"
        />
        <Text style={styles.nodataText}>No characters found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={characters}
      renderItem={({ item }) => (
        <Character
          image={item.image}
          name={item.name}
          species={item.species}
          gender={item.gender}
          status={item.status}
          onPress={() =>
            navigation.navigate("Detail", {
              id: item.id,
              name: item.name,
              image: item.image,
              species: item.species,
              gender: item.gender,
              status: item.status,
              episode: item.episode,
            })
          }
        />
      )}
      keyExtractor={(item) => item.id.toString()}
      ItemSeparatorComponent={separator}
    />
  );
};

const styles = StyleSheet.create({
  nodataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  nodataImage: {
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginBottom: 16,
  },
  nodataText: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.black,
    textAlign: "center",
  },
  separator: {
    height: 0.6,
    marginLeft: 16,
    backgroundColor: Colors.primary,
  },
});

export default ListScreen;
