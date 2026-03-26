import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Turma() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>👥 Turma</Text>

        <Text style={styles.descricao}>
          Aqui você pode visualizar os integrantes da turma 📚
        </Text>

        <View style={styles.lista}>
          <Text style={styles.aluno}>• João</Text>
          <Text style={styles.aluno}>• Maria</Text>
          <Text style={styles.aluno}>• Pedro</Text>
        </View>

        <TouchableOpacity style={styles.botao} onPress={() => router.back()}>
          <Text style={styles.botaoTexto}>← Voltar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '85%',
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 20,
    elevation: 5,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  descricao: {
    fontSize: 16,
    color: '#555',
    marginBottom: 16,
  },
  lista: {
    marginBottom: 20,
  },
  aluno: {
    fontSize: 16,
    marginBottom: 6,
  },
  botao: {
    backgroundColor: '#E83D84',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});