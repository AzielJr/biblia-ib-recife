import { useState, useEffect } from 'react';
import { getLivros, getVersiculos, buscarVersiculos } from '../services/api';
import type { Livro, Versiculo } from '../services/api';
import { useFontSize, getFontSizeClass } from '../contexts/FontSizeContext';
import FontControls from './FontControls';

interface BibliaProps {
  onBack: () => void;
  onSwitchToCantor: () => void;
}

export default function Biblia({ onBack, onSwitchToCantor }: BibliaProps) {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [selectedLivro, setSelectedLivro] = useState<Livro | null>(null);
  const [capitulo, setCapitulo] = useState(1);
  const [versiculos, setVersiculos] = useState<Versiculo[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Versiculo[]>([]);
  const [loading, setLoading] = useState(false);
  const [testamento, setTestamento] = useState<'VT' | 'NT' | 'TODOS'>('TODOS');
  const { fontSize } = useFontSize();

  useEffect(() => {
    loadLivros();
  }, []);

  const loadLivros = async () => {
    try {
      const response = await getLivros();
      setLivros(response.data);
    } catch (error) {
      console.error('Erro ao carregar livros:', error);
    }
  };

  const loadVersiculos = async (livro: Livro, cap: number) => {
    setLoading(true);
    try {
      const response = await getVersiculos(livro.id_livro, cap);
      setVersiculos(response.data);
      setSelectedLivro(livro);
      setCapitulo(cap);
      setSearchResults([]);
    } catch (error) {
      console.error('Erro ao carregar versículos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (searchQuery.length < 3) return;
    setLoading(true);
    try {
      const response = await buscarVersiculos(searchQuery);
      setSearchResults(response.data);
      setSelectedLivro(null);
    } catch (error) {
      console.error('Erro na busca:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLivros = testamento === 'TODOS' ? livros : livros.filter(l => l.testamento === testamento);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex gap-2">
              <button onClick={onBack} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                ← Início
              </button>
              <button onClick={onSwitchToCantor} className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
                🎵 Cantor
              </button>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">📖 Bíblia Sagrada</h1>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Buscar versículos (min. 3 caracteres)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={handleSearch}
              disabled={searchQuery.length < 3}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🔍 Buscar
            </button>
          </div>
        </div>

        {!selectedLivro && searchResults.length === 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex gap-2 mb-6 justify-center">
              <button
                onClick={() => setTestamento('TODOS')}
                className={`px-4 py-2 rounded-lg transition ${testamento === 'TODOS' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Todos
              </button>
              <button
                onClick={() => setTestamento('VT')}
                className={`px-4 py-2 rounded-lg transition ${testamento === 'VT' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Velho Testamento
              </button>
              <button
                onClick={() => setTestamento('NT')}
                className={`px-4 py-2 rounded-lg transition ${testamento === 'NT' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Novo Testamento
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {filteredLivros.map((livro) => (
                <button
                  key={livro.id}
                  onClick={() => loadVersiculos(livro, 1)}
                  className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-lg hover:shadow-lg transition transform hover:-translate-y-1 text-left"
                >
                  <div className="font-bold text-lg">{livro.nome}</div>
                  <div className="text-sm opacity-90">{livro.capitulos} cap.</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedLivro && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <button onClick={() => setSelectedLivro(null)} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                ← Voltar aos livros
              </button>
              <h2 className="text-2xl font-bold text-gray-800">{selectedLivro.nome} - Capítulo {capitulo}</h2>
            </div>

            <div className="flex gap-2 mb-6 flex-wrap justify-center">
              {Array.from({ length: selectedLivro.capitulos }, (_, i) => i + 1).map((cap) => (
                <button
                  key={cap}
                  onClick={() => loadVersiculos(selectedLivro, cap)}
                  className={`px-4 py-2 rounded-lg transition ${cap === capitulo ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  {cap}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="text-center py-12">Carregando...</div>
            ) : (
              <div className="space-y-4">
                {versiculos.map((v) => (
                  <div key={v.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <span className={`font-bold text-blue-600 mr-2 ${getFontSizeClass(fontSize, 'text-base')}`}>{v.versiculo}</span>
                    <span className={`text-gray-800 ${getFontSizeClass(fontSize, 'text-lg')}`}>{v.texto}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Adiciona controles de fonte ao ler versículos */}
        {selectedLivro && <FontControls />}

        {searchResults.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Resultados da busca ({searchResults.length})</h2>
              <button onClick={() => setSearchResults([])} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                Limpar
              </button>
            </div>

            <div className="space-y-4">
              {searchResults.map((v) => (
                <div key={v.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <div className="font-bold text-blue-600 mb-2">
                    {v.livro_nome} {v.capitulo}:{v.versiculo}
                  </div>
                  <div className="text-gray-800">{v.texto}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
