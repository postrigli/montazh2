import { AppState, CartItem, ConnectionType, Product } from './types';
import { PRODUCTS } from './constants';

const findProduct = (id: string): Product => {
  const p = PRODUCTS.find((p) => p.id === id);
  if (!p) throw new Error(`Product ${id} not found`);
  return p;
};

interface PortUsage {
  RELAY: number;
  CONTACT: number;
  TC: number;
  DOP: number;
  RADIO: number;
  LORA: number;
  MIXER: number;
  TS: number;
  '123': number;
}

export const calculateCart = (state: AppState & { cabinetBrand?: string, installMode?: string, withVAT?: boolean, equipmentDiscount?: number, workDiscount?: number }): CartItem[] => {
  const cart: Map<string, CartItem> = new Map();
  
  const addItem = (id: string, qty: number = 1, isManual = false) => {
    if (qty <= 0) return;
    const product = findProduct(id);
    const current = cart.get(id);
    if (current) {
      current.quantity += qty;
    } else {
      cart.set(id, { ...product, quantity: qty, isManual });
    }
  };

  const usage: PortUsage = {
    RELAY: 0, CONTACT: 0, TC: 0, DOP: 0, RADIO: 0, LORA: 0, MIXER: 0, TS: 0, '123': 0
  };

  const available: PortUsage = {
    RELAY: 3, CONTACT: 5, TC: 3, DOP: 1, RADIO: 32, LORA: 0, MIXER: 0, TS: 0, '123': 1
  };

  addItem('ec01v40', 1);

  const processedBoilers = state.boilers as any[]; 
  const boilerCount = processedBoilers.filter(b => b.brand).length;

  processedBoilers.forEach((b) => {
    const type = b.type as ConnectionType;
    if (type === ConnectionType.RELAY || type === ConnectionType.CONTACTOR) {
      usage.RELAY += 1;
      addItem('ec01011', 1);
    } else if (type) {
      usage.DOP += 1;
      const adapterMap: any = { 
        [ConnectionType.OPENTHERM]: 'ec01042', 
        [ConnectionType.EBUS]: 'ec01045', 
        [ConnectionType.NAVIEN]: 'ec01058', 
        [ConnectionType.ARDERIA]: 'ec01093', 
        [ConnectionType.BSB]: 'ec01095', 
        [ConnectionType.RINNAI]: 'ec01094', 
        [ConnectionType.LEMAX]: 'ec01092' 
      };
      if (adapterMap[type]) addItem(adapterMap[type], 1);
    }
  });

  // Логика для датчиков источника тепла
  if (boilerCount > 1) {
    usage.TC += 1;
    addItem('ec01003', 1);
  }
  
  if (state.outdoorSensor) {
    usage.DOP += 1;
    addItem('ec01004', 1); // Датчик в гильзе RS485 для ПЗА
  }

  usage.RELAY += state.heatingPumps;
  if (state.boilerPump) { usage.RELAY += 1; usage.TC += 1; addItem('ec01003', 1); }
  if (state.recirculationPump) usage.RELAY += 1;

  usage.MIXER += state.mixingValves;
  usage.TS += state.mixingValves; 
  addItem('ec01003', state.mixingValves);

  if (!(state as any).clientHasServos && state.mixingValves > 0) {
    addItem('26457334', state.mixingValves);
  }

  addItem('ec01099', state.manifoldServos);
  usage.RELAY += state.zones;
  usage.RELAY += state.zonesWithTwoSources;

  addItem('ec01002', state.wiredSensors); usage.DOP += state.wiredSensors;
  addItem('ec01041', state.wirelessSensors); usage.LORA += state.wirelessSensors;
  addItem('ec01091', state.wiredThermostats); usage.DOP += state.wiredThermostats;
  addItem('ec01080', state.wirelessThermostats); usage.LORA += state.wirelessThermostats;
  
  const floorA = Math.min(state.floorSensors, state.wiredThermostats);
  const floorB = state.floorSensors - floorA;
  if (floorA > 0) addItem('34897896', floorA);
  if (floorB > 0) { addItem('ec01004', floorB); usage.DOP += floorB; }

  usage.CONTACT += state.gasSensors; addItem('ec01008', state.gasSensors);
  usage.RADIO += state.coSensors; addItem('ec01068', state.coSensors);
  usage.CONTACT += state.pressureSensors * 2; addItem('ec01010', state.pressureSensors);
  
  const analogSensors = (state as any).analogPressureSensors || 0;
  if (analogSensors > 0) {
    usage['123'] += analogSensors;
    addItem('PRT-100-1,6', analogSensors);
  }

  usage.CONTACT += state.wiredSmokeSensors; addItem('ec01015', state.wiredSmokeSensors);
  usage.RADIO += state.wirelessSmokeSensors; addItem('ec01017', state.wirelessSmokeSensors);
  
  const neptunQty = state.neptun12 + state.neptun34 + state.neptun1;
  if (neptunQty > 0) {
    addItem('ec01111', state.neptun12); usage.RELAY += state.neptun12;
    addItem('ec01112', state.neptun34); usage.RELAY += state.neptun34;
    addItem('ec01113', state.neptun1); usage.RELAY += state.neptun1;
    
    const isTekfor = state.cabinetBrand === 'Tekfor';
    const itemPerV = isTekfor ? 'TPS116' : '8027098';
    const lampPerV = isTekfor ? 'mdla-47' : '8258314';
    
    addItem('ec01061', neptunQty); 
    addItem(itemPerV, neptunQty); 
    addItem(lampPerV, neptunQty);
  }

  const totalPumpSets = state.heatingPumps + (state.boilerPump ? 1 : 0) + (state.recirculationPump ? 1 : 0);
  if (totalPumpSets > 0) {
    const isTekfor = state.cabinetBrand === 'Tekfor';
    const itemPerP = isTekfor ? 'TPS116' : '8027098';
    const lampPerP = isTekfor ? 'mdla-47' : '8258314';
    addItem('ec01061', totalPumpSets); 
    addItem(itemPerP, totalPumpSets); 
    addItem(lampPerP, totalPumpSets);
  }

  state.manualItems.forEach(item => addItem(item.productId, item.quantity, true));

  while (usage['123'] > available['123']) { addItem('ec01090', 1); available['123'] += 8; usage.DOP += 1; }
  if (usage.LORA > available.LORA) {
    const adapters = Math.ceil((usage.LORA - available.LORA) / 32);
    available.LORA += adapters * 32; usage.DOP += adapters; addItem('ec01096', adapters);
  }
  if (usage.TS > available.TS) {
    const blocks = Math.ceil((usage.TS - available.TS) / 4);
    available.TS += blocks * 4; available.MIXER += blocks * 4; usage.DOP += blocks; addItem('ec01060', blocks);
  }
  while (usage.RELAY > available.RELAY) { addItem('ec01025', 1); available.RELAY += 10; usage.DOP += 1; }
  while (usage.CONTACT > available.CONTACT) { addItem('ec01055', 1); available.CONTACT += 8; usage.DOP += 1; }
  while (usage.DOP > available.DOP) { addItem('ec01033', 1); available.DOP += 8; usage.DOP += 1; }

  const logicSum = Math.max(state.mixingValves, state.heatingPumps) + boilerCount + (state.boilerPump ? 1 : 0) + state.zones;
  const baseQty = logicSum >= 39 ? 3 : (logicSum >= 20 ? 2 : 1);
  const baseItem = cart.get('ec01v40');
  if (baseItem) baseItem.quantity = baseQty;

  const equipmentDIN = Array.from(cart.values()).reduce((sum, item) => sum + (item.dinModules ? item.dinModules * item.quantity : 0), 0);
  const overhead = state.cabinetBrand === 'Plastim' ? 16.7 : 18.9;
  let decisionDIN = equipmentDIN + overhead;
  let cabQty = 1;
  let cabId = '';
  const onObj = state.installMode === 'На объекте';

  if (state.cabinetBrand === 'Plastim') {
    if (decisionDIN >= 169) { cabQty = 3; decisionDIN /= 3; }
    else if (decisionDIN >= 85) { cabQty = 2; decisionDIN /= 2; }
    if (decisionDIN < 30) cabId = '17255526';
    else if (decisionDIN < 45) cabId = '17256234';
    else if (decisionDIN < 60) cabId = '17256174';
    else cabId = '17258634';
    
    if (cabId) {
      addItem(cabId, cabQty);
      addItem('9714494', cabQty); 
      addItem('ec01063', cabQty); 
      addItem('5520076', cabQty); 
      addItem('3784384', cabQty); 
      addItem('47094328', cabQty); 
      addItem('9345557', cabQty * 3); 
      addItem('1010012', cabQty); 
      addItem('68108944', cabQty);
      if (state.mixingValves > 0) addItem('9355978', cabQty); 
      addItem((onObj ? 'm' : 'r') + cabId, cabQty);
    }
  } else {
    cabQty = Math.ceil(decisionDIN / 54);
    addItem('31982196', cabQty);
    addItem('9714494', cabQty); 
    addItem('ec01063', cabQty * 2); 
    addItem('5520076', cabQty);
    addItem('3784384', cabQty * 2); 
    addItem('9345557', cabQty); 
    addItem('1010012', cabQty); 
    addItem('68108944', cabQty);
    if (state.mixingValves > 0) addItem('3784384', cabQty); 
    addItem((onObj ? 'm' : 'r') + '31982196', cabQty);
  }

  if (onObj) {
    const currentItemsInCart = Array.from(cart.values());
    currentItemsInCart.forEach(cartItem => {
      const relatedWork = PRODUCTS.find(p => p.linkedHardwareId === cartItem.id);
      if (relatedWork) {
        addItem(relatedWork.id, cartItem.quantity);
      }
    });
  }

  const finalItems = Array.from(cart.values()).map(item => {
    let price = item.price;
    const isEcto = item.nomenclatureCategory === 'Товары ectoControl';
    const isWork = item.nomenclatureCategory === 'Работы';
    const isConsumable = item.nomenclatureCategory === 'Расходники';

    if (isEcto && state.equipmentDiscount) price *= (1 - (state.equipmentDiscount / 100));
    if (isWork && state.workDiscount) price *= (1 - (state.workDiscount / 100));
    if ((isWork || isConsumable) && state.withVAT) price *= 1.22;

    return { ...item, price: Math.floor(price) };
  });

  return finalItems;
};