import { ValidationError } from '@/types/auth';

export class ValidationUtils {
  static validateEmail(email: string): ValidationError | null {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      return { field: 'email', message: 'E-mail é obrigatório' };
    }
    if (!emailRegex.test(email)) {
      return { field: 'email', message: 'E-mail deve ter um formato válido' };
    }
    return null;
  }

  static validateCPF(cpf: string): ValidationError | null {
    if (!cpf) {
      return { field: 'cpf', message: 'CPF é obrigatório' };
    }
    
    // Remove formatação
    const cleanCPF = cpf.replace(/[^\d]/g, '');
    
    if (cleanCPF.length !== 11) {
      return { field: 'cpf', message: 'CPF deve ter 11 dígitos' };
    }
    
    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(cleanCPF)) {
      return { field: 'cpf', message: 'CPF inválido' };
    }
    
    // Validação dos dígitos verificadores
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
    }
    let remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.charAt(9))) {
      return { field: 'cpf', message: 'CPF inválido' };
    }
    
    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.charAt(10))) {
      return { field: 'cpf', message: 'CPF inválido' };
    }
    
    return null;
  }

  static validatePhone(phone: string): ValidationError | null {
    if (!phone) {
      return { field: 'phone', message: 'Telefone é obrigatório' };
    }
    
    const cleanPhone = phone.replace(/[^\d]/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 11) {
      return { field: 'phone', message: 'Telefone deve ter 10 ou 11 dígitos' };
    }
    
    return null;
  }

  static validatePassword(password: string): ValidationError | null {
    if (!password) {
      return { field: 'password', message: 'Senha é obrigatória' };
    }
    
    if (password.length < 8) {
      return { field: 'password', message: 'Senha deve ter pelo menos 8 caracteres' };
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
      return { field: 'password', message: 'Senha deve conter pelo menos uma letra minúscula' };
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      return { field: 'password', message: 'Senha deve conter pelo menos uma letra maiúscula' };
    }
    
    if (!/(?=.*\d)/.test(password)) {
      return { field: 'password', message: 'Senha deve conter pelo menos um número' };
    }
    
    return null;
  }

  static validateConfirmPassword(password: string, confirmPassword: string): ValidationError | null {
    if (!confirmPassword) {
      return { field: 'confirmPassword', message: 'Confirmação de senha é obrigatória' };
    }
    
    if (password !== confirmPassword) {
      return { field: 'confirmPassword', message: 'Senhas não coincidem' };
    }
    
    return null;
  }

  static validateName(name: string): ValidationError | null {
    if (!name) {
      return { field: 'name', message: 'Nome completo é obrigatório' };
    }
    
    if (name.length < 3) {
      return { field: 'name', message: 'Nome deve ter pelo menos 3 caracteres' };
    }
    
    if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(name)) {
      return { field: 'name', message: 'Nome deve conter apenas letras e espaços' };
    }
    
    return null;
  }

  static validatePlate(plate: string): ValidationError | null {
    if (!plate) {
      return { field: 'plate', message: 'Placa é obrigatória' };
    }
    
    // Formato brasileiro: ABC1234 ou ABC1D23 (Mercosul)
    const plateRegex = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
    const cleanPlate = plate.replace(/[^A-Z0-9]/g, '').toUpperCase();
    
    if (!plateRegex.test(cleanPlate)) {
      return { field: 'plate', message: 'Placa deve estar no formato ABC1234 ou ABC1D23' };
    }
    
    return null;
  }

  static validateYear(year: string): ValidationError | null {
    if (!year) {
      return { field: 'year', message: 'Ano é obrigatório' };
    }
    
    const yearNum = parseInt(year);
    const currentYear = new Date().getFullYear();
    
    if (isNaN(yearNum) || yearNum < 1990 || yearNum > currentYear + 1) {
      return { field: 'year', message: `Ano deve estar entre 1990 e ${currentYear + 1}` };
    }
    
    return null;
  }

  static validateCNHCategory(category: string): ValidationError | null {
    if (!category) {
      return { field: 'cnhCategory', message: 'Categoria da CNH é obrigatória' };
    }
    
    const validCategories = ['A', 'B', 'C', 'D', 'E', 'AB', 'AC', 'AD', 'AE'];
    if (!validCategories.includes(category.toUpperCase())) {
      return { field: 'cnhCategory', message: 'Categoria da CNH inválida' };
    }
    
    return null;
  }

  static formatCPF(cpf: string): string {
    const cleanCPF = cpf.replace(/[^\d]/g, '');
    return cleanCPF.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }

  static formatPhone(phone: string): string {
    const cleanPhone = phone.replace(/[^\d]/g, '');
    if (cleanPhone.length === 11) {
      return cleanPhone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (cleanPhone.length === 10) {
      return cleanPhone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return phone;
  }

  static formatPlate(plate: string): string {
    const cleanPlate = plate.replace(/[^A-Z0-9]/g, '').toUpperCase();
    if (cleanPlate.length === 7) {
      return cleanPlate.replace(/([A-Z]{3})([0-9][A-Z0-9][0-9]{2})/, '$1-$2');
    }
    return plate.toUpperCase();
  }
}