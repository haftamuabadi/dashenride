import React, { useState, useEffect, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

// NOTE: This is a single-file example admin portal for a taxi app.
// It uses Tailwind CSS classes for styling. To run this project:
// 1. Create a React app (Vite or CRA). 2. Install react-router-dom and Tailwind. 3. Add this file as src/AdminPortal.jsx and import it in src/main.jsx.
// 4. Tailwind config + index.css should be set up. This file is intentionally self-contained and uses mock/local-storage data.

/* -------------------- Mock API (localStorage-backed) -------------------- */
const LS_KEY = "ridetaxi_admin_data_v1";
const defaultData = {
  drivers: [
    { id: "d1", name: "Alice Johnson", phone: "+1-555-1111", vehicle: "Toyota Prius", status: "active", balance: 120.5 },
    { id: "d2", name: "Bob Singh", phone: "+1-555-2222", vehicle: "Honda Civic", status: "inactive", balance: 40.0 },
  ],
  customers: [
    { id: "c1", name: "Eva Green", email: "eva@example.com", rides: 12 },
    { id: "c2", name: "Tom Brake", email: "tom@example.com", rides: 3 },
  ],
  payments: [
    { id: "p1", user: "c1", amount: 15.5, type: "ride", status: "completed", date: "2025-12-01" },
    { id: "p2", user: "d1", amount: 30.0, type: "payout", status: "pending", date: "2025-12-05" },
  ],
  admins: [{ id: "a1", name: "Super Admin", email: "admin@ridetaxi.com" }],
};

function readData() {
  const raw = localStorage.getItem(LS_KEY);
  if (!raw) {
    localStorage.setItem(LS_KEY, JSON.stringify(defaultData));
    return defaultData;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    localStorage.setItem(LS_KEY, JSON.stringify(defaultData));
    return defaultData;
  }
}
function writeData(d) {
  localStorage.setItem(LS_KEY, JSON.stringify(d));
}

/* -------------------- Context -------------------- */
const AppContext = createContext();
function useApp() {
  return useContext(AppContext);
}

/* -------------------- Layout -------------------- */
function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-4 flex flex-col gap-4">
      <h2 className="text-xl font-bold">RideTaxi Admin</h2>
      <nav className="flex flex-col gap-2">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/drivers">Drivers</NavLink>
        <NavLink to="/customers">Customers</NavLink>
        <NavLink to="/payments">Payments</NavLink>
        <NavLink to="/admins">Admins</NavLink>
      </nav>
    </aside>
  );
}
function NavLink({ to, children }) {
  return (
    <Link to={to} className="px-3 py-2 rounded hover:bg-gray-100">
      {children}
    </Link>
  );
}
function Topbar() {
  const { admins } = useApp();
  return (
    <header className="flex items-center justify-between p-4 border-b bg-white">
      <div className="text-lg font-medium">Admin Portal</div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-600">{admins[0]?.name}</div>
      </div>
    </header>
  );
}

/* -------------------- Pages -------------------- */
function Dashboard() {
  const { drivers, customers, payments } = useApp();
  const activeDrivers = drivers.filter(d => d.status === "active").length;
  const totalRides = customers.reduce((s, c) => s + (c.rides || 0), 0);
  const pendingPayouts = payments.filter(p => p.type === "payout" && p.status === "pending").length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard title="Active Drivers" value={activeDrivers} />
        <StatCard title="Customers" value={customers.length} />
        <StatCard title="Total Rides" value={totalRides} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <h3 className="font-semibold mb-2">Recent Payments</h3>
          <SimpleTable rows={payments.slice(-5).reverse()} columns={["id","user","amount","type","status","date"]} />
        </Card>
        <Card>
          <h3 className="font-semibold mb-2">Recent Drivers</h3>
          <SimpleTable rows={drivers.slice(-5).reverse()} columns={["id","name","vehicle","status"]} />
        </Card>
      </div>
    </div>
  );
}
function StatCard({ title, value }) {
  return (
    <div className="p-4 bg-white border rounded shadow-sm">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
function Card({ children }) {
  return <div className="p-4 bg-white border rounded">{children}</div>;
}

/* -------------------- Drivers -------------------- */
function DriversPage() {
  const { drivers, createDriver, updateDriver, removeDriver } = useApp();
  const [showOnboard, setShowOnboard] = useState(false);
  const [editing, setEditing] = useState(null);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Drivers</h1>
        <div className="flex gap-2">
          <button className="btn" onClick={() => setShowOnboard(true)}>Onboard Driver</button>
        </div>
      </div>

      <Card>
        <SimpleTable
          rows={drivers}
          columns={["id","name","phone","vehicle","status","balance"]}
          actions={(row) => (
            <div className="flex gap-2">
              <button className="text-sm underline" onClick={() => setEditing(row)}>Edit</button>
              <button className="text-sm text-red-500" onClick={() => removeDriver(row.id)}>Remove</button>
            </div>
          )}
        />
      </Card>

      {showOnboard && (
        <DriverForm
          onClose={() => setShowOnboard(false)}
          onSave={(payload) => { createDriver(payload); setShowOnboard(false); }}
        />
      )}

      {editing && (
        <DriverForm
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={(payload) => { updateDriver(editing.id, payload); setEditing(null); }}
        />
      )}
    </div>
  );
}
function DriverForm({ onClose, onSave, initial }) {
  const [form, setForm] = useState(() => ({ name: "", phone: "", vehicle: "", status: "active", balance: 0, ...(initial || {}) }));
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h3 className="text-lg font-semibold mb-4">{initial ? "Edit Driver" : "Onboard Driver"}</h3>
        <label className="block mb-2">Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="input"/></label>
        <label className="block mb-2">Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="input"/></label>
        <label className="block mb-2">Vehicle<input value={form.vehicle} onChange={e=>setForm({...form,vehicle:e.target.value})} className="input"/></label>
        <label className="block mb-2">Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className="input"><option>active</option><option>inactive</option></select></label>
        <div className="flex justify-end gap-2 mt-4">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={() => onSave(form)}>Save</button>
        </div>
      </div>
    </div>
  );
}

/* -------------------- Customers -------------------- */
function CustomersPage() {
  const { customers, createCustomer, updateCustomer, removeCustomer } = useApp();
  const [editing, setEditing] = useState(null);
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Customers</h1>
        <button className="btn" onClick={()=>setEditing({})}>Add Customer</button>
      </div>
      <Card>
        <SimpleTable rows={customers} columns={["id","name","email","rides"]} actions={(r)=> (<div className="flex gap-2"><button className="underline" onClick={()=>setEditing(r)}>Edit</button><button className="text-red-500" onClick={()=>removeCustomer(r.id)}>Delete</button></div>)} />
      </Card>
      {editing !== null && (
        <CustomerForm initial={editing} onClose={()=>setEditing(null)} onSave={(p)=>{ if (editing.id) updateCustomer(editing.id,p); else createCustomer(p); setEditing(null); }} />
      )}
    </div>
  );
}
function CustomerForm({ onClose, onSave, initial }){
  const [form,setForm] = useState(()=>({ name:"", email:"", rides:0, ...(initial||{}) }));
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h3 className="text-lg font-semibold mb-4">{initial?.id?"Edit Customer":"Add Customer"}</h3>
        <label className="block mb-2">Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="input"/></label>
        <label className="block mb-2">Email<input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="input"/></label>
        <label className="block mb-2">Rides<input type="number" value={form.rides} onChange={e=>setForm({...form,rides:parseInt(e.target.value||0)})} className="input"/></label>
        <div className="flex justify-end gap-2 mt-4"><button className="btn-ghost" onClick={onClose}>Cancel</button><button className="btn" onClick={()=>onSave(form)}>Save</button></div>
      </div>
    </div>
  );
}

/* -------------------- Payments -------------------- */
function PaymentsPage() {
  const { payments, reconcilePayment, createPayment } = useApp();
  const [showNew, setShowNew] = useState(false);
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Payments</h1>
        <button className="btn" onClick={()=>setShowNew(true)}>Record Payment / Payout</button>
      </div>
      <Card>
        <SimpleTable rows={payments} columns={["id","user","amount","type","status","date"]} actions={(r)=> (<div className="flex gap-2"><button className="underline" onClick={()=>reconcilePayment(r.id)}>Mark Completed</button></div>)} />
      </Card>
      {showNew && <PaymentForm onClose={()=>setShowNew(false)} onSave={(p)=>{createPayment(p); setShowNew(false);}} />}
    </div>
  );
}
function PaymentForm({ onClose, onSave }){
  const [form,setForm] = useState({ user:"", amount:0, type:"ride", status:"completed", date: new Date().toISOString().slice(0,10) });
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h3 className="text-lg font-semibold mb-4">New Payment</h3>
        <label className="block mb-2">User ID<input value={form.user} onChange={e=>setForm({...form,user:e.target.value})} className="input"/></label>
        <label className="block mb-2">Amount<input type="number" value={form.amount} onChange={e=>setForm({...form,amount:parseFloat(e.target.value||0)})} className="input"/></label>
        <label className="block mb-2">Type<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="input"><option>ride</option><option>payout</option></select></label>
        <label className="block mb-2">Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className="input"><option>completed</option><option>pending</option></select></label>
        <div className="flex justify-end gap-2 mt-4"><button className="btn-ghost" onClick={onClose}>Cancel</button><button className="btn" onClick={()=>onSave(form)}>Save</button></div>
      </div>
    </div>
  );
}

/* -------------------- Admins -------------------- */
function AdminsPage(){
  const { admins, createAdmin, removeAdmin } = useApp();
  const [adding,setAdding] = useState(false);
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Administrators</h1>
        <button className="btn" onClick={()=>setAdding(true)}>Add Admin</button>
      </div>
      <Card>
        <SimpleTable rows={admins} columns={["id","name","email"]} actions={(r)=> (<div className="flex gap-2"><button className="text-red-500" onClick={()=>removeAdmin(r.id)}>Remove</button></div>)} />
      </Card>
      {adding && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h3 className="text-lg font-semibold mb-4">Add Admin</h3>
            <AdminForm onSave={(p)=>{createAdmin(p); setAdding(false);}} onClose={()=>setAdding(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
function AdminForm({ onSave, onClose }){
  const [form,setForm] = useState({ name:"", email:"" });
  return (
    <div>
      <label className="block mb-2">Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="input"/></label>
      <label className="block mb-2">Email<input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="input"/></label>
      <div className="flex justify-end gap-2 mt-4"><button className="btn-ghost" onClick={onClose}>Cancel</button><button className="btn" onClick={()=>onSave(form)}>Save</button></div>
    </div>
  );
}

/* -------------------- Simple UI Helpers -------------------- */
function SimpleTable({ rows, columns, actions }){
  return (
    <div className="overflow-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-gray-600 border-b"><tr>{columns.map(c=>(<th key={c} className="p-2">{c}</th>))}<th className="p-2">Actions</th></tr></thead>
        <tbody>
          {rows.map(r=> (
            <tr key={r.id} className="border-b hover:bg-gray-50">
              {columns.map(c=>(<td key={c} className="p-2">{String(r[c] ?? "")}</td>))}
              <td className="p-2">{actions ? actions(r) : null}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* -------------------- App (state + actions) -------------------- */
export default function AdminPortal(){
  const [data, setData] = useState(readData());

  useEffect(()=> writeData(data), [data]);

  // Drivers
  function createDriver(payload){
    const newD = { id: `d${Date.now()}`, ...payload };
    setData(s=> ({...s, drivers: [...s.drivers, newD]}));
  }
  function updateDriver(id, payload){
    setData(s=> ({...s, drivers: s.drivers.map(d=> d.id===id ? {...d,...payload} : d)}));
  }
  function removeDriver(id){
    if (!confirm("Remove driver?")) return;
    setData(s=> ({...s, drivers: s.drivers.filter(d=> d.id!==id)}));
  }

  // Customers
  function createCustomer(payload){ const newC = { id:`c${Date.now()}`, ...payload }; setData(s=>({...s, customers:[...s.customers,newC]})); }
  function updateCustomer(id,payload){ setData(s=>({...s, customers: s.customers.map(c=> c.id===id ? {...c,...payload} : c)})); }
  function removeCustomer(id){ if(!confirm("Remove customer?")) return; setData(s=>({...s, customers: s.customers.filter(c=> c.id!==id)})); }

  // Payments
  function createPayment(payload){ const newP = { id:`p${Date.now()}`, ...payload }; setData(s=>({...s, payments:[...s.payments,newP]})); }
  function reconcilePayment(id){ setData(s=>({...s, payments:s.payments.map(p=> p.id===id ? {...p, status:"completed"} : p)})); }

  // Admins
  function createAdmin(payload){ const newA = { id:`a${Date.now()}`, ...payload }; setData(s=>({...s, admins:[...s.admins,newA]})); }
  function removeAdmin(id){ if(!confirm("Remove admin?")) return; setData(s=>({...s, admins: s.admins.filter(a=> a.id!==id)})); }

  const ctx = {
    ...data,
    createDriver, updateDriver, removeDriver,
    createCustomer, updateCustomer, removeCustomer,
    createPayment, reconcilePayment,
    createAdmin, removeAdmin,
  };

  return (
    <AppContext.Provider value={ctx}>
      <Router>
        <div className="min-h-screen bg-gray-50 flex">
          <Sidebar />
          <div className="flex-1 flex flex-col"> 
            <Topbar />
            <main className="flex-1 overflow-auto">
              <Routes>
                <Route path="/" element={<Dashboard/>} />
                <Route path="/drivers" element={<DriversPage/>} />
                <Route path="/customers" element={<CustomersPage/>} />
                <Route path="/payments" element={<PaymentsPage/>} />
                <Route path="/admins" element={<AdminsPage/>} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </AppContext.Provider>
  );
}

/* -------------------- Minimal styles (Tailwind classes assumed) -------------------- */
// Add these utility classes in your global CSS if not present:
// .input { @apply border rounded px-2 py-1 w-full }  
// .btn { @apply bg-blue-600 text-white px-3 py-1 rounded } 
// .btn-ghost { @apply border px-3 py-1 rounded } 

// This code is a starting point. For production you'll want:
// - Proper auth and role checks (JWT / sessions)
// - Server APIs (REST/GraphQL) and secure storage
// - Data validation, pagination, search, and filters
// - File uploads (driver docs), image handling and maps integration
// - Payment provider integration (Stripe, PayPal) and reconciliation
// - Tests and CI/CD pipelines

// If you'd like, I can split this into multiple files, add real API calls, or scaffold a Vite project that includes Tailwind config and a Dockerfile.
