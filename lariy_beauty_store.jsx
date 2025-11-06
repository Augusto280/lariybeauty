import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, MessageCircle } from 'lucide-react';

export default function LariyBeautyStore() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Batom Matte Rose Gold',
      description: 'Batom de longa duração com acabamento aveludado.',
      price: 49.90,
      image: 'https://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 2,
      name: 'Esfoliante Corporal de Açúcar',
      description: 'Esfoliante natural com fragrância floral.',
      price: 69.90,
      image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 3,
      name: 'Perfume Lariy Essence',
      description: 'Fragrância marcante e elegante para todas as ocasiões.',
      price: 129.90,
      image: 'https://images.unsplash.com/photo-1600181954097-3c28b1b0a4f1?auto=format&fit=crop&w=600&q=80',
    }
  ]);

  // Campo editável para número do WhatsApp
  const [whatsappNumber, setWhatsappNumber] = useState('');

  const handleWhatsAppClick = () => {
    if (!whatsappNumber) {
      alert('Adicione seu número de WhatsApp para ativar o botão.');
    } else {
      window.open(`https://wa.me/${whatsappNumber}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 text-gray-800 relative">
      <header className="bg-gradient-to-r from-pink-200 to-yellow-100 shadow-md py-6 text-center">
        <h1 className="text-4xl font-bold text-pink-600 tracking-wide">Lariy Beauty</h1>
        <p className="text-sm text-gray-600">@lariy_beauty</p>
      </header>

      <main className="max-w-6xl mx-auto py-10 px-4 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <Card key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-[1.02] transition-transform">
            <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
            <CardContent className="p-4 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold text-pink-600">{product.name}</h2>
                <p className="text-gray-600 text-sm mt-1">{product.description}</p>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-lg font-bold text-yellow-600">R$ {product.price.toFixed(2)}</span>
                <Button className="bg-pink-500 hover:bg-pink-600 text-white flex items-center gap-2">
                  <ShoppingCart size={18} /> Comprar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </main>

      {/* Campo editável do número do WhatsApp */}
      <div className="fixed bottom-24 right-6 bg-white rounded-xl shadow-md p-3 border border-pink-200 flex items-center gap-2">
        <input
          type="text"
          placeholder="Digite seu número do WhatsApp (ex: 5531999999999)"
          value={whatsappNumber}
          onChange={(e) => setWhatsappNumber(e.target.value)}
          className="border-none outline-none text-sm w-60 text-gray-600"
        />
      </div>

      {/* Botão flutuante do WhatsApp */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle size={24} />
      </button>

      <footer className="bg-pink-100 py-6 text-center text-gray-700 mt-10">
        <p>© {new Date().getFullYear()} Lariy Beauty. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
