import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
});

export interface Livro {
  id: number;
  nome: string;
  abbrev: string;
  testamento: string;
  autor: string;
  capitulos: number;
  grupo: string;
  id_livro: number;
}

export interface Versiculo {
  id: number;
  id_livro: number;
  capitulo: number;
  versiculo: number;
  texto: string;
  livro_nome?: string;
  abbrev?: string;
}

export interface Hino {
  id: number;
  numero: number;
  titulo: string;
  hino: string;
  rodape: string;
}

export const getLivros = () => api.get<Livro[]>('/livros');
export const getLivro = (id_livro: number) => api.get<Livro>(`/livros/${id_livro}`);
export const getVersiculos = (id_livro: number, capitulo: number) => 
  api.get<Versiculo[]>(`/versiculos/${id_livro}/${capitulo}`);
export const buscarVersiculos = (query: string) => 
  api.get<Versiculo[]>('/versiculos/buscar', { params: { q: query } });

export const getHinos = () => api.get<Hino[]>('/hinos');
export const getHino = (numero: number) => api.get<Hino>(`/hinos/${numero}`);
export const buscarHinos = (query: string) => 
  api.get<Hino[]>('/hinos/buscar', { params: { q: query } });

export default api;
