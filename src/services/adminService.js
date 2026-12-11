import api from './api';

export async function fetchAdminDashboard() {
  const { data } = await api.get('/admin/dashboard');
  return data.data;
}

export async function fetchAdminStats() {
  return fetchAdminDashboard();
}

export async function fetchAdminStudents(params = {}) {
  const { data } = await api.get('/admin/students', { params });
  return data.data;
}

export async function fetchAdminStudentById(id) {
  const { data } = await api.get(`/admin/students/${id}`);
  return data.data;
}

export async function updateAdminStudent(id, payload) {
  const { data } = await api.put(`/admin/students/${id}`, payload);
  return data.data;
}

export async function fetchAdminEnquiries(params = {}) {
  const { data } = await api.get('/admin/enquiries', { params });
  return data.data;
}

export async function updateAdminEnquiryStatus(id, status) {
  const { data } = await api.patch(`/admin/enquiries/${id}/status`, { status });
  return data.data;
}

export async function fetchAdminPredictors(params = {}) {
  const { data } = await api.get('/admin/predictors', { params });
  return data.data;
}

export async function fetchAdminPayments(params = {}) {
  const { data } = await api.get('/admin/payments', { params });
  return data.data;
}

export async function fetchAdminDocuments(params = {}) {
  const { data } = await api.get('/admin/documents', { params });
  return data.data;
}

export async function updateAdminDocumentStatus(id, payload) {
  const { data } = await api.patch(`/admin/documents/${id}/status`, payload);
  return data.data;
}

export async function fetchAdminBookings(params = {}) {
  const { data } = await api.get('/admin/bookings', { params });
  return data.data;
}

export async function updateAdminBooking(id, payload) {
  const { data } = await api.patch(`/admin/bookings/${id}`, payload);
  return data.data;
}

export async function fetchAdminAuditLogs(limit = 50) {
  const { data } = await api.get('/admin/audit-logs', { params: { limit } });
  return data.data;
}

// Excel (.xlsx) Export Downloaders (authenticated blob downloads)
export async function downloadExcelExport(exportPath, params = {}, fallbackFilename = 'nextorbit-export.xlsx') {
  const response = await api.get(`/admin/export/${exportPath}`, {
    params,
    responseType: 'blob',
  });

  const disposition = response.headers?.['content-disposition'] || '';
  const match = disposition.match(/filename="?([^"]+)"?/i);
  const filename = match?.[1] || fallbackFilename;

  const blob = new Blob([response.data], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// College, Alumni, FAQ, Pricing Admin Controls
export async function createAdminCollege(payload) {
  const { data } = await api.post('/colleges', payload);
  return data.data;
}

export async function updateAdminCollege(id, payload) {
  const { data } = await api.put(`/colleges/${id}`, payload);
  return data.data;
}

export async function deleteAdminCollege(id) {
  const { data } = await api.delete(`/colleges/${id}`);
  return data;
}

export async function addAdminCourse(collegeId, payload) {
  const { data } = await api.post(`/colleges/${collegeId}/courses`, payload);
  return data.data;
}

export async function deleteAdminCourse(courseId) {
  const { data } = await api.delete(`/colleges/courses/${courseId}`);
  return data;
}

export async function addAdminCutoff(collegeId, payload) {
  const { data } = await api.post(`/colleges/${collegeId}/cutoffs`, payload);
  return data.data;
}

export async function deleteAdminCutoff(cutoffId) {
  const { data } = await api.delete(`/colleges/cutoffs/${cutoffId}`);
  return data;
}

export async function createAdminAlumni(payload) {
  const { data } = await api.post('/alumni', payload);
  return data.data;
}

export async function deleteAdminAlumni(id) {
  const { data } = await api.delete(`/alumni/${id}`);
  return data;
}

export async function fetchAdminFaqs() {
  const { data } = await api.get('/faqs', { params: { includeInactive: 'true' } });
  return data.data;
}

export async function createAdminFaq(payload) {
  const { data } = await api.post('/faqs', payload);
  return data.data;
}

export async function updateAdminFaq(id, payload) {
  const { data } = await api.put(`/faqs/${id}`, payload);
  return data.data;
}

export async function deleteAdminFaq(id) {
  const { data } = await api.delete(`/faqs/${id}`);
  return data;
}

export async function updateAdminPricingPlan(id, payload) {
  const { data } = await api.put(`/pricing/${id}`, payload);
  return data.data;
}
