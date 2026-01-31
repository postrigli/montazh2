import React from 'react';
import { AppState } from '../types';
import { Counter } from './ui/Counter';

interface ZoningProps {
  state: AppState;
  onUpdate: (updates: Partial<AppState>) => void;
}

export const Zoning: React.FC<ZoningProps> = ({ state, onUpdate }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
      <h3 className="text-xl font-bold uppercase mb-6 text-ecto-dark">Зональное управление и датчики</h3>
      
      <div className="space-y-8">
        <div className="flex justify-between items-center py-2 border-b border-gray-50">
          <label className="font-medium text-ecto-dark max-w-[70%]">Количество сервоприводов<br/>для коллектора/гребёнки</label>
          <Counter value={state.manifoldServos} onChange={(v) => onUpdate({ manifoldServos: v })} max={64} />
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-50">
          <label className="font-medium text-ecto-dark max-w-[70%]">Сколько зон/помещений нужно управлять по отдельности<br/><span className="text-sm font-normal text-ecto-lightgray">(в одной зоне может быть объединено несколько сервоприводов от коллектора)</span></label>
          <Counter value={state.zones} onChange={(v) => onUpdate({ zones: v })} max={64} />
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-50">
          <label className="font-medium text-ecto-dark max-w-[70%]">Сколько из них имеют одновременно<br/>два источника тепла: теплый пол и радиаторы</label>
          <Counter value={state.zonesWithTwoSources} onChange={(v) => onUpdate({ zonesWithTwoSources: v })} max={state.zones} />
        </div>

        <div className="bg-gray-50 rounded-xl p-6">
          <label className="font-bold block mb-6 text-center text-ecto-dark">Кол-во датчиков температуры воздуха<br/><span className="text-sm font-normal text-ecto-lightgray">(датчик или термостат для каждой зоны)</span></label>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-center">
             <div className="space-y-4">
               <h4 className="font-bold text-sm text-ecto-lightgray uppercase tracking-wider">Датчики</h4>
               <div className="flex justify-between items-center">
                 <span className="text-sm font-medium">Проводной</span>
                 <Counter value={state.wiredSensors} onChange={(v) => onUpdate({ wiredSensors: v })} />
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-sm font-medium">Беспроводной LoRa</span>
                 <Counter value={state.wirelessSensors} onChange={(v) => onUpdate({ wirelessSensors: v })} />
               </div>
             </div>

             <div className="space-y-4">
               <h4 className="font-bold text-sm text-ecto-lightgray uppercase tracking-wider">Термостат</h4>
               <div className="flex justify-between items-center">
                 <span className="text-sm font-medium">Проводной</span>
                 <Counter value={state.wiredThermostats} onChange={(v) => onUpdate({ wiredThermostats: v })} />
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-sm font-medium">Беспроводной</span>
                 <Counter value={state.wirelessThermostats} onChange={(v) => onUpdate({ wirelessThermostats: v })} />
               </div>
             </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-4">
           <label className="font-medium text-ecto-dark max-w-[70%]">Кол-во датчиков в стяжке<br/><span className="text-sm font-normal text-ecto-lightgray">(температура поверхности пола)</span></label>
           <Counter value={state.floorSensors} onChange={(v) => onUpdate({ floorSensors: v })} />
        </div>
      </div>
    </div>
  );
};