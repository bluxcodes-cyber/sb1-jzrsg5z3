import React, { useState, useCallback, memo } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { LoginCredentials } from '@/types/auth';
import StableTextInput from '@/components/ui/StableTextInput';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  danger: '#dc3545',
};

interface LoginFormProps {
  data: LoginCredentials;
  onChange: (data: LoginCredentials) => void;
  onLogin: () => void;
  onSwitchToRegister: () => void;
  loading: boolean;
  error: string | null;
}

const LoginForm = memo(({ 
  data, 
  onChange, 
  onLogin, 
  onSwitchToRegister, 
  loading, 
  error 
}: LoginFormProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleEmailChange = useCallback((text: string) => {
    onChange({ ...data, email: text.toLowerCase() });
  }, [data, onChange]);

  const handlePasswordChange = useCallback((text: string) => {
    onChange({ ...data, password: text });
  }, [data, onChange]);

  const toggleShowPassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const InputField = ({ 
    icon: Icon, 
    placeholder, 
    value, 
    onChangeText, 
    secureTextEntry = false,
    keyboardType = 'default'
  }: {
    icon: any;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: any;
  }) => (
    <View style={styles.inputContainer}>
      <Icon size={20} color={colors.darkGray} />
      <StableTextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={colors.darkGray}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
      />
      {placeholder.includes('Senha') && (
        <TouchableOpacity onPress={toggleShowPassword}>
          {showPassword ? (
            <EyeOff size={20} color={colors.darkGray} />
          ) : (
            <Eye size={20} color={colors.darkGray} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.formTitle}>Entrar na sua conta</Text>
      <Text style={styles.formSubtitle}>
        Acesse sua conta DRIROAD para continuar
      </Text>

      <View style={styles.form}>
        <InputField
          icon={Mail}
          placeholder="E-mail"
          value={data.email}
          onChangeText={handleEmailChange}
          keyboardType="email-address"
        />

        <InputField
          icon={Lock}
          placeholder="Senha"
          value={data.password}
          onChangeText={handlePasswordChange}
          secureTextEntry={!showPassword}
        />

        <TouchableOpacity 
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          onPress={onLogin}
          disabled={loading}>
          <Text style={styles.loginButtonText}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.demoCredentials}>
        <Text style={styles.demoTitle}>Contas de Demonstração:</Text>
        <Text style={styles.demoText}>Aluno: joao@email.com</Text>
        <Text style={styles.demoText}>Instrutor: carlos@email.com</Text>
        <Text style={styles.demoText}>Motorista: ana@email.com</Text>
        <Text style={styles.demoText}>Senha: qualquer senha com 6+ caracteres</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formTitle: {
    fontSize: 28,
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
  form: {
    marginBottom: 32,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
  },
  loginButton: {
    backgroundColor: colors.primary,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: 16,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: colors.darkGray,
  },
  demoCredentials: {
    backgroundColor: '#e8f4fd',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  demoText: {
    fontSize: 12,
    color: colors.secondary,
    marginBottom: 4,
    fontFamily: 'monospace',
  },
});

export default LoginForm;