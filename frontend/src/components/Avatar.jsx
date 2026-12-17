import { imageUrl } from "../services/api";
export default function Avatar({ user, size = "md" }) {
  const initials = (user?.name || user?.username || "?").slice(0, 1).toUpperCase();
  return user?.avatar
    ? <img className={`avatar avatar-${size}`} src={imageUrl(user.avatar)} alt={user.name || "User"} />
    : <div className={`avatar avatar-${size} avatar-fallback`}>{initials}</div>;
}
