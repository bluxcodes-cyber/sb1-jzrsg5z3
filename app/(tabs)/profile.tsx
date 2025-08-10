import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Star, MapPin, Car, CreditCard, Bell, Shield, CircleHelp as HelpCircle, LogOut, Settings, TrendingUp, Calendar, Award, BookOpen, DollarSign, CreditCard as Edit3, Camera } from 'lucide-react-native';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  success: '#28a745',
  danger: '#dc3545',
  warning: '#ffc107',
};

const userStats = {
  trips: 45,
  lessons: 12,
  rating: 4.8,
  earnings: 1250.00,
  totalDistance: 890,
  completedTests: 8,
};

const achievements = [
  { id: 1, name: 'Primeira Corrida', description: 'Complete sua primeira viagem', completed: true },
  { id: 2, name: '50 Corridas', description: 'Complete 50 viagens', completed: false, progress: 45 },
  { id: 3, name: 'Avaliação 5 Estrelas', description: 'Mantenha 5 estrelas por 10 corridas', completed: true },
  { id: 4, name: 'Instrutor Favorito', description: 'Seja avaliado como favorito', completed: false, progress: 3 },
];

const paymentMethods = [
  { id: 1, type: 'Cartão de Crédito', last4: '1234', brand: 'Visa', default: true },
  { id: 2, type: 'PIX', info: 'joao.silva@email.com', default: false },
  { id: 3, type: 'Cartão de Débito', last4: '5678', brand: 'Mastercard', default: false },
];

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [editData, setEditData] = useState({
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(11) 99999-9999',
  });

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Perfil</Text>
    </View>
  );

  const ProfileHeader = () => (
    <View style={styles.profileHeader}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>JS</Text>
        <View style={styles.onlineIndicator} />
        <TouchableOpacity style={styles.cameraButton}>
          <Camera size={16} color={colors.secondary} />
        </TouchableOpacity>
      </View>
      <View style={styles.profileInfo}>
        <Text style={styles.profileName}>João Silva</Text>
        <Text style={styles.profileEmail}>joao.silva@email.com</Text>
        <View style={styles.ratingContainer}>
          <Star size={16} color={colors.primary} fill={colors.primary} />
          <Text style={styles.profileRating}>{userStats.rating}</Text>
          <Text style={styles.profileTrips}>• {userStats.trips} viagens</Text>
        </View>
        <View style={styles.badgeContainer}>
          <View style={styles.userBadge}>
            <Text style={styles.badgeText}>Passageiro Premium</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.editButton}
        onPress={() => setShowEditModal(true)}>
        <Edit3 size={20} color={colors.secondary} />
      </TouchableOpacity>
    </View>
  );

  const StatsGrid = () => (
    <View style={styles.statsGrid}>
      <View style={styles.statCard}>
        <Car size={24} color={colors.secondary} />
        <Text style={styles.statNumber}>{userStats.trips}</Text>
        <Text style={styles.statLabel}>Corridas</Text>
      </View>
      <View style={styles.statCard}>
        <BookOpen size={24} color={colors.secondary} />
        <Text style={styles.statNumber}>{userStats.lessons}</Text>
        <Text style={styles.statLabel}>Aulas</Text>
      </View>
      <View style={styles.statCard}>
        <TrendingUp size={24} color={colors.success} />
        <Text style={styles.statNumber}>{userStats.totalDistance}km</Text>
        <Text style={styles.statLabel}>Distância</Text>
      </View>
      <View style={styles.statCard}>
        <Award size={24} color={colors.warning} />
        <Text style={styles.statNumber}>{userStats.completedTests}</Text>
        <Text style={styles.statLabel}>Simulados</Text>
      </View>
    </View>
  );

  const AchievementsPreview = () => (
    <View style={styles.achievementsContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Conquistas</Text>
        <TouchableOpacity onPress={() => setShowAchievements(true)}>
          <Text style={styles.seeAllText}>Ver todas</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {achievements.slice(0, 3).map((achievement) => (
          <View key={achievement.id} style={styles.achievementCard}>
            <View style={[
              styles.achievementIcon,
              achievement.completed ? styles.achievementCompleted : styles.achievementPending
            ]}>
              <Award size={20} color={achievement.completed ? colors.primary : colors.darkGray} />
            </View>
            <Text style={styles.achievementName}>{achievement.name}</Text>
            {!achievement.completed && achievement.progress && (
              <View style={styles.achievementProgress}>
                <View style={styles.progressBarSmall}>
                  <View style={[
                    styles.progressFillSmall, 
                    { width: `${(achievement.progress / 50) * 100}%` }
                  ]} />
                </View>
                <Text style={styles.progressText}>{achievement.progress}/50</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const MenuSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <View style={styles.menuSection}>
      <Text style={styles.menuSectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const MenuItem = ({ 
    icon: Icon, 
    title, 
    subtitle, 
    onPress, 
    rightComponent,
    danger,
    badge 
  }: { 
    icon: any, 
    title: string, 
    subtitle?: string, 
    onPress: () => void,
    rightComponent?: React.ReactNode,
    danger?: boolean,
    badge?: string
  }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <View style={[styles.menuItemIcon, danger && styles.menuItemIconDanger]}>
          <Icon size={20} color={danger ? colors.danger : colors.secondary} />
        </View>
        <View style={styles.menuItemContent}>
          <View style={styles.menuItemTitleContainer}>
            <Text style={[styles.menuItemTitle, danger && styles.menuItemTitleDanger]}>
              {title}
            </Text>
            {badge && (
              <View style={styles.menuBadge}>
                <Text style={styles.menuBadgeText}>{badge}</Text>
              </View>
            )}
          </View>
          {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent && <View style={styles.menuItemRight}>{rightComponent}</View>}
    </TouchableOpacity>
  );

  const EditProfileModal = () => (
    <Modal
      visible={showEditModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowEditModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.editModalContent}>
          <Text style={styles.modalTitle}>Editar Perfil</Text>
          
          <View style={styles.editForm}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Nome Completo</Text>
              <TextInput
                style={styles.editInput}
                value={editData.name}
                onChangeText={(text) => setEditData({...editData, name: text})}
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>E-mail</Text>
              <TextInput
                style={styles.editInput}
                value={editData.email}
                onChangeText={(text) => setEditData({...editData, email: text})}
                keyboardType="email-address"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Telefone</Text>
              <TextInput
                style={styles.editInput}
                value={editData.phone}
                onChangeText={(text) => setEditData({...editData, phone: text})}
                keyboardType="phone-pad"
              />
            </View>
          </View>
          
          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setShowEditModal(false)}>
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.saveButton}
              onPress={() => setShowEditModal(false)}>
              <Text style={styles.saveButtonText}>Salvar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const PaymentMethodsModal = () => (
    <Modal
      visible={showPaymentModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowPaymentModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.paymentModalContent}>
          <Text style={styles.modalTitle}>Métodos de Pagamento</Text>
          
          {paymentMethods.map((method) => (
            <View key={method.id} style={styles.paymentMethodCard}>
              <View style={styles.paymentMethodInfo}>
                <Text style={styles.paymentMethodType}>{method.type}</Text>
                <Text style={styles.paymentMethodDetails}>
                  {method.last4 ? `**** ${method.last4}` : method.info}
                </Text>
                {method.brand && (
                  <Text style={styles.paymentMethodBrand}>{method.brand}</Text>
                )}
              </View>
              {method.default && (
                <View style={styles.defaultBadge}>
                  <Text style={styles.defaultBadgeText}>Padrão</Text>
                </View>
              )}
            </View>
          ))}
          
          <TouchableOpacity style={styles.addPaymentButton}>
            <Text style={styles.addPaymentButtonText}>+ Adicionar Método</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.closeModalButton}
            onPress={() => setShowPaymentModal(false)}>
            <Text style={styles.closeModalButtonText}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const AchievementsModal = () => (
    <Modal
      visible={showAchievements}
      transparent
      animationType="slide"
      onRequestClose={() => setShowAchievements(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.achievementsModalContent}>
          <Text style={styles.modalTitle}>Todas as Conquistas</Text>
          
          <ScrollView showsVerticalScrollIndicator={false}>
            {achievements.map((achievement) => (
              <View key={achievement.id} style={styles.achievementFullCard}>
                <View style={styles.achievementFullHeader}>
                  <View style={[
                    styles.achievementFullIcon,
                    achievement.completed ? styles.achievementCompleted : styles.achievementPending
                  ]}>
                    <Award size={24} color={achievement.completed ? colors.primary : colors.darkGray} />
                  </View>
                  <View style={styles.achievementFullInfo}>
                    <Text style={styles.achievementFullName}>{achievement.name}</Text>
                    <Text style={styles.achievementFullDescription}>{achievement.description}</Text>
                    {!achievement.completed && achievement.progress && (
                      <View style={styles.achievementFullProgress}>
                        <View style={styles.progressBar}>
                          <View style={[
                            styles.progressFill, 
                            { width: `${(achievement.progress / 50) * 100}%` }
                          ]} />
                        </View>
                        <Text style={styles.progressTextFull}>{achievement.progress}/50</Text>
                      </View>
                    )}
                  </View>
                  {achievement.completed && (
                    <View style={styles.completedCheckmark}>
                      <Text style={styles.checkmarkText}>✓</Text>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </ScrollView>
          
          <TouchableOpacity 
            style={styles.closeModalButton}
            onPress={() => setShowAchievements(false)}>
            <Text style={styles.closeModalButtonText}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <ProfileHeader />
        <StatsGrid />
        <AchievementsPreview />
        
        <MenuSection title="Conta">
          <MenuItem
            icon={User}
            title="Informações Pessoais"
            subtitle="Editar dados do perfil"
            onPress={() => setShowEditModal(true)}
          />
          <MenuItem
            icon={Shield}
            title="Documentos"
            subtitle="CNH, CRLV e outros documentos"
            onPress={() => {}}
            badge="2"
          />
          <MenuItem
            icon={CreditCard}
            title="Métodos de Pagamento"
            subtitle="Cartões e Pix cadastrados"
            onPress={() => setShowPaymentModal(true)}
          />
          <MenuItem
            icon={Award}
            title="Conquistas"
            subtitle="Ver todas as conquistas desbloqueadas"
            onPress={() => setShowAchievements(true)}
            badge="3"
          />
        </MenuSection>

        <MenuSection title="Atividade">
          <MenuItem
            icon={Calendar}
            title="Histórico de Aulas"
            subtitle="Ver todas as aulas realizadas"
            onPress={() => {}}
          />
          <MenuItem
            icon={Car}
            title="Histórico de Corridas"
            subtitle="Ver todas as viagens realizadas"
            onPress={() => {}}
          />
          <MenuItem
            icon={TrendingUp}
            title="Relatórios Financeiros"
            subtitle="Ganhos e gastos detalhados"
            onPress={() => {}}
          />
        </MenuSection>

        <MenuSection title="Configurações">
          <MenuItem
            icon={Bell}
            title="Notificações"
            subtitle="Alertas e avisos"
            onPress={() => {}}
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.gray, true: colors.primary }}
                thumbColor={colors.white}
              />
            }
          />
          <MenuItem
            icon={MapPin}
            title="Localização"
            subtitle="Compartilhar localização"
            onPress={() => {}}
            rightComponent={
              <Switch
                value={locationEnabled}
                onValueChange={setLocationEnabled}
                trackColor={{ false: colors.gray, true: colors.primary }}
                thumbColor={colors.white}
              />
            }
          />
          <MenuItem
            icon={Settings}
            title="Preferências"
            subtitle="Idioma, tema e outras configurações"
            onPress={() => {}}
          />
        </MenuSection>

        <MenuSection title="Suporte">
          <MenuItem
            icon={HelpCircle}
            title="Central de Ajuda"
            subtitle="FAQ e tutoriais"
            onPress={() => {}}
          />
          <MenuItem
            icon={LogOut}
            title="Sair"
            onPress={() => {}}
            danger
          />
        </MenuSection>
      </ScrollView>

      <EditProfileModal />
      <PaymentMethodsModal />
      <AchievementsModal />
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
    paddingVertical: 16,
    backgroundColor: colors.secondary,
  },
  logoText: {
    fontSize: 32,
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
    marginTop: 4,
    opacity: 0.8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    position: 'relative',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.success,
    borderWidth: 3,
    borderColor: colors.white,
  },
  cameraButton: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  profileRating: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 4,
  },
  profileTrips: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 4,
  },
  badgeContainer: {
    flexDirection: 'row',
  },
  userBadge: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.primary,
  },
  editButton: {
    padding: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.gray,
    paddingVertical: 20,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
  },
  achievementsContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  seeAllText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  achievementCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
    width: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  achievementCompleted: {
    backgroundColor: colors.secondary,
  },
  achievementPending: {
    backgroundColor: colors.gray,
  },
  achievementName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.secondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  achievementProgress: {
    width: '100%',
    alignItems: 'center',
  },
  progressBarSmall: {
    width: '100%',
    height: 4,
    backgroundColor: colors.gray,
    borderRadius: 2,
    marginBottom: 4,
  },
  progressFillSmall: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 10,
    color: colors.darkGray,
  },
  menuSection: {
    marginBottom: 32,
  },
  menuSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemIconDanger: {
    backgroundColor: '#ffebee',
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
  menuItemTitleDanger: {
    color: colors.danger,
  },
  menuBadge: {
    backgroundColor: colors.danger,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  menuBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: colors.darkGray,
    marginTop: 2,
  },
  menuItemRight: {
    marginLeft: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  editModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  editForm: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: 8,
  },
  editInput: {
    backgroundColor: colors.gray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: colors.secondary,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  saveButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  paymentModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  paymentMethodCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  paymentMethodInfo: {
    flex: 1,
  },
  paymentMethodType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  paymentMethodDetails: {
    fontSize: 14,
    color: colors.darkGray,
    marginTop: 2,
  },
  paymentMethodBrand: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 2,
  },
  defaultBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  defaultBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  addPaymentButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  addPaymentButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  closeModalButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeModalButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  achievementsModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '90%',
  },
  achievementFullCard: {
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  achievementFullHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementFullIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  achievementFullInfo: {
    flex: 1,
  },
  achievementFullName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  achievementFullDescription: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 8,
  },
  achievementFullProgress: {
    width: '100%',
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.white,
    borderRadius: 3,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  progressTextFull: {
    fontSize: 12,
    color: colors.darkGray,
  },
  completedCheckmark: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
});