import React from 'react';
import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#111827', padding: 50, justifyContent: 'space-between' }}>
      
      {/* Cartão Principal */}
      <View style={{ backgroundColor: '#E5E7EB', borderRadius: 30, flex: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#1F2937', textAlign: 'center' }}>
          Página Home
        </Text>
        
        <Text style={{ fontSize: 18, color: '#4B5563', marginTop: 20, marginBottom: 40 }}>
          Bem-vindo(a)
        </Text>
        
        <Text style={{ fontSize: 12, color: '#6B7280', letterSpacing: 1 }}>
          COMPONENTE
        </Text>
        
        <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#2563EB', marginTop: 5 }}>
          Tab Navigation
        </Text>
      </View>

      {/* Rodapé de Data/Nome */}
      <View style={{ backgroundColor: '#1F2937', padding: 20, borderRadius: 15, alignItems: 'center' }}>
        <Text style={{ color: '#F3F4F6', fontSize: 14 }}>
          Filippi Ferraz • 18/05/2026
        </Text>
      </View>

    </View>
  );
}