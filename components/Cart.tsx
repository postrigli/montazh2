import React, { useState, useMemo } from 'react';
import { CartItem, Product } from '../types';
import { PRODUCTS } from '../constants';

interface CartProps {
  items: CartItem[];
  onManualAdd: (item: { productId: string; quantity: number }) => void;
  onRemoveManual: (productId: string) => void;
}

export const Cart: React.FC<CartProps> = ({ items, onManualAdd, onRemoveManual }) => {
  // Sort products alphabetically for the dropdown
  const sortedProducts = useMemo(() => {
    return [...PRODUCTS].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedManualId, setSelectedManualId] = useState(sortedProducts[0].id);
  const [manualQty, setManualQty] = useState(1);

  const totalModules = items.reduce((sum, item) => sum + (item.dinModules ? item.dinModules * item.quantity : 0), 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handlePrint = () => {
    window.print();
  };

  const handleAdd = () => {
    onManualAdd({ productId: selectedManualId, quantity: manualQty });
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 relative h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-ecto-dark">Ваш комплект</h2>
      
      <div className="flex-grow overflow-y-auto max-h-[60vh] pr-2 space-y-4 custom-scrollbar">
        {items.length === 0 && <p className="text-gray-400 text-sm text-center py-8">Корзина пуста</p>}
        {items.map((item, idx) => (
          <div key={item.id + idx} className="flex justify-between items-start text-sm border-b border-gray-50 pb-3 gap-3 last:border-0 group">
             <div className="w-12 h-12 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 flex items-center justify-center">
               {item.image ? <img src={item.image} alt="" className="w-full h-full object-cover" /> : <div className="text-gray-300 text-xs">Нет фото</div>}
             </div>
             <div className="flex-grow">
                <div className="font-semibold text-ecto-dark leading-tight mb-1">{item.name}</div>
                <div className="text-[10px] text-gray-400 mb-1 uppercase tracking-wide">Арт: {item.id}</div>
                <div className="text-sm font-bold text-ecto-gold">
                  {item.price.toLocaleString('ru-RU')} ₽
                  {item.quantity > 1 && (
                    <span className="ml-1 font-normal text-gray-400 text-xs">
                      x {item.quantity}
                    </span>
                  )}
                </div>
             </div>
             <div className="flex flex-col items-end gap-1">
                <div className="flex-shrink-0 font-bold bg-gray-100 text-ecto-dark px-2 py-1 rounded text-xs">
                    {item.quantity} шт
                </div>
                {item.isManual && (
                  <button 
                    onClick={() => onRemoveManual(item.id)}
                    className="text-red-300 hover:text-red-500 transition-colors p-1"
                    title="Удалить"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                )}
             </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between items-end mb-1">
          <span className="text-gray-500 font-medium">Итого:</span>
          <span className="text-2xl font-bold text-ecto-dark">{totalPrice.toLocaleString('ru-RU')} ₽</span>
        </div>
        
        {totalModules > 0 && (
          <div className="text-xs text-gray-400 mb-6 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            Места на DIN-рейке: ~{Math.ceil(totalModules)} модулей
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 no-print">
          <button 
            onClick={handlePrint}
            className="flex items-center justify-center px-4 py-3 border border-gray-200 rounded-xl font-semibold text-ecto-dark hover:bg-gray-50 hover:border-gray-300 transition-all"
          >
            <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            Печать
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center px-4 py-3 bg-ecto-gold text-white rounded-xl font-bold hover:bg-[#e6aa00] shadow-lg shadow-yellow-100 transition-all"
          >
            + Добавить
          </button>
        </div>
      </div>

      {/* Manual Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 no-print">
          <div className="bg-white p-6 rounded-2xl max-w-md w-full m-4 shadow-2xl">
            <h3 className="text-lg font-bold mb-4 text-ecto-dark">Добавить оборудование</h3>
            
            <label className="block text-sm font-medium text-gray-500 mb-1">Выберите товар</label>
            <select 
              className="w-full border border-gray-200 rounded-lg p-3 mb-4 bg-gray-50 text-ecto-dark focus:outline-none focus:ring-2 focus:ring-ecto-gold/50"
              value={selectedManualId}
              onChange={(e) => setSelectedManualId(e.target.value)}
            >
              {sortedProducts.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>

            <label className="block text-sm font-medium text-gray-500 mb-1">Количество</label>
            <input 
              type="number" 
              min="1" 
              className="w-full border border-gray-200 rounded-lg p-3 mb-6 bg-gray-50 text-ecto-dark focus:outline-none focus:ring-2 focus:ring-ecto-gold/50"
              value={manualQty}
              onChange={(e) => setManualQty(parseInt(e.target.value))}
            />

            <div className="flex justify-end space-x-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 text-gray-500 hover:text-ecto-dark font-medium transition-colors"
              >
                Отмена
              </button>
              <button 
                onClick={handleAdd}
                className="px-5 py-2 bg-ecto-gold text-white font-bold rounded-lg hover:bg-[#e6aa00] transition-colors"
              >
                Добавить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};