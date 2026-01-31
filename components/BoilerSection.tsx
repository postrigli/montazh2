import React from 'react';
import { BOILER_BRANDS } from '../constants';
import { AppState, ConnectionType } from '../types';

interface BoilerSectionProps {
  boilers: AppState['boilers'];
  outdoorSensor: boolean;
  onUpdate: (updates: Partial<AppState>) => void;
}

export const BoilerSection: React.FC<BoilerSectionProps> = ({ boilers, outdoorSensor, onUpdate }) => {
  
  const handleAddBoiler = () => {
    if (boilers.length < 5) {
      onUpdate({ boilers: [...boilers, { brand: '', model: '', id: Date.now().toString() }] });
    }
  };

  const handleUpdateBoiler = (index: number, field: 'brand' | 'model', value: string) => {
    const newBoilers = [...boilers];
    newBoilers[index] = { ...newBoilers[index], [field]: value };
    
    // Reset model if brand changes
    if (field === 'brand') {
      newBoilers[index].model = '';
    }

    // Determine Connection Type if model changes
    if (field === 'model') {
       const brandObj = BOILER_BRANDS.find(b => b.name === newBoilers[index].brand);
       const modelObj = brandObj?.models.find(m => m.name === value);
       if (modelObj) {
         // We inject type into the state object for logic processing
         (newBoilers[index] as any).type = modelObj.connectionType;
       }
    }

    onUpdate({ boilers: newBoilers });
  };

  const handleRemoveBoiler = (index: number) => {
    const newBoilers = boilers.filter((_, i) => i !== index);
    onUpdate({ boilers: newBoilers });
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
      <h3 className="text-xl font-bold uppercase mb-6 text-ecto-dark">Источник тепла</h3>
      
      <div className="space-y-6">
        <label className="font-bold block text-sm text-ecto-lightgray uppercase tracking-wider">Котел</label>
        
        {boilers.map((boiler, index) => {
           const brandObj = BOILER_BRANDS.find(b => b.name === boiler.brand);
           
           return (
            <div key={boiler.id} className="bg-gray-50 p-6 rounded-xl border border-gray-100 transition-all hover:shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-ecto-lightgray mb-2">Марка</label>
                  <select 
                    className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-ecto-gold transition-colors text-ecto-dark font-medium"
                    value={boiler.brand}
                    onChange={(e) => handleUpdateBoiler(index, 'brand', e.target.value)}
                  >
                    <option value="">Выберите марку</option>
                    {BOILER_BRANDS.map((b, idx) => (
                      <option key={`${b.name}-${idx}`} value={b.name} disabled={b.models.length === 0}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-ecto-lightgray mb-2">Модель</label>
                  <select 
                    className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-ecto-gold disabled:opacity-50 transition-colors text-ecto-dark font-medium"
                    value={boiler.model}
                    onChange={(e) => handleUpdateBoiler(index, 'model', e.target.value)}
                    disabled={!boiler.brand || brandObj?.models.length === 0}
                  >
                    <option value="">Выберите модель</option>
                    {brandObj?.models.map(m => (
                      <option key={m.name} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              {index > 0 && (
                <button 
                  onClick={() => handleRemoveBoiler(index)}
                  className="text-red-500 text-xs mt-4 hover:underline font-medium"
                >
                  Удалить котел
                </button>
              )}
            </div>
           );
        })}

        {boilers.length < 5 && (
          <button 
            onClick={handleAddBoiler}
            className="flex items-center text-sm font-bold text-ecto-blue hover:text-ecto-gold transition-colors mt-2"
          >
            <div className="w-6 h-6 border-2 border-current flex items-center justify-center mr-2 rounded-full text-lg leading-none pb-0.5">+</div>
            ДОБАВИТЬ КОТЕЛ
          </button>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100">
        <label className="flex items-center cursor-pointer group">
          <div className={`w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center mr-3 transition-colors group-hover:border-ecto-gold ${outdoorSensor ? 'bg-ecto-gold border-ecto-gold text-white' : 'bg-white'}`}>
            {outdoorSensor && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
          </div>
          <input 
            type="checkbox" 
            className="hidden" 
            checked={outdoorSensor} 
            onChange={(e) => onUpdate({ outdoorSensor: e.target.checked })}
          />
          <span className="font-medium text-ecto-dark group-hover:text-ecto-gold transition-colors">Добавить датчик для улицы (ПЗА)</span>
        </label>
      </div>
    </div>
  );
};