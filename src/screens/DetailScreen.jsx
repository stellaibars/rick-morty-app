import { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, Image, StyleSheet, Text, View } from "react-native";
import Colors from "../common/Colors";

const DetailScreen = ({ route }) => {
  const [data, setData] = useState(route.params ?? {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { id } = route.params;

  // Data -- Using real API.
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const json = await response.json();
        setData(json);
      } catch (error) {
        console.error("Error fetching character data:", error);
        setError("Could not load character details");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading && !data.name) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (error && !data.name) {
    return (
      <View style={styles.container}>
        <Text style={styles.episodes}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{data.name}</Text>
      <Image
        style={styles.image}
        source={{ uri: data.image }}
        accessibilityLabel={data.name}
      />
      <Text style={styles.episodes}>
        {data.species} · {data.gender} · {data.status}
      </Text>
      <Text style={styles.episodes}>
        Episodes: {data.episode?.length ?? 0}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
    padding: 16,
  },
  image: {
    height: Dimensions.get("window").width,
    width: Dimensions.get("window").width,
  },
  name: {
    fontSize: 38,
    fontWeight: "700",
    textAlign: "center",
  },
  episodes: {
    fontSize: 22,
    fontWeight: "700",
    color: "#888",
    textAlign: "center",
  },
});

export default DetailScreen;
