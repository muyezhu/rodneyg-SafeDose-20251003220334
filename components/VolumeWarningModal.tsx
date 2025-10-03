import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { AlertTriangle, X } from 'lucide-react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function VolumeWarningModal({ visible, onClose, onConfirm }: Props) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.header}>
            <AlertTriangle color="#f97316" size={24} />
            <Text style={styles.modalTitle}>Warning</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <X color="#6b7280" size={20} />
            </TouchableOpacity>
          </View>
          <Text style={styles.modalText}>
            This dose is outside of safe volume thresholds. Please verify vial concentration and protocol.
          </Text>
          <TouchableOpacity
            style={[styles.button, styles.buttonConfirm]}
            onPress={onConfirm}
          >
            <Text style={styles.textStyle}>Re-enter Vial Data</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '90%',
    maxWidth: 400,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    flex: 1,
    textAlign: 'center',
    marginLeft: 10,
  },
  closeButton: {
    padding: 5,
  },
  modalText: {
    marginBottom: 25,
    textAlign: 'center',
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 24,
  },
  button: {
    borderRadius: 20,
    padding: 12,
    elevation: 2,
    width: '100%',
  },
  buttonConfirm: {
    backgroundColor: '#f97316',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});