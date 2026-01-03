import { Groupset } from '@/types';

export const groupsets: Groupset[] = [
  {
    id: 'shimano-dura-ace-r9200',
    brand: 'Shimano',
    model: 'Dura-Ace R9200 Di2',
    speeds: 12,
    shifting: 'electronic',
    weight: 2438, // Complete groupset without crankset power meter option
    price: 580000,
    crankLengths: [160, 165, 167.5, 170, 172.5, 175],
    chainrings: ['50-34T', '52-36T', '54-40T'],
    cassettes: ['11-28T', '11-30T', '11-34T'],
    hasPowerMeter: true,
    powerMeterPrice: 180000, // FC-R9200-P power meter crankset upgrade
  },
  {
    id: 'sram-red-axs',
    brand: 'SRAM',
    model: 'RED eTap AXS',
    speeds: 12,
    shifting: 'electronic',
    weight: 2346, // Complete groupset
    price: 620000,
    crankLengths: [160, 165, 167.5, 170, 172.5, 175],
    chainrings: ['48-35T', '50-37T', '52-39T'],
    cassettes: ['10-28T', '10-33T', '10-36T'],
    hasPowerMeter: true,
    powerMeterPrice: 200000, // Power meter spider upgrade
  },
  {
    id: 'campagnolo-super-record-wireless',
    brand: 'Campagnolo',
    model: 'Super Record Wireless',
    speeds: 13,
    shifting: 'electronic',
    weight: 2286, // Complete groupset - lightest of the three
    price: 720000,
    crankLengths: [165, 167.5, 170, 172.5, 175],
    chainrings: ['48-32T', '50-34T', '52-36T'],
    cassettes: ['10-29T', '10-31T', '11-32T'],
    hasPowerMeter: false, // Power meter as separate accessory
    powerMeterPrice: 220000,
  },
];
