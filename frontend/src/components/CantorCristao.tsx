import { useState, useEffect } from 'react';
import { getHinos, getHino, buscarHinos } from '../services/api';
import type { Hino } from '../services/api';
import { useFontSize, getFontSizeClass } from '../contexts/FontSizeContext';
import FontControls from './FontControls';

interface CantorCristaoProps {
  onBack: () => void;
  onSwitchToBiblia: () => void;
}

export default function CantorCristao({ onBack, onSwitchToBiblia }: CantorCristaoProps) {
  const [hinos, setHinos] = useState<Hino[]>([]);
  const [selectedHino, setSelectedHino] = useState<Hino | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Hino[]>([]);
  const [loading, setLoading] = useState(false);
  const [displayedHinos, setDisplayedHinos] = useState<Hino[]>([]);
  const [loadMore, setLoadMore] = useState(50);
  const { fontSize } = useFontSize();

  useEffect(() => {
    loadHinos();
  }, []);

  useEffect(() => {
    setDisplayedHinos(hinos.slice(0, loadMore));
  }, [hinos, loadMore]);

  const loadHinos = async () => {
    setLoading(true);
    try {
      const response = await getHinos();
      setHinos(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Erro ao carregar hinos:', error);
      setHinos([]);
    } finally {
      setLoading(false);
    }
  };

  const loadHino = async (numero: number) => {
    setLoading(true);
    try {
      const response = await getHino(numero);
      setSelectedHino(response.data);
      setSearchResults([]);
    } catch (error) {
      console.error('Erro ao carregar hino:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    // Permite buscar números com menos de 3 caracteres (ex: hino 1, 10, 50)
    // Se não for número, exige 3 caracteres para não sobrecarregar
    const isNumber = !isNaN(parseInt(searchQuery));
    if (!isNumber && searchQuery.length < 3) return;

    setLoading(true);
    try {
      const response = await buscarHinos(searchQuery);
      setSearchResults(Array.isArray(response.data) ? response.data : []);
      setSelectedHino(null);
    } catch (error) {
      console.error('Erro na busca:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex gap-2 items-center w-full md:w-auto justify-between md:justify-start">
              <div className="flex gap-2">
                <button onClick={onBack} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                  ← Início
                </button>
                <button onClick={onSwitchToBiblia} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                  📖 Bíblia
                </button>
              </div>
              {/* Controle de fonte visível no topo em mobile/desktop */}
              <div className="md:hidden">
                <FontControls />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
               <h1 className="text-3xl font-bold text-gray-800">🎵 Cantor Cristão</h1>
               <div className="hidden md:block">
                 <FontControls />
               </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Buscar hinos por número ou título..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleSearch}
              disabled={(!isNaN(parseInt(searchQuery)) ? false : searchQuery.length < 3)}
              className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🔍 Buscar
            </button>
          </div>
        </div>

        {!selectedHino && (searchResults?.length ?? 0) === 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Todos os Hinos ({hinos?.length ?? 0})</h2>
            
            {loading ? (
              <div className="text-center py-12">Carregando...</div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {displayedHinos?.map((hino) => (
                    <button
                      key={hino.id}
                      onClick={() => loadHino(hino.numero)}
                      className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition transform hover:-translate-y-1 text-left"
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-2xl font-bold">{hino.numero}</div>
                        <div className="flex-1">
                          <div className="font-bold line-clamp-2">{hino.titulo}</div>
                          {hino.rodape && <div className="text-sm opacity-90 mt-1 line-clamp-1">{hino.rodape}</div>}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {displayedHinos?.length < (hinos?.length ?? 0) && (
                  <div className="text-center mt-6">
                    <button
                      onClick={() => setLoadMore(loadMore + 50)}
                      className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
                    >
                      Carregar mais
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {selectedHino && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <button onClick={() => setSelectedHino(null)} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                ← Voltar
              </button>
            </div>

            <div className="mb-6">
              <div className="text-4xl font-bold text-indigo-600 mb-2">Hino {selectedHino.numero}</div>
              <div className="text-2xl font-bold text-gray-800 mb-2">{selectedHino.titulo}</div>
              {selectedHino.rodape && <div className="text-gray-600 italic">{selectedHino.rodape}</div>}
            </div>

            <div className="prose prose-lg max-w-none">
              <div className={`whitespace-pre-wrap text-gray-800 leading-relaxed ${getFontSizeClass(fontSize)}`}>
                {selectedHino.hino}
              </div>
            </div>
          </div>
        )}

        {/* Adiciona os controles de fonte apenas quando um hino está selecionado - REMOVIDO pois agora está no topo */}
        {/* {selectedHino && <FontControls />} */}

        {searchResults && searchResults.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Resultados da busca ({searchResults.length})</h2>
              <button onClick={() => setSearchResults([])} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                Limpar
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {searchResults.map((hino) => (
                <button
                  key={hino.id}
                  onClick={() => loadHino(hino.numero)}
                  className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition transform hover:-translate-y-1 text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className={`font-bold ${getFontSizeClass(fontSize)}`}>{hino.numero}</div>
                    <div className="flex-1">
                      <div className={`font-bold line-clamp-2 ${getFontSizeClass(fontSize)}`}>{hino.titulo}</div>
                      {hino.rodape && <div className="text-sm opacity-90 mt-1 line-clamp-1">{hino.rodape}</div>}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
