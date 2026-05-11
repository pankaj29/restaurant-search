import React from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";
import Feather from "@expo/vector-icons/Feather";

const SearchBar = ({ term, onTermChange, onTermSubmit }) => {
  return (
    <View style={styles.backgroundStyle}>
      <Feather
        name="search"
        style={styles.iconStyle}
        size={20}
      />
      <TextInput
      autoCapitalize="none"
        autoCorrect={false}
        placeholder="Search..."
        style={styles.input}
        value={term}
        onChangeText={onTermChange}
        onEndEditing={onTermSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundStyle: {
    backgroundColor: "#F0EEEE",
    height: 50,
    borderRadius: 5,
    marginHorizontal: 15,
    flexDirection: "row",
    marginTop: 10,
    marginBottom: 10,
  },
  iconStyle: {
    marginHorizontal: 15,
    marginTop: 10,
    alignSelf: "center",
  },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 5,
    padding: 10,
  },
});

export default SearchBar;
