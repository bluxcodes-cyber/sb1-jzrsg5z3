export type UserRole = 'student' | 'instructor' | 'driver';
export type AccountStatus = 'pending' | 'approved' | 'rejected' | 'active';

export interface BaseUser {
  id: string;
  name: string;
  cpf: string;
  email: string;
  phone: string;
  role: UserRole;
  status: AccountStatus;
  createdAt: string;
  avatar?: string;
}

export interface Student extends BaseUser {
  role: 'student';
}

export interface VehicleInfo {
  brand: string;
  model: string;
  year: number;
  plate: string;
  color: string;
  cnhCategory: string;
  crlvDocument: string;
  vehiclePhoto?: string;
  insuranceDocument?: string;
  inspectionDocument?: string;
}

export interface Instructor extends BaseUser {
  role: 'instructor';
  vehicleInfo: VehicleInfo;
  isInstructorWithDriverAccess?: boolean;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
}

export interface Driver extends BaseUser {
  role: 'driver';
  vehicleInfo: VehicleInfo;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
}

export type User = Student | Instructor | Driver;

export interface RegisterData {
  // Dados básicos
  name: string;
  cpf: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  
  // Dados do veículo (apenas para instrutor/motorista)
  vehicleInfo?: VehicleInfo;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface ValidationError {
  field: string;
  message: string;
}