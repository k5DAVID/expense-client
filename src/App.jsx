import { useState,useEffect } from 'react'
import './App.css'
import LoginForm from './components/LoginForm';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import { useAuth} from './AuthContext'
const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const { token, saveToken, clearToken } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetch(API + '/expenses', {
      headers: { Authorization: 'Bearer ' + token },
    })
    .then((res) => {
      if (res.status === 401) {
        clearToken();
        return [];
      }
      return res.json();
    })
    .then((data) => setExpenses(data))
    .finally(() => setLoading(false));
  }, [token, clearToken])

  function handleLogin() {
    setError('');
    setLoading(true);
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
     saveToken(data.token);
    })
    .catch((err) => setError(err.message))
    .finally(() => setLoading(false));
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
 clearToken();
  setExpenses([]);
}

if (!token) {
  return (
    <LoginForm
    email={email}
    setEmail={setEmail}
    password={password}
    setPassword={setPassword}
    handleLogin={handleLogin}
    handleSignup={handleSignup}
    error={error}
    loading={loading}
    />
  );
}

  return (
  
      <section id="center">
          <h1> My Expenses</h1>
          <button onClick={handleLogout}>Log out</button>
          <ExpenseForm
          titlr={title}
          setTitle={setTitle}
          amount={amount}
          setAmount={setAmount}
          editingId={editingId}
          handleAdd={handleAdd}
          handleSave={handleSave}
          />
         {error && <p style={{ color: 'red'}}>{error}</p>}
         {loading && <p>Loading your expenses... If the server was asleep,this can take up to a minute.</p>}
        <ExpenseList
        expenses={expenses}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        /> 
      </section>
  )
}

export default App
