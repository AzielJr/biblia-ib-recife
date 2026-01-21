import React, { createContext, useContext, useState, useEffect } from 'react';

interface FontSizeContextType {
  fontSize: number;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetFontSize: () => void;
}

const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined);

export function FontSizeProvider({ children }: { children: React.ReactNode }) {
  // Tamanho base inicial (ex: 100% ou 16px, aqui usaremos um multiplicador ou classe)
  // Vamos usar um valor numérico que representa o tamanho em 'text-xl', 'text-lg', etc ou pixels.
  // Vamos simplificar: fontSize será um multiplicador de escala (1, 1.1, 1.2...)
  // Ou melhor, vamos salvar o nível: 0 (padrão), 1, 2, 3... -1, -2...
  
  const [fontLevel, setFontLevel] = useState(0);

  useEffect(() => {
    const savedLevel = localStorage.getItem('biblia_font_level');
    if (savedLevel) {
      setFontLevel(parseInt(savedLevel));
    }
  }, []);

  const saveLevel = (level: number) => {
    setFontLevel(level);
    localStorage.setItem('biblia_font_level', level.toString());
  };

  const increaseFontSize = () => {
    if (fontLevel < 5) saveLevel(fontLevel + 1);
  };

  const decreaseFontSize = () => {
    if (fontLevel > -2) saveLevel(fontLevel - 1);
  };

  const resetFontSize = () => {
    saveLevel(0);
  };

  // Mapeia o nível para classes Tailwind ou estilos inline
  // Nível 0 = text-lg (padrão leitura)
  // Nível 1 = text-xl
  // Nível 2 = text-2xl ...
  
  return (
    <FontSizeContext.Provider value={{ fontSize: fontLevel, increaseFontSize, decreaseFontSize, resetFontSize }}>
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  const context = useContext(FontSizeContext);
  if (context === undefined) {
    throw new Error('useFontSize must be used within a FontSizeProvider');
  }
  return context;
}

// Helper para obter a classe CSS baseada no nível
export function getFontSizeClass(level: number, baseClass: string = 'text-lg') {
  const sizes = [
    'text-sm',    // -2
    'text-base',  // -1
    'text-lg',    // 0 (Base)
    'text-xl',    // 1
    'text-2xl',   // 2
    'text-3xl',   // 3
    'text-4xl',   // 4
    'text-5xl'    // 5
  ];
  
  // O índice base é 2 (que corresponde ao nível 0)
  const index = level + 2;
  
  // Garante que está dentro dos limites
  if (index < 0) return sizes[0];
  if (index >= sizes.length) return sizes[sizes.length - 1];
  
  return sizes[index];
}
