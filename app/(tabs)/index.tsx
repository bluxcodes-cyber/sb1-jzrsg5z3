import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Star, Clock, Car as CarIcon, Calendar, DollarSign, BookOpen, Award, Filter, ChevronRight, TrendingUp, Target, CircleCheck as CheckCircle, GraduationCap, MapPin } from 'lucide-react-native';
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

const instructors = [
  {
    id: 1,
    name: 'Carlos Silva',
    rating: 4.9,
    lessons: 150,
    price: 80,
    location: 'Centro, São Paulo',
    carType: 'Sedan',
    specialties: ['Primeira Habilitação', 'Direção Defensiva'],
    available: true,
    nextSlot: '15:00',
    avatar: 'CS',
    experience: '5 anos',
    approvalRate: 95,
  },
  {
    id: 2,
    name: 'Ana Santos',
    rating: 4.8,
    lessons: 89,
    price: 75,
    location: 'Vila Madalena, São Paulo',
    carType: 'Hatch',
    specialties: ['Baliza', 'Estacionamento'],
    available: false,
    nextSlot: 'Amanhã 09:00',
    avatar: 'AS',
    experience: '3 anos',
    approvalRate: 92,
  },
  {
    id: 3,
    name: 'Roberto Lima',
    rating: 5.0,
    lessons: 200,
    price: 90,
    location: 'Morumbi, São Paulo',
    carType: 'SUV',
    specialties: ['Trânsito Pesado', 'Autoestrada'],
    available: true,
    nextSlot: '16:30',
    avatar: 'RL',
    experience: '8 anos',
    approvalRate: 98,
  }
];

const upcomingLessons = [
  {
    id: 1,
    instructor: 'Carlos Silva',
    date: 'Hoje',
    time: '15:00',
    type: 'Baliza',
    location: 'Centro, SP',
    status: 'confirmada',
    duration: '1h',
    price: 80,
  },
  {
    id: 2,
    instructor: 'Ana Santos',
    date: 'Amanhã',
    time: '09:00',
    type: 'Direção Defensiva',
    location: 'Vila Madalena, SP',
    status: 'pendente',
    duration: '1h30min',
    price: 75,
  }
];

const practiceTests = [
  { 
    id: 1, 
    name: 'Legislação de Trânsito', 
    questions: 30, 
    completed: false, 
    score: 0,
    difficulty: 'Básico',
    timeLimit: '45 min'
  },
  { 
    id: 2, 
    name: 'Sinalização', 
    questions: 25, 
    completed: true, 
    score: 92,
    difficulty: 'Intermediário',
    timeLimit: '35 min'
  },
  { 
    id: 3, 
    name: 'Direção Defensiva', 
    questions: 20, 
    completed: false, 
    score: 0,
    difficulty: 'Avançado',
    timeLimit: '30 min'
  },
];

const studentProgress = {
  totalLessons: 12,
  completedLessons: 8,
  practicalHours: 24,
  theoreticalScore: 85,
  nextExam: '15 dias',
  approvalProbability: 78,
};

export default function StudentDashboard() {
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('todos');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [selectedInstructor, setSelectedInstructor] = useState<any>(null);
  const [selectedTest, setSelectedTest] = useState<any>(null);
  
  const { user } = useAuth();

  // Verificar se o usuário é aluno
  if (user?.role !== 'student') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.restrictedContainer}>
          <GraduationCap size={64} color={colors.darkGray} />
          <Text style={styles.restrictedTitle}>Acesso Restrito</Text>
          <Text style={styles.restrictedText}>
            Esta área é exclusiva para alunos da autoescola.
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
      <Text style={styles.logoSubtitle}>Autoescola Digital</Text>
    </View>
  );

  const ProgressOverview = () => (
    <View style={styles.progressContainer}>
      <Text style={styles.sectionTitle}>Seu Progresso</Text>
      
      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Formação para CNH</Text>
          <Text style={styles.progressPercentage}>
            {Math.round((studentProgress.completedLessons / studentProgress.totalLessons) * 100)}%
          </Text>
        </View>
        
        <View style={styles.progressBar}>
          <View style={[
            styles.progressFill, 
            { width: `${(studentProgress.completedLessons / studentProgress.totalLessons) * 100}%` }
          ]} />
        </View>
        
        <View style={styles.progressStats}>
          <View style={styles.progressStat}>
            <BookOpen size={16} color={colors.secondary} />
            <Text style={styles.progressStatText}>
              {studentProgress.completedLessons}/{studentProgress.totalLessons} aulas
            </Text>
          </View>
          <View style={styles.progressStat}>
            <Clock size={16} color={colors.secondary} />
            <Text style={styles.progressStatText}>
              {studentProgress.practicalHours}h práticas
            </Text>
          </View>
          <View style={styles.progressStat}>
            <Target size={16} color={colors.success} />
            <Text style={styles.progressStatText}>
              {studentProgress.approvalProbability}% aprovação
            </Text>
          </View>
        </View>
      </View>
      
      <View style={styles.examCountdown}>
        <Calendar size={20} color={colors.warning} />
        <Text style={styles.examCountdownText}>
          Próximo exame em {studentProgress.nextExam}
        </Text>
      </View>
    </View>
  );

  const QuickStats = () => (
    <View style={styles.quickStatsContainer}>
      <View style={styles.statCard}>
        <BookOpen size={24} color={colors.secondary} />
        <Text style={styles.statNumber}>{studentProgress.completedLessons}</Text>
        <Text style={styles.statLabel}>Aulas Feitas</Text>
      </View>
      <View style={styles.statCard}>
        <Award size={24} color={colors.warning} />
        <Text style={styles.statNumber}>{studentProgress.theoreticalScore}%</Text>
        <Text style={styles.statLabel}>Nota Teórica</Text>
      </View>
      <View style={styles.statCard}>
        <Clock size={24} color={colors.success} />
        <Text style={styles.statNumber}>{studentProgress.practicalHours}h</Text>
        <Text style={styles.statLabel}>Prática</Text>
      </View>
      <View style={styles.statCard}>
        <TrendingUp size={24} color={colors.info} />
        <Text style={styles.statNumber}>{studentProgress.approvalProbability}%</Text>
        <Text style={styles.statLabel}>Aprovação</Text>
      </View>
    </View>
  );

  const UpcomingLessons = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Próximas Aulas</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>Ver todas</Text>
        </TouchableOpacity>
      </View>
      
      {upcomingLessons.map((lesson) => (
        <TouchableOpacity 
          key={lesson.id} 
          style={styles.lessonCard}
          onPress={() => setSelectedLesson(lesson)}>
          <View style={styles.lessonHeader}>
            <View style={styles.lessonTimeContainer}>
              <Text style={styles.lessonDate}>{lesson.date}</Text>
              <Text style={styles.lessonTime}>{lesson.time}</Text>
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
          
          <Text style={styles.lessonInstructor}>{lesson.instructor}</Text>
          <Text style={styles.lessonType}>{lesson.type} • {lesson.duration}</Text>
          
          <View style={styles.lessonFooter}>
            <Text style={styles.lessonLocation}>{lesson.location}</Text>
            <Text style={styles.lessonPrice}>R$ {lesson.price}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const PracticeTests = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Simulados Teóricos</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>Ver todos</Text>
        </TouchableOpacity>
      </View>
      
      {practiceTests.map((test) => (
        <TouchableOpacity 
          key={test.id} 
          style={styles.testCard}
          onPress={() => setSelectedTest(test)}>
          <View style={styles.testHeader}>
            <View style={[
              styles.testIcon,
              test.completed ? styles.testIconCompleted : styles.testIconPending
            ]}>
              {test.completed ? (
                <CheckCircle size={20} color={colors.success} />
              ) : (
                <BookOpen size={20} color={colors.secondary} />
              )}
            </View>
            <View style={styles.testInfo}>
              <Text style={styles.testName}>{test.name}</Text>
              <Text style={styles.testDetails}>
                {test.questions} questões • {test.difficulty} • {test.timeLimit}
              </Text>
              {test.completed && (
                <Text style={styles.testScore}>Nota: {test.score}%</Text>
              )}
            </View>
            <View style={styles.testStatus}>
              {test.completed ? (
                <View style={styles.completedBadge}>
                  <Text style={styles.completedText}>Concluído</Text>
                </View>
              ) : (
                <TouchableOpacity style={styles.startButton}>
                  <Text style={styles.startButtonText}>Iniciar</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const InstructorCard = ({ instructor }: { instructor: any }) => (
    <TouchableOpacity 
      style={styles.instructorCard}
      onPress={() => setSelectedInstructor(instructor)}>
      <View style={styles.instructorHeader}>
        <View style={styles.instructorAvatar}>
          <Text style={styles.instructorInitial}>{instructor.avatar}</Text>
          {instructor.available && <View style={styles.availableIndicator} />}
        </View>
        <View style={styles.instructorInfo}>
          <Text style={styles.instructorName}>{instructor.name}</Text>
          <View style={styles.ratingContainer}>
            <Star size={16} color={colors.primary} fill={colors.primary} />
            <Text style={styles.rating}>{instructor.rating}</Text>
            <Text style={styles.lessons}>({instructor.lessons} aulas)</Text>
          </View>
          <View style={styles.locationContainer}>
            <MapPin size={14} color={colors.darkGray} />
            <Text style={styles.location}>{instructor.location}</Text>
          </View>
          <Text style={styles.experience}>
            {instructor.experience} • {instructor.approvalRate}% aprovação
          </Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>R$ {instructor.price}</Text>
          <Text style={styles.priceUnit}>/aula</Text>
        </View>
      </View>
      
      <View style={styles.instructorDetails}>
        <View style={styles.carTypeContainer}>
          <CarIcon size={16} color={colors.secondary} />
          <Text style={styles.carType}>{instructor.carType}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {instructor.specialties.map((specialty: string, index: number) => (
            <View key={index} style={styles.specialtyTag}>
              <Text style={styles.specialtyText}>{specialty}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
      
      <View style={styles.instructorActions}>
        <View style={styles.nextSlotContainer}>
          <Clock size={14} color={instructor.available ? colors.success : colors.warning} />
          <Text style={[
            styles.nextSlotText,
            { color: instructor.available ? colors.success : colors.warning }
          ]}>
            {instructor.available ? `Próximo: ${instructor.nextSlot}` : instructor.nextSlot}
          </Text>
        </View>
        <TouchableOpacity style={styles.scheduleButton}>
          <Text style={styles.scheduleButtonText}>Agendar</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color={colors.darkGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar instrutor ou cidade..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor={colors.darkGray}
          />
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => setShowFilterModal(true)}>
            <Filter size={20} color={colors.secondary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <ProgressOverview />
        <QuickStats />
        <UpcomingLessons />
        <PracticeTests />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instrutores Recomendados</Text>
          {instructors.map((instructor) => (
            <InstructorCard key={instructor.id} instructor={instructor} />
          ))}
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Calendar size={20} color={colors.white} />
            <Text style={styles.actionButtonText}>Agendar Aula de Emergência</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
            <Award size={20} color={colors.secondary} />
            <Text style={[styles.actionButtonText, styles.actionButtonTextSecondary]}>
              Simulado Completo
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <Modal
        visible={showFilterModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowFilterModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filtros</Text>
            
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Tipo de Veículo</Text>
              {['Todos', 'Sedan', 'Hatch', 'SUV'].map((type) => (
                <TouchableOpacity key={type} style={styles.filterOption}>
                  <Text style={styles.filterOptionText}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Preço</Text>
              {['Todos', 'Até R$ 70', 'R$ 70 - R$ 90', 'Acima de R$ 90'].map((price) => (
                <TouchableOpacity key={price} style={styles.filterOption}>
                  <Text style={styles.filterOptionText}>{price}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.clearButton}
                onPress={() => setShowFilterModal(false)}>
                <Text style={styles.clearButtonText}>Limpar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.applyButton}
                onPress={() => setShowFilterModal(false)}>
                <Text style={styles.applyButtonText}>Aplicar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Lesson Detail Modal */}
      {selectedLesson && (
        <Modal
          visible={!!selectedLesson}
          transparent
          animationType="slide"
          onRequestClose={() => setSelectedLesson(null)}>
          <View style={styles.modalOverlay}>
            <View style={styles.lessonModalContent}>
              <Text style={styles.modalTitle}>Detalhes da Aula</Text>
              <View style={styles.lessonDetails}>
                <Text style={styles.lessonDetailTitle}>Instrutor: {selectedLesson.instructor}</Text>
                <Text style={styles.lessonDetailText}>Tipo: {selectedLesson.type}</Text>
                <Text style={styles.lessonDetailText}>Data: {selectedLesson.date} às {selectedLesson.time}</Text>
                <Text style={styles.lessonDetailText}>Duração: {selectedLesson.duration}</Text>
                <Text style={styles.lessonDetailText}>Local: {selectedLesson.location}</Text>
                <Text style={styles.lessonDetailText}>Valor: R$ {selectedLesson.price}</Text>
              </View>
              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={styles.cancelLessonButton}
                  onPress={() => setSelectedLesson(null)}>
                  <Text style={styles.cancelLessonText}>Cancelar Aula</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.confirmButton}
                  onPress={() => setSelectedLesson(null)}>
                  <Text style={styles.confirmButtonText}>Confirmar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* Instructor Detail Modal */}
      {selectedInstructor && (
        <Modal
          visible={!!selectedInstructor}
          transparent
          animationType="slide"
          onRequestClose={() => setSelectedInstructor(null)}>
          <View style={styles.modalOverlay}>
            <View style={styles.instructorModalContent}>
              <Text style={styles.modalTitle}>Perfil do Instrutor</Text>
              
              <View style={styles.instructorModalHeader}>
                <View style={styles.instructorModalAvatar}>
                  <Text style={styles.instructorModalInitial}>{selectedInstructor.avatar}</Text>
                </View>
                <View style={styles.instructorModalInfo}>
                  <Text style={styles.instructorModalName}>{selectedInstructor.name}</Text>
                  <View style={styles.instructorModalRating}>
                    <Star size={16} color={colors.primary} fill={colors.primary} />
                    <Text style={styles.instructorModalRatingText}>{selectedInstructor.rating}</Text>
                    <Text style={styles.instructorModalLessons}>({selectedInstructor.lessons} aulas)</Text>
                  </View>
                  <Text style={styles.instructorModalExperience}>
                    {selectedInstructor.experience} de experiência
                  </Text>
                </View>
              </View>
              
              <View style={styles.instructorModalDetails}>
                <View style={styles.instructorModalStat}>
                  <Text style={styles.instructorModalStatLabel}>Taxa de Aprovação</Text>
                  <Text style={styles.instructorModalStatValue}>{selectedInstructor.approvalRate}%</Text>
                </View>
                <View style={styles.instructorModalStat}>
                  <Text style={styles.instructorModalStatLabel}>Preço por Aula</Text>
                  <Text style={styles.instructorModalStatValue}>R$ {selectedInstructor.price}</Text>
                </View>
                <View style={styles.instructorModalStat}>
                  <Text style={styles.instructorModalStatLabel}>Tipo de Veículo</Text>
                  <Text style={styles.instructorModalStatValue}>{selectedInstructor.carType}</Text>
                </View>
              </View>
              
              <View style={styles.specialtiesContainer}>
                <Text style={styles.specialtiesTitle}>Especialidades</Text>
                <View style={styles.specialtiesGrid}>
                  {selectedInstructor.specialties.map((specialty: string, index: number) => (
                    <View key={index} style={styles.specialtyTagLarge}>
                      <Text style={styles.specialtyTextLarge}>{specialty}</Text>
                    </View>
                  ))}
                </View>
              </View>
              
              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={styles.cancelButton}
                  onPress={() => setSelectedInstructor(null)}>
                  <Text style={styles.cancelButtonText}>Fechar</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.scheduleModalButton}
                  onPress={() => setSelectedInstructor(null)}>
                  <Text style={styles.scheduleModalButtonText}>Agendar Aula</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* Test Detail Modal */}
      {selectedTest && (
        <Modal
          visible={!!selectedTest}
          transparent
          animationType="slide"
          onRequestClose={() => setSelectedTest(null)}>
          <View style={styles.modalOverlay}>
            <View style={styles.testModalContent}>
              <Text style={styles.modalTitle}>Simulado: {selectedTest.name}</Text>
              
              <View style={styles.testModalDetails}>
                <View style={styles.testModalStat}>
                  <Text style={styles.testModalStatLabel}>Questões</Text>
                  <Text style={styles.testModalStatValue}>{selectedTest.questions}</Text>
                </View>
                <View style={styles.testModalStat}>
                  <Text style={styles.testModalStatLabel}>Dificuldade</Text>
                  <Text style={styles.testModalStatValue}>{selectedTest.difficulty}</Text>
                </View>
                <View style={styles.testModalStat}>
                  <Text style={styles.testModalStatLabel}>Tempo Limite</Text>
                  <Text style={styles.testModalStatValue}>{selectedTest.timeLimit}</Text>
                </View>
                {selectedTest.completed && (
                  <View style={styles.testModalStat}>
                    <Text style={styles.testModalStatLabel}>Sua Nota</Text>
                    <Text style={[styles.testModalStatValue, { color: colors.success }]}>
                      {selectedTest.score}%
                    </Text>
                  </View>
                )}
              </View>
              
              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={styles.cancelButton}
                  onPress={() => setSelectedTest(null)}>
                  <Text style={styles.cancelButtonText}>Fechar</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.startTestButton}
                  onPress={() => setSelectedTest(null)}>
                  <Text style={styles.startTestButtonText}>
                    {selectedTest.completed ? 'Refazer' : 'Iniciar Simulado'}
                  </Text>
                </TouchableOpacity>
              </View>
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
  searchContainer: {
    padding: 16,
    backgroundColor: colors.gray,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
  },
  filterButton: {
    marginLeft: 12,
    padding: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  progressContainer: {
    marginVertical: 16,
  },
  progressCard: {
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
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.success,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.gray,
    borderRadius: 4,
    marginBottom: 16,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressStatText: {
    fontSize: 12,
    color: colors.secondary,
    marginLeft: 4,
    fontWeight: '600',
  },
  examCountdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff8e1',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  examCountdownText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.warning,
    marginLeft: 8,
  },
  quickStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingVertical: 20,
    marginHorizontal: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: colors.darkGray,
    marginTop: 4,
    textAlign: 'center',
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
  lessonTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginRight: 8,
  },
  lessonTime: {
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
  lessonInstructor: {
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
  testCard: {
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
  testHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  testIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  testIconCompleted: {
    backgroundColor: '#e8f5e8',
  },
  testIconPending: {
    backgroundColor: colors.gray,
  },
  testInfo: {
    flex: 1,
  },
  testName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  testDetails: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 2,
  },
  testScore: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.success,
  },
  testStatus: {
    alignItems: 'flex-end',
  },
  completedBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  completedText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  startButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  startButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  instructorCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  instructorHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  instructorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    position: 'relative',
  },
  instructorInitial: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  availableIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.success,
    borderWidth: 3,
    borderColor: colors.white,
  },
  instructorInfo: {
    flex: 1,
  },
  instructorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
    marginLeft: 4,
  },
  lessons: {
    marginLeft: 4,
  },
  location: {
    fontSize: 14,
    color: colors.darkGray,
  },
  experience: {
    fontSize: 12,
    color: colors.darkGray,
    marginTop: 2,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.success,
  },
  priceUnit: {
    fontSize: 12,
    color: colors.darkGray,
  },
  instructorDetails: {
    marginBottom: 16,
  },
  carTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  carType: {
    fontSize: 14,
    color: colors.secondary,
    marginLeft: 8,
    fontWeight: '500',
  },
  specialtyTag: {
    backgroundColor: colors.gray,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  specialtyText: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '500',
  },
  instructorActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextSlotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextSlotText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  scheduleButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  scheduleButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  quickActions: {
    marginTop: 24,
    marginBottom: 32,
  },
  actionButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  actionButtonSecondary: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
    marginLeft: 8,
  },
  actionButtonTextSecondary: {
    color: colors.secondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  filterSection: {
    marginBottom: 24,
  },
  filterSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 12,
  },
  filterOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.gray,
    borderRadius: 8,
    marginBottom: 8,
  },
  filterOptionText: {
    fontSize: 16,
    color: colors.secondary,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  applyButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  lessonModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
  },
  lessonDetails: {
    marginBottom: 24,
  },
  lessonDetailTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 12,
  },
  lessonDetailText: {
    fontSize: 16,
    color: colors.darkGray,
    marginBottom: 8,
  },
  cancelLessonButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
    backgroundColor: colors.danger,
  },
  cancelLessonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  confirmButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.success,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
  instructorModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '90%',
  },
  instructorModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  instructorModalAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  instructorModalInitial: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  instructorModalInfo: {
    flex: 1,
  },
  instructorModalName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  instructorModalRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  instructorModalRatingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 4,
  },
  instructorModalLessons: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 4,
  },
  instructorModalExperience: {
    fontSize: 14,
    color: colors.darkGray,
  },
  instructorModalDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  instructorModalStat: {
    alignItems: 'center',
    flex: 1,
  },
  instructorModalStatLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 4,
    textAlign: 'center',
  },
  instructorModalStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  specialtiesContainer: {
    marginBottom: 24,
  },
  specialtiesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 12,
  },
  specialtiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  specialtyTagLarge: {
    backgroundColor: colors.gray,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  specialtyTextLarge: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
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
  scheduleModalButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  scheduleModalButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  testModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
  },
  testModalDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  testModalStat: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
  },
  testModalStatLabel: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 4,
  },
  testModalStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  startTestButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  startTestButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
});