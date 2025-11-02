// src/api/compteService.js
import axios from 'axios';
import API_BASE_URL from '../config';

const compteService = {
  getAllComptes: () => axios.get(`${API_BASE_URL}/comptes`),
  getCompteById: (id) => axios.get(`${API_BASE_URL}/comptes/${id}`),
  createCompte: (compte) => axios.post(`${API_BASE_URL}/comptes`, compte),
  updateCompte: (id, compte) => axios.put(`${API_BASE_URL}/comptes/${id}`, compte),
  deleteCompte: (id) => axios.delete(`${API_BASE_URL}/comptes/${id}`)
};

export default compteService;
