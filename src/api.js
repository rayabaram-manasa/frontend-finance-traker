import axios from "axios";

const BASE_URL = 'http://localhost:8000/api/v2';

const api =axios.create({baseURL: BASE_URL,timeOut:8000});

//Expense APIS

export const fetchExpense=async ( ) => {
    const res = await api.get('/expense');
    return (res.data && res.data.data) || [];
};

export const createExpense=async (payload) => {
    const res = await api.post('/expense',payload);
     return (res.data && res.data.data) || null;
};

export const updateExpense=async ( id,payload) => {
    const res = await api.put(`/expense/${id}`,payload);
     return (res.data && res.data.data) || null;
};

export const deleteExpense=async ( id,) => {
    const res = await api.delete(`/expense/${id}`);
     return res.data || null;
};