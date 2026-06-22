import React, { useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [classificacao, setClassificacao] = useState('');

  function calcularIMC() {
    const p = parseFloat(peso.replace(',', '.'));
    const a = parseFloat(altura.replace(',', '.'));

    if (!p || !a) {
      setClassificacao('Preencha peso e altura corretamente.');
      setResultado(null);
      return;
    }

    const imc = p / (a * a);
    setResultado(imc.toFixed(2));

    if (imc < 18.5) setClassificacao('Abaixo do peso');
    else if (imc < 25) setClassificacao('Peso normal');
    else if (imc < 30) setClassificacao('Sobrepeso');
    else setClassificacao('Obesidade');

    Keyboard.dismiss();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de IMC</Text>
      
      <Text style={styles.label}>Peso (kg)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ex: 70"
        value={peso}
        onChangeText={setPeso}
      />
      
      <Text style={styles.label}>Altura (m)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ex: 1.75"
        value={altura}
        onChangeText={setAltura}
      />
      
      <TouchableOpacity style={styles.botao} onPress={calcularIMC}>
        <Text style={styles.botaoTexto}>Calcular</Text>
      </TouchableOpacity>
      
      {resultado && (
        <View style={styles.resultadoBox}>
          <Text style={styles.resultado}>IMC: {resultado}</Text>
          <Text style={styles.classificacao}>{classificacao}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 80, backgroundColor: '#fff' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#16407A', marginBottom: 24, textAlign: 'center' },
  label: { fontSize: 16, marginTop: 12, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, fontSize: 16, marginTop: 6 },
  botao: { backgroundColor: '#E8521E', padding: 16, borderRadius: 8, marginTop: 24, alignItems: 'center' },
  botaoTexto: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultadoBox: { marginTop: 28, alignItems: 'center' },
  resultado: { fontSize: 22, fontWeight: 'bold', color: '#16407A' },
  classificacao: { fontSize: 18, color: '#555', marginTop: 6 },
});