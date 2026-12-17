import { useEffect, useState } from "react";
import { Camera, Edit3, Users } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import Avatar from "../components/Avatar";
import PostCard from "../components/PostCard";

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [posts, setPosts] = useState([]); const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || "", bio: user?.bio || "", avatar: user?.avatar || "" });
  const [message, setMessage] = useState("");
  const load = async () => { const { data } = await api.get(`/posts/user/${user._id}`); setPosts(data.posts); };
  useEffect(() => { if (user?._id) load(); }, [user?._id]);
  useEffect(() => { setForm({ name: user?.name || "", bio: user?.bio || "", avatar: user?.avatar || "" }); }, [user]);
  const save = async e => { e.preventDefault(); try { await api.put("/users/me/profile", form); await refreshUser(); setEditing(false); setMessage("Profile updated."); } catch (e) { setMessage(e.response?.data?.message || "Could not update profile."); } };
  return <main className="narrow-page"><section className="profile-card"><div className="profile-cover"><span>✦</span></div><div className="profile-main"><div className="profile-avatar"><Avatar user={user} size="xxl"/></div><button className="btn btn-light edit-profile" onClick={() => setEditing(v => !v)}><Edit3 size={16}/> {editing ? "Close" : "Edit profile"}</button><h1>{user?.name}</h1><p className="muted">@{user?.username}</p><p className="profile-bio">{user?.bio || "Add a little introduction about yourself."}</p><div className="profile-numbers"><span><strong>{posts.length}</strong> posts</span><span><strong>{user?.followers?.length || 0}</strong> followers</span><span><strong>{user?.following?.length || 0}</strong> following</span></div></div></section>
  {editing && <form className="card profile-edit-form" onSubmit={save}><h3>Edit your profile</h3><label>Display name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required maxLength={60}/></label><label>Bio<textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} maxLength={160}/></label><label>Avatar image URL<input value={form.avatar} onChange={e => setForm({ ...form, avatar: e.target.value })} placeholder="https://example.com/photo.jpg"/></label><p className="muted small">Tip: leave the avatar URL blank to use your initial.</p><button className="btn btn-primary">Save changes</button></form>}
  {message && <p className="success-text">{message}</p>}<div className="section-title"><div><span className="eyebrow">YOUR MOMENTS</span><h2>Your posts</h2></div><Camera/></div>{posts.map(post => <PostCard key={post._id} post={post} onChange={load}/>)}{!posts.length && <div className="empty-state">Your posts will appear here after you share them.</div>}</main>;
}
