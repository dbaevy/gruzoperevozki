import React from 'react';

const Team = () => {
  const team = [
    {
      name: 'Алексей',
      role: 'Старший бригадир',
      experience: 'Больше 5 лет бережно перевозит антиквариат и рояли. Знает, как правильно упаковать любую хрупкую вещь.',
      image: '/images/team_alexey.png'
    },
    {
      name: 'Игорь',
      role: 'Старший такелажник',
      experience: 'Специализируется на сборке премиальной мебели и монтаже серверного оборудования. Сократил среднее время переезда трехкомнатной квартиры до 4 часов.',
      image: '/images/team_igor.png'
    },
    {
      name: 'Дмитрий',
      role: 'Логист-контролер',
      experience: 'Лично проверяет фотоотчеты крепления груза перед выездом каждой машины. Благодаря его системе мониторинга, 98% машин прибывают на адрес за 2 минуты до срока.',
      image: '/images/team_dmitry.png'
    }
  ];

  return (
    <section className="py-28 bg-gradient-to-t from-primary-50/40 to-white relative overflow-hidden">
      {/* Декоративный левый блюр */}
      <div className="absolute bottom-[10%] left-[-15%] w-[40rem] h-[40rem] bg-primary-100/60 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block mb-4 px-4 py-1.5 bg-primary-100 text-primary-800 rounded-full text-sm font-bold tracking-wide uppercase">Наша команда</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Мастера своего дела</h2>
          <p className="text-xl text-gray-600 font-light">С вашим грузом работают профессионалы, которые несут личную ответственность за результат.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="rounded-[2.5rem] bg-gray-50/50 overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-primary-600/10 transition duration-500 group flex flex-col">
              <div className="h-72 overflow-hidden relative p-4 pb-0">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover rounded-t-[2rem] group-hover:scale-105 transition duration-700"
                />
              </div>
              <div className="p-8 pt-6 flex-grow flex flex-col">
                <div className="mb-5 flex flex-col">
                  <h3 className="text-2xl font-bold">{member.name}</h3>
                  <span className="text-primary-600 font-medium mt-1">{member.role}</span>
                </div>
                <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex-grow">
                  <p className="text-gray-600 leading-relaxed font-light text-sm md:text-base">
                    {member.experience}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
