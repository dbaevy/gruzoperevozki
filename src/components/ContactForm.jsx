import React, { useState } from 'react';
import { PhoneCall, CheckCircle2 } from 'lucide-react';

const ContactForm = () => {
  const [phone, setPhone] = useState('+7 ');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handlePhoneChange = (e) => {
    let value = e.target.value;
    if (!value.startsWith('+7 ')) {
      value = '+7 ' + value.replace(/^\+?7?\s?/, '');
    }
    if (value.length <= 18) {
      setPhone(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Имитация отправки
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-gray-50/50 to-white pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="bg-primary-50/50 rounded-[4rem] shadow-2xl shadow-primary-900/5 p-10 md:p-16 border border-primary-100 text-center flex flex-col items-center transition-all duration-500">
          {!isSubmitted ? (
            <>
              <div className="inline-flex bg-white p-5 rounded-[2rem] mb-10 shadow-sm border border-primary-50">
                <PhoneCall className="w-12 h-12 text-primary-600" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight max-w-3xl text-gray-900">
                Забронируйте машину по <span className="text-primary-600">фиксированной цене</span>
              </h2>
              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                Оставьте номер, и наш логист рассчитает итоговую смету за 2 минуты. 
                Эта сумма <span className="font-bold text-gray-900 border-b-2 border-primary-200">будет прописана в договоре</span> и не увеличится ни на рубль.
              </p>

              <form className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 relative" onSubmit={handleSubmit}>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="+7 (999) 000-00-00" 
                  className="flex-1 px-8 py-5 rounded-[2rem] bg-white border border-gray-200 shadow-sm focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition text-xl font-medium tracking-wide"
                  required
                />
                <button 
                  type="submit" 
                  className="px-10 py-5 bg-gray-900 hover:bg-black text-white rounded-[2rem] font-bold text-xl transition duration-500 hover:-translate-y-1 shadow-xl whitespace-nowrap"
                >
                  Рассчитать смету
                </button>
              </form>
              
              <p className="mt-8 text-sm text-gray-400 font-light">
                Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных.
              </p>
            </>
          ) : (
            <div className="py-10 animate-in fade-in zoom-in duration-500 flex flex-col items-center">
              <div className="bg-primary-600 p-6 rounded-full mb-8 shadow-xl shadow-primary-600/30">
                <CheckCircle2 className="w-20 h-20 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900">Заявка принята!</h2>
              <p className="text-2xl text-gray-600 max-w-xl mx-auto leading-relaxed font-medium">
                Менеджер свяжется с вами в течение <span className="text-primary-600 font-bold">5 минут</span>.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="mt-10 px-8 py-3 text-primary-600 font-bold hover:underline transition"
              >
                Отправить еще одну заявку
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
