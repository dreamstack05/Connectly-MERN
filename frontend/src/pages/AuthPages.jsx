import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Radio, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function AuthShell({ children, subtitle }) {
  return <main className="auth-page"><div className="auth-decoration"><div className="auth-orb orb-one"/><div className="auth-orb orb-two"/><div className="auth-brand"><span className="brand-mark"><Radio/></span><span>connectly</span></div><h1>Good moments<br/>are better <em>shared.</em></h1><p>Find your people. Share your world. Stay connected.</p><div className="auth-note"><Sparkles size={17}/> A little space for your everyday stories.</div></div><section className="auth-panel"><div className="auth-form-wrap"><div className="mobile-brand"><Radio/> connectly</div><span className="eyebrow">WELCOME TO CONNECTLY</span><h2>{subtitle}</h2>{children}</div></section></main>;
}
export function LoginPage() {
  const { login } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" }); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(""); setBusy(true); try { await login(form); navigate("/"); } catch (err) { setError(err.response?.data?.message || "Login failed."); } finally { setBusy(false); } };
  return <AuthShell subtitle="Welcome back"><form className="auth-form" onSubmit={submit}><label>Email address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label>Password<input name="password" type="password" value={form.password} onChange={change} required placeholder="Your password"/></label>{error && <p className="error-text">{error}</p>}<button className="btn btn-primary btn-wide" disabled={busy}>{busy ? "Logging in..." : "Log in"}</button></form><p className="auth-switch">New to Connectly? <Link to="/register">Create an account</Link></p></AuthShell>;
}
export function RegisterPage() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" }); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(""); setBusy(true); try { await register(form); navigate("/"); } catch (err) { setError(err.response?.data?.message || "Registration failed."); } finally { setBusy(false); } };
  return <AuthShell subtitle="Create your account"><form className="auth-form" onSubmit={submit}><label>Your name<input name="name" value={form.name} onChange={change} required maxLength={60} placeholder="Your name"/></label><label>Username<input name="username" value={form.username} onChange={change} required minLength={3} maxLength={24} placeholder="your_username"/></label><label>Email address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength={6} placeholder="At least 6 characters"/></label>{error && <p className="error-text">{error}</p>}<button className="btn btn-primary btn-wide" disabled={busy}>{busy ? "Creating..." : "Create account"}</button></form><p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p></AuthShell>;
}
