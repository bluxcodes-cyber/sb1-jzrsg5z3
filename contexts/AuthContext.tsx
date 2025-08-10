import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, RegisterData, LoginCredentials, AccountStatus } from '@/types/auth';
import { ValidationUtils } from '@/utils/validation';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  switchToDriverMode: () => void;
  switchToInstructorMode: () => void;
  isDriverMode: boolean;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock database para simular usuários cadastrados
const mockUsers: User[] = [
  {
    id: '1',
    name: 'João Silva',
    cpf: '123.456.789-00',
    email: 'joao@email.com',
    phone: '(11) 99999-9999',
    role: 'student',
    status: 'active',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Carlos Instrutor',
    cpf: '987.654.321-00',
    email: 'carlos@email.com',
    phone: '(11) 88888-8888',
    role: 'instructor',
    status: 'approved',
    createdAt: '2024-01-10',
    vehicleInfo: {
      brand: 'Volkswagen',
      model: 'Polo',
      year: 2022,
      plate: 'ABC-1234',
      color: 'Branco',
      cnhCategory: 'B',
      crlvDocument: 'CRLV123456',
    },
    isInstructorWithDriverAccess: true,
    approvedAt: '2024-01-12',
  },
  {
    id: '3',
    name: 'Ana Motorista',
    cpf: '456.789.123-00',
    email: 'ana@email.com',
    phone: '(11) 77777-7777',
    role: 'driver',
    status: 'approved',
    createdAt: '2024-01-08',
    vehicleInfo: {
      brand: 'Honda',
      model: 'Civic',
      year: 2021,
      plate: 'XYZ-5678',
      color: 'Prata',
      cnhCategory: 'B',
      crlvDocument: 'CRLV789012',
    },
    approvedAt: '2024-01-10',
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isDriverMode, setIsDriverMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Buscar usuário no mock database
      const foundUser = mockUsers.find(u => u.email === credentials.email);
      
      if (!foundUser) {
        throw new Error('E-mail não encontrado');
      }
      
      // Simular verificação de senha (em produção seria hash comparison)
      if (credentials.password.length < 6) {
        throw new Error('Senha incorreta');
      }
      
      // Verificar status da conta
      if (foundUser.role !== 'student' && foundUser.status !== 'approved') {
        if (foundUser.status === 'pending') {
          throw new Error('Sua conta está aguardando aprovação do administrador');
        } else if (foundUser.status === 'rejected') {
          throw new Error('Sua conta foi rejeitada. Entre em contato com o suporte');
        }
      }
      
      setUser(foundUser);
      setIsDriverMode(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro no login');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: RegisterData) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate password hashing (done at submission time, not during typing)
      const hashedPassword = await simulatePasswordHashing(userData.password);
      
      // Verificar se e-mail já existe
      const existingUser = mockUsers.find(u => u.email === userData.email);
      if (existingUser) {
        throw new Error('E-mail já está em uso');
      }
      
      // Verificar se CPF já existe
      const existingCPF = mockUsers.find(u => u.cpf === userData.cpf);
      if (existingCPF) {
        throw new Error('CPF já está cadastrado');
      }
      
      // Criar novo usuário
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        cpf: userData.cpf,
        email: userData.email,
        phone: userData.phone,
        role: userData.role,
        status: userData.role === 'student' ? 'active' : 'pending',
        createdAt: new Date().toISOString().split('T')[0],
        hashedPassword, // Store hashed password (simulation)
        ...(userData.role !== 'student' && userData.vehicleInfo && {
          vehicleInfo: userData.vehicleInfo,
          ...(userData.role === 'instructor' && { isInstructorWithDriverAccess: true }),
        }),
      } as User;
      
      // Adicionar ao mock database
      mockUsers.push(newUser);
      
      // Se for aluno, fazer login automático
      if (userData.role === 'student') {
        setUser(newUser);
      } else {
        // Para instrutor/motorista, não fazer login automático (aguardar aprovação)
        setUser(null);
      }
      
      setIsDriverMode(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro no cadastro');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Simulate async password hashing (moved from real-time to submission)
  const simulatePasswordHashing = async (password: string): Promise<string> => {
    // Simulate hashing delay without blocking UI
    return new Promise(resolve => {
      setTimeout(() => {
        // Mock hash - in production use bcrypt or similar
        resolve(`hashed_${password}_${Date.now()}`);
      }, 100);
    });
  };

  const logout = () => {
    setUser(null);
    setIsDriverMode(false);
    setError(null);
  };

  const switchToDriverMode = () => {
    if (user?.role === 'instructor' && 'isInstructorWithDriverAccess' in user && user.isInstructorWithDriverAccess) {
      setIsDriverMode(true);
    }
  };

  const switchToInstructorMode = () => {
    setIsDriverMode(false);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      switchToDriverMode,
      switchToInstructorMode,
      isDriverMode,
      loading,
      error,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}