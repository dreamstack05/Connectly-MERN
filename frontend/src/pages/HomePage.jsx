import { useCallback, useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import api from "../services/api";
import PostComposer from "../components/PostComposer";
import PostCard from "../components/PostCard";

export default function HomePage() {
  const [posts, setPosts] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const load = useCallback(async () => { try { const { data } = await api.get("/posts"); setPosts(data.posts); setError(""); } catch (e) { setError(e.response?.data?.message || "Could not load posts."); } finally { setLoading(false); } }, []);
  useEffect(() => { load(); }, [load]);
  return <div className="page-grid"><main className="feed-column"><div className="page-heading"><div><span className="eyebrow">YOUR COMMUNITY</span><h1>Home feed</h1><p>See what your people are sharing today.</p></div><span className="heading-icon"><Sparkles/></span></div><PostComposer onCreated={load}/>{loading ? <div className="empty-state">Loading your feed...</div> : error ? <div className="empty-state error-text">{error}</div> : posts.length ? posts.map(post => <PostCard key={post._id} post={post} onChange={load}/>) : <div className="empty-state"><div className="empty-icon">✦</div><h3>Your feed is ready for a little life.</h3><p>Share your first post or discover people to follow.</p><a className="btn btn-primary" href="/discover">Find people</a></div>}</main><aside className="side-column"><div className="side-card"><span className="eyebrow">A FRIENDLY REMINDER</span><h3>Your story matters.</h3><p>Small moments can make someone's day. Share something kind today.</p><div className="side-art">✿</div></div><div className="side-footer">Connectly · Made for meaningful connections</div></aside></div>;
}
