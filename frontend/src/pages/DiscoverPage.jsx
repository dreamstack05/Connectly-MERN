import { useEffect, useState } from "react";
import { Search, UserPlus, UserCheck } from "lucide-react";
import api from "../services/api";
import Avatar from "../components/Avatar";
import { useAuth } from "../context/AuthContext";

export default function DiscoverPage() {
  const [users, setUsers] = useState([]); const [query, setQuery] = useState(""); const [error, setError] = useState("");
  const { user, refreshUser } = useAuth();
  const load = async () => { try { const { data } = await api.get("/users/discover"); setUsers(data.users); } catch (e) { setError(e.response?.data?.message || "Could not load users."); } };
  useEffect(() => { load(); }, []);
  const toggle = async id => { await api.post(`/users/${id}/follow`); await Promise.all([load(), refreshUser()]); };
  const filtered = users.filter(u => `${u.name} ${u.username}`.toLowerCase().includes(query.toLowerCase()));
  return <main className="narrow-page"><div className="page-heading"><div><span className="eyebrow">MEET YOUR NEXT FAVOURITE ACCOUNT</span><h1>Discover people</h1><p>Find creators, friends and new perspectives.</p></div></div><div className="search-box"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or username..."/></div>{error && <p className="error-text">{error}</p>}<div className="people-grid">{filtered.map(person => { const following = user?.following?.some(id => String(id) === person._id); return <article className="person-card" key={person._id}><Avatar user={person} size="xl"/><h3>{person.name}</h3><span className="muted">@{person.username}</span><p>{person.bio || "Still writing their story..."}</p><div className="person-count">{person.followers?.length || 0} followers</div><button className={following ? "btn btn-light" : "btn btn-primary"} onClick={() => toggle(person._id)}>{following ? <><UserCheck size={16}/> Following</> : <><UserPlus size={16}/> Follow</>}</button></article>; })}</div>{!filtered.length && !error && <div className="empty-state">No people found. Try another search.</div>}</main>;
}
