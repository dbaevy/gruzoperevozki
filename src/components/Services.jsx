import React from 'react';
import { Home, Briefcase, Box } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Home className="w-8 h-8 text-primary-600" />,
      title: 'Квартирный переезд без сколов и царапин',
      pain: 'Мебель пострадает при погрузке, а цена вырастет из-за сломанного лифта.',
      result: 'Используем 20 микрон защитной пленки и демпферные маты. Вы платите только за объем груза, а не за количество этажей или время в пути.',
      image: '/images/service_home.png'
    },
    {
      icon: <Briefcase className="w-8 h-8 text-primary-600" />,
      title: 'Офисный переезд за 1 ночь',
      pain: 'Потеря документов и простой бизнеса на несколько дней.',
      result: 'Маркируем каждую коробку и расставляем технику по вашей план-схеме. К 09:00 следующего дня сотрудники приступают к работе.',
      image: '/images/service_office.png'
    },
    {
      icon: <Box className="w-8 h-8 text-primary-600" />,
      title: 'Перевозка оборудования и антиквариата',
      pain: 'Хрупкий груз сорвется с креплений при резком торможении.',
      result: '8 такелажных ремней жестко фиксируют груз к борту. Несем полную материальную ответственность по договору на сумму до 15 000 000 ₽.',
      image: '/images/service_antique.png'
    }
  ];

  return (
    <section id="services" className="py-28 bg-white relative overflow-hidden">
      {/* Декоративные пятна */}
      <div className="absolute top-[20%] left-[-10%] w-[50rem] h-[50rem] bg-primary-50 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-accent/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block mb-4 px-4 py-1.5 bg-primary-100 text-primary-800 rounded-full text-sm font-bold tracking-wide uppercase">Наши услуги</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Услуги, за которые мы несем ответственность</h2>
          <p className="text-xl text-gray-600 font-light">Мы не просто перевозим вещи. Мы избавляем вас от страха за их сохранность.</p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col md:flex-row bg-white rounded-[2.5rem] p-4 shadow-xl shadow-gray-200/40 border border-gray-100 gap-8 group hover:-translate-y-1 transition duration-500">
              <div className="md:w-5/12 overflow-hidden rounded-[2rem]">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition duration-700" />
              </div>
              <div className="md:w-7/12 py-6 pr-6 lg:py-10 lg:pr-10 flex flex-col justify-center">
                <div className="flex items-start gap-5 mb-8">
                  <div className="bg-primary-50 p-4 rounded-2xl">
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-bold leading-tight pt-2">{service.title}</h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 rounded-3xl bg-red-50/80 border border-red-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
                    <span className="font-bold text-red-900 block mb-2 text-sm uppercase tracking-wider">Риск:</span>
                    <p className="text-red-900/80">{service.pain}</p>
                  </div>
                  
                  <div className="p-6 rounded-3xl bg-primary-50/80 border border-primary-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary-500"></div>
                    <span className="font-bold text-primary-900 block mb-2 text-sm uppercase tracking-wider">Решение Аксель:</span>
                    <p className="text-primary-900/80">{service.result}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

