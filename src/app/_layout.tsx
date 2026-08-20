// importa o navegador em stack do expo router
import { Stack } from "expo-router";

// componente de layout principal do aplicativo
export default function RootLayout() {
  return (
    // gerenciador de telas em pilha
    <Stack
      screenOptions={{
        
        headerShown: false,
      }}
    />
  );
}