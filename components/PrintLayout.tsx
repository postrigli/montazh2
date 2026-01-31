import React from 'react';
import { CartItem } from '../types';

interface PrintLayoutProps {
  items: CartItem[];
}

export const PrintLayout: React.FC<PrintLayoutProps> = ({ items }) => {
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalModules = items.reduce((sum, item) => sum + (item.dinModules ? item.dinModules * item.quantity : 0), 0);
  const orderNumber = Math.floor(Math.random() * 9000) + 1000;

  return (
    <div className="hidden print:block font-sans bg-white text-black p-8 max-w-[210mm] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-8 border-b-2 border-ecto-gold pb-4">
        <div>
           <img 
             src="https://ectocontrol.ru/catalog/view/theme/ectostroy/image/logo.svg" 
             alt="ectoControl" 
             className="h-10 mb-2"
           />
           <div className="text-sm font-bold text-ecto-dark">Системы автоматизации отопления</div>
        </div>
        <div className="text-right">
          <div className="font-bold text-xl mb-1 text-ecto-dark">Комплект оборудования № {orderNumber}</div>
          <div className="text-xs text-gray-500">{new Date().toLocaleDateString()}</div>
        </div>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border border-gray-300 mb-8 text-xs">
        <thead>
          <tr className="bg-ecto-sand/20">
            <th className="border border-gray-300 p-2 w-8 text-ecto-dark">№</th>
            <th className="border border-gray-300 p-2 w-24 text-ecto-dark">Модель<br/>артикул</th>
            <th className="border border-gray-300 p-2 w-16 text-ecto-dark">Фото</th>
            <th className="border border-gray-300 p-2 text-ecto-dark">Наименование оборудования</th>
            <th className="border border-gray-300 p-2 w-12 text-ecto-dark">Кол-во</th>
            <th className="border border-gray-300 p-2 w-20 text-ecto-dark">Цена/ед.</th>
            <th className="border border-gray-300 p-2 w-24 text-ecto-dark">Стоимость</th>
          </tr>
        </thead>
        <tbody>
          {/* Group Header */}
          <tr className="bg-gray-50">
             <td colSpan={7} className="border border-gray-300 p-1 text-center font-bold text-ecto-dark">Компоненты для управления отоплением</td>
          </tr>
          
          {items.map((item, idx) => (
            <tr key={idx}>
              <td className="border border-gray-300 p-2 text-center font-bold">{idx + 1}</td>
              <td className="border border-gray-300 p-2 text-center font-bold text-gray-600">{item.id}</td>
              <td className="border border-gray-300 p-1 text-center">
                 {item.image && <img src={item.image} alt="" className="w-10 h-10 object-contain mx-auto" />}
              </td>
              <td className="border border-gray-300 p-2">
                 <div className="font-bold text-ecto-dark">
                   {item.name}
                   {item.isManual && <span className="text-gray-400 font-normal ml-2 italic">+ добавлено вручную</span>}
                 </div>
              </td>
              <td className="border border-gray-300 p-2 text-center font-bold">{item.quantity}</td>
              <td className="border border-gray-300 p-2 text-right">{item.price.toLocaleString('ru-RU')}</td>
              <td className="border border-gray-300 p-2 text-right font-bold text-ecto-dark">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</td>
            </tr>
          ))}

          {/* Totals */}
          <tr>
             <td colSpan={6} className="border border-gray-300 p-2 text-right font-bold text-lg text-ecto-dark">Стоимость комплекта оборудования*:</td>
             <td className="border border-gray-300 p-2 text-right font-bold text-lg text-ecto-dark">{totalPrice.toLocaleString('ru-RU')} ₽</td>
          </tr>
          <tr>
             <td colSpan={7} className="border border-gray-300 p-2 text-center font-bold text-gray-600">
               Ориентировочное количество занимаемых модулей на DIN-рейке*: {Math.ceil(totalModules)}
             </td>
          </tr>
        </tbody>
      </table>

      {/* Footer Info */}
      <div className="border border-ecto-gold p-4 text-center text-xs font-bold mb-8 text-ecto-dark rounded">
        *Данный комплект составлен автоматическим конфигуратором на сайте ectoControl.ru,<br/>
        перед покупкой оборудования проконсультируйтесь с менеджером отдела продаж или инженерами монтажа.
      </div>

      {/* Footer QR */}
      <div className="flex justify-between items-end mt-12">
        <div className="flex gap-8">
           <div className="text-center">
              <div className="w-24 h-24 mb-2 mx-auto">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent('https://ectocontrol.ru/products')}`} 
                  alt="QR ectocontrol.ru" 
                  className="w-full h-full"
                />
              </div>
              <span className="text-xs text-gray-600 font-bold">ectocontrol.ru</span>
           </div>
           <div className="text-center">
              <div className="w-24 h-24 mb-2 mx-auto">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent('https://rutube.ru/u/ectocontrol/videos/')}`} 
                  alt="QR RuTube" 
                  className="w-full h-full"
                />
              </div>
              <span className="text-xs text-gray-600 font-bold">RuTube</span>
           </div>
        </div>
        <div className="text-right">
           <img src="https://ectocontrol.ru/catalog/view/theme/ectostroy/image/logo.svg" alt="ectoControl" className="h-8 opacity-50" />
        </div>
      </div>

    </div>
  );
};