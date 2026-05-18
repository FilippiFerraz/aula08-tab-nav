import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function ContatoScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#000000' }} contentContainerStyle={{ padding: 50 }}>
      
      <Text style={{ fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#FFFFFF', marginBottom: 40 }}>
        Entre em Contato
      </Text>

      {/* Card de Informações - Fundo ajustado para cinza escuro */}
      <View style={{ backgroundColor: '#1F2937', padding: 30, borderRadius: 15, marginBottom: 40, elevation: 2 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15 }}>
          Informações de Contato
        </Text>
        <Text style={{ color: '#D1D5DB', marginBottom: 8 }}>Celular: (41) 99753-9911</Text>
        <Text style={{ color: '#D1D5DB', marginBottom: 8 }}>Email: filippimatheus@email.com</Text>
        <Text style={{ color: '#D1D5DB', marginBottom: 8 }}>LinkedIn: https://www.linkedin.com/in/filippi-ferraz/</Text>
        <Text style={{ color: '#D1D5DB', marginBottom: 8 }}>Instagram: filippi_ferraz</Text>
        <Text style={{ color: '#9CA3AF' }}>Curitiba - PR</Text>
      </View>

      <Text style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: '#FFFFFF', marginBottom: 20 }}>
        Enviar Mensagem
      </Text>

      {/* Formulário - Inputs com fundo escuro, texto branco e bordas suaves */}
      <TextInput
        placeholder="Digite seu nome"
        placeholderTextColor="#9CA3AF"
        style={{ backgroundColor: '#1F2937', color: '#FFFFFF', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#374151', marginBottom: 20, fontSize: 16 }}
      />

      <TextInput
        placeholder="Digite sua mensagem"
        placeholderTextColor="#9CA3AF"
        multiline
        numberOfLines={5}
        style={{ backgroundColor: '#1F2937', color: '#FFFFFF', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#374151', marginBottom: 30, fontSize: 16, minHeight: 120, textAlignVertical: 'top' }}
      />

      {/* O botão azul escuro já contrasta muito bem com o tema escuro, então mantive as cores originais */}
      <TouchableOpacity style={{ backgroundColor: '#2563EB', padding: 20, borderRadius: 10, alignItems: 'center' }}>
        <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 18 }}>
          Enviar
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}