import React from "react";
import { View, Image, StyleSheet, Button } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>


      <Image 
        source={require("./certo.jpg")} 
        style={styles.image} 
        resizeMode="cover"
      />

      
      <View style={styles.buttonContainer}>
        <Button 
          title="Ir para Detalhes" 
          onPress={() => navigation.navigate("Details")} 
          color="#007AFF"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  image: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  buttonContainer: {
    position: "absolute", 
    bottom: 40, 
    alignSelf: "center",
    width: "60%",
  }
});
