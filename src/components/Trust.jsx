import React from 'react';
import { Truck, ShieldCheck, RefreshCw } from 'lucide-react';

const Trust = () => {
  const points = [
    {
      icon: <Truck className="w-6 h-6 text-white" />,
      title: 'СВОЙ АВТОПАРК И КОМАНДА',
      description: 'Специализированные авто разных габаритов. Аккуратные грузчики тщательно упакуют ваши вещи и перевезут на новую локацию.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      title: '11 ЛЕТ ОПЫТА ПЕРЕВОЗОК',
      description: 'Сможем реализовать перевозки любого объема и сложности в кратчайшие сроки без повреждений имущества.'
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-white" />,
      title: 'БЫСТРАЯ ПОДАЧА АВТО',
      description: 'Подаем авто в любую точку Нижнего Новгорода в течение 15 минут. Работаем быстро, организованно и аккуратно.'
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-3 gap-6">
          {points.map((point, index) => (
            <div key={index} className="px-8 py-10 rounded-[2rem] bg-gray-50 flex flex-col items-start hover:shadow-xl hover:bg-white transition duration-500 hover:-translate-y-1 group">
              <div className="flex w-full justify-between items-start mb-6 gap-4">
                <h3 className="text-xl lg:text-2xl font-bold leading-tight tracking-wide text-gray-900 uppercase pr-4">
                  {point.title}
                </h3>
                <div className="bg-primary-600 w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center shadow-[0_8px_20px_rgba(22,163,74,0.3)] text-white group-hover:scale-110 transition duration-300">
                  {point.icon}
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base font-medium">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;
