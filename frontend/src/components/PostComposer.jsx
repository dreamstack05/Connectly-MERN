import { useRef, useState } from "react";
import { ImagePlus, Send, X } from "lucide-react";
import api from "../services/api";
import Avatar from "./Avatar";
import { useAuth } from "../context/AuthContext";

export default function PostComposer({ onCreated }) {
  const { user } = useAuth();
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const choose = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (!selected.type.startsWith("image/")) return alert("Please choose an image file.");
    if (selected.size > 5 * 1024 * 1024) return alert("Image must be 5 MB or smaller.");
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!caption.trim() && !file) return;
    const body = new FormData();
    body.append("caption", caption);
    if (file) body.append("image", file);
    setBusy(true);
    try { await api.post("/posts", body); setCaption(""); setFile(null); setPreview(""); onCreated(); }
    catch (error) { alert(error.response?.data?.message || "Could not create post."); }
    finally { setBusy(false); }
  };
  return <form className="composer card" onSubmit={submit}>
    <div className="composer-top"><Avatar user={user}/><textarea value={caption} onChange={e => setCaption(e.target.value)} placeholder={`What's happening, ${user?.name?.split(" ")[0]}?`} maxLength={2000}/></div>
    {preview && <div className="preview-wrap"><img src={preview} alt="Selected preview"/><button type="button" onClick={() => { setFile(null); setPreview(""); }}><X size={16}/></button></div>}
    <div className="composer-bottom"><button type="button" className="attach-button" onClick={() => inputRef.current?.click()}><ImagePlus size={18}/> Add photo</button><input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden onChange={choose}/><button className="btn btn-primary" disabled={busy || (!caption.trim() && !file)}>{busy ? "Sharing..." : "Share"} <Send size={16}/></button></div>
  </form>;
}
