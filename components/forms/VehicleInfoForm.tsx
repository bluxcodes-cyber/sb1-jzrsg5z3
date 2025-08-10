import React, { useState, useCallback, memo } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { Car, Calendar, CreditCard, Palette, FileText, Camera, ChevronDown } from 'lucide-react-native';
import { VehicleInfo } from '@/types/auth';
import { ValidationError } from '@/types/auth';
import StableTextInput from '@/components/ui/StableTextInput';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  danger: '#dc3545',
  success: '#28a745',
};

const carBrands = [
  'Volkswagen', 'Chevrolet', 'Ford', 'Fiat', 'Honda', 'Toyota', 'Hyundai', 
  'Nissan', 'Renault', 'Peugeot', 'Citroën', 'Jeep', 'BMW', 'Mercedes-Benz', 'Audi'
];

const carColors = [
  'Branco', 'Preto', 'Prata', 'Cinza', 'Vermelho', 'Azul', 'Verde', 
  'Amarelo', 'Marrom', 'Bege', 'Dourado', 'Laranja'
];

const cnhCategories = [
  { value: 'A', label: 'A - Motocicletas' },
  { value: 'B', label: 'B - Carros até 3.500kg' },
  { value: 'C', label: 'C - Veículos de carga' },
  { value: 'D', label: 'D - Transporte de passageiros' },
  { value: 'E', label: 'E - Veículos articulados' },
  { value: 'AB', label: 'AB - A + B' },
  { value: 'AC', label: 'AC - A + C' },
  { value: 'AD', label: 'AD - A + D' },
  { value: 'AE', label: 'AE - A + E' },
];

interface VehicleInfoFormProps {
  data: VehicleInfo;
  onChange: (data: VehicleInfo) => void;
  errors: ValidationError[];
  userRole: 'instructor' | 'driver';
}

const VehicleInfoForm = memo(({ data, onChange, errors, userRole }: VehicleInfoFormProps) => {
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [showColorModal, setShowColorModal] = useState(false);
  const [showCNHModal, setShowCNHModal] = useState(false);

  const getFieldError = (field: string) => {
    return errors.find(error => error.field === field)?.message;
  };

  // Store plain text values, formatting will be done on submit
  const handlePlateChange = useCallback((text: string) => {
    onChange({ ...data, plate: text });
  }, [data, onChange]);

  const handleModelChange = useCallback((text: string) => {
    onChange({ ...data, model: text });
  }, [data, onChange]);

  const handleYearChange = useCallback((text: string) => {
    onChange({ ...data, year: parseInt(text) || 0 });
  }, [data, onChange]);

  const handleCRLVChange = useCallback((text: string) => {
    onChange({ ...data, crlvDocument: text });
  }, [data, onChange]);

  const handleBrandSelect = useCallback((brand: string) => {
    onChange({ ...data, brand });
    setShowBrandModal(false);
  }, [data, onChange]);

  const handleColorSelect = useCallback((color: string) => {
    onChange({ ...data, color });
    setShowColorModal(false);
  }, [data, onChange]);

  const handleCNHSelect = useCallback((category: string) => {
    onChange({ ...data, cnhCategory: category });
    setShowCNHModal(false);
  }, [data, onChange]);

  const InputField = ({ 
    icon: Icon, 
    placeholder, 
    value, 
    onChangeText, 
    error, 
    keyboardType = 'default',
    maxLength,
    editable = true,
    onPress
  }: {
    icon: any;
    placeholder: string;
    value: string;
    onChangeText?: (text: string) => void;
    error?: string;
    keyboardType?: any;
    maxLength?: number;
    editable?: boolean;
    onPress?: () => void;
  }) => (
    <View style={styles.inputGroup}>
      <TouchableOpacity 
        style={[styles.inputContainer, error && styles.inputContainerError]}
        onPress={onPress}
        disabled={!onPress}>
        <Icon size={20} color={error ? colors.danger : colors.darkGray} />
        <StableTextInput
          style={[styles.input, !editable && styles.inputDisabled]}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor={colors.darkGray}
          keyboardType={keyboardType}
          maxLength={maxLength}
          editable={editable && !onPress}
          autoCapitalize="words"
        />
        {onPress && <ChevronDown size={20} color={colors.darkGray} />}
      </TouchableOpacity>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  const SelectModal = ({ 
    visible, 
    onClose, 
    title, 
    options, 
    onSelect 
  }: {
    visible: boolean;
    onClose: () => void;
    title: string;
    options: string[] | { value: string; label: string }[];
    onSelect: (value: string) => void;
  }) => (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.selectModalContent}>
          <Text style={styles.modalTitle}>{title}</Text>
          <ScrollView style={styles.optionsList}>
            {options.map((option, index) => {
              const value = typeof option === 'string' ? option : option.value;
              const label = typeof option === 'string' ? option : option.label;
              
              return (
                <TouchableOpacity
                  key={index}
                  style={styles.optionItem}
                  onPress={() => {
                    onSelect(value);
                    onClose();
                  }}>
                  <Text style={styles.optionText}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.formTitle}>Informações do Veículo</Text>
      <Text style={styles.formSubtitle}>
        {userRole === 'instructor' 
          ? 'Dados do veículo para aulas de direção'
          : 'Dados do veículo para corridas'
        }
      </Text>

      <InputField
        icon={Car}
        placeholder="Marca do veículo"
        value={data.brand}
        error={getFieldError('brand')}
        editable={false}
        onPress={() => setShowBrandModal(true)}
      />

      <InputField
        icon={Car}
        placeholder="Modelo do veículo"
        value={data.model}
        onChangeText={handleModelChange}
        error={getFieldError('model')}
      />

      <InputField
        icon={Calendar}
        placeholder="Ano de fabricação"
        value={data.year?.toString() || ''}
        onChangeText={handleYearChange}
        error={getFieldError('year')}
        keyboardType="numeric"
      />

      <InputField
        icon={CreditCard}
        placeholder="Placa do veículo"
        value={data.plate}
        onChangeText={handlePlateChange}
        error={getFieldError('plate')}
      />

      <InputField
        icon={Palette}
        placeholder="Cor do veículo"
        value={data.color}
        error={getFieldError('color')}
        editable={false}
        onPress={() => setShowColorModal(true)}
      />

      <InputField
        icon={CreditCard}
        placeholder="Categoria da CNH"
        value={data.cnhCategory}
        error={getFieldError('cnhCategory')}
        editable={false}
        onPress={() => setShowCNHModal(true)}
      />

      <InputField
        icon={FileText}
        placeholder="Número do CRLV"
        value={data.crlvDocument}
        onChangeText={handleCRLVChange}
        error={getFieldError('crlvDocument')}
      />

      <View style={styles.photoSection}>
        <Text style={styles.photoSectionTitle}>Foto do Veículo (Opcional)</Text>
        <TouchableOpacity style={styles.photoButton}>
          <Camera size={24} color={colors.secondary} />
          <Text style={styles.photoButtonText}>
            {data.vehiclePhoto ? 'Alterar Foto' : 'Adicionar Foto'}
          </Text>
        </TouchableOpacity>
        {data.vehiclePhoto && (
          <Text style={styles.photoSelectedText}>Foto selecionada</Text>
        )}
      </View>

      <View style={styles.documentsSection}>
        <Text style={styles.documentsSectionTitle}>Documentos Adicionais</Text>
        <Text style={styles.documentsSectionSubtitle}>
          Estes documentos serão verificados pela nossa equipe
        </Text>
        
        <TouchableOpacity style={styles.documentButton}>
          <FileText size={20} color={colors.secondary} />
          <Text style={styles.documentButtonText}>Seguro do Veículo</Text>
          <Text style={styles.documentStatus}>Opcional</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.documentButton}>
          <FileText size={20} color={colors.secondary} />
          <Text style={styles.documentButtonText}>Vistoria Veicular</Text>
          <Text style={styles.documentStatus}>Opcional</Text>
        </TouchableOpacity>
      </View>

      {/* Modals */}
      <SelectModal
        visible={showBrandModal}
        onClose={() => setShowBrandModal(false)}
        title="Selecionar Marca"
        options={carBrands}
        onSelect={handleBrandSelect}
      />

      <SelectModal
        visible={showColorModal}
        onClose={() => setShowColorModal(false)}
        title="Selecionar Cor"
        options={carColors}
        onSelect={handleColorSelect}
      />

      <SelectModal
        visible={showCNHModal}
        onClose={() => setShowCNHModal(false)}
        title="Categoria da CNH"
        options={cnhCategories}
        onSelect={handleCNHSelect}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
    textAlign: 'center',
  },
  formSubtitle: {
    fontSize: 16,
    color: colors.darkGray,
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 22,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  inputContainerError: {
    borderColor: colors.danger,
    backgroundColor: '#fff5f5',
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
  },
  inputDisabled: {
    color: colors.darkGray,
  },
  toggleText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 12,
    color: colors.danger,
    marginTop: 4,
    marginLeft: 4,
  },
  photoSection: {
    marginVertical: 24,
    alignItems: 'center',
  },
  photoSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  photoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderStyle: 'dashed',
  },
  photoButtonText: {
    fontSize: 16,
    color: colors.secondary,
    marginLeft: 12,
    fontWeight: '600',
  },
  photoSelectedText: {
    fontSize: 14,
    color: colors.success,
    marginTop: 8,
    fontWeight: '600',
  },
  documentsSection: {
    marginTop: 24,
  },
  documentsSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  documentsSectionSubtitle: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 16,
    lineHeight: 20,
  },
  documentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  documentButtonText: {
    flex: 1,
    fontSize: 16,
    color: colors.secondary,
    marginLeft: 12,
    fontWeight: '600',
  },
  documentStatus: {
    fontSize: 12,
    color: colors.darkGray,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  selectModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 20,
    textAlign: 'center',
  },
  optionsList: {
    maxHeight: 300,
  },
  optionItem: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  optionText: {
    fontSize: 16,
    color: colors.secondary,
  },
  cancelButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
});

export default VehicleInfoForm;