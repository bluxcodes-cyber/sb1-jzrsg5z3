import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, GraduationCap, UserCheck, Car, ChevronLeft, CircleCheck as CheckCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole, RegisterData, VehicleInfo, LoginCredentials } from '@/types/auth';
import { ValidationUtils } from '@/utils/validation';
import BasicInfoForm from '@/components/forms/BasicInfoForm';
import VehicleInfoForm from '@/components/forms/VehicleInfoForm';
import LoginForm from '@/components/forms/LoginForm';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  success: '#28a745',
  danger: '#dc3545',
};

const userTypes = [
  {
    key: 'student' as UserRole,
    label: 'Aluno',
    description: 'Aprender a dirigir e solicitar corridas',
    icon: GraduationCap,
  },
  {
    key: 'instructor' as UserRole,
    label: 'Instrutor',
    description: 'Ensinar direção e oferecer corridas',
    icon: UserCheck,
  },
  {
    key: 'driver' as UserRole,
    label: 'Motorista',
    description: 'Oferecer corridas como Uber',
    icon: Car,
  },
];

type AuthStep = 'login' | 'role-selection' | 'basic-info' | 'vehicle-info' | 'success' | 'pending-approval';

export default function AuthScreen() {
  const [currentStep, setCurrentStep] = useState<AuthStep>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    cpf: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [vehicleInfo, setVehicleInfo] = useState<VehicleInfo>({
    brand: '',
    model: '',
    year: 0,
    plate: '',
    color: '',
    cnhCategory: '',
    crlvDocument: '',
  });
  const [loginData, setLoginData] = useState<LoginCredentials>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<any[]>([]);
  
  const { login, register, loading, error } = useAuth();
  const router = useRouter();

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Mobilidade Inteligente e Ensino de Direção</Text>
    </View>
  );

  const StepIndicator = () => {
    if (currentStep === 'login' || currentStep === 'success' || currentStep === 'pending-approval') {
      return null;
    }

    const steps = selectedRole === 'student' 
      ? ['role-selection', 'basic-info']
      : ['role-selection', 'basic-info', 'vehicle-info'];
    
    const currentIndex = steps.indexOf(currentStep);

    return (
      <View style={styles.stepIndicator}>
        {steps.map((step, index) => (
          <View key={step} style={styles.stepContainer}>
            <View style={[
              styles.stepCircle,
              index <= currentIndex && styles.stepCircleActive
            ]}>
              <Text style={[
                styles.stepNumber,
                index <= currentIndex && styles.stepNumberActive
              ]}>
                {index + 1}
              </Text>
            </View>
            {index < steps.length - 1 && (
              <View style={[
                styles.stepLine,
                index < currentIndex && styles.stepLineActive
              ]} />
            )}
          </View>
        ))}
      </View>
    );
  };

  const validateBasicInfo = () => {
    const validationErrors = [];
    
    const nameError = ValidationUtils.validateName(basicInfo.name);
    if (nameError) validationErrors.push(nameError);
    
    const cpfError = ValidationUtils.validateCPF(basicInfo.cpf);
    if (cpfError) validationErrors.push(cpfError);
    
    const emailError = ValidationUtils.validateEmail(basicInfo.email);
    if (emailError) validationErrors.push(emailError);
    
    const phoneError = ValidationUtils.validatePhone(basicInfo.phone);
    if (phoneError) validationErrors.push(phoneError);
    
    const passwordError = ValidationUtils.validatePassword(basicInfo.password);
    if (passwordError) validationErrors.push(passwordError);
    
    const confirmPasswordError = ValidationUtils.validateConfirmPassword(
      basicInfo.password, 
      basicInfo.confirmPassword
    );
    if (confirmPasswordError) validationErrors.push(confirmPasswordError);
    
    return validationErrors;
  };

  const validateVehicleInfo = () => {
    const validationErrors = [];
    
    if (!vehicleInfo.brand) {
      validationErrors.push({ field: 'brand', message: 'Marca é obrigatória' });
    }
    
    if (!vehicleInfo.model) {
      validationErrors.push({ field: 'model', message: 'Modelo é obrigatório' });
    }
    
    const yearError = ValidationUtils.validateYear(vehicleInfo.year?.toString() || '');
    if (yearError) validationErrors.push(yearError);
    
    const plateError = ValidationUtils.validatePlate(vehicleInfo.plate);
    if (plateError) validationErrors.push(plateError);
    
    if (!vehicleInfo.color) {
      validationErrors.push({ field: 'color', message: 'Cor é obrigatória' });
    }
    
    const cnhError = ValidationUtils.validateCNHCategory(vehicleInfo.cnhCategory);
    if (cnhError) validationErrors.push(cnhError);
    
    if (!vehicleInfo.crlvDocument) {
      validationErrors.push({ field: 'crlvDocument', message: 'Número do CRLV é obrigatório' });
    }
    
    return validationErrors;
  };

  const handleNext = () => {
    setErrors([]);
    
    if (currentStep === 'role-selection') {
      setCurrentStep('basic-info');
    } else if (currentStep === 'basic-info') {
      const validationErrors = validateBasicInfo();
      if (validationErrors.length > 0) {
        setErrors(validationErrors);
        return;
      }
      
      if (selectedRole === 'student') {
        handleRegister();
      } else {
        setCurrentStep('vehicle-info');
      }
    } else if (currentStep === 'vehicle-info') {
      const validationErrors = validateVehicleInfo();
      if (validationErrors.length > 0) {
        setErrors(validationErrors);
        return;
      }
      
      handleRegister();
    }
  };

  const handleBack = () => {
    if (currentStep === 'basic-info') {
      setCurrentStep('role-selection');
    } else if (currentStep === 'vehicle-info') {
      setCurrentStep('basic-info');
    }
  };

  const handleLogin = async () => {
    try {
      await login(loginData);
      router.replace('/(tabs)');
    } catch (err) {
      // Error is handled by AuthContext
    }
  };

  const handleRegister = async () => {
    try {
      // Format data before submission (not during typing)
      const formattedBasicInfo = {
        ...basicInfo,
        cpf: ValidationUtils.formatCPF(basicInfo.cpf),
        phone: ValidationUtils.formatPhone(basicInfo.phone),
      };
      
      const formattedVehicleInfo = selectedRole !== 'student' ? {
        ...vehicleInfo,
        plate: ValidationUtils.formatPlate(vehicleInfo.plate),
      } : undefined;
      
      const registerData: RegisterData = {
        ...formattedBasicInfo,
        role: selectedRole,
        ...(selectedRole !== 'student' && { vehicleInfo: formattedVehicleInfo }),
      };
      
      await register(registerData);
      
      if (selectedRole === 'student') {
        setCurrentStep('success');
        setTimeout(() => {
          router.replace('/(tabs)');
        }, 2000);
      } else {
        setCurrentStep('pending-approval');
      }
    } catch (err) {
      // Error is handled by AuthContext
    }
  };

  const RoleSelection = () => (
    <View style={styles.roleSelectionContainer}>
      <Text style={styles.roleTitle}>Como você quer usar o DRIROAD?</Text>
      <View style={styles.roleButtons}>
        {userTypes.map((type) => (
          <TouchableOpacity
            key={type.key}
            style={[
              styles.roleButton,
              selectedRole === type.key && styles.roleButtonSelected
            ]}
            onPress={() => setSelectedRole(type.key)}>
            <type.icon 
              size={32} 
              color={selectedRole === type.key ? colors.secondary : colors.darkGray} 
            />
            <Text style={[
              styles.roleButtonText,
              selectedRole === type.key && styles.roleButtonTextSelected
            ]}>
              {type.label}
            </Text>
            <Text style={[
              styles.roleDescription,
              selectedRole === type.key && styles.roleDescriptionSelected
            ]}>
              {type.description}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const SuccessScreen = () => (
    <View style={styles.successContainer}>
      <CheckCircle size={80} color={colors.success} />
      <Text style={styles.successTitle}>Conta Criada com Sucesso!</Text>
      <Text style={styles.successText}>
        Bem-vindo ao DRIROAD! Você já pode começar a usar o aplicativo.
      </Text>
    </View>
  );

  const PendingApprovalScreen = () => (
    <View style={styles.pendingContainer}>
      <User size={80} color={colors.darkGray} />
      <Text style={styles.pendingTitle}>Conta Criada!</Text>
      <Text style={styles.pendingText}>
        Sua conta foi criada com sucesso. Nossos administradores irão revisar seus dados e documentos.
      </Text>
      <Text style={styles.pendingSubtext}>
        Você receberá um e-mail quando sua conta for aprovada e poderá começar a usar o DRIROAD.
      </Text>
      <TouchableOpacity 
        style={styles.backToLoginButton}
        onPress={() => setCurrentStep('login')}>
        <Text style={styles.backToLoginText}>Voltar ao Login</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'login':
        return (
          <LoginForm
            data={loginData}
            onChange={setLoginData}
            onLogin={handleLogin}
            onSwitchToRegister={() => setCurrentStep('role-selection')}
            loading={loading}
            error={error}
          />
        );
      case 'role-selection':
        return <RoleSelection />;
      case 'basic-info':
        return (
          <BasicInfoForm
            data={basicInfo}
            onChange={setBasicInfo}
            errors={errors}
          />
        );
      case 'vehicle-info':
        return (
          <VehicleInfoForm
            data={vehicleInfo}
            onChange={setVehicleInfo}
            errors={errors}
            userRole={selectedRole as 'instructor' | 'driver'}
          />
        );
      case 'success':
        return <SuccessScreen />;
      case 'pending-approval':
        return <PendingApprovalScreen />;
      default:
        return null;
    }
  };

  const getActionButtons = () => {
    if (currentStep === 'login' || currentStep === 'success' || currentStep === 'pending-approval') {
      return null;
    }

    return (
      <View style={styles.actionButtons}>
        {currentStep !== 'role-selection' && (
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <ChevronLeft size={20} color={colors.secondary} />
            <Text style={styles.backButtonText}>Voltar</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity 
          style={[styles.nextButton, loading && styles.nextButtonDisabled]}
          onPress={handleNext}
          disabled={loading}>
          <Text style={styles.nextButtonText}>
            {loading ? 'Carregando...' : 
             currentStep === 'role-selection' ? 'Continuar' :
             currentStep === 'basic-info' && selectedRole === 'student' ? 'Criar Conta' :
             currentStep === 'basic-info' ? 'Próximo' :
             'Finalizar Cadastro'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      {currentStep === 'login' && (
        <View style={styles.switchContainer}>
          <Text style={styles.switchText}>Não tem uma conta?</Text>
          <TouchableOpacity onPress={() => setCurrentStep('role-selection')}>
            <Text style={styles.switchLink}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      )}
      
      <StepIndicator />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderCurrentStep()}
      </ScrollView>
      
      {getActionButtons()}
      
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorMessage}>{error}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: colors.secondary,
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  logoDri: {
    color: colors.white,
  },
  logoRoad: {
    color: colors.primary,
  },
  logoSubtitle: {
    color: colors.white,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.8,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: colors.gray,
  },
  switchText: {
    fontSize: 14,
    color: colors.darkGray,
  },
  switchLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 4,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: colors.gray,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.darkGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    backgroundColor: colors.primary,
    borderColor: colors.secondary,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.darkGray,
  },
  stepNumberActive: {
    color: colors.secondary,
  },
  stepLine: {
    width: 40,
    height: 2,
    backgroundColor: colors.darkGray,
    marginHorizontal: 8,
  },
  stepLineActive: {
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  roleSelectionContainer: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 32,
    textAlign: 'center',
  },
  roleButtons: {
    gap: 20,
  },
  roleButton: {
    backgroundColor: colors.gray,
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  roleButtonSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.secondary,
  },
  roleButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginTop: 16,
    marginBottom: 8,
  },
  roleButtonTextSelected: {
    color: colors.secondary,
  },
  roleDescription: {
    fontSize: 14,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 20,
  },
  roleDescriptionSelected: {
    color: colors.secondary,
    opacity: 0.8,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  successText: {
    fontSize: 16,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 24,
  },
  pendingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  pendingTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  pendingText: {
    fontSize: 16,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 16,
  },
  pendingSubtext: {
    fontSize: 14,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  backToLoginButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  backToLoginText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.secondary,
    marginRight: 12,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 4,
  },
  nextButton: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  errorContainer: {
    backgroundColor: colors.danger,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  errorMessage: {
    fontSize: 14,
    color: colors.white,
    textAlign: 'center',
    fontWeight: '600',
  },
});