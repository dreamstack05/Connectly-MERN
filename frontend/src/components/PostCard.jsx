import { useState } from "react";
import { Heart, MessageCircle, MoreHorizontal, Send, Pencil, Trash2 } from "lucide-react";
import api, { imageUrl } from "../services/api";
import Avatar from "./Avatar";
import { useAuth } from "../context/AuthContext";

export default function PostCard({ post, onChange }) {
  const { user } = useAuth();
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);
  const [caption, setCaption] = useState(post.caption || "");
  const [busy, setBusy] = useState(false);
  const mine = post.author?._id === user?._id;
  const liked = post.likes?.some(id => String(id) === user?._id);

  const like = async () => { await api.post(`/posts/${post._id}/like`); onChange(); };
  const sendComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setBusy(true);
    try { await api.post(`/posts/${post._id}/comments`, { text: comment }); setComment(""); onChange(); }
    finally { setBusy(false); }
  };
  const saveEdit = async () => { await api.put(`/posts/${post._id}`, { caption }); setEditing(false); onChange(); };
  const remove = async () => {
    if (window.confirm("Delete this post?")) { await api.delete(`/posts/${post._id}`); onChange(); }
  };

  return <article className="post-card">
    <div className="post-head">
      <div className="author-line"><Avatar user={post.author}/><div><strong>{post.author?.name}</strong><span>@{post.author?.username} · {new Date(post.createdAt).toLocaleDateString()}</span></div></div>
      {mine && <div className="post-menu"><button className="icon-button" title="Post options" onClick={() => setEditing(v => !v)}><MoreHorizontal/></button><div className="menu-actions"><button onClick={() => setEditing(v => !v)}><Pencil size={15}/> Edit</button><button onClick={remove}><Trash2 size={15}/> Delete</button></div></div>}
    </div>
    {editing ? <div className="edit-area"><textarea value={caption} onChange={e => setCaption(e.target.value)} maxLength={2000}/><div className="inline-actions"><button className="btn btn-light" onClick={() => setEditing(false)}>Cancel</button><button className="btn btn-primary" onClick={saveEdit}>Save</button></div></div> : post.caption && <p className="post-caption">{post.caption}</p>}
    {post.image && <img className="post-image" src={imageUrl(post.image)} alt="Post attachment"/>}
    <div className="post-stats"><span>{post.likes?.length || 0} likes</span><span>{post.comments?.length || 0} comments</span></div>
    <div className="post-actions"><button className={liked ? "liked" : ""} onClick={like}><Heart size={19} fill={liked ? "currentColor" : "none"}/> Like</button><a href={`#comments-${post._id}`}><MessageCircle size={19}/> Comment</a></div>
    <div className="comments" id={`comments-${post._id}`}>
      {(post.comments || []).slice(-3).map(c => <div className="comment" key={c._id}><Avatar user={c.user} size="xs"/><p><strong>{c.user?.username}</strong> {c.text}</p>{c.user?._id === user?._id && <button className="tiny-delete" title="Delete comment" onClick={async () => { await api.delete(`/posts/${post._id}/comments/${c._id}`); onChange(); }}><Trash2 size={13}/></button>}</div>)}
      <form className="comment-form" onSubmit={sendComment}><input value={comment} onChange={e => setComment(e.target.value)} placeholder="Write a comment..." maxLength={500}/><button disabled={busy || !comment.trim()} aria-label="Send comment"><Send size={17}/></button></form>
    </div>
  </article>;
}
