import React from 'react';
import { AppState } from '../types';
import { Counter } from './ui/Counter';

interface BoilerRoomProps {
  state: AppState;
  onUpdate: (updates: Partial<AppState>) => void;
}

export const BoilerRoom: React.FC<BoilerRoomProps> = ({ state, onUpdate }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
      <h3 className="text-xl font-bold uppercase mb-6 text-ecto-dark">Оборудование котельной</h3>
      
      <div className="space-y-8">
        <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
          <label className="font-medium text-ecto-dark max-w-[70%]">Количество насосов отопления<br/><span className="text-sm font-normal text-ecto-lightgray">(кроме бойлера)</span></label>
          <Counter value={state.heatingPumps} onChange={(v) => onUpdate({ heatingPumps: v })} max={20} />
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
          <label className="font-medium text-ecto-dark">Насос загрузки бойлера</label>
          <label className="cursor-pointer">
            <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${state.boilerPump ? 'bg-ecto-gold' : 'bg-gray-200'}`}>
               <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${state.boilerPump ? 'translate-x-6' : ''}`}></div>
            </div>
            <input type="checkbox" className="hidden" checked={state.boilerPump} onChange={(e) => onUpdate({ boilerPump: e.target.checked })} />
          </label>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
          <label className="font-medium text-ecto-dark">Насос рециркуляции</label>
          <label className="cursor-pointer">
            <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${state.recirculationPump ? 'bg-ecto-gold' : 'bg-gray-200'}`}>
               <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${state.recirculationPump ? 'translate-x-6' : ''}`}></div>
            </div>
            <input type="checkbox" className="hidden" checked={state.recirculationPump} onChange={(e) => onUpdate({ recirculationPump: e.target.checked })} />
          </label>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
          <label className="font-medium text-ecto-dark max-w-[70%]">Количество сервоприводов на<br/>3-ходовых клапанах</label>
          <Counter value={state.mixingValves} onChange={(v) => onUpdate({ mixingValves: v })} max={20} />
        </div>
      </div>
    </div>
  );
};