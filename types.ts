export enum ConnectionType {
  RELAY = 'РЕЛЕ',
  OPENTHERM = 'Opentherm',
  EBUS = 'E-BUS',
  ARDERIA = 'Arderia',
  BSB = 'BSB',
  NAVIEN = 'Navien',
  RINNAI = 'RINNAI',
  LEMAX = 'Lemax',
  CONTACTOR = 'КОНТАКТОР'
}

export interface BoilerModel {
  name: string;
  connectionType: ConnectionType;
}

export interface BoilerBrand {
  name: string;
  models: BoilerModel[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'base' | 'sensor' | 'adapter' | 'expansion' | 'other';
  image?: string;
  dinModules?: number;
  nomenclatureCategory?: string;
  linkedHardwareId?: string;
  consumesPort?: {
    type: 'TC' | 'DOP' | 'RADIO' | 'RELAY' | 'CONTACT' | 'LORA' | 'JACK' | 'SMA' | '123' | 'MIXER' | 'TS';
    amount: number;
  };
  providesPort?: {
    type: 'TC' | 'DOP' | 'RADIO' | 'RELAY' | 'CONTACT' | 'LORA' | 'JACK' | 'SMA' | '123' | 'MIXER' | 'TS';
    amount: number;
  }[];
}

export interface CartItem extends Product {
  quantity: number;
  isManual: boolean;
  isBase?: boolean;
}

export interface AppState {
  boilers: { brand: string; model: string; id: string; type?: ConnectionType }[];
  outdoorSensor: boolean;
  heatingPumps: number;
  boilerPump: boolean;
  recirculationPump: boolean;
  mixingValves: number;
  clientHasServos: boolean;
  manifoldServos: number;
  zones: number;
  zonesWithTwoSources: number;
  wiredSensors: number;
  wirelessSensors: number;
  wiredThermostats: number;
  wirelessThermostats: number;
  floorSensors: number;
  gasSensors: number;
  coSensors: number;
  pressureSensors: number;
  analogPressureSensors: number;
  autoPressure: boolean;
  wiredSmokeSensors: number;
  wirelessSmokeSensors: number;
  wiredLeakSensors: number;
  wirelessLeakSensors: number;
  wirelessLeakSensorsLora: number;
  neptun12: number;
  neptun34: number;
  neptun1: number;
  manualItems: { productId: string; quantity: number }[];
  cabinetBrand: 'Plastim' | 'Tekfor';
  installMode: 'На объекте' | 'Самостоятельный';
  withVAT: boolean;
  equipmentDiscount: number;
  workDiscount: number;
}