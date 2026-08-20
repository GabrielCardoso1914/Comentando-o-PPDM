// navegação do expo
import { router } from "expo-router";
// hooks para controlar estados do react
import { useState } from "react";
// componentes básicos do react native
import {
    Alert,
    FlatList,
    Modal,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
// componente do cartão de produto
import ProductCard from "../components/ProductCard";
// estilos visuais da tela home
import { styles } from "../styles/HomeStyles";

// formato de cada produto
type Produto = {
    id: string;
    nome: string;
    preco: number;
};

export default function Home() {
    // controla se a janela modal está visível ou não
    const [modalAberto, setModalAberto] = useState(false);

    // guarda o nome digitado no input
    const [nome, setNome] = useState("");
    // guarda o preço digitado no input
    const [preco, setPreco] = useState("");

    // lista inicial de produtos cadastrados
    const [produtos, setProdutos] = useState<Produto[]>([
        {
            id: "1",
            nome: "Notebook",
            preco: 3500,
        },
        {
            id: "2",
            nome: "Mouse",
            preco: 120,
        },
        {
            id: "3",
            nome: "Teclado",
            preco: 250,
        },
    ]);

    // função para adicionar um novo produto
    function cadastrarProduto() {
        // converte o preço em formato texto para número
        const precoConvertido = Number(
            preco.replace(",", ".")
        );

        // valida se os campos foram preenchidos corretamente
        if (
            nome.trim() === "" ||
            preco.trim() === "" ||
            Number.isNaN(precoConvertido)
        ) {
            Alert.alert(
                "Atenção",
                "Informe um nome e um preço válido."
            );

            return;
        }

        // cria o objeto do novo produto
        const novoProduto: Produto = {
            id: Date.now().toString(),
            nome: nome.trim(),
            preco: precoConvertido,
        };

        // adiciona o novo produto na lista existente
        setProdutos([
            ...produtos,
            novoProduto,
        ]);

        // limpa os campos do formulário e fecha o modal
        setNome("");
        setPreco("");
        setModalAberto(false);
    }

    // função para voltar à tela inicial
    function sair() {
        router.replace("/");
    }

    return (
        // container principal da tela
        <View style={styles.container}>
            
            <View style={styles.cabecalho}>
                <View>
                    <Text style={styles.titulo}>
                        Produtos
                    </Text>

                    <Text style={styles.subtitulo}>
                        {produtos.length} produto(s)
                    </Text>
                </View>

               
                <Pressable onPress={sair}>
                    <Text style={styles.sair}>
                        Sair
                    </Text>
                </Pressable>
            </View>

            
            <FlatList
                data={produtos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProductCard
                        nome={item.nome}
                        preco={item.preco}
                    />
                )}
                contentContainerStyle={styles.lista}
                ListEmptyComponent={
                    <Text style={styles.listaVazia}>
                        Nenhum produto cadastrado.
                    </Text>
                }
            />

            
            <Pressable
                style={styles.botaoAdicionar}
                onPress={() => setModalAberto(true)}
            >
                <Text style={styles.textoBotao}>
                    Novo produto
                </Text>
            </Pressable>

            
            <Modal
                visible={modalAberto}
                transparent={true}
                animationType="slide"
                onRequestClose={() =>
                    setModalAberto(false)
                }
            >
                <View style={styles.fundoModal}>
                    <View style={styles.conteudoModal}>
                        <Text style={styles.tituloModal}>
                            Cadastrar produto
                        </Text>

                        
                        <TextInput
                            style={styles.input}
                            placeholder="Nome do produto"
                            value={nome}
                            onChangeText={setNome}
                        />

                        
                        <TextInput
                            style={styles.input}
                            placeholder="Preço"
                            value={preco}
                            onChangeText={setPreco}
                            keyboardType="decimal-pad"
                        />

                
                        <Pressable
                            style={styles.botaoSalvar}
                            onPress={cadastrarProduto}
                        >
                            <Text style={styles.textoBotao}>
                                Salvar
                            </Text>
                        </Pressable>

                        
                        <Pressable
                            style={styles.botaoCancelar}
                            onPress={() =>
                                setModalAberto(false)
                            }
                        >
                            <Text style={styles.textoCancelar}>
                                Cancelar
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </View>
    );
}