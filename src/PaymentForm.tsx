import { useState } from 'react';

const PaymentForm = () => {
  
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiryMonth: 'AA', 
    expiryYear: 'YY',  
    cvv: '',
  });

  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let finalValue = value;

    if (name === 'cvv') {
        finalValue = value.replace(/[^0-9]/g, '').substring(0, 3);
    }

    else if (name === 'cardNumber') {
        finalValue = value.replace(/[^0-9]/g, '').substring(0, 12);
    }

    else if (name === 'cardName') {
        finalValue = value.replace(/[^a-zA-Z\sğüşıöçĞÜŞİÖÇ-]/g, '');
    } 
  
    setFormData((prevData) => ({
      ...prevData,
      [name]: finalValue,
    }));
  };

  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

     if (formData.expiryMonth === 'AA') {
            alert("Lütfen kartın son kullanma ayını seçiniz.");
            return;
        }

        if (formData.expiryYear === 'YY') {
            alert("Lütfen kartın son kullanma yılını seçiniz.");
            return;
        }

        
    
    const message = `
      Kart Üzerindeki İsim: ${formData.cardName}
      Kart Numarası: ${formData.cardNumber}
      Son Kullanma Tarihi: ${formData.expiryMonth} / ${formData.expiryYear}
      Güvenlik Kodu: ${formData.cvv}
    `;
    alert(message);
  };
  
 

  
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear + i);
  
  
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="mb-6">
          <h1 className="font-bold text-3xl">Ödeme Bilgileri</h1>
          <p className="text-gray-500 mt-1">Kredi kartı bilgilerinizi giriniz</p>
        </div>

        <div className="space-y-6">
          <div>
            <label htmlFor="cardName" className="block text-sm font-bold text-gray-700 mb-2">
              Kart Üzerindeki İsim
            </label>
            <input
              type="text"
              id="cardName"
              name="cardName"
              value={formData.cardName}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Ahmet Yılmaz"
              required
            />
          </div>

          <div>
            <label htmlFor="cardNumber" className="block text-sm font-bold text-gray-700 mb-2">
              Kart Numarası
            </label>
            <input
              type="number"
              id="cardNumber"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="0000 0000 0000 0000"
              required
            />
          </div>

          
          <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-6 sm:space-y-0">
            <div className="flex-1">
              <label htmlFor="expiryMonth" className="block text-sm font-bold text-gray-700 mb-2">
                Ay
              </label>
              <select
                id="expiryMonth"
                name="expiryMonth"
                value={formData.expiryMonth}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                required
              >
                <option value="AA" disabled>AA</option>
                {months.map(month => (
                  <option key={month} value={month < 10 ? `0${month}` : month}>
                    {month < 10 ? `0${month}` : month}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label htmlFor="expiryYear" className="block text-sm font-bold text-gray-700 mb-2">
                Yıl
              </label>
              <select
                id="expiryYear"
                name="expiryYear"
                value={formData.expiryYear}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                required
              >
                <option value="YY" disabled>YY</option>
                {years.map(year => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label htmlFor="cvv" className="block text-sm font-bold text-gray-700 mb-2">
                Güvenlik Kodu
              </label>
              <input
                type="number"
                id="cvv"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="123"
                max="999" 
                required
              />
            </div>
          </div>
        </div>

        <div>
          <button
            type="submit"
            className="w-full mt-8 bg-black text-white font-bold py-3 px-4 rounded-md hover:bg-gray-800 transition duration-300"
          >
            Şimdi Öde
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;