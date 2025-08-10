import { Platform } from 'react-native';

export interface LocationCoords {
  latitude: number;
  longitude: number;
}

export interface RouteInfo {
  distance: number; // em metros
  duration: number; // em segundos
  coordinates: LocationCoords[];
}

class LocationService {
  async requestPermissions(): Promise<boolean> {
    // Simulação de permissões concedidas
    return true;
  }

  async getCurrentLocation(): Promise<LocationCoords | null> {
    try {
      // Simulação de localização (São Paulo)
      return {
        latitude: -23.5505,
        longitude: -46.6333,
      };
    } catch (error) {
      console.error('Error getting current location:', error);
      return null;
    }
  }

  async watchLocation(callback: (location: LocationCoords) => void): Promise<void> {
    // Simulação de rastreamento de localização
    const mockLocation = {
      latitude: -23.5505,
      longitude: -46.6333,
    };
    
    // Simular mudanças de localização a cada 5 segundos
    setInterval(() => {
      callback({
        latitude: mockLocation.latitude + (Math.random() - 0.5) * 0.01,
        longitude: mockLocation.longitude + (Math.random() - 0.5) * 0.01,
      });
    }, 5000);
  }

  stopWatchingLocation(): void {
    // Parar rastreamento (implementação vazia para simulação)
  }

  async calculateRoute(origin: LocationCoords, destination: LocationCoords): Promise<RouteInfo | null> {
    try {
      // Simulação de cálculo de rota
      const distance = this.calculateDistance(origin, destination);
      const duration = this.estimateDuration(distance);
      
      // Gerar coordenadas intermediárias simples (linha reta)
      const coordinates = this.generateRouteCoordinates(origin, destination);
      
      return {
        distance: distance * 1000, // converter para metros
        duration: duration * 60, // converter para segundos
        coordinates,
      };
    } catch (error) {
      console.error('Error calculating route:', error);
      return null;
    }
  }

  private calculateDistance(origin: LocationCoords, destination: LocationCoords): number {
    const R = 6371; // Raio da Terra em km
    const dLat = this.deg2rad(destination.latitude - origin.latitude);
    const dLon = this.deg2rad(destination.longitude - origin.longitude);
    
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(this.deg2rad(origin.latitude)) * Math.cos(this.deg2rad(destination.latitude)) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  private deg2rad(deg: number): number {
    return deg * (Math.PI/180);
  }

  private estimateDuration(distanceKm: number): number {
    // Estimativa baseada em velocidade média de 30 km/h no trânsito urbano
    return (distanceKm / 30) * 60; // retorna em minutos
  }

  private generateRouteCoordinates(origin: LocationCoords, destination: LocationCoords): LocationCoords[] {
    const steps = 10;
    const coordinates: LocationCoords[] = [origin];
    
    for (let i = 1; i < steps; i++) {
      const ratio = i / steps;
      coordinates.push({
        latitude: origin.latitude + (destination.latitude - origin.latitude) * ratio,
        longitude: origin.longitude + (destination.longitude - origin.longitude) * ratio,
      });
    }
    
    coordinates.push(destination);
    return coordinates;
  }
}

export default new LocationService();