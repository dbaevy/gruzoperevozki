import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      author: 'Артем В.',
      text: 'Заказывал перевозку холодильника. Боялся, что насчитают сверху за узкий лифт, как это было с другим сервисом. Здесь цена осталась ровно такой, как в калькуляторе. Грузчики в чистой форме, трезвые.',
      rating: 5
    },
    {
      author: 'Мария (ООО «Вектор»)',
      text: 'Перевозили офис в выходные. Ребята упаковали мониторы в пупырку и подписали коробки. Утром сотрудники просто сели за столы и начали работать. Документы все на месте. Рекомендую.',
      rating: 5
    },
    {
      author: 'Денис К.',
      text: 'Машина приехала через 12 минут после звонка. Водитель сам помог закрепить стиралку ремнями, хотя я не просил. Очень вежливо и четко. Приятно, когда сервис соответствует заявленному.',
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Что говорят <span className="text-primary-600">наши клиенты</span></h2>
          <p className="text-xl text-gray-600 font-light">Нам доверяют самое важное.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-gray-200/40 border border-gray-100 hover:-translate-y-2 transition duration-500 flex flex-col">
              <div className="flex gap-1 mb-8">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-10 text-lg font-light flex-grow">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-800 font-bold text-lg">
                  {review.author.charAt(0)}
                </div>
                <div className="font-bold text-gray-900">{review.author}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
