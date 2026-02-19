import { useFontSize } from '../contexts/FontSizeContext';

export default function FontControls() {
  const { fontSize, increaseFontSize, decreaseFontSize, resetFontSize } = useFontSize();

  const getDisplayValue = (level: number) => {
    if (level === 0) return '1x';
    if (level > 0) return `1.${level}x`;
    return `0.${10 + level}x`;
  };

  return (
    <div className="flex items-center gap-1 bg-white/80 border border-gray-200 rounded-lg p-1 shadow-sm">
      <button 
        onClick={decreaseFontSize} 
        className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-700 font-bold text-sm transition"
        title="Diminuir fonte"
      >
        A-
      </button>
      <button 
        onClick={resetFontSize} 
        className="w-10 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-500 font-medium text-xs transition"
        title="Restaurar tamanho padrão"
      >
        {getDisplayValue(fontSize)}
      </button>
      <button 
        onClick={increaseFontSize} 
        className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-700 font-bold text-lg transition"
        title="Aumentar fonte"
      >
        A+
      </button>
    </div>
  );
}
