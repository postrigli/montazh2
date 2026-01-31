import React from 'react';
import { AppState } from '../types';
import { Counter } from './ui/Counter';

interface SafetyProps {
  state: AppState;
  onUpdate: (updates: Partial<AppState>) => void;
}

export const Safety: React.FC<SafetyProps> = ({ state, onUpdate }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
      <h3 className="text-xl font-bold uppercase mb-6 text-ecto-dark">Безопасность</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 mb-8">
        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
          <label className="font-medium text-ecto-dark">Датчик утечки газа</label>
          <Counter value={state.gasSensors} onChange={(v) => onUpdate({ gasSensors: v })} max={32} />
        </div>

        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
          <label className="font-medium text-ecto-dark">Датчик угарного газа</label>
          <Counter value={state.coSensors} onChange={(v) => onUpdate({ coSensors: v })} max={32} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
         <div className="space-y-4">
            <label className="font-bold block text-sm text-ecto-lightgray uppercase tracking-wider">Пожарные датчики</label>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-sm font-medium">Проводной</span>
                <Counter value={state.wiredSmokeSensors} onChange={(v) => onUpdate({ wiredSmokeSensors: v })} max={32} />
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-sm font-medium">Беспроводной</span>
                <Counter value={state.wirelessSmokeSensors} onChange={(v) => onUpdate({ wirelessSmokeSensors: v })} max={32} />
            </div>
         </div>

         <div className="flex flex-col justify-start">
            <label className="font-bold block mb-4 text-sm text-ecto-lightgray uppercase tracking-wider">Контроль давления <span className="text-xs normal-case opacity-70">(манометр)</span></label>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-sm font-medium">Количество</span>
                <Counter value={state.pressureSensors} onChange={(v) => onUpdate({ pressureSensors: v })} max={32} />
            </div>
         </div>
      </div>

      <div className="mt-10 pt-8 border-t border-gray-100">
        <label className="font-bold block mb-6 text-ecto-dark">Контроль протечки воды</label>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="space-y-4">
               <h4 className="font-bold text-xs uppercase text-ecto-lightgray tracking-wider">Датчики</h4>
               <div className="flex justify-between items-center">
                 <span className="text-sm font-medium">Проводной</span>
                 <Counter value={state.wiredLeakSensors} onChange={(v) => onUpdate({ wiredLeakSensors: v })} max={32} />
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-sm font-medium">Беспроводной</span>
                 <Counter value={state.wirelessLeakSensors} onChange={(v) => onUpdate({ wirelessLeakSensors: v })} max={32} />
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-sm font-medium">LoRa</span>
                 <Counter value={state.wirelessLeakSensorsLora} onChange={(v) => onUpdate({ wirelessLeakSensorsLora: v })} max={32} />
               </div>
             </div>

             <div className="col-span-2 space-y-4">
               <h4 className="font-bold text-xs uppercase text-ecto-lightgray tracking-wider text-center">Сервоприводы Neptun</h4>
               <div className="flex flex-col sm:flex-row justify-around items-center gap-6 sm:gap-0 bg-gray-50 rounded-xl p-4">
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold mb-2">1/2"</span>
                    <Counter value={state.neptun12} onChange={(v) => onUpdate({ neptun12: v })} max={32} />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold mb-2">3/4"</span>
                    <Counter value={state.neptun34} onChange={(v) => onUpdate({ neptun34: v })} max={32} />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold mb-2">1"</span>
                    <Counter value={state.neptun1} onChange={(v) => onUpdate({ neptun1: v })} max={32} />
                  </div>
               </div>
             </div>
        </div>
      </div>

    </div>
  );
};