import React, { useState, useCallback, memo } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { User, Mail, Lock, Phone, CreditCard } from 'lucide-react-native';
import { ValidationError } from '@/types/auth';
import StableTextInput from '@/components/ui/StableTextInput';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  danger: '#dc3545',
};

interface BasicInfoData {
  name: string;
  cpf: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface BasicInfoFormProps {
  data: BasicInfoData;
  onChange: (data: BasicInfoData) => void;
  errors: ValidationError[];
}

const BasicInfoForm = memo(({ data, onChange, errors }: BasicInfoFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const getFieldError = (field: string) => {
    return errors.find(error => error.field === field)?.message;
  };

  // Store plain text values, formatting will be done on submit
  const handleCPFChange = useCallback((text: string) => {
    onChange({ ...data, cpf: text });
  }, [data, onChange]);

  const handlePhoneChange = useCallback((text: string) => {
    onChange({ ...data, phone: text });
  }, [data, onChange]);

  const handleNameChange = useCallback((text: string) => {
    onChange({ ...data, name: text });
  }, [data, onChange]);

  const handleEmailChange = useCallback((text: string) => {
    onChange({ ...data, email: text.toLowerCase() });
  }, [data, onChange]);

  const handlePasswordChange = useCallback((text: string) => {
    onChange({ ...data, password: text });
  }, [data, onChange]);

  const handleConfirmPasswordChange = useCallback((text: string) => {
    onChange({ ...data, confirmPassword: text });
  }, [data, onChange]);

  const toggleShowPassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const toggleShowConfirmPassword = useCallback(() => {
    setShowConfirmPassword(prev => !prev);
  }, []);

  const InputField = ({ 
    icon: Icon, 
    placeholder, 
    value, 
    onChangeText, 
    error, 
    secureTextEntry = false,
    keyboardType = 'default',
    maxLength,
    showToggle = false,
    onToggleShow
  }: {
    icon: any;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    error?: string;
    secureTextEntry?: boolean;
    keyboardType?: any;
    maxLength?: number;
    showToggle?: boolean;
    onToggleShow?: () => void;
  }) => (
    <View style={styles.inputGroup}>
      <View style={[styles.inputContainer, error && styles.inputContainerError]}>
        <Icon size={20} color={error ? colors.danger : colors.darkGray} />
        <StableTextInput
          style={styles.input}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor={colors.darkGray}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          maxLength={maxLength}
          autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
        />
        {showToggle && (
          <TouchableOpacity onPress={onToggleShow}>
            <Text style={styles.toggleText}>
              {secureTextEntry ? 'Mostrar' : 'Ocultar'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.formTitle}>Informações Básicas</Text>
      <Text style={styles.formSubtitle}>
        Preencha seus dados pessoais para criar sua conta
      </Text>

      <InputField
        icon={User}
        placeholder="Nome completo"
        value={data.name}
        onChangeText={handleNameChange}
        error={getFieldError('name')}
      />

      <InputField
        icon={CreditCard}
        placeholder="CPF"
        value={data.cpf}
        onChangeText={handleCPFChange}
        error={getFieldError('cpf')}
        keyboardType="numeric"
      />

      <InputField
        icon={Mail}
        placeholder="E-mail"
        value={data.email}
        onChangeText={handleEmailChange}
        error={getFieldError('email')}
        keyboardType="email-address"
      />

      <InputField
        icon={Phone}
        placeholder="Telefone"
        value={data.phone}
        onChangeText={handlePhoneChange}
        error={getFieldError('phone')}
        keyboardType="phone-pad"
      />

      <InputField
        icon={Lock}
        placeholder="Senha"
        value={data.password}
        onChangeText={handlePasswordChange}
        error={getFieldError('password')}
        secureTextEntry={!showPassword}
        showToggle={true}
        onToggleShow={toggleShowPassword}
      />

      <InputField
        icon={Lock}
        placeholder="Confirmar senha"
        value={data.confirmPassword}
        onChangeText={handleConfirmPasswordChange}
        error={getFieldError('confirmPassword')}
        secureTextEntry={!showConfirmPassword}
        showToggle={true}
        onToggleShow={toggleShowConfirmPassword}
      />

      <View style={styles.passwordRequirements}>
        <Text style={styles.requirementsTitle}>Requisitos da senha:</Text>
        <Text style={styles.requirementText}>• Mínimo 8 caracteres</Text>
        <Text style={styles.requirementText}>• Pelo menos uma letra maiúscula</Text>
        <Text style={styles.requirementText}>• Pelo menos uma letra minúscula</Text>
        <Text style={styles.requirementText}>• Pelo menos um número</Text>
      </View>
    </View>
  );
}
)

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
  passwordRequirements: {
    backgroundColor: '#f0f8ff',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  requirementsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  requirementText: {
    fontSize: 12,
    color: colors.secondary,
    marginBottom: 4,
    lineHeight: 16,
  },
});

export default BasicInfoForm