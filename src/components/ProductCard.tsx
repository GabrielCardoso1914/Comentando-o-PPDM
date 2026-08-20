// importa os componentes de interface do react native
import { Text, View } from "react-native";
// importa o arquivo com os estilos visuais do cartão
import { styles } from "../styles/ProductCardStyles";

// define os dados que o componente deve receber (nome do tipo texto, preço do tipo número)
type ProductCardProps = {
    nome: string;
    preco: number;
};

// componente do cartão de produto
export default function ProductCard({
    nome,
    preco,
}: ProductCardProps) {
    return (
        // card principal
        <View style={styles.card}>
            <Text style={styles.nome}>
                {nome}
            </Text>

            <Text style={styles.preco}>
                R$ {preco.toFixed(2).replace(".", ",")}
            </Text>
        </View>
    );
}