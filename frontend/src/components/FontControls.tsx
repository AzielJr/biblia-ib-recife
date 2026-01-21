import { useFontSize } from '../contexts/FontSizeContext';

export default function FontControls() {
  const { fontSize, increaseFontSize, decreaseFontSize, resetFontSize } = useFontSize();

  const getDisplayValue = (level: number) => {
    if (level === 0) return '1x';
    if (level > 0) return `1.${level}x`;
    // Para negativos: -1 -> 0.9x, -2 -> 0.8x
    return `0.${10 + level}x`;
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-xl border border-gray-200 z-50">
      <button 
        onClick={increaseFontSize} 
        className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 font-bold text-xl transition shadow-sm"
        title="Aumentar fonte"
      >
        A+
      </button>
      <button 
        onClick={resetFontSize} 
        className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 font-bold text-xs transition shadow-sm"
        title="Restaurar tamanho padrão"
      >
        {getDisplayValue(fontSize)}
      </button>
      <button 
        onClick={decreaseFontSize} 
        className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 font-bold text-lg transition shadow-sm"
        title="Diminuir fonte"
      >
        A-
      </button>
    </div>
  );
}
