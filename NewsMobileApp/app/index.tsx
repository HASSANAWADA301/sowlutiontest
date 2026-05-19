import React, { useEffect, useState } from "react";
import {
  TextInput,
  FlatList,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import NewsCard from "../components/NewCard";
import { fetchNews } from "../services/api";

export default function App() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("technology");

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    const news = await fetchNews(search);
    setArticles(news);
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search news..."
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={loadNews}
      />

      <FlatList
        data={articles}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <NewsCard article={item} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#c7c3c3",
    flex: 1,
    padding: 15,
    marginTop: 40,
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 10,
  },
});