import api from './api';

export async function fetchColleges(params = {}) {
  const { data } = await api.get('/colleges', { params });
  return data.data;
}

export async function fetchCollegeById(id) {
  const { data } = await api.get(`/colleges/${id}`);
  return data.data;
}

export async function runCollegePredictor(payload) {
  const { data } = await api.post('/predictor', payload);
  return data.data;
}

export async function fetchLatestPredictorResults() {
  const { data } = await api.get('/predictor/results');
  return data.data;
}

export async function addCollegeToShortlist(collegeId, courseName = null) {
  const { data } = await api.post('/shortlist', { collegeId, courseName });
  return data.data;
}

export async function fetchShortlists() {
  const { data } = await api.get('/shortlist');
  return data.data;
}

export async function removeFromShortlist(collegeId) {
  const { data } = await api.delete(`/shortlist/${collegeId}`);
  return data;
}

