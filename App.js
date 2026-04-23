import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function App() {

  const [cep, setCep] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");

  const bottomBuscar = () => {
    if (!cep) {
      alert("Digite um CEP!");
      return;
    }

    const cepLimpo = cep.replace(/\D/g, "");

    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      .then((response) => response.json())
      .then((data) => {
        if (data.erro) {
          alert("CEP não encontrado!");
          return;
        }

        setLogradouro(data.logradouro);
        setBairro(data.bairro);
        setCidade(data.localidade);
        setUf(data.uf);
      })
      .catch(() => {
        alert("Erro ao buscar CEP");
      });
  };

  return (
    <View style={styles.container}>

      {/* LOGO NO TOPO */}
      <Image
        source={{ uri: "https://www.unipar.br/media/original_images/unipar_ld_schema_logo.png" }}
        style={styles.logo}
      />

      {/* BLOCO PRINCIPAL */}
      <View style={styles.card}>

        <Text style={styles.titulo}>CONSULTA CEP</Text>

        {/* BUSCA */}
        <View style={styles.linhaBusca}>
          <TextInput
            style={styles.inputCep}
            value={cep}
            onChangeText={setCep}
            placeholder="Digite o CEP"
          />

          <TouchableOpacity style={styles.botao} onPress={bottomBuscar}>
            <Text style={styles.textoBotao}>BUSCAR</Text>
          </TouchableOpacity>
        </View>

        {/* RESULTADOS */}
        <TextInput style={styles.input} value={logradouro} placeholder="Logradouro" editable={false} />
        <TextInput style={styles.input} value={bairro} placeholder="Bairro" editable={false} />
        <TextInput style={styles.input} value={cidade} placeholder="Cidade" editable={false} />
        <TextInput style={styles.input} value={uf} placeholder="UF" editable={false} />

      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 40,
  },

  logo: {
    width: 200,
    height: 150,
    resizeMode: "contain",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#c40000",
    width: 650,
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },

  titulo: {
    color: "#fff",
    fontSize: 35,
    fontWeight: "bold",
    marginBottom: 50,
  },

  linhaBusca: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 50,
  },

  inputCep: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    width: 250,
    marginRight: 10,
  },

  botao: {
    backgroundColor: "#8b0000",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
  },

  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    width: 500,
    marginBottom: 10,
  },

});