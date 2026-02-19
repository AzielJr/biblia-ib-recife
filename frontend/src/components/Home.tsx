import { useState } from 'react';
import { getVersiculoAleatorio, getHinoAleatorio } from '../services/api';
import type { Versiculo, Hino } from '../services/api';

interface HomeProps {
  onSelectBiblia: () => void;
  onSelectCantor: () => void;
}

export default function Home({ onSelectBiblia, onSelectCantor }: HomeProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{ type: 'versiculo' | 'hino', data: Versiculo | Hino } | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const toggleSpeech = (text: string) => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 1;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handleVersiculoDoDia = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setLoading(true);
    setModalOpen(true);
    try {
      const response = await getVersiculoAleatorio();
      setModalContent({ type: 'versiculo', data: response.data });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleHinoDoDia = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setLoading(true);
    setModalOpen(true);
    try {
      const response = await getHinoAleatorio();
      setModalContent({ type: 'hino', data: response.data });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setModalOpen(false);
    setModalContent(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      <div className="text-center mb-12 flex flex-col items-center">
        <div className="p-4 rounded-xl mb-6 bg-black shadow-2xl transform hover:scale-105 transition-transform duration-500">
          <img 
            src="/logo.png" 
            alt="1ª Igreja Batista do Recife" 
            className="h-32 md:h-48 object-contain"
          />
        </div>
        <p className="text-2xl text-gray-700 font-medium tracking-wide">Bíblia e Cantor Cristão</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <div
          onClick={onSelectBiblia}
          className="group cursor-pointer relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-12 transform hover:-translate-y-2 border border-gray-100 flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div className="relative z-10">
            <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">📖</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Bíblia</h2>
            <p className="text-gray-600 mb-6">Leia e busque versículos</p>
          </div>
          <button 
            onClick={handleVersiculoDoDia}
            className="relative z-20 self-end px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition font-medium flex items-center gap-2"
          >
            📅 Versículo do Dia
          </button>
        </div>

        <div
          onClick={onSelectCantor}
          className="group cursor-pointer relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-12 transform hover:-translate-y-2 border border-gray-100 flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div className="relative z-10">
            <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">🎵</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Cantor Cristão</h2>
            <p className="text-gray-600 mb-6">Acesse os hinos</p>
          </div>
          <button 
            onClick={handleHinoDoDia}
            className="relative z-20 self-end px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition font-medium flex items-center gap-2"
          >
            📅 Hino do Dia
          </button>
        </div>
      </div>
      
      <footer className="mt-16 text-gray-500 text-sm">
        Desenvolvido para glória de Deus
      </footer>

      {/* MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={closeModal}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative animate-fade-in" onClick={e => e.stopPropagation()}>
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              ✕
            </button>

            {loading ? (
              <div className="py-12 text-center text-gray-500">Carregando inspiração...</div>
            ) : modalContent ? (
              <>
                <div className="mb-4 flex justify-between items-center">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${modalContent.type === 'versiculo' ? 'bg-blue-100 text-blue-700' : 'bg-indigo-100 text-indigo-700'}`}>
                    {modalContent.type === 'versiculo' ? 'Versículo do Dia' : 'Hino do Dia'}
                  </span>
                  
                  <button
                    onClick={() => {
                      const text = modalContent.type === 'versiculo' 
                        ? `${(modalContent.data as Versiculo).livro_nome} capítulo ${(modalContent.data as Versiculo).capitulo} versículo ${(modalContent.data as Versiculo).versiculo}. ${(modalContent.data as Versiculo).texto}`
                        : `Hino ${(modalContent.data as Hino).numero}. ${(modalContent.data as Hino).titulo}. ${(modalContent.data as Hino).hino}`;
                      toggleSpeech(text);
                    }}
                    className={`p-2 rounded-full transition-colors ${isSpeaking ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    title={isSpeaking ? "Parar leitura" : "Ouvir"}
                  >
                    {isSpeaking ? '⏹️ Parar' : '🔊 Ouvir'}
                  </button>
                </div>

                {modalContent.type === 'versiculo' ? (
                  <div>
                    <p className="text-xl md:text-2xl font-serif text-gray-800 leading-relaxed mb-4">
                      “{(modalContent.data as Versiculo).texto}”
                    </p>
                    <p className="text-right text-gray-600 font-bold">
                      {(modalContent.data as Versiculo).livro_nome} {(modalContent.data as Versiculo).capitulo}:{(modalContent.data as Versiculo).versiculo}
                    </p>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{(modalContent.data as Hino).titulo}</h3>
                    <p className="text-indigo-600 font-bold mb-4">Hino {(modalContent.data as Hino).numero}</p>
                    <div className="max-h-60 overflow-y-auto pr-2 text-gray-700 whitespace-pre-wrap leading-relaxed border-t border-b py-4 border-gray-100">
                      {(modalContent.data as Hino).hino}
                    </div>
                  </div>
                )}

                <div className="mt-6 text-center">
                  <button 
                    onClick={closeModal}
                    className={`px-6 py-2 rounded-lg text-white transition ${modalContent.type === 'versiculo' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                  >
                    Amém
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
