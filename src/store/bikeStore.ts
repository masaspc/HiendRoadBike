import { create } from 'zustand';
import {
  Frame,
  FrameColor,
  Groupset,
  Wheel,
  Handlebar,
  Saddle,
  Seatpost,
  Tire,
  BarTape,
  BikeConfiguration,
  PriceSummary,
  WeightSummary,
} from '@/types';

interface BikeStore {
  // Configuration
  config: BikeConfiguration;

  // Actions
  setFrame: (frame: Frame | null) => void;
  setFrameSize: (size: string | null) => void;
  setFrameColor: (color: FrameColor | null) => void;
  setGroupset: (groupset: Groupset | null) => void;
  setCrankLength: (length: number | null) => void;
  setChainring: (chainring: string | null) => void;
  setCassette: (cassette: string | null) => void;
  setWithPowerMeter: (withPowerMeter: boolean) => void;
  setWheels: (wheels: Wheel | null) => void;
  setHandlebar: (handlebar: Handlebar | null) => void;
  setHandlebarWidth: (width: number | null) => void;
  setSaddle: (saddle: Saddle | null) => void;
  setSaddleWidth: (width: number | null) => void;
  setSeatpost: (seatpost: Seatpost | null) => void;
  setTires: (tires: Tire | null) => void;
  setBarTape: (barTape: BarTape | null) => void;
  resetConfiguration: () => void;

  // Computed values
  getPriceSummary: () => PriceSummary;
  getWeightSummary: () => WeightSummary;
}

const initialConfig: BikeConfiguration = {
  frame: null,
  frameSize: null,
  frameColor: null,
  groupset: null,
  crankLength: null,
  chainring: null,
  cassette: null,
  withPowerMeter: false,
  wheels: null,
  handlebar: null,
  handlebarWidth: null,
  saddle: null,
  saddleWidth: null,
  seatpost: null,
  tires: null,
  barTape: null,
};

export const useBikeStore = create<BikeStore>((set, get) => ({
  config: initialConfig,

  setFrame: (frame) => set((state) => ({
    config: {
      ...state.config,
      frame,
      frameSize: null,
      frameColor: frame?.colors[0] ?? null
    }
  })),

  setFrameSize: (frameSize) => set((state) => ({
    config: { ...state.config, frameSize }
  })),

  setFrameColor: (frameColor) => set((state) => ({
    config: { ...state.config, frameColor }
  })),

  setGroupset: (groupset) => set((state) => ({
    config: {
      ...state.config,
      groupset,
      crankLength: groupset?.crankLengths[Math.floor(groupset.crankLengths.length / 2)] ?? null,
      chainring: groupset?.chainrings[0] ?? null,
      cassette: groupset?.cassettes[0] ?? null,
      withPowerMeter: false,
    }
  })),

  setCrankLength: (crankLength) => set((state) => ({
    config: { ...state.config, crankLength }
  })),

  setChainring: (chainring) => set((state) => ({
    config: { ...state.config, chainring }
  })),

  setCassette: (cassette) => set((state) => ({
    config: { ...state.config, cassette }
  })),

  setWithPowerMeter: (withPowerMeter) => set((state) => ({
    config: { ...state.config, withPowerMeter }
  })),

  setWheels: (wheels) => set((state) => ({
    config: { ...state.config, wheels }
  })),

  setHandlebar: (handlebar) => set((state) => ({
    config: {
      ...state.config,
      handlebar,
      handlebarWidth: handlebar?.width[Math.floor(handlebar.width.length / 2)] ?? null
    }
  })),

  setHandlebarWidth: (handlebarWidth) => set((state) => ({
    config: { ...state.config, handlebarWidth }
  })),

  setSaddle: (saddle) => set((state) => ({
    config: {
      ...state.config,
      saddle,
      saddleWidth: saddle?.width[0] ?? null
    }
  })),

  setSaddleWidth: (saddleWidth) => set((state) => ({
    config: { ...state.config, saddleWidth }
  })),

  setSeatpost: (seatpost) => set((state) => ({
    config: { ...state.config, seatpost }
  })),

  setTires: (tires) => set((state) => ({
    config: { ...state.config, tires }
  })),

  setBarTape: (barTape) => set((state) => ({
    config: { ...state.config, barTape }
  })),

  resetConfiguration: () => set({ config: initialConfig }),

  getPriceSummary: () => {
    const { config } = get();
    const framePrice = config.frame?.price ?? 0;
    const groupsetPrice = config.groupset?.price ?? 0;
    const powerMeterPrice = config.withPowerMeter ? (config.groupset?.powerMeterPrice ?? 0) : 0;
    const wheelsPrice = config.wheels?.price ?? 0;
    const handlebarPrice = config.handlebar?.price ?? 0;
    const saddlePrice = config.saddle?.price ?? 0;
    const seatpostPrice = config.seatpost?.price ?? 0;
    const tiresPrice = (config.tires?.price ?? 0) * 2; // 2 tires
    const barTapePrice = config.barTape?.price ?? 0;

    const total = framePrice + groupsetPrice + powerMeterPrice + wheelsPrice +
                  handlebarPrice + saddlePrice + seatpostPrice + tiresPrice + barTapePrice;

    return {
      frame: framePrice,
      groupset: groupsetPrice,
      powerMeter: powerMeterPrice,
      wheels: wheelsPrice,
      handlebar: handlebarPrice,
      saddle: saddlePrice,
      seatpost: seatpostPrice,
      tires: tiresPrice,
      barTape: barTapePrice,
      total,
      totalWithTax: Math.round(total * 1.1), // 10% tax
    };
  },

  getWeightSummary: () => {
    const { config } = get();
    const frameWeight = config.frame?.weight ?? 0;
    const groupsetWeight = config.groupset?.weight ?? 0;
    const wheelsWeight = config.wheels?.weight ?? 0;
    const handlebarWeight = config.handlebar?.weight ?? 0;
    const saddleWeight = config.saddle?.weight ?? 0;
    const seatpostWeight = config.seatpost?.weight ?? 0;
    const tiresWeight = (config.tires?.weight ?? 0) * 2; // 2 tires
    const barTapeWeight = config.barTape?.weight ?? 0;

    // Additional estimated weights for misc parts (tubes, sealant, cables, etc.)
    const miscWeight = 200; // Approximately 200g for misc items

    const total = frameWeight + groupsetWeight + wheelsWeight + handlebarWeight +
                  saddleWeight + seatpostWeight + tiresWeight + barTapeWeight + miscWeight;

    return {
      frame: frameWeight,
      groupset: groupsetWeight,
      wheels: wheelsWeight,
      handlebar: handlebarWeight,
      saddle: saddleWeight,
      seatpost: seatpostWeight,
      tires: tiresWeight,
      barTape: barTapeWeight,
      total,
      uciCompliant: total >= 6800, // UCI minimum 6.8kg = 6800g
    };
  },
}));
