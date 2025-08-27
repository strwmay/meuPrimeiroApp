// importa os módulos necessários do react e react native.

import { StyleSheet, Text, View } from "react-native";

// define o componente principal a aplicação "APP"
// a palavra 'export default' o torna disponível para ser usado em outras partes da aplicação
export default function App() {
  // o componente retorna uma estrutura de UI em JSX
  return (
    // 'view' é um container flexível, equivalente a uma <div>
    <View style={styles.container}>
      <Text style={styles.title}>Meu primeiro App!</Text>
      <Text style={styles.subtitle}>React-Native</Text>
    </View>
  );
}

// cria um objeto de estilos utilizando a API StyleSheet
// isso otimiza o desempenho e facilita a organização dos estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#44444E",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#D3DAD9",
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 15,
    color: "#D3DAD9",
  },
});
