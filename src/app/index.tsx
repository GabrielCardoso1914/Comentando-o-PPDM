// navegação do expo
import { router } from "expo-router";
// hook para controlar os dados digitados
import { useState } from "react";
// componentes de interface do react native
import {
  Alert,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
// estilos visuais da tela de login
import { styles } from "../styles/LoginStyles";

export default function Login() {
  // guarda o texto do usuário
  const [usuario, setUsuario] = useState("");
  // guarda o texto da senha
  const [senha, setSenha] = useState("");

  // função para validar e realizar o login
  function entrar() {
    // verifica se os campos estão vazios
    if (usuario.trim() === "" || senha.trim() === "") {
      Alert.alert(
        "Atenção",
        "Preencha o usuário e a senha."
      );

      return;
    }

    // redireciona para a tela home
    router.replace("/home");
  }

  return (
    // container principal da tela
    <View style={styles.container}>
      
      <Text style={styles.titulo}>
        Login
      </Text>

      
      <Text style={styles.subtitulo}>
        Entre para acessar o catálogo
      </Text>

      
      <TextInput
        style={styles.input}
        placeholder="Usuário"
        value={usuario}
        onChangeText={setUsuario}
      />

      
      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      
      <Pressable
        style={styles.botao}
        onPress={entrar}
      >
        <Text style={styles.textoBotao}>
          Entrar
        </Text>
      </Pressable>
    </View>
  );
}