import { http, HttpResponse } from 'msw';
import employeesData from '../data/employees.json';

export const handlers = [
  http.get('/api/employees', () => {
    return HttpResponse.json({ employees: employeesData.employees });
  })
];
