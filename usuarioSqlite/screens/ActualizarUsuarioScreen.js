import React, { useState, useEffect } from 'react';
import { SafeAreaView,View,Text, TextInput, Pressable, StyleSheet,Alert} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { actualizarUsuario as guardarCambiosUsuario } from '../services/usuarioService';

export default function ActualizarUsuarioScreen() {
  const params = useLocalSearchParams();
  const idUsuario = params?.id;
  const nombreInicial = params?.nombre ? String(params.nombre) : '';
  const edadInicial = params?.edad ? String(params.edad) : '';

  const [nombre, setNombre] = useState(nombreInicial);
  const [edad, setEdad] = useState(edadInicial);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    setNombre(nombreInicial);
    setEdad(edadInicial);
  }, [idUsuario, nombreInicial, edadInicial]);

  const handleGuardarCambios = async () => {
    if (guardando) return;

    try {
      setGuardando(true);
      await guardarCambiosUsuario(idUsuario, { nombre, edad });
      Alert.alert('Éxito', 'Usuario actualizado correctamente.');
      router.replace('/consulta');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setGuardando(false);
    }
  };



  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        Actualizar Usuario
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Nombre
        </Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre"
        />

        <Text style={styles.label}>
          Edad
        </Text>

        <TextInput
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Edad"
          keyboardType="numeric"
        />

        <Pressable
          style={styles.boton}
          onPress={handleGuardarCambios}
          disabled={guardando}
        >
          <Text style={styles.textoBoton}>
            Guardar cambios
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: '#FACC15',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBoton: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: 'bold',
  },

});