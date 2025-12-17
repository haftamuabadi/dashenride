const LS_KEY = "ridetaxi_admin_data_v1";


const defaultData = {
drivers: [],
customers: [],
payments: []
};


export const loadData = () => {
const data = localStorage.getItem(LS_KEY);
return data ? JSON.parse(data) : defaultData;
};


export const saveData = (data) => {
localStorage.setItem(LS_KEY, JSON.stringify(data));
};