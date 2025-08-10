export interface FareCalculation {
  basePrice: number;
  distancePrice: number;
  timePrice: number;
  totalPrice: number;
  breakdown: {
    baseFare: number;
    perKm: number;
    perMinute: number;
    surge?: number;
  };
}

export interface RideType {
  id: string;
  name: string;
  baseRate: number;
  perKmRate: number;
  perMinuteRate: number;
  surgeMultiplier: number;
}

const rideTypes: Record<string, RideType> = {
  economica: {
    id: 'economica',
    name: 'Econômica',
    baseRate: 3.50,
    perKmRate: 1.80,
    perMinuteRate: 0.25,
    surgeMultiplier: 1.0,
  },
  conforto: {
    id: 'conforto',
    name: 'Conforto',
    baseRate: 5.00,
    perKmRate: 2.50,
    perMinuteRate: 0.35,
    surgeMultiplier: 1.0,
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    baseRate: 8.00,
    perKmRate: 3.80,
    perMinuteRate: 0.50,
    surgeMultiplier: 1.0,
  },
};

class FareCalculator {
  calculateFare(
    distanceKm: number,
    durationMinutes: number,
    rideTypeId: string = 'economica',
    demandMultiplier: number = 1.0
  ): FareCalculation {
    const rideType = rideTypes[rideTypeId];
    if (!rideType) {
      throw new Error(`Tipo de corrida inválido: ${rideTypeId}`);
    }

    // Cálculos base
    const basePrice = rideType.baseRate;
    const distancePrice = distanceKm * rideType.perKmRate;
    const timePrice = durationMinutes * rideType.perMinuteRate;
    
    // Aplicar multiplicador de demanda (surge pricing)
    const subtotal = basePrice + distancePrice + timePrice;
    const totalPrice = subtotal * demandMultiplier * rideType.surgeMultiplier;

    return {
      basePrice,
      distancePrice,
      timePrice,
      totalPrice: Math.round(totalPrice * 100) / 100, // Arredondar para 2 casas decimais
      breakdown: {
        baseFare: basePrice,
        perKm: rideType.perKmRate,
        perMinute: rideType.perMinuteRate,
        surge: demandMultiplier > 1.0 ? demandMultiplier : undefined,
      },
    };
  }

  getRideTypes(): RideType[] {
    return Object.values(rideTypes);
  }

  getRideType(id: string): RideType | null {
    return rideTypes[id] || null;
  }

  // Calcular multiplicador de demanda baseado na área
  calculateDemandMultiplier(demandLevel: 'low' | 'medium' | 'high'): number {
    switch (demandLevel) {
      case 'low':
        return 1.0;
      case 'medium':
        return 1.3;
      case 'high':
        return 1.8;
      default:
        return 1.0;
    }
  }

  // Estimar preço rápido para preview
  estimatePrice(distanceKm: number, rideTypeId: string = 'economica'): number {
    const rideType = rideTypes[rideTypeId];
    if (!rideType) return 0;

    // Estimativa simples: base + distância (assumindo 20 min de duração média)
    const estimatedDuration = Math.max(10, distanceKm * 2); // 2 min por km, mínimo 10 min
    return this.calculateFare(distanceKm, estimatedDuration, rideTypeId).totalPrice;
  }
}

export default new FareCalculator();