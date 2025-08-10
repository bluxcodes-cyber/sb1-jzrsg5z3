export interface HeatmapPoint {
  latitude: number;
  longitude: number;
  intensity: number; // 0-1
  demandLevel: 'low' | 'medium' | 'high';
}

export interface DemandArea {
  id: string;
  name: string;
  center: { latitude: number; longitude: number };
  radius: number; // em metros
  demandLevel: 'low' | 'medium' | 'high';
  activeRides: number;
  waitingPassengers: number;
  availableDrivers: number;
}

class HeatmapService {
  private demandAreas: DemandArea[] = [
    {
      id: 'centro',
      name: 'Centro',
      center: { latitude: -23.5505, longitude: -46.6333 },
      radius: 2000,
      demandLevel: 'high',
      activeRides: 15,
      waitingPassengers: 8,
      availableDrivers: 3,
    },
    {
      id: 'vila-madalena',
      name: 'Vila Madalena',
      center: { latitude: -23.5368, longitude: -46.6918 },
      radius: 1500,
      demandLevel: 'medium',
      activeRides: 8,
      waitingPassengers: 4,
      availableDrivers: 6,
    },
    {
      id: 'morumbi',
      name: 'Morumbi',
      center: { latitude: -23.6181, longitude: -46.7019 },
      radius: 2500,
      demandLevel: 'low',
      activeRides: 3,
      waitingPassengers: 1,
      availableDrivers: 12,
    },
    {
      id: 'aeroporto',
      name: 'Aeroporto',
      center: { latitude: -23.4356, longitude: -46.4731 },
      radius: 3000,
      demandLevel: 'high',
      activeRides: 12,
      waitingPassengers: 6,
      availableDrivers: 4,
    },
    {
      id: 'shopping-norte',
      name: 'Shopping Norte',
      center: { latitude: -23.5180, longitude: -46.6197 },
      radius: 1000,
      demandLevel: 'medium',
      activeRides: 6,
      waitingPassengers: 3,
      availableDrivers: 8,
    },
  ];

  getDemandAreas(): DemandArea[] {
    return this.demandAreas;
  }

  getHeatmapPoints(): HeatmapPoint[] {
    return this.demandAreas.map(area => ({
      latitude: area.center.latitude,
      longitude: area.center.longitude,
      intensity: this.getDemandIntensity(area.demandLevel),
      demandLevel: area.demandLevel,
    }));
  }

  private getDemandIntensity(level: 'low' | 'medium' | 'high'): number {
    switch (level) {
      case 'low':
        return 0.3;
      case 'medium':
        return 0.6;
      case 'high':
        return 1.0;
      default:
        return 0.3;
    }
  }

  getDemandColor(level: 'low' | 'medium' | 'high'): string {
    switch (level) {
      case 'low':
        return '#28a745'; // Verde
      case 'medium':
        return '#ffc107'; // Amarelo
      case 'high':
        return '#dc3545'; // Vermelho
      default:
        return '#28a745';
    }
  }

  findNearestDemandArea(location: { latitude: number; longitude: number }): DemandArea | null {
    let nearest: DemandArea | null = null;
    let minDistance = Infinity;

    for (const area of this.demandAreas) {
      const distance = this.calculateDistance(location, area.center);
      if (distance < minDistance && distance <= area.radius) {
        minDistance = distance;
        nearest = area;
      }
    }

    return nearest;
  }

  private calculateDistance(
    point1: { latitude: number; longitude: number },
    point2: { latitude: number; longitude: number }
  ): number {
    const R = 6371000; // Raio da Terra em metros
    const dLat = this.deg2rad(point2.latitude - point1.latitude);
    const dLon = this.deg2rad(point2.longitude - point1.longitude);
    
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(this.deg2rad(point1.latitude)) * Math.cos(this.deg2rad(point2.latitude)) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  private deg2rad(deg: number): number {
    return deg * (Math.PI/180);
  }

  // Simular atualização de demanda em tempo real
  updateDemandLevels(): void {
    this.demandAreas.forEach(area => {
      // Simular mudanças na demanda
      const random = Math.random();
      if (random < 0.1) { // 10% chance de mudança
        const levels: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high'];
        area.demandLevel = levels[Math.floor(Math.random() * levels.length)];
        
        // Atualizar estatísticas baseadas no nível de demanda
        switch (area.demandLevel) {
          case 'low':
            area.waitingPassengers = Math.floor(Math.random() * 3);
            area.availableDrivers = Math.floor(Math.random() * 15) + 8;
            break;
          case 'medium':
            area.waitingPassengers = Math.floor(Math.random() * 6) + 2;
            area.availableDrivers = Math.floor(Math.random() * 10) + 4;
            break;
          case 'high':
            area.waitingPassengers = Math.floor(Math.random() * 10) + 5;
            area.availableDrivers = Math.floor(Math.random() * 6) + 1;
            break;
        }
      }
    });
  }
}

export default new HeatmapService();