import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { AlertTriangle, RefreshCw, X } from 'lucide-react-native';

interface UnsafeVolumeModalProps {
  visible: boolean;
  calculatedVolume: number | null;
  onReEnterData: () => void;
  onClose: () => void;
  errorMessage?: string;
}

export default function UnsafeVolumeModal({
  visible,
  calculatedVolume,
  onReEnterData,
  onClose,
  errorMessage
}: UnsafeVolumeModalProps) {
  const isVolumeTooBig = calculatedVolume !== null && calculatedVolume > 2.0;
  const isVolumeTooSmall = calculatedVolume !== null && calculatedVolume < 0.005;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {/* Header with Warning Icon */}
            <View style={styles.header}>
              <View style={styles.iconContainer}>
                <AlertTriangle color="#DC2626" size={48} />
              </View>
              <Text style={styles.title}>Dose Volume Safety Alert</Text>
            </View>

            {/* Error Message */}
            <View style={styles.messageContainer}>
              <Text style={styles.warningText}>
                Warning: This dose is outside of safe volume thresholds.
              </Text>
              
              {calculatedVolume !== null && (
                <View style={styles.volumeInfo}>
                  <Text style={styles.volumeLabel}>Calculated Volume:</Text>
                  <Text style={styles.volumeValue}>
                    {calculatedVolume.toFixed(4)} mL
                  </Text>
                </View>
              )}

              <View style={styles.thresholdInfo}>
                {isVolumeTooSmall && (
                  <Text style={styles.thresholdText}>
                    ⚠️ Volume is below the minimum safe threshold of 0.005 mL
                  </Text>
                )}
                {isVolumeTooBig && (
                  <Text style={styles.thresholdText}>
                    ⚠️ Volume exceeds the maximum safe threshold of 2.0 mL
                  </Text>
                )}
              </View>

              <Text style={styles.instructionText}>
                Please verify vial concentration and protocol.
              </Text>

              {/* Additional guidance */}
              <View style={styles.guidanceContainer}>
                <Text style={styles.guidanceTitle}>Possible Issues:</Text>
                {isVolumeTooSmall && (
                  <>
                    <Text style={styles.guidanceItem}>
                      • Concentration may be too high
                    </Text>
                    <Text style={styles.guidanceItem}>
                      • Dose amount may be too small
                    </Text>
                    <Text style={styles.guidanceItem}>
                      • Consider diluting the medication
                    </Text>
                  </>
                )}
                {isVolumeTooBig && (
                  <>
                    <Text style={styles.guidanceItem}>
                      • Concentration may be too low
                    </Text>
                    <Text style={styles.guidanceItem}>
                      • Dose amount may be too large
                    </Text>
                    <Text style={styles.guidanceItem}>
                      • Consider using a more concentrated formulation
                    </Text>
                  </>
                )}
              </View>

              <View style={styles.warningBox}>
                <Text style={styles.warningBoxText}>
                  ⚠️ Do not proceed with this dose without consulting a healthcare professional
                </Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={[styles.button, styles.primaryButton]}
                onPress={onReEnterData}
              >
                <RefreshCw color="#FFFFFF" size={20} style={styles.buttonIcon} />
                <Text style={styles.primaryButtonText}>Re-enter Vial Data</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.button, styles.secondaryButton]}
                onPress={onClose}
              >
                <X color="#6B7280" size={20} style={styles.buttonIcon} />
                <Text style={styles.secondaryButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    backgroundColor: '#FEE2E2',
    borderRadius: 50,
    padding: 16,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DC2626',
    textAlign: 'center',
  },
  messageContainer: {
    marginBottom: 24,
  },
  warningText: {
    fontSize: 16,
    color: '#991B1B',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  volumeInfo: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  volumeLabel: {
    fontSize: 14,
    color: '#7F1D1D',
    fontWeight: '500',
  },
  volumeValue: {
    fontSize: 18,
    color: '#991B1B',
    fontWeight: 'bold',
  },
  thresholdInfo: {
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  thresholdText: {
    fontSize: 14,
    color: '#92400E',
    marginVertical: 4,
  },
  instructionText: {
    fontSize: 15,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 16,
  },
  guidanceContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  guidanceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 8,
  },
  guidanceItem: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 8,
    marginVertical: 2,
  },
  warningBox: {
    backgroundColor: '#DC2626',
    borderRadius: 8,
    padding: 12,
  },
  warningBoxText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  secondaryButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '500',
  },
});