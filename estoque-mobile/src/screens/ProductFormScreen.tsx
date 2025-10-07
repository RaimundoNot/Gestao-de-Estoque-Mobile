import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function ProductFormScreen() {
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const validateAndSave = async () => {
    if (!name.trim()) {
      Alert.alert("Erro", "O nome do produto é obrigatório.");
      return;
    }
    if (!price || isNaN(Number(price))) {
      Alert.alert("Erro", "O preço deve ser um número válido.");
      return;
    }
    if (!quantity || isNaN(Number(quantity)) || Number(quantity) < 0) {
      Alert.alert(
        "Erro",
        "A quantidade deve ser um número maior ou igual a zero."
      );
      return;
    }

    const newProduct = {
      id: Date.now().toString(),
      name,
      description,
      price: parseFloat(price),
      quantity: parseInt(quantity),
    };

    try {
      const existing = await AsyncStorage.getItem("products");
      const products = existing ? JSON.parse(existing) : [];
      products.push(newProduct);
      await AsyncStorage.setItem("products", JSON.stringify(products));
      Alert.alert("Sucesso", "Produto cadastrado com sucesso!");
      setName("");
      setDescription("");
      setPrice("");
      setQuantity("");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar o produto.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome do Produto *</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        maxLength={120}
        placeholder="Digite o nome"
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
        maxLength={500}
        placeholder="Digite a descrição (opcional)"
      />

      <Text style={styles.label}>Preço *</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        placeholder="Digite o preço"
      />

      <Text style={styles.label}>Quantidade em Estoque *</Text>
      <TextInput
        style={styles.input}
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
        placeholder="Digite a quantidade"
      />

      <Button title="Cadastrar Produto" onPress={validateAndSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#fff",
  },
  label: {
    marginTop: 10,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginTop: 5,
    borderRadius: 4,
  },
});
