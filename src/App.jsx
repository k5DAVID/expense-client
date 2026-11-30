import { useState,useEffect } from 'react'
import './App.css'
const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function ExpenseItem(props) {
  return <p>{props.title}: {props.amount} <button onClick={props.onEdit}>Edit</button><button onClick={props.onDelete}>Delete</button></p>
}

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') || '');;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!token) return;
    fetch(API + '/expenses', {
      headers: { Authorization: 'Bearer ' + token },
    })
    .then((res) => {
      if (res.status === 401) {
        setToken('');
        localStorage.removeItem('token');
        return [];
      }
      return res.json();
    })
    .then((data) => setExpenses(data));
  }, [token])

  function handleLogin() {
    setError('');
    fetch(API + '/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    .then((res) => {
      if (!res.ok) {
        return res.json().then((data) => {
          throw new Error(data.error);
        });
      }
      return res.json();
    })
    .then((data) => {
      setToken(data.token);
      localStorage.setItem('token', data.token);
    })
    .catch((err) => setError(err.message));
  }

  function handleSignup() {
    setError('');
    fetch(API + '/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    .then((res) => {
      if (!res.ok) {
        return res.json().then((data) => {
          throw new Error(data.error);
        });
      }
      return res.json();
    })
    .then(() => handleLogin())
    .catch((err) => setError(err.message));
  }

function handleAdd() {
 setError('');
  fetch(API + '/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify({ title, amount: Number(amount) }),
  })
  .then((res) => {
    if (!res.ok) {
      return res.json().then((data) => {
        throw new Error(data.error);
      });
    }
    return res.json();
})
  .then((newExpenses) => {
    setExpenses([...expenses, newExpenses])
    setTitle('');
    setAmount('');
})
.catch((err) => setError(err.message));
}

function handleDelete(id) {
  fetch(API + '/expenses/' + id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + token } })
  .then(() => setExpenses(expenses.filter((e) => e.id !== id)))
  .catch((err) => alert('Failed' + err.message));
}

function handleEdit(expense) {
  setEditingId(expense.id);
  setTitle(expense.title);
  setAmount(expense.amount);
}

function handleSave() {
setError(''); 
  fetch(API + '/expenses/ ' + editingId, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify({ title, amount: Number(amount)}),
  })
   .then((res) => {
    if (!res.ok) {
      return res.json().then((data) => {
        throw new Error(data.error);
      });
    }
    return res.json();
  })
  .then((updated) => {
    setExpenses(expenses.map((e) => (e.id === editingId ? updated : e)));
    setEditingId(null);
    setTitle('');
    setAmount('');
  })
  .catch((err) => setError(err.message));
}

function handleLogout() {
  localStorage.removeItem('token');
  setToken('');
  setExpenses([]);
}

if (!token) {
  return (
    <section id="center">
      <h1>EXPENSE TRACKER</h1>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      <h1><button onClick={handleLogin}>Log in</button></h1>
      <button onClick={handleSignup}>Sign up</button>
      <p>Password: at least 8 characters, with a capital letter and a number.</p>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </section>
  );
}

  return (
  
      <section id="center">
          <h1> My Expenses</h1>
          <button onClick={handleLogout}>Log out</button>
          <input value={title} onChange={ (e) => setTitle(e.target.value)} placeholder='Title' />
          <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder='Amount' />
          <button onClick={editingId === null ? handleAdd : handleSave}>{editingId === null ? 'Add' : 'Save'}</button>
         {error && <p style={{ color: 'red'}}>{error}</p>}
         {expenses.map((e) => (
          <ExpenseItem key={e.id} title={e.title} amount={e.amount} onDelete={() => handleDelete(e.id)} onEdit={() => handleEdit(e)} />
         ))}
      </section>
  )
}

export default App
