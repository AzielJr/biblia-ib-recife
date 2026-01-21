interface HomeProps {
  onSelectBiblia: () => void;
  onSelectCantor: () => void;
}

export default function Home({ onSelectBiblia, onSelectCantor }: HomeProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12 flex flex-col items-center">
        {/* Container da Logo com efeito de brilho/sombra para destacar o fundo preto */}
        <div className="p-4 rounded-xl mb-6 bg-black shadow-2xl transform hover:scale-105 transition-transform duration-500">
          <img 
            src="/logo-pibr.png" 
            alt="1ª Igreja Batista do Recife" 
            className="h-32 md:h-48 object-contain"
          />
        </div>
        <p className="text-2xl text-gray-700 font-medium tracking-wide">Bíblia e Cantor Cristão</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <button
          onClick={onSelectBiblia}
          className="group relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-12 transform hover:-translate-y-2 border border-gray-100"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div className="relative z-10">
            <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">📖</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Bíblia</h2>
            <p className="text-gray-600">Leia e busque versículos</p>
          </div>
        </button>

        <button
          onClick={onSelectCantor}
          className="group relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-12 transform hover:-translate-y-2 border border-gray-100"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full -mr-16 -mt-16 opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div className="relative z-10">
            <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">🎵</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Cantor Cristão</h2>
            <p className="text-gray-600">Acesse os hinos</p>
          </div>
        </button>
      </div>
      
      <footer className="mt-16 text-gray-500 text-sm">
        Desenvolvido para glória de Deus
      </footer>
    </div>
  );
}
