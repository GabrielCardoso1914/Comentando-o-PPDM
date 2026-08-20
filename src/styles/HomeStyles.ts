import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f3f4f6",
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },

    cabecalho: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },

    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#111827",
    },

    subtitulo: {
        color: "#6b7280",
        marginTop: 4,
    },

    sair: {
        color: "#dc2626",
        fontWeight: "bold",
    },

    lista: {
        paddingBottom: 20,
    },

    listaVazia: {
        textAlign: "center",
        color: "#6b7280",
        marginTop: 40,
    },

    botaoAdicionar: {
        backgroundColor: "#2563eb",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
    },

    textoBotao: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },

    fundoModal: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        padding: 24,
    },

    conteudoModal: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 22,
    },

    tituloModal: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#111827",
        marginBottom: 20,
    },

    input: {
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
        marginBottom: 14,
    },

    botaoSalvar: {
        backgroundColor: "#16a34a",
        borderRadius: 10,
        padding: 14,
        alignItems: "center",
    },

    botaoCancelar: {
        padding: 14,
        alignItems: "center",
        marginTop: 5,
    },

    textoCancelar: {
        color: "#dc2626",
        fontWeight: "bold",
    },
});