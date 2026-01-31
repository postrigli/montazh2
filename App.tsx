
import React, { useState, useEffect } from 'react';
import { AppState, CartItem } from './types';
import { calculateCart } from './logic';
import { BoilerSection } from './components/BoilerSection';
import { BoilerRoom } from './components/BoilerRoom';
import { Zoning } from './components/Zoning';
import { Safety } from './components/Safety';
import { Cart } from './components/Cart';
import { PrintLayout } from './components/PrintLayout';

// Fix: Added missing properties required by AppState interface
const getInitialState = (): AppState => ({
  boilers: [{ brand: '', model: '', id: 'init-1' }],
  outdoorSensor: false,
  heatingPumps: 0,
  boilerPump: false,
  recirculationPump: false,
  mixingValves: 0,
  clientHasServos: false,
  manifoldServos: 0,
  zones: 0,
  zonesWithTwoSources: 0,
  wiredSensors: 0,
  wirelessSensors: 0,
  wiredThermostats: 0,
  wirelessThermostats: 0,
  floorSensors: 0,
  gasSensors: 0,
  coSensors: 0,
  pressureSensors: 0,
  analogPressureSensors: 0,
  autoPressure: false,
  wiredSmokeSensors: 0,
  wirelessSmokeSensors: 0,
  wiredLeakSensors: 0,
  wirelessLeakSensors: 0,
  wirelessLeakSensorsLora: 0,
  neptun12: 0,
  neptun34: 0,
  neptun1: 0,
  manualItems: [],
  cabinetBrand: 'Plastim',
  installMode: 'На объекте',
  withVAT: false,
  equipmentDiscount: 0,
  workDiscount: 0
});

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(getInitialState());
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showResetModal, setShowResetModal] = useState(false);

  // Recalculate logic whenever state changes
  useEffect(() => {
    try {
      const items = calculateCart(state);
      setCartItems(items);
    } catch (e) {
      console.error("Logic error", e);
    }
  }, [state]);

  const handleUpdate = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const handleManualAdd = (item: { productId: string; quantity: number }) => {
    const existing = state.manualItems.find(i => i.productId === item.productId);
    let newManualItems;
    if (existing) {
      newManualItems = state.manualItems.map(i => 
        i.productId === item.productId ? { ...i, quantity: i.quantity + item.quantity } : i
      );
    } else {
      newManualItems = [...state.manualItems, item];
    }
    handleUpdate({ manualItems: newManualItems });
  };

  const handleAddBoiler = () => {
    if (state.boilers.length < 5) {
      handleUpdate({ boilers: [...state.boilers, { brand: '', model: '', id: Date.now().toString() }] });
    }
  };

  const handleRemoveManual = (productId: string) => {
    const newManualItems = state.manualItems.filter(i => i.productId !== productId);
    handleUpdate({ manualItems: newManualItems });
  };

  const confirmReset = () => {
    setState(getInitialState());
    setShowResetModal(false);
  };

  return (
    <>
      <div className="min-h-screen flex flex-col font-sans print:hidden bg-[#F9FAFB] text-ecto-dark selection:bg-ecto-gold/20">
        {/* Header */}
        <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 py-4 px-4 md:px-8 flex justify-between items-center sticky top-0 z-20 shadow-sm no-print">
          <div className="flex items-center space-x-2">
             <img 
               src="https://ectocontrol.ru/catalog/view/theme/ectostroy/image/logo.svg" 
               alt="ectoControl" 
               className="h-8 md:h-10"
               onError={(e) => {
                 (e.target as HTMLImageElement).style.display = 'none';
               }}
             />
          </div>
          <button 
            onClick={() => setShowResetModal(true)}
            className="px-6 py-2 border border-ecto-lightgray rounded-full font-bold text-ecto-dark text-sm hover:bg-ecto-dark hover:text-white transition-all duration-300"
          >
            СБРОСИТЬ
          </button>
        </header>

        <main className="flex-grow p-4 md:p-8 max-w-[1440px] mx-auto w-full">
          {/* Back Link */}
          <div className="mb-6 no-print">
            <a href="https://ectocontrol.ru/ready-made-solutions" className="inline-flex items-center text-gray-500 hover:text-ecto-gold transition-colors font-medium text-sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
              вернуться к странице Продукция
            </a>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Main Configurator Area */}
            <div className="flex-grow lg:w-2/3">
               <BoilerSection 
                 boilers={state.boilers} 
                 outdoorSensor={state.outdoorSensor} 
                 onUpdate={handleUpdate} 
               />
               <BoilerRoom state={state} onUpdate={handleUpdate} />
               <Zoning state={state} onUpdate={handleUpdate} />
               <Safety state={state} onUpdate={handleUpdate} />
            </div>

            {/* Cart Sidebar */}
            <div className="lg:w-1/3 relative z-10">
              <div className="sticky top-24 print-only-relative">
                <Cart 
                  items={cartItems} 
                  onManualAdd={handleManualAdd} 
                  onRemoveManual={handleRemoveManual}
                />
              </div>
            </div>

          </div>
        </main>
        
        <footer className="p-8 text-center text-gray-400 text-sm no-print">
           {/* Footer content removed */}
        </footer>

        {/* Reset Confirmation Modal */}
        {showResetModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 no-print">
             <div className="bg-white p-8 rounded-2xl max-w-sm w-full m-4 shadow-2xl text-center transform transition-all scale-100 border border-gray-100">
               <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
               </div>
               <h3 className="text-xl font-bold mb-2 text-ecto-dark">Вы уверены?</h3>
               <p className="text-gray-500 mb-8 text-sm">
                 Это действие полностью очистит корзину и сбросит все настройки конфигуратора до исходного состояния.
               </p>
               <div className="flex gap-3 justify-center">
                 <button 
                   onClick={() => setShowResetModal(false)}
                   className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                 >
                   Нет
                 </button>
                 <button 
                   onClick={confirmReset}
                   className="flex-1 px-4 py-2 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
                 >
                   Да, сбросить
                 </button>
               </div>
             </div>
          </div>
        )}
      </div>
      
      {/* Print Layout (Hidden on screen, Visible on print) */}
      <PrintLayout items={cartItems} />
    </>
  );
};

export default App;
