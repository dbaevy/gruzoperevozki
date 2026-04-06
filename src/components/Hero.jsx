import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-3/5 lg:pr-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100/80 text-green-800 text-sm font-bold rounded-full mb-6 uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
            Свободные машины прямо сейчас
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans font-black leading-[1.05] mb-8 tracking-tighter text-gray-900">
            Грузоперевозки без <span className="text-primary-600">неприятных</span> сюрпризов
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl font-light leading-relaxed">
            Фиксируем цену до старта. Подаем машину за 15 минут. Если опоздаем — вычитаем 500 ₽ из чека за каждые полчаса ожидания.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="inline-flex justify-center items-center px-10 py-5 bg-primary-600 text-white rounded-full text-lg font-bold shadow-[0_10px_40px_rgba(22,163,74,0.3)] hover:bg-primary-700 hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(22,163,74,0.4)] transition duration-300">
              Рассчитать смету
            </a>
            <a href="#services" className="inline-flex justify-center items-center px-10 py-5 bg-white text-gray-900 border border-gray-200 rounded-full text-lg font-bold hover:bg-gray-50 hover:border-gray-300 transition duration-300 shadow-sm">
              Наши услуги
            </a>
          </div>
        </div>
        <div className="md:w-2/5 relative flex justify-center items-center mt-10 md:mt-0">
          <div className="absolute -inset-10 bg-primary-200 rounded-full blur-[80px] opacity-40 z-0 scale-125"></div>
          <img 
            src="/images/hero_worker_van.png" 
            alt="Грузовой автомобиль Аксель" 
            className="relative drop-shadow-2xl object-contain w-[110%] max-w-[110%] h-auto z-10 transition duration-700 mix-blend-multiply right-[-5%]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
