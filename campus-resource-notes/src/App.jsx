import { useEffect, useState } from "react";
import { Routes, Route, Link, NavLink, Navigate, useNavigate } from "react-router-dom";
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { ref, set, push, onValue, remove, update } from "firebase/database";
import { auth, db } from "./firebase";
import { BookOpen, GraduationCap, LogIn, LogOut, Plus, Search, Trash2, UserRound, FileText, LayoutDashboard } from "lucide-react";

function Protected({ user, children }) {
  return user ? children : <Navigate to="/login" replace />;
}
function Header({ user }) {
  const nav = useNavigate();
  async function logout() { await signOut(auth); nav("/"); }
  return <header className="topbar"><Link className="brand" to="/"><span className="brand-icon"><GraduationCap size={22}/></span> Campus<span className="brand-light">Hub</span></Link>
    <nav><NavLink to="/">Home</NavLink>{user && <NavLink to="/dashboard">Dashboard</NavLink>}{user ? <button className="nav-button" onClick={logout}><LogOut size={16}/> Logout</button> : <Link className="login-link" to="/login"><LogIn size={16}/> Login</Link>}</nav>
  </header>;
}
function Home({ user }) {
  return <><section className="hero"><div className="hero-copy"><span className="eyebrow">YOUR CAMPUS, ORGANIZED</span><h1>Learn smarter.<br/><em>Stay connected.</em></h1><p>A simple place to explore academic resources, organize class notes and keep your study materials together.</p><div className="hero-actions"><Link className="primary" to={user ? "/dashboard" : "/register"}>{user ? "Open Dashboard" : "Get Started"}</Link><a className="secondary" href="#features">Explore features</a></div></div><div className="hero-card"><div className="card-top"><span>STUDY SPACE</span><span className="live-dot">● LIVE</span></div><div className="mock-icon"><BookOpen size={34}/></div><h3>Your academic hub</h3><p>Notes, resources and learning — in one organized space.</p><div className="mock-row"><span>Class notes</span><b>Organized</b></div><div className="mock-row"><span>Study resources</span><b>Accessible</b></div></div></section>
  <section id="features" className="features"><div className="section-heading"><span className="eyebrow">WHAT YOU CAN DO</span><h2>Everything you need to stay on track</h2></div><div className="feature-grid"><article><FileText/><h3>Class Notes</h3><p>Create, view and manage your personal academic notes.</p></article><article><Search/><h3>Find Resources</h3><p>Browse academic materials and filter resources by category.</p></article><article><UserRound/><h3>Personal Account</h3><p>Register and sign in to access your own study space.</p></article></div></section>
  <footer>CampusHub · Academic resources made simpler.</footer></>;
}
function AuthPage({ mode }) {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [name,setName]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const nav=useNavigate();
  async function submit(e){e.preventDefault();setError("");setBusy(true);try{
    const allowedDomain = import.meta.env.VITE_ALLOWED_EMAIL_DOMAIN?.trim().toLowerCase();
    if (mode === "register" && allowedDomain && email.trim().toLowerCase().split("@")[1] !== allowedDomain) {
      throw new Error(`Please use your institutional email address (@${allowedDomain}).`);
    }
    if(mode==="register"){const result=await createUserWithEmailAndPassword(auth,email,password);await set(ref(db,`users/${result.user.uid}/profile`),{name,email,createdAt:Date.now()});}
    else await signInWithEmailAndPassword(auth,email,password);
    nav("/dashboard");
  }catch(err){setError(err.message.replace("Firebase: ",""));}finally{setBusy(false);}}
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><span className="eyebrow">{mode==="register"?"CREATE YOUR ACCOUNT":"WELCOME BACK"}</span><h1>{mode==="register"?"Join CampusHub":"Sign in"}</h1><p className="muted">{mode==="register"?"Create an account to organize your academic life.":"Sign in to continue to your study space."}</p>
    {mode==="register"&&<label>Full name<input value={name} onChange={e=>setName(e.target.value)} required placeholder="Your name"/></label>}
    <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
    <label>Password<input type="password" minLength="6" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="At least 6 characters"/></label>
    {error&&<div className="error">{error}</div>}<button className="primary full" disabled={busy}>{busy?"Please wait…":mode==="register"?"Create account":"Login"}</button>
    <p className="switch">{mode==="register"?"Already have an account? ":"New here? "}<Link to={mode==="register"?"/login":"/register"}>{mode==="register"?"Login":"Create an account"}</Link></p>
  </form></main>;
}
const starterResources = [
  {title:"HTML & CSS Learning Guide",category:"Web Development",description:"A beginner-friendly guide to building web pages."},
  {title:"C Programming Practice",category:"Programming",description:"Practice problems for core C programming concepts."},
  {title:"Data Structures Overview",category:"Computer Science",description:"Review arrays, linked lists, stacks and queues."},
  {title:"Database Fundamentals",category:"Computer Science",description:"An introduction to relational databases and SQL."}
];
function Dashboard({ user }) {
  const [notes,setNotes]=useState([]); const [title,setTitle]=useState(""); const [body,setBody]=useState(""); const [category,setCategory]=useState("General"); const [query,setQuery]=useState(""); const [tab,setTab]=useState("notes"); const [profile,setProfile]=useState({name:"Student",email:user.email}); const [message,setMessage]=useState("");
  useEffect(()=>{const notesRef=ref(db,`users/${user.uid}/notes`);return onValue(notesRef,s=>{const v=s.val()||{};setNotes(Object.entries(v).map(([id,n])=>({id,...n})).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)));});},[user.uid]);
  useEffect(()=>{return onValue(ref(db,`users/${user.uid}/profile`),s=>{if(s.exists())setProfile(s.val());});},[user.uid]);
  async function addNote(e){e.preventDefault();if(!title.trim()||!body.trim())return;try{const newRef=push(ref(db,`users/${user.uid}/notes`));await set(newRef,{title:title.trim(),body:body.trim(),category,createdAt:Date.now()});setTitle("");setBody("");setMessage("Note saved successfully.");setTimeout(()=>setMessage(""),2500);}catch(err){setMessage("Could not save note: "+err.message);}}
  async function deleteNote(id){if(window.confirm("Delete this note?"))await remove(ref(db,`users/${user.uid}/notes/${id}`));}
  const filtered=notes.filter(n=>(n.title+" "+n.body+" "+n.category).toLowerCase().includes(query.toLowerCase()));
  return <main className="dashboard"><aside className="sidebar"><div className="user-mini"><div className="avatar">{(profile.name||"S").charAt(0).toUpperCase()}</div><div><b>{profile.name||"Student"}</b><small>{user.email}</small></div></div><button className={tab==="notes"?"side-item active":"side-item"} onClick={()=>setTab("notes")}><FileText size={17}/> My Notes</button><button className={tab==="resources"?"side-item active":"side-item"} onClick={()=>setTab("resources")}><BookOpen size={17}/> Resources</button><button className={tab==="profile"?"side-item active":"side-item"} onClick={()=>setTab("profile")}><UserRound size={17}/> Profile</button></aside>
    <section className="dash-content"><div className="dash-heading"><div><span className="eyebrow">YOUR WORKSPACE</span><h1>{tab==="notes"?"My Class Notes":tab==="resources"?"Academic Resources":"My Profile"}</h1><p className="muted">Keep your learning organized, one step at a time.</p></div><div className="dash-badge"><LayoutDashboard size={17}/> Student dashboard</div></div>
    {tab==="notes"&&<><form className="note-form" onSubmit={addNote}><h3><Plus size={19}/> Add a new note</h3><div className="form-row"><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Note title" required/><select value={category} onChange={e=>setCategory(e.target.value)}><option>General</option><option>Programming</option><option>Mathematics</option><option>Web Development</option><option>Other</option></select></div><textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your class note here..." required rows="4"/><div className="form-bottom"><span>{message}</span><button className="primary"><Plus size={16}/> Save note</button></div></form><div className="list-heading"><h2>Saved notes <span>{notes.length}</span></h2><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search notes"/></div></div><div className="note-grid">{filtered.map(n=><article className="note-card" key={n.id}><div className="note-meta"><span>{n.category}</span><button aria-label="Delete note" onClick={()=>deleteNote(n.id)}><Trash2 size={16}/></button></div><h3>{n.title}</h3><p>{n.body}</p><small>{new Date(n.createdAt||Date.now()).toLocaleDateString()}</small></article>)}{filtered.length===0&&<p className="empty">No notes found. Add your first note above.</p>}</div></>}
    {tab==="resources"&&<><p className="muted">Starter resource directory. Add your course-specific links and materials here.</p><div className="resource-grid">{starterResources.map(r=><article className="resource-card" key={r.title}><div className="resource-icon"><BookOpen/></div><span>{r.category}</span><h3>{r.title}</h3><p>{r.description}</p></article>)}</div></>}
    {tab==="profile"&&<div className="profile-card"><div className="avatar big">{(profile.name||"S").charAt(0).toUpperCase()}</div><h2>{profile.name||"Student"}</h2><p>{profile.email||user.email}</p><small>Authenticated with Firebase</small></div>}
    </section></main>;
}
export default function App(){
  const [user,setUser]=useState(null);const [loading,setLoading]=useState(true);
  useEffect(()=>onAuthStateChanged(auth,u=>{setUser(u);setLoading(false);}),[]);
  if(loading)return <div className="loading">Loading CampusHub…</div>;
  return <><Header user={user}/><Routes><Route path="/" element={<Home user={user}/>}/><Route path="/login" element={user?<Navigate to="/dashboard"/>:<AuthPage mode="login"/>}/><Route path="/register" element={user?<Navigate to="/dashboard"/>:<AuthPage mode="register"/>}/><Route path="/dashboard" element={<Protected user={user}><Dashboard user={user}/></Protected>}/><Route path="*" element={<Navigate to="/"/>}/></Routes></>;
}