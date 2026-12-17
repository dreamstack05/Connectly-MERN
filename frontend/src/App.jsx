import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import DiscoverPage from "./pages/DiscoverPage";
import ProfilePage from "./pages/ProfilePage";
import { LoginPage, RegisterPage } from "./pages/AuthPages";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="screen-loading">Getting things ready...</div>;
  return user ? <>{children}</> : <Navigate to="/login" replace/>;
}
function PublicOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="screen-loading">Getting things ready...</div>;
  return user ? <Navigate to="/" replace/> : children;
}
function Layout({ children }) { return <><Navbar/><div className="app-shell">{children}</div></>; }

function AppRoutes() {
  return <Routes>
    <Route path="/login" element={<PublicOnly><LoginPage/></PublicOnly>}/>
    <Route path="/register" element={<PublicOnly><RegisterPage/></PublicOnly>}/>
    <Route path="/" element={<Protected><Layout><HomePage/></Layout></Protected>}/>
    <Route path="/discover" element={<Protected><Layout><DiscoverPage/></Layout></Protected>}/>
    <Route path="/profile" element={<Protected><Layout><ProfilePage/></Layout></Protected>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
export default function App() { return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>; }
