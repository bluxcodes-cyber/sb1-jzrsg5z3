import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Clock, User, Star, DollarSign, TrendingUp, BookOpen, Car, Award, Plus, Filter, ChevronRight, ChartBar as BarChart3, Users, Target, CircleCheck as CheckCircle } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  success: '#28a745',
  warning: '#ffc107',
  danger: '#dc3545',
  info: '#17a2b8',
};

const instructorStats = {
  totalStudents: 24,
  activeStudents: 18,
  completedLessons: 156,
  monthlyEarnings: 4800.00,
  averageRating: 4.9,
  approvalRate: 94,
  nextExam: 8,
  availableSlots: 12,
};

const todaySchedule = [
  {
    id: 1,
    student: 'Maria Santos',
    time: '09:00',
    duration: '1h',
    type: 'Baliza',
    status: 'confirmada',
    location: 'Centro de Treinamento',
    price: 80,
    studentLevel: 'Iniciante',
  },
  {
    id: 2,
    student: 'Roberto Lima',
    time: '14:00',
    duration: '1h30min',
    type: 'Direção Defensiva',
    status: 'pendente',
    location: 'Rua da Consolação',
    price: 120,
    studentLevel: 'Intermediário',
  },
  {
    id: 3,
    student: 'Julia Mendes',
    time: '16:30',
    duration: '1h',
    type: 'Simulado Prático',
    status: 'confirmada',
    location: 'Centro de Treinamento',
    price: 100,
    studentLevel: 'Avançado',
  },
];

const students = [
  {
    id: 1,
    name: 'Maria Santos',
    avatar: 'MS',
    progress: 75,
    totalLessons: 12,
    completedLessons: 9,
    nextLesson: 'Hoje 09:00',
    practicalHours: 18,
    theoreticalScore: 88,
    status: 'ativo',
    phone: '(11) 99999-1111',
    joinDate: '15/01/2024',
  },
  {
    id: 2,
    name: 'Roberto Lima',
    avatar: 'RL',
    progress: 45,
    totalLessons: 15,
    completedLessons: 7,
    nextLesson: 'Hoje 14:00',
    practicalHours: 12,
    theoreticalScore: 76,
    status: 'ativo',
    phone: '(11) 99999-2222',
    joinDate: '22/01/2024',
  },
  {
    id: 3,
    name: 'Julia Mendes',
    avatar: 'JM',
    progress: 90,
    totalLessons: 10,
    completedLessons: 9,
    nextLesson: 'Amanhã 10:00',
    practicalHours: 22,
    theoreticalScore: 94,
    status: 'pronto_exame',
    phone: '(11) 99999-3333',
    joinDate: '08/01/2024',
  },
];

const monthlyGoals = {
  earnings: { current: 4800, target: 6000 },
  students: { current: 24, target: 30 },
  lessons: { current: 156, target: 200 },
  rating: { current: 4.9, target: 4.8 },
};

export default function InstructorDashboard() {
  const [selectedTab, setSelectedTab] = useState('dashboard');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [showNewLessonModal, setShowNewLessonModal] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);
  
  const { user, isDriverMode } = useAuth();

  // Verificar se o usuário é instrutor e não está no modo motorista
  if (user?.role !== 'instructor' || isDriverMode) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.restrictedContainer}>
          <BarChart3 size={64} color={colors.darkGray} />
          <Text style={styles.restrictedTitle}>Acesso Restrito</Text>
          <Text style={styles.restrictedText}>
            Esta área é exclusiva para instrutores de direção.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>Dashboard do Instrutor</Text>
    </View>
  );

  const TabSelector = () => {
    const tabs = [
      { key: 'dashboard', label: 'Dashboard' },
      { key: 'agenda', label: 'Agenda' },
      { key: 'alunos', label: 'Alunos' },
      { key: 'relatorios', label: 'Relatórios' },
    ];

    return (
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tab,
              selectedTab === tab.key && styles.tabActive
            ]}
            onPress={() => setSelectedTab(tab.key)}>
            <Text style={[
              styles.tabText,
              selectedTab === tab.key && styles.tabTextActive
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const StatsOverview = () => (
    <View style={styles.statsContainer}>
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Users size={24} color={colors.secondary} />
          <Text style={styles.statNumber}>{instructorStats.totalStudents}</Text>
          <Text style={styles.statLabel}>Alunos Totais</Text>
          <Text style={styles.statSubtext}>{instructorStats.activeStudents} ativos</Text>
        </View>
        <View style={styles.statCard}>
          <BookOpen size={24} color={colors.success} />
          <Text style={styles.statNumber}>{instructorStats.completedLessons}</Text>
          <Text style={styles.statLabel}>Aulas Dadas</Text>
          <Text style={styles.statSubtext}>Este mês</Text>
        </View>
        <View style={styles.statCard}>
          <DollarSign size={24} color={colors.warning} />
          <Text style={styles.statNumber}>R$ {instructorStats.monthlyEarnings.toFixed(0)}</Text>
          <Text style={styles.statLabel}>Ganhos</Text>
          <Text style={styles.statSubtext}>Este mês</Text>
        </View>
        <View style={styles.statCard}>
          <Star size={24} color={colors.primary} />
          <Text style={styles.statNumber}>{instructorStats.averageRating}</Text>
          <Text style={styles.statLabel}>Avaliação</Text>
          <Text style={styles.statSubtext}>{instructorStats.approvalRate}% aprovação</Text>
        </View>
      </View>
    </View>
  );

  const MonthlyGoals = () => (
    <View style={styles.goalsContainer}>
      <Text style={styles.sectionTitle}>Metas do Mês</Text>
      
      <View style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <Text style={styles.goalTitle}>Ganhos</Text>
          <Text style={styles.goalProgress}>
            {Math.round((monthlyGoals.earnings.current / monthlyGoals.earnings.target) * 100)}%
          </Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[
            styles.progressFill,
            { width: `${(monthlyGoals.earnings.current / monthlyGoals.earnings.target) * 100}%` }
          ]} />
        </View>
        <Text style={styles.goalText}>
          R$ {monthlyGoals.earnings.current.toFixed(0)} de R$ {monthlyGoals.earnings.target.toFixed(0)}
        </Text>
      </View>

      <View style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <Text style={styles.goalTitle}>Novos Alunos</Text>
          <Text style={styles.goalProgress}>
            {Math.round((monthlyGoals.students.current / monthlyGoals.students.target) * 100)}%
          </Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[
            styles.progressFill,
            { width: `${(monthlyGoals.students.current / monthlyGoals.students.target) * 100}%` }
          ]} />
        </View>
        <Text style={styles.goalText}>
          {monthlyGoals.students.current} de {monthlyGoals.students.target} alunos
        </Text>
      </View>
    </View>
  );

  const TodaySchedule = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Agenda de Hoje</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowNewLessonModal(true)}>
          <Plus size={16} color={colors.secondary} />
          <Text style={styles.addButtonText}>Nova Aula</Text>
        </TouchableOpacity>
      </View>
      
      {todaySchedule.map((lesson) => (
        <TouchableOpacity 
          key={lesson.id}
          style={styles.lessonCard}
          onPress={() => setSelectedLesson(lesson)}>
          <View style={styles.lessonHeader}>
            <View style={styles.lessonTimeInfo}>
              <Text style={styles.lessonTime}>{lesson.time}</Text>
              <Text style={styles.lessonDuration}>{lesson.duration}</Text>
            </View>
            <View style={[
              styles.statusBadge,
              lesson.status === 'confirmada' ? styles.statusConfirmed : styles.statusPending
            ]}>
              <Text style={[
                styles.statusText,
                lesson.status === 'confirmada' ? styles.statusTextConfirmed : styles.statusTextPending
              ]}>
                {lesson.status === 'confirmada' ? 'Confirmada' : 'Pendente'}
              </Text>
            </View>
          </View>
          
          <Text style={styles.lessonStudent}>{lesson.student}</Text>
          <Text style={styles.lessonType}>{lesson.type} • {lesson.studentLevel}</Text>
          
          <View style={styles.lessonFooter}>
            <Text style={styles.lessonLocation}>{lesson.location}</Text>
            <Text style={styles.lessonPrice}>R$ {lesson.price}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const StudentsList = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Meus Alunos</Text>
        <TouchableOpacity>
          <Filter size={20} color={colors.secondary} />
        </TouchableOpacity>
      </View>
      
      {students.map((student) => (
        <TouchableOpacity 
          key={student.id}
          style={styles.studentCard}
          onPress={() => {
            setSelectedStudent(student);
            setShowStudentModal(true);
          }}>
          <View style={styles.studentHeader}>
            <View style={styles.studentAvatar}>
              <Text style={styles.studentInitial}>{student.avatar}</Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.studentJoinDate}>Desde {student.joinDate}</Text>
              <View style={styles.studentProgress}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${student.progress}%` }]} />
                </View>
                <Text style={styles.progressText}>{student.progress}% concluído</Text>
              </View>
            </View>
            <View style={styles.studentStatus}>
              <View style={[
                styles.statusIndicator,
                student.status === 'ativo' ? styles.statusActive : 
                student.status === 'pronto_exame' ? styles.statusReady : styles.statusInactive
              ]}>
                <Text style={styles.statusIndicatorText}>
                  {student.status === 'ativo' ? 'Ativo' : 
                   student.status === 'pronto_exame' ? 'Pronto' : 'Inativo'}
                </Text>
              </View>
            </View>
          </View>
          
          <View style={styles.studentStats}>
            <View style={styles.studentStat}>
              <Text style={styles.studentStatLabel}>Aulas</Text>
              <Text style={styles.studentStatValue}>
                {student.completedLessons}/{student.totalLessons}
              </Text>
            </View>
            <View style={styles.studentStat}>
              <Text style={styles.studentStatLabel}>Prática</Text>
              <Text style={styles.studentStatValue}>{student.practicalHours}h</Text>
            </View>
            <View style={styles.studentStat}>
              <Text style={styles.studentStatLabel}>Teórica</Text>
              <Text style={styles.studentStatValue}>{student.theoreticalScore}%</Text>
            </View>
          </View>
          
          <View style={styles.studentFooter}>
            <Text style={styles.nextLessonText}>Próxima: {student.nextLesson}</Text>
            <ChevronRight size={16} color={colors.darkGray} />
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const WeeklyReport = () => (
    <View style={styles.reportContainer}>
      <Text style={styles.sectionTitle}>Relatório Semanal</Text>
      
      <View style={styles.reportCard}>
        <View style={styles.reportHeader}>
          <Text style={styles.reportTitle}>Performance</Text>
          <View style={styles.reportPeriod}>
            <Text style={styles.reportPeriodText}>Esta semana</Text>
          </View>
        </View>
        
        <View style={styles.reportMetrics}>
          <View style={styles.reportMetric}>
            <BookOpen size={20} color={colors.secondary} />
            <Text style={styles.reportMetricValue}>42</Text>
            <Text style={styles.reportMetricLabel}>Aulas dadas</Text>
            <Text style={styles.reportMetricChange}>+12% vs semana anterior</Text>
          </View>
          <View style={styles.reportMetric}>
            <DollarSign size={20} color={colors.success} />
            <Text style={styles.reportMetricValue}>R$ 1.260</Text>
            <Text style={styles.reportMetricLabel}>Ganhos</Text>
            <Text style={styles.reportMetricChange}>+8% vs semana anterior</Text>
          </View>
          <View style={styles.reportMetric}>
            <Target size={20} color={colors.warning} />
            <Text style={styles.reportMetricValue}>96%</Text>
            <Text style={styles.reportMetricLabel}>Taxa aprovação</Text>
            <Text style={styles.reportMetricChange}>+2% vs semana anterior</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.upcomingExams}>
        <Text style={styles.upcomingExamsTitle}>Próximos Exames</Text>
        <Text style={styles.upcomingExamsText}>
          {instructorStats.nextExam} alunos agendados para exame nas próximas 2 semanas
        </Text>
        <TouchableOpacity style={styles.viewExamsButton}>
          <Text style={styles.viewExamsButtonText}>Ver detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTabContent = () => {
    switch (selectedTab) {
      case 'dashboard':
        return (
          <ScrollView showsVerticalScrollIndicator={false}>
            <StatsOverview />
            <MonthlyGoals />
            <TodaySchedule />
          </ScrollView>
        );
      case 'agenda':
        return (
          <ScrollView showsVerticalScrollIndicator={false}>
            <TodaySchedule />
            <View style={styles.availabilityContainer}>
              <Text style={styles.sectionTitle}>Disponibilidade</Text>
              <Text style={styles.availabilityText}>
                Você tem {instructorStats.availableSlots} horários livres esta semana
              </Text>
              <TouchableOpacity style={styles.manageAvailabilityButton}>
                <Calendar size={16} color={colors.secondary} />
                <Text style={styles.manageAvailabilityText}>Gerenciar Horários</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        );
      case 'alunos':
        return (
          <ScrollView showsVerticalScrollIndicator={false}>
            <StudentsList />
          </ScrollView>
        );
      case 'relatorios':
        return (
          <ScrollView showsVerticalScrollIndicator={false}>
            <WeeklyReport />
          </ScrollView>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      <TabSelector />
      
      <View style={styles.content}>
        {renderTabContent()}
      </View>

      {/* New Lesson Modal */}
      <Modal
        visible={showNewLessonModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowNewLessonModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.newLessonModalContent}>
            <Text style={styles.modalTitle}>Nova Aula</Text>
            
            <View style={styles.newLessonForm}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Aluno</Text>
                <TouchableOpacity style={styles.selectInput}>
                  <Text style={styles.selectInputText}>Selecionar aluno</Text>
                  <ChevronRight size={16} color={colors.darkGray} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Data e Hora</Text>
                <TouchableOpacity style={styles.selectInput}>
                  <Text style={styles.selectInputText}>Escolher horário</Text>
                  <Calendar size={16} color={colors.darkGray} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Tipo de Aula</Text>
                <TouchableOpacity style={styles.selectInput}>
                  <Text style={styles.selectInputText}>Selecionar tipo</Text>
                  <ChevronRight size={16} color={colors.darkGray} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Local</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Local da aula"
                  placeholderTextColor={colors.darkGray}
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Valor</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="R$ 0,00"
                  keyboardType="numeric"
                  placeholderTextColor={colors.darkGray}
                />
              </View>
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowNewLessonModal(false)}>
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.createButton}
                onPress={() => setShowNewLessonModal(false)}>
                <Text style={styles.createButtonText}>Criar Aula</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <Modal
          visible={showStudentModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowStudentModal(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.studentModalContent}>
              <Text style={styles.modalTitle}>Perfil do Aluno</Text>
              
              <View style={styles.studentModalHeader}>
                <View style={styles.studentModalAvatar}>
                  <Text style={styles.studentModalInitial}>{selectedStudent.avatar}</Text>
                </View>
                <View style={styles.studentModalInfo}>
                  <Text style={styles.studentModalName}>{selectedStudent.name}</Text>
                  <Text style={styles.studentModalJoinDate}>
                    Aluno desde {selectedStudent.joinDate}
                  </Text>
                  <View style={styles.studentModalProgress}>
                    <View style={styles.progressBar}>
                      <View style={[styles.progressFill, { width: `${selectedStudent.progress}%` }]} />
                    </View>
                    <Text style={styles.progressText}>{selectedStudent.progress}% concluído</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.studentModalStats}>
                <View style={styles.studentModalStat}>
                  <Text style={styles.studentModalStatLabel}>Aulas Realizadas</Text>
                  <Text style={styles.studentModalStatValue}>
                    {selectedStudent.completedLessons}/{selectedStudent.totalLessons}
                  </Text>
                </View>
                <View style={styles.studentModalStat}>
                  <Text style={styles.studentModalStatLabel}>Horas Práticas</Text>
                  <Text style={styles.studentModalStatValue}>{selectedStudent.practicalHours}h</Text>
                </View>
                <View style={styles.studentModalStat}>
                  <Text style={styles.studentModalStatLabel}>Nota Teórica</Text>
                  <Text style={styles.studentModalStatValue}>{selectedStudent.theoreticalScore}%</Text>
                </View>
              </View>
              
              <View style={styles.studentActions}>
                <TouchableOpacity style={styles.studentActionButton}>
                  <Calendar size={16} color={colors.secondary} />
                  <Text style={styles.studentActionText}>Agendar Aula</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.studentActionButton}>
                  <BookOpen size={16} color={colors.secondary} />
                  <Text style={styles.studentActionText}>Ver Histórico</Text>
                </TouchableOpacity>
              </View>
              
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setShowStudentModal(false)}>
                <Text style={styles.closeButtonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}

      {/* Lesson Detail Modal */}
      {selectedLesson && (
        <Modal
          visible={!!selectedLesson}
          transparent
          animationType="slide"
          onRequestClose={() => setSelectedLesson(null)}>
          <View style={styles.modalOverlay}>
            <View style={styles.lessonDetailModalContent}>
              <Text style={styles.modalTitle}>Detalhes da Aula</Text>
              
              <View style={styles.lessonDetailInfo}>
                <View style={styles.lessonDetailHeader}>
                  <Text style={styles.lessonDetailStudent}>{selectedLesson.student}</Text>
                  <Text style={styles.lessonDetailTime}>
                    {selectedLesson.time} • {selectedLesson.duration}
                  </Text>
                </View>
                
                <View style={styles.lessonDetailContent}>
                  <Text style={styles.lessonDetailLabel}>Tipo de Aula</Text>
                  <Text style={styles.lessonDetailValue}>{selectedLesson.type}</Text>
                  
                  <Text style={styles.lessonDetailLabel}>Local</Text>
                  <Text style={styles.lessonDetailValue}>{selectedLesson.location}</Text>
                  
                  <Text style={styles.lessonDetailLabel}>Nível do Aluno</Text>
                  <Text style={styles.lessonDetailValue}>{selectedLesson.studentLevel}</Text>
                  
                  <Text style={styles.lessonDetailLabel}>Valor</Text>
                  <Text style={styles.lessonDetailPrice}>R$ {selectedLesson.price}</Text>
                </View>
              </View>
              
              <View style={styles.lessonActions}>
                <TouchableOpacity style={styles.lessonActionButton}>
                  <Text style={styles.lessonActionText}>Remarcar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.lessonActionButton}>
                  <Text style={styles.lessonActionText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.confirmLessonButton}>
                  <Text style={styles.confirmLessonText}>Confirmar</Text>
                </TouchableOpacity>
              </View>
              
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setSelectedLesson(null)}>
                <Text style={styles.closeButtonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  restrictedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  restrictedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 20,
    marginBottom: 12,
  },
  restrictedText: {
    fontSize: 16,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 24,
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
  tabContainer: {
    backgroundColor: colors.gray,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: colors.white,
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
  },
  tabTextActive: {
    color: colors.secondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  statsContainer: {
    marginVertical: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
    textAlign: 'center',
  },
  statSubtext: {
    fontSize: 10,
    color: colors.darkGray,
    marginTop: 2,
    textAlign: 'center',
  },
  goalsContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  goalCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  goalProgress: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.success,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.gray,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  goalText: {
    fontSize: 14,
    color: colors.darkGray,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 4,
  },
  lessonCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lessonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  lessonTimeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonTime: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginRight: 8,
  },
  lessonDuration: {
    fontSize: 14,
    color: colors.darkGray,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusConfirmed: {
    backgroundColor: colors.success,
  },
  statusPending: {
    backgroundColor: colors.warning,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusTextConfirmed: {
    color: colors.white,
  },
  statusTextPending: {
    color: colors.secondary,
  },
  lessonStudent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  lessonType: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 8,
  },
  lessonFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lessonLocation: {
    fontSize: 14,
    color: colors.darkGray,
    flex: 1,
  },
  lessonPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.success,
  },
  studentCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  studentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  studentAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  studentInitial: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 2,
  },
  studentJoinDate: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 8,
  },
  studentProgress: {
    width: '100%',
  },
  progressText: {
    fontSize: 12,
    color: colors.darkGray,
  },
  studentStatus: {
    alignItems: 'flex-end',
  },
  statusIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusActive: {
    backgroundColor: colors.success,
  },
  statusReady: {
    backgroundColor: colors.warning,
  },
  statusInactive: {
    backgroundColor: colors.darkGray,
  },
  statusIndicatorText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  studentStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  studentStat: {
    alignItems: 'center',
    flex: 1,
  },
  studentStatLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 4,
  },
  studentStatValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  studentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextLessonText: {
    fontSize: 14,
    color: colors.darkGray,
    fontWeight: '500',
  },
  reportContainer: {
    marginBottom: 24,
  },
  reportCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  reportPeriod: {
    backgroundColor: colors.gray,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  reportPeriodText: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '600',
  },
  reportMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reportMetric: {
    alignItems: 'center',
    flex: 1,
  },
  reportMetricValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  reportMetricLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 4,
    textAlign: 'center',
  },
  reportMetricChange: {
    fontSize: 10,
    color: colors.success,
    marginTop: 2,
    textAlign: 'center',
  },
  upcomingExams: {
    backgroundColor: '#e8f4fd',
    borderRadius: 12,
    padding: 16,
  },
  upcomingExamsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  upcomingExamsText: {
    fontSize: 14,
    color: colors.secondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  viewExamsButton: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  viewExamsButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  availabilityContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  availabilityText: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 16,
    lineHeight: 20,
  },
  manageAvailabilityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  manageAvailabilityText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  newLessonModalContent: {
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
  newLessonForm: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: 8,
  },
  selectInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.gray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  selectInputText: {
    fontSize: 16,
    color: colors.darkGray,
  },
  textInput: {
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
  createButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  studentModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '90%',
  },
  studentModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  studentModalAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  studentModalInitial: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  studentModalInfo: {
    flex: 1,
  },
  studentModalName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  studentModalJoinDate: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 12,
  },
  studentModalProgress: {
    width: '100%',
  },
  studentModalStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  studentModalStat: {
    alignItems: 'center',
    flex: 1,
  },
  studentModalStatLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 4,
    textAlign: 'center',
  },
  studentModalStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  studentActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  studentActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  studentActionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 8,
  },
  closeButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  lessonDetailModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  lessonDetailInfo: {
    marginBottom: 24,
  },
  lessonDetailHeader: {
    marginBottom: 16,
  },
  lessonDetailStudent: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  lessonDetailTime: {
    fontSize: 16,
    color: colors.darkGray,
  },
  lessonDetailContent: {
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
  },
  lessonDetailLabel: {
    fontSize: 14,
    color: colors.darkGray,
    marginTop: 8,
    marginBottom: 4,
  },
  lessonDetailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
  lessonDetailPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.success,
  },
  lessonActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  lessonActionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  lessonActionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  confirmLessonButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
    backgroundColor: colors.success,
  },
  confirmLessonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
  },
});