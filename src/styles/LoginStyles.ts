import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 24,
        backgroundColor: "#f3f4f6",
    },

    titulo: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#111827",
    },

    subtitulo: {
        fontSize: 16,
        color: "#6b7280",
        marginTop: 8,
        marginBottom: 30,
    },

    input: {
        backgroundColor: "#ffffff",
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
        marginBottom: 14,
    },

    botao: {
        backgroundColor: "#2563eb",
        borderRadius: 10,
        padding: 16,
        alignItems: "center",
        marginTop: 6,
    },

    textoBotao: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },
});