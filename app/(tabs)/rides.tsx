import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Clock, DollarSign, Star, Filter, Phone, MessageCircle, Car, User, Target, TrendingUp } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import FareCalculator from '@/services/FareCalculator';
import HeatmapService from '@/services/HeatmapService';
import LocationService from '@/services/LocationService';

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

const mockDrivers = [
  {
    id: 1,
    name: 'Carlos Silva',
    rating: 4.9,
    car: 'Honda Civic Prata',
    plate: 'ABC-1234',
    distance: 0.8,
    eta: 3,
    price: 12.50,
    location: { latitude: -23.5505, longitude: -46.6333 },
    avatar: 'CS',
    trips: 1250,
  },
  {
    id: 2,
    name: 'Ana Santos',
    rating: 4.8,
    car: 'Toyota Corolla Branco',
    plate: 'XYZ-5678',
    distance: 1.2,
    eta: 5,
    price: 14.80,
    location: { latitude: -23.5515, longitude: -46.6343 },
    avatar: 'AS',
    trips: 890,
  },
];

const rideHistory = [
  {
    id: 1,
    driver: 'Carlos Silva',
    date: '2024-01-15',
    time: '14:30',
    from: 'Centro, São Paulo',
    to: 'Vila Madalena, São Paulo',
    price: 18.50,
    rating: 5,
    status: 'completed',
  },
  {
    id: 2,
    driver: 'Ana Santos',
    date: '2024-01-14',
    time: '09:15',
    from: 'Morumbi, São Paulo',
    to: 'Aeroporto de Congonhas',
    price: 32.00,
    rating: 4,
    status: 'completed',
  },
];

export default function RidesScreen() {
  const [destination, setDestination] = useState('');
  const [selectedDriver, setSelectedDriver] = useState<any>(null);
  const [showDriverModal, setShowDriverModal] = useState(false);
  const [rideStatus, setRideStatus] = useState<'idle' | 'searching' | 'found' | 'ongoing' | 'completed'>('idle');
  const [showHistory, setShowHistory] = useState(false);
  
  const { user, isDriverMode } = useAuth();

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>
        {user?.role === 'driver' || isDriverMode ? 'Motorista' : 'Corridas'}
      </Text>
    </View>
  );

  const SearchBar = () => (
    <View style={styles.searchContainer}>
      <View style={styles.searchBox}>
        <Search size={20} color={colors.darkGray} />
        <TextInput
          style={styles.searchInput}
          placeholder="Para onde você quer ir?"
          value={destination}
          onChangeText={setDestination}
          placeholderTextColor={colors.darkGray}
        />
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={colors.secondary} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const DriverCard = ({ driver }: { driver: any }) => (
    <TouchableOpacity 
      style={styles.driverCard}
      onPress={() => {
        setSelectedDriver(driver);
        setShowDriverModal(true);
      }}>
      <View style={styles.driverHeader}>
        <View style={styles.driverAvatar}>
          <Text style={styles.driverInitial}>{driver.avatar}</Text>
        </View>
        <View style={styles.driverInfo}>
          <Text style={styles.driverName}>{driver.name}</Text>
          <View style={styles.driverRating}>
            <Star size={14} color={colors.primary} fill={colors.primary} />
            <Text style={styles.ratingText}>{driver.rating}</Text>
            <Text style={styles.tripsText}>({driver.trips} viagens)</Text>
          </View>
          <Text style={styles.driverCar}>{driver.car} • {driver.plate}</Text>
        </View>
        <View style={styles.driverStats}>
          <Text style={styles.driverDistance}>{driver.distance} km</Text>
          <Text style={styles.driverEta}>{driver.eta} min</Text>
          <Text style={styles.driverPrice}>R$ {driver.price.toFixed(2)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const AvailableDrivers = () => (
    <View style={styles.driversContainer}>
      <View style={styles.driversHeader}>
        <Text style={styles.driversTitle}>Motoristas Disponíveis</Text>
        <Text style={styles.driversCount}>{mockDrivers.length} próximos</Text>
      </View>
      
      {mockDrivers.map((driver) => (
        <DriverCard key={driver.id} driver={driver} />
      ))}
      
      <TouchableOpacity style={styles.requestRideButton}>
        <Car size={20} color={colors.secondary} />
        <Text style={styles.requestRideText}>Solicitar Corrida</Text>
      </TouchableOpacity>
    </View>
  );

  const RideHistory = () => (
    <View style={styles.historyContainer}>
      <Text style={styles.historyTitle}>Histórico de Corridas</Text>
      
      {rideHistory.map((ride) => (
        <View key={ride.id} style={styles.historyCard}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyDriver}>{ride.driver}</Text>
            <Text style={styles.historyDate}>{ride.date} • {ride.time}</Text>
          </View>
          
          <View style={styles.historyRoute}>
            <View style={styles.routePoint}>
              <View style={styles.routeOrigin} />
              <Text style={styles.routeText}>{ride.from}</Text>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routePoint}>
              <View style={styles.routeDestination} />
              <Text style={styles.routeText}>{ride.to}</Text>
            </View>
          </View>
          
          <View style={styles.historyFooter}>
            <View style={styles.historyRating}>
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={12} 
                  color={i < ride.rating ? colors.primary : colors.gray}
                  fill={i < ride.rating ? colors.primary : colors.gray}
                />
              ))}
            </View>
            <Text style={styles.historyPrice}>R$ {ride.price.toFixed(2)}</Text>
          </View>
        </View>
      ))}
    </View>
  );

  const QuickStats = () => (
    <View style={styles.statsContainer}>
      <View style={styles.statCard}>
        <Car size={20} color={colors.secondary} />
        <Text style={styles.statNumber}>{rideHistory.length}</Text>
        <Text style={styles.statLabel}>Corridas</Text>
      </View>
      <View style={styles.statCard}>
        <DollarSign size={20} color={colors.success} />
        <Text style={styles.statNumber}>
          R$ {rideHistory.reduce((sum, ride) => sum + ride.price, 0).toFixed(0)}
        </Text>
        <Text style={styles.statLabel}>Gastos</Text>
      </View>
      <View style={styles.statCard}>
        <Star size={20} color={colors.primary} />
        <Text style={styles.statNumber}>
          {(rideHistory.reduce((sum, ride) => sum + ride.rating, 0) / rideHistory.length).toFixed(1)}
        </Text>
        <Text style={styles.statLabel}>Avaliação</Text>
      </View>
      <View style={styles.statCard}>
        <TrendingUp size={20} color={colors.info} />
        <Text style={styles.statNumber}>
          {rideHistory.reduce((sum, ride) => sum + parseFloat((Math.random() * 10 + 5).toFixed(1)), 0).toFixed(0)} km
        </Text>
        <Text style={styles.statLabel}>Distância</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      <SearchBar />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <QuickStats />
        <AvailableDrivers />
        
        <TouchableOpacity 
          style={styles.historyButton}
          onPress={() => setShowHistory(true)}>
          <Clock size={20} color={colors.secondary} />
          <Text style={styles.historyButtonText}>Ver Histórico Completo</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Driver Detail Modal */}
      {selectedDriver && (
        <Modal
          visible={showDriverModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowDriverModal(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.driverModalContent}>
              <Text style={styles.modalTitle}>Detalhes do Motorista</Text>
              
              <View style={styles.driverModalHeader}>
                <View style={styles.driverModalAvatar}>
                  <Text style={styles.driverModalInitial}>{selectedDriver.avatar}</Text>
                </View>
                <View style={styles.driverModalInfo}>
                  <Text style={styles.driverModalName}>{selectedDriver.name}</Text>
                  <View style={styles.driverModalRating}>
                    <Star size={16} color={colors.primary} fill={colors.primary} />
                    <Text style={styles.driverModalRatingText}>{selectedDriver.rating}</Text>
                    <Text style={styles.driverModalTrips}>({selectedDriver.trips} viagens)</Text>
                  </View>
                  <Text style={styles.driverModalCar}>{selectedDriver.car}</Text>
                  <Text style={styles.driverModalPlate}>Placa: {selectedDriver.plate}</Text>
                </View>
              </View>
              
              <View style={styles.driverModalStats}>
                <View style={styles.driverModalStat}>
                  <Text style={styles.driverModalStatLabel}>Distância</Text>
                  <Text style={styles.driverModalStatValue}>{selectedDriver.distance} km</Text>
                </View>
                <View style={styles.driverModalStat}>
                  <Text style={styles.driverModalStatLabel}>Tempo</Text>
                  <Text style={styles.driverModalStatValue}>{selectedDriver.eta} min</Text>
                </View>
                <View style={styles.driverModalStat}>
                  <Text style={styles.driverModalStatLabel}>Preço</Text>
                  <Text style={styles.driverModalStatValue}>R$ {selectedDriver.price.toFixed(2)}</Text>
                </View>
              </View>
              
              <View style={styles.driverActions}>
                <TouchableOpacity style={styles.contactButton}>
                  <Phone size={16} color={colors.secondary} />
                  <Text style={styles.contactButtonText}>Ligar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.messageButton}>
                  <MessageCircle size={16} color={colors.secondary} />
                  <Text style={styles.messageButtonText}>Mensagem</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={styles.cancelButton}
                  onPress={() => setShowDriverModal(false)}>
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.confirmButton}
                  onPress={() => {
                    setShowDriverModal(false);
                    setRideStatus('searching');
                  }}>
                  <Text style={styles.confirmButtonText}>Solicitar Corrida</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* History Modal */}
      <Modal
        visible={showHistory}
        transparent
        animationType="slide"
        onRequestClose={() => setShowHistory(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.historyModalContent}>
            <Text style={styles.modalTitle}>Histórico de Corridas</Text>
            
            <ScrollView showsVerticalScrollIndicator={false}>
              <RideHistory />
            </ScrollView>
            
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowHistory(false)}>
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingVertical: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: colors.darkGray,
    marginTop: 4,
  },
  driversContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  driversHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  driversTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  driversCount: {
    fontSize: 14,
    color: colors.darkGray,
  },
  driverCard: {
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
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  driverInitial: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  driverRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
    marginLeft: 4,
  },
  tripsText: {
    fontSize: 12,
    color: colors.darkGray,
    marginLeft: 4,
  },
  driverCar: {
    fontSize: 14,
    color: colors.darkGray,
  },
  driverStats: {
    alignItems: 'flex-end',
  },
  driverDistance: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 2,
  },
  driverEta: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 2,
  },
  driverPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.success,
  },
  requestRideButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  requestRideText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 8,
  },
  historyButton: {
    backgroundColor: colors.white,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 32,
    flexDirection: 'row',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  historyButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 8,
  },
  historyContainer: {
    paddingHorizontal: 16,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 16,
  },
  historyCard: {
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
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  historyDriver: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  historyDate: {
    fontSize: 12,
    color: colors.darkGray,
  },
  historyRoute: {
    marginBottom: 12,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  routeOrigin: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
    marginRight: 12,
  },
  routeDestination: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
    marginRight: 12,
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: colors.gray,
    marginLeft: 3,
    marginBottom: 4,
  },
  routeText: {
    fontSize: 14,
    color: colors.secondary,
    flex: 1,
  },
  historyFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyRating: {
    flexDirection: 'row',
  },
  historyPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.success,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  driverModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  historyModalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  driverModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  driverModalAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  driverModalInitial: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  driverModalInfo: {
    flex: 1,
  },
  driverModalName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  driverModalRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  driverModalRatingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 4,
  },
  driverModalTrips: {
    fontSize: 14,
    color: colors.darkGray,
    marginLeft: 4,
  },
  driverModalCar: {
    fontSize: 16,
    color: colors.secondary,
    marginBottom: 2,
  },
  driverModalPlate: {
    fontSize: 14,
    color: colors.darkGray,
  },
  driverModalStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  driverModalStat: {
    alignItems: 'center',
    flex: 1,
  },
  driverModalStatLabel: {
    fontSize: 12,
    color: colors.darkGray,
    marginBottom: 4,
  },
  driverModalStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  driverActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray,
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  contactButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 8,
  },
  messageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray,
    paddingVertical: 12,
    borderRadius: 8,
    marginLeft: 8,
  },
  messageButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 8,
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
  confirmButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
    backgroundColor: colors.primary,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  closeButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
  },
});