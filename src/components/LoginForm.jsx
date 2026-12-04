function LoginForm({ email, setEmail, password, setPassword, handleLogin, handleSignup, error, loading }) {
    return (
    <section id="center">
      <h1>EXPENSE TRACKER</h1>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      <h1><button onClick={handleLogin}>Log in</button></h1>
      <button onClick={handleSignup}>Sign up</button>
      <p>Password: at least 8 characters, with a capital letter and a number.</p>
      {loading && <p>Please wait... the server may be waking up,which can take up to a minute</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </section>
    )
}

export default LoginForm