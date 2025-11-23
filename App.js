import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  Alert,
} from "react-native";

export default function App() {
  const [dinosaurs, setDinosaurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "https://dino-ipsum.herokuapp.com/api/?format=json";

  useEffect(() => {
    fetchDinosaurs();
  }, []);

  const fetchDinosaurs = async () => {
    try {
      console.log("Iniciando busca na API...");
      setLoading(true);
      setError(null);

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status}`);
      }

      const text = await response.text();
      console.log("Response text:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch (parseError) {
        console.error("Erro ao parsear JSON:", parseError);
        throw new Error("Resposta da API não é JSON válido");
      }

      console.log("Dados parseados:", data);

      if (Array.isArray(data) && data.length > 0) {
        const formattedData = data.map((dinoArray, index) => {
          const name =
            Array.isArray(dinoArray) && dinoArray.length > 0
              ? dinoArray[0]
              : `Dinossauro ${index + 1}`;

          return {
            id: index.toString(),
            name: typeof name === "string" ? name : `Dinossauro ${index + 1}`,
            description: Array.isArray(dinoArray)
              ? dinoArray.join(" ")
              : "Descrição não disponível",
            period: "Mesozoico",
            diet: index % 2 === 0 ? "Herbívoro" : "Carnívoro",
          };
        });

        setDinosaurs(formattedData);
        console.log("Dados formatados:", formattedData);
      } else {
        throw new Error("Formato de dados inesperado da API");
      }
    } catch (error) {
      console.error("Erro completo:", error);
      setError(error.message);

      useMockData();
    } finally {
      setLoading(false);
    }
  };

  const useMockData = () => {
    const mockData = [
      {
        id: "1",
        name: "Tyrannosaurus Rex",
        period: "Cretáceo",
        diet: "Carnívoro",
        description: "Um dos maiores predadores terrestres de todos os tempos",
      },
      {
        id: "2",
        name: "Triceratops",
        period: "Cretáceo",
        diet: "Herbívoro",
        description: "Dinossauro herbívoro com três chifres",
      },
      {
        id: "3",
        name: "Velociraptor",
        period: "Cretáceo",
        diet: "Carnívoro",
        description: "Pequeno dinossauro predador muito ágil",
      },
      {
        id: "4",
        name: "Stegosaurus",
        period: "Jurássico",
        diet: "Herbívoro",
        description: "Dinossauro com placas ósseas nas costas",
      },
      {
        id: "5",
        name: "Brachiosaurus",
        period: "Jurássico",
        diet: "Herbívoro",
        description: "Um dos maiores dinossauros de pescoço longo",
      },
      {
        id: "6",
        name: "Pterodáctilo",
        period: "Jurássico",
        diet: "Carnívoro",
        description: "Réptil voador do período mesozoico",
      },
    ];
    setDinosaurs(mockData);
  };

  const renderDinosaur = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.period}>Período: {item.period}</Text>
      <Text style={styles.diet}>Dieta: {item.diet}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Procurando dinossauros...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}> Museu de Dinossauros</Text>
        <Text style={styles.subtitle}>
          {dinosaurs.length} espécies catalogadas
        </Text>
        {error && (
          <Text style={styles.warningText}>Modo offline - {error}</Text>
        )}
      </View>

      <FlatList
        data={dinosaurs}
        renderItem={renderDinosaur}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.emptyText}>Nenhum dinossauro encontrado</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#2c5530",
    padding: 20,
    paddingTop: 10,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "white",
    opacity: 0.9,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  warningText: {
    fontSize: 12,
    color: "#ffd54f",
    textAlign: "center",
    marginTop: 8,
    fontStyle: "italic",
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: "white",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c5530",
    marginBottom: 6,
  },
  period: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
    fontWeight: "500",
  },
  diet: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
    fontWeight: "500",
  },
  description: {
    fontSize: 14,
    color: "#777",
    lineHeight: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});
