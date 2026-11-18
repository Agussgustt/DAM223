/* 1-ZONA DE IMPORTACIONES  */
import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Button,
  Modal,
  TouchableOpacity,
} from 'react-native';

const opciones = ['Compartir', 'Editar', 'Eliminar'];

/* 2- ZONA DE COMPONENTE PRINCIPAL (COMPONENTES O SCREENS) */
export default function ModalScreen() {
  const [modal, setModal] = useState(null);
  const [mensaje, setMensaje] = useState('Seleccione una opción');

  const elegirOpcion = (opcion) => {
    setMensaje(`Opción: ${opcion}`);
    setModal(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modal y Bottom Sheet</Text>
      <Text style={styles.statusText}>Estado actual: {mensaje}</Text>

      <View style={styles.buttons}>
        <Button
          title="Abrir Modal"
          onPress={() => setModal('confirmacion')}
          color="#1e88e5"
        />

        <Button
          title="Opciones de Perfil"
          onPress={() => setModal('opciones')}
          color="#1e88e5"
        />
      </View>

      <Modal
        visible={modal === 'confirmacion'}
        animationType="fade"
        transparent
        onRequestClose={() => setModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Eliminar elemento</Text>
            <Text style={styles.modalBody}>Esta acción no se puede deshacer</Text>

            <View style={styles.modalAction}>
              <Button
                title="Cancelar"
                onPress={() => setModal(null)}
                color="#757575"
              />
              <Button
                title="Aceptar"
                onPress={() => {
                  setMensaje('Elemento eliminado');
                  setModal(null);
                }}
                color="#d32f2f"
              />
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={modal === 'opciones'}
        animationType="slide"
        transparent
        onRequestClose={() => setModal(null)}
      >
        <TouchableOpacity
          style={styles.sheetOverlay}
          activeOpacity={1}
          onPress={() => setModal(null)}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={styles.sheet}
            onPress={() => {}}
          >
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Opciones de perfil</Text>

            {opciones.map((opcion) => (
              <TouchableOpacity
                key={opcion}
                style={styles.sheetOpcion}
                onPress={() => elegirOpcion(opcion)}
              >
                <Text style={styles.sheetOpcionText}>{opcion}</Text>
              </TouchableOpacity>
            ))}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

/* 3- ZONA DE ESTILOS  */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  statusText: {
    marginVertical: 16,
  },
  buttons: {
    gap: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: '82%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalBody: {
    marginVertical: 14,
  },
  modalAction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#bbb',
    marginBottom: 12,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  sheetOpcion: {
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  sheetOpcionText: {
    fontSize: 16,
  },
});