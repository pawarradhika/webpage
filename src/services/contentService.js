import api from './api';

export async function fetchAlumni() {
  const { data } = await api.get('/alumni');
  return data.data;
}

export async function fetchFaqs(params = {}) {
  const { data } = await api.get('/faqs', { params });
  return data.data;
}

export async function submitContactForm(payload) {
  const { data } = await api.post('/contact', payload);
  return data;
}

export async function fetchPricingPlans() {
  const { data } = await api.get('/pricing');
  return data.data;
}

export async function fetchPaymentConfigStatus() {
  const { data } = await api.get('/payments/config-status');
  return data.data;
}

export async function createPaymentOrder(planId) {
  const { data } = await api.post('/payments/create-order', { planId });
  return data.data;
}

export async function verifyRazorpayPayment(payload) {
  const { data } = await api.post('/payments/verify', payload);
  return data;
}

export async function fetchMyPayments() {
  const { data } = await api.get('/payments/history');
  return data.data;
}

export async function fetchMyDocuments() {
  const { data } = await api.get('/documents');
  return data.data;
}

export async function uploadStudentDocument(formData) {
  const { data } = await api.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function openProtectedDocument(docId, fallbackName = 'document') {
  const response = await api.get(`/documents/${docId}/download`, {
    responseType: 'blob',
  });
  const blobUrl = URL.createObjectURL(response.data);
  const win = window.open(blobUrl, '_blank', 'noopener,noreferrer');
  if (!win) {
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fallbackName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
}

export async function deleteStudentDocument(id) {
  const { data } = await api.delete(`/documents/${id}`);
  return data;
}

export async function createCounsellingBooking(payload) {
  const { data } = await api.post('/bookings', payload);
  return data;
}

export async function fetchMyBookings() {
  const { data } = await api.get('/bookings/my');
  return data.data;
}
