import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';

export default function PortfolioScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#000000' }} contentContainerStyle={{ padding: 50 }}>
      
      {/* Cabeçalho do Portfólio */}
      <View style={{ alignItems: 'center', marginBottom: 40 }}>
        {/* Adicionado overflow: 'hidden' para garantir que a imagem respeite a borda arredondada do círculo */}
        <View style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: '#fdd8ba', marginBottom: 15, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
          
          <Image 
            source={require('../img/eu top.png')} 
            style={{ width: '100%', height: '100%', resizeMode: 'cover' }} 
          />

        </View>
        <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#FFFFFF' }}>Meu Portfólio</Text>
      </View>

      <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#60A5FA', marginBottom: 20 }}>
        Acadêmicos
      </Text>

      {/* Cards de Formação - Fundo ajustado para cinza escuro e textos claros */}
      <View style={{ backgroundColor: '#1F2937', padding: 20, borderRadius: 10, marginBottom: 20, elevation: 2 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 }}>Engenharia Eletrônica</Text>
        <Text style={{ color: '#D1D5DB', marginBottom: 2 }}>- UTFPR (Graduação)</Text>
        <Text style={{ color: '#9CA3AF' }}>- 10/03/2000</Text>
      </View>

      <View style={{ backgroundColor: '#1F2937', padding: 20, borderRadius: 10, marginBottom: 20, elevation: 2 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 }}>Administração de TI</Text>
        <Text style={{ color: '#D1D5DB', marginBottom: 2 }}>- FAE Business School (Especialização)</Text>
        <Text style={{ color: '#9CA3AF' }}>- 30/04/2005</Text>
      </View>

      <View style={{ backgroundColor: '#1F2937', padding: 20, borderRadius: 10, marginBottom: 20, elevation: 2 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 }}>Educação e Novas Tecnologias</Text>
        <Text style={{ color: '#D1D5DB', marginBottom: 2 }}>- UNINTER (Mestrado)</Text>
        <Text style={{ color: '#9CA3AF' }}>- 11/06/2016</Text>
      </View>

    </ScrollView>
  );
}