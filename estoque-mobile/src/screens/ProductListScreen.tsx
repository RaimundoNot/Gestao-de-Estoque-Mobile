import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';


type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  quantity: number;
};

export default function ProductListScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  useFocusEffect(
  useCallback(() => {
    const loadProducts = async () => {
      const data = await AsyncStorage.getItem('products');
      const parsed = data ? JSON.parse(data) : [];
      setProducts(parsed);
    };
    loadProducts();
  }, [])
);


  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estoque de Produtos</Text>

      <TouchableOpacity onPress={() => navigation.navigate("Cadastro")}>
        <Text style={{ color: "blue", marginBottom: 10 }}>
          + Cadastrar Produto
        </Text>
      </TouchableOpacity>

      <TextInput
        style={styles.search}
        placeholder="Buscar produtos..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Preço: R$ {item.price.toFixed(2)}</Text>
            <Text>Quantidade: {item.quantity}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  search: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
  },
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    marginBottom: 10,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
