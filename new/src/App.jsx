import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2, CircleHelp, Compass, Filter, Heart, MapPin, Search, Sparkles, TicketCheck, Users, X } from 'lucide-react';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '');
const STUDENT = import.meta.env.VITE_STUDENT_ID || '22222222-2222-2222-2222-222222222222';
const art = {
  ai: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85',
  robotics: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=85',
  open: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=1200&q=85',
  design: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85',
};
const palette = [
  { name: 'AI Build Night', category: 'AI & ML', image: art.ai, tint: 'lavender', eyebrow: 'Build something brilliant' },
  { name: 'Robotics Sprint', category: 'Robotics', image: art.robotics, tint: 'peach', eyebrow: 'Make it move' },
  { name: 'Open Source Jam', category: 'Open source', image: art.open, tint: 'mint', eyebrow: 'Code in good company' },
  { name: 'Design Systems Social', category: 'Design', image: art.design, tint: 'blue', eyebrow: 'Make the web feel better' },
];
const artFor = (title = '') => palette.find((x) => title.toLowerCase().includes(x.name.split(' ')[0].toLowerCase())) || palette[0];
async function api(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API}${path}`, { ...options, headers: { 'Content-Type': 'application/json', 'X-User-Id': STUDENT, ...options.headers } });
  } catch {
    throw new Error('Could not reach the CampusConnect API. Start the backend and try again.');
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = body?.detail;
    if (detail === 'EVENT_FULL') throw new Error('This event just filled up. Take a look at another one.');
    if (detail === 'DUPLICATE_REGISTRATION') throw new Error('You’re already on the list for this event.');
    throw new Error(typeof detail === 'string' ? detail : 'Something went wrong. Please try again.');
  }
  return body;
}

function Header() {
  return <header className="topbar"><div className="nav-wrap">
    <Link className="brand" to="/"><span className="brand-mark"><Compass size={19} strokeWidth={2.4}/></span><span>campus<span className="brand-light">connect</span><i>.</i></span></Link>
    <nav className="nav-links" aria-label="Main navigation"><NavLink to="/" end>Discover</NavLink><NavLink to="/registrations">My events</NavLink></nav>
    <div className="nav-right"><span className="campus-label"><span className="live-dot"/>Your campus, connected</span><div className="avatar" title="student1@campus.edu">S</div></div>
  </div></header>;
}
function Shell({ children }) { return <><Header/><main>{children}</main><footer className="site-footer"><div><span className="brand mini"><span className="brand-mark"><Compass size={16}/></span><span>campus<span className="brand-light">connect</span><i>.</i></span></span><span>Made for the moments between classes.</span></div><span>© 2025 CampusConnect</span></footer></>; }
function Notice({ children, onClose }) { if (!children) return null; return <div role="alert" className="notice"><CircleHelp size={18}/><span>{children}</span>{onClose && <button className="icon-btn" aria-label="Dismiss message" onClick={onClose}><X size={17}/></button>}</div>; }
function EventCard({ event }) {
  const visual = artFor(event.title);
  return <article className="event-card"><Link to={`/events/${event.id}`} className={`card-image ${visual.tint}`} aria-label={`View ${event.title}`}><img src={visual.image} alt=""/><span className="image-pill"><Sparkles size={13}/>{visual.category}</span><span className="image-arrow"><ArrowUpRight size={17}/></span></Link>
    <div className="card-content"><div className="card-meta"><span className="event-category">{visual.eyebrow}</span><button className="save-btn" aria-label={`Save ${event.title}`} onClick={(e)=>{e.currentTarget.classList.toggle('saved')}}><Heart size={18}/></button></div><h2><Link to={`/events/${event.id}`}>{event.title}</Link></h2><div className="event-facts"><span><CalendarDays size={15}/>Date shared by organizer</span><span><MapPin size={15}/>Campus location</span></div>
    <div className="card-bottom"><span className="seats"><span className="live-dot"/>{event.status === 'open' ? `Up to ${event.capacity} students` : 'Registration closed'}</span><Link className="text-link" to={`/events/${event.id}`}>Explore <ArrowRight size={16}/></Link></div></div>
  </article>;
}
function Discover() {
  const [events, setEvents] = useState([]); const [query, setQuery] = useState(''); const [category, setCategory] = useState('Everything'); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(()=>{let live=true; api('/api/events').then((data)=>{if(live)setEvents(data)}).catch((e)=>{if(live)setError(e.message)}).finally(()=>{if(live)setLoading(false)}); return ()=>{live=false}},[]);
  const categories=['Everything','AI & ML','Robotics','Open source'];
  const filtered=useMemo(()=>events.filter((event)=>{
    const kind=artFor(event.title).category;
    return event.title.toLowerCase().includes(query.toLowerCase()) && (category==='Everything'||kind===category);
  }),[events,query,category]);
  return <Shell><section className="hero"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-star">✳</span> THE CAMPUS IS YOURS</span><h1>Make this semester<br/>a little more <em>you.</em></h1><p>Find the workshops, people, and happy accidents you’ll be talking about long after finals.</p><div className="hero-actions"><a href="#discover-events" className="button button-primary">Find your thing <ArrowRight size={17}/></a><span className="student-proof"><span className="proof-faces"><i>A</i><i>M</i><i>J</i></span><span><b>Good things happen</b><br/>when students show up.</span></span></div></div><div className="hero-art"><img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1300&q=85" alt="Students sharing ideas around a campus table"/><div className="hero-sticker"><span>✳</span><b>Find your<br/>people.</b></div><div className="hero-caption"><span className="live-dot"/> A campus full of possibilities</div></div></section>
    <section id="discover-events" className="discover-section"><div className="section-heading"><div><span className="eyebrow muted">A GOOD PLACE TO START</span><h2>Find your next <em>thing.</em></h2><p>Real people. Fresh ideas. A reason to get out of your usual spot.</p></div><span className="result-count">{events.length} events <span>to explore</span></span></div>
      <div className="toolbar"><label className="search-box"><Search size={19}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Try “AI”, “robotics”…" aria-label="Search campus events"/>{query&&<button className="icon-btn" onClick={()=>setQuery('')} aria-label="Clear search"><X size={16}/></button>}</label><div className="filters" aria-label="Filter by category"><span className="filter-label"><Filter size={15}/> SHOW ME</span>{categories.map(c=><button key={c} className={`filter-chip ${category===c?'active':''}`} onClick={()=>setCategory(c)} aria-pressed={category===c}>{c}</button>)}</div></div>
      {error&&<Notice>{error}</Notice>}{loading?<div className="loading-state"><span className="spinner"/>Finding your campus events…</div>:filtered.length?<div className="event-grid">{filtered.map(event=><EventCard key={event.id} event={event}/>)}</div>:<div className="empty-state"><span className="empty-icon"><Search size={23}/></span><h3>No events found just yet</h3><p>Try another search or category. There’s always something around the corner.</p><button className="button button-soft" onClick={()=>{setQuery('');setCategory('Everything')}}>Clear filters</button></div>}
      <div className="bottom-note"><span className="note-icon"><Sparkles size={17}/></span><p><b>A little heads-up</b><br/>Event times and locations are shared by organizers. Check the details before heading over.</p><ArrowRight size={17}/></div>
    </section></Shell>;
}
function EventDetails() {
  const { id }=useParams(); const navigate=useNavigate(); const [event,setEvent]=useState(null); const [loading,setLoading]=useState(true); const [error,setError]=useState(''); const [busy,setBusy]=useState(false); const [done,setDone]=useState(false);
  useEffect(()=>{let live=true;api(`/api/events/${id}`).then((data)=>{if(live)setEvent(data)}).catch(e=>{if(live)setError(e.message)}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[id]);
  async function register(){setBusy(true);setError('');try{await api('/api/registrations',{method:'POST',body:JSON.stringify({event_id:id})});setDone(true);setEvent((current)=>({...current,booked_seats:(current.booked_seats||0)+1,seats_left:Math.max(0,(current.seats_left||0)-1)}));}catch(e){setError(e.message)}finally{setBusy(false)}}
  if(loading)return <Shell><div className="loading-state detail-loading"><span className="spinner"/>Opening event details…</div></Shell>;
  if(error&&!event)return <Shell><div className="error-page"><Notice>{error}</Notice><Link className="button button-soft" to="/"><ArrowLeft size={16}/>Back to discover</Link></div></Shell>;
  const visual=artFor(event.title);const seats=event.seats_left ?? Math.max(0,event.capacity-(event.booked_seats||0));
  return <Shell><div className="detail-wrap"><Link className="back-link" to="/"><ArrowLeft size={16}/>All events</Link><article className="detail-card"><div className={`detail-image ${visual.tint}`}><img src={visual.image} alt=""/><span className="image-pill"><Sparkles size={13}/>{visual.category}</span><span className="detail-number">CAMPUS EVENT&nbsp; / &nbsp;01</span></div><div className="detail-content"><span className="eyebrow muted">{visual.eyebrow}</span><h1>{event.title}<i>.</i></h1><p className="detail-lede">A chance to learn something new, meet people who get it, and make a little progress together. Come as you are; curiosity is more than enough.</p><div className="detail-facts"><div><span className="fact-icon"><CalendarDays size={19}/></span><span><small>WHEN</small><b>Ask the event organizer</b></span></div><div><span className="fact-icon peach"><MapPin size={19}/></span><span><small>WHERE</small><b>Campus · details to follow</b></span></div><div><span className="fact-icon mint"><Users size={19}/></span><span><small>ROOM FOR</small><b>{event.capacity} students</b></span></div></div>
      {error&&<Notice onClose={()=>setError('')}>{error}</Notice>}{done?<div className="success-panel"><CheckCircle2 size={22}/><span><b>You’re on the list!</b><small>Your place is saved. See you there.</small></span><Link to="/registrations" className="text-link">My events <ArrowRight size={15}/></Link></div>:<div className="register-row"><div><span className={`availability ${seats===0?'full':''}`}><span className="live-dot"/>{event.status==='open'&&seats>0?`${seats} spots still open`:'Registration is closed'}</span><small>One small step toward a very good day.</small></div><button disabled={busy||seats===0||event.status!=='open'} className="button button-primary register-button" onClick={register}>{busy?'Saving your spot…':seats===0||event.status!=='open'?'Full for now':'Count me in'}{!busy&&<ArrowRight size={17}/>}</button></div>}</div></article><div className="detail-footnote"><Sparkles size={16}/><span>Made better by showing up. Bring a friend if you like.</span><button onClick={()=>navigate('/')} className="text-link">Explore more <ArrowRight size={15}/></button></div></div></Shell>;
}
function MyEvents() {
  const [registrations,setRegistrations]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState('');
  useEffect(()=>{let live=true;api('/api/me/registrations').then(data=>{if(live)setRegistrations(data)}).catch(e=>{if(live)setError(e.message)}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[]);
  return <Shell><section className="my-events"><div className="my-events-head"><div><span className="eyebrow muted">YOUR LITTLE LIST</span><h1>Good things<br/>are <em>on the way.</em></h1><p>Every new thing starts with saying yes to one.</p></div><div className="ticket-art"><TicketCheck size={63} strokeWidth={1.2}/><span>YOU’RE<br/>ON THE LIST</span><i>✳</i></div></div><div className="list-heading"><div><h2>My events</h2><span>Your campus plans, all in one place.</span></div><Link to="/" className="text-link">Find another <ArrowRight size={16}/></Link></div>
    {error&&<Notice>{error}</Notice>}{loading?<div className="loading-state"><span className="spinner"/>Gathering your plans…</div>:registrations.length?<div className="registration-list">{registrations.map(reg=>{const event=reg.events||{};const visual=artFor(event.title);return <article className="registration-card" key={reg.id}><div className={`registration-thumb ${visual.tint}`}><img src={visual.image} alt=""/></div><div className="registration-info"><span className="eyebrow muted">{visual.category}</span><h3>{event.title||'Campus event'}</h3><span className="registration-meta"><CalendarDays size={15}/>Date and time shared by organizer</span></div><span className="confirmed"><Check size={14}/> You’re in</span><Link to={`/events/${event.id}`} className="round-link" aria-label={`View ${event.title}`}><ArrowRight size={18}/></Link></article>})}</div>:<div className="empty-registrations"><div className="empty-icon"><TicketCheck size={24}/></div><span className="eyebrow muted">NOTHING BOOKED. YET.</span><h3>Your next favorite memory<br/>might be one click away.</h3><p>Check out what’s happening around campus and find something that feels like you.</p><Link to="/" className="button button-primary">Explore events <ArrowRight size={17}/></Link></div>}</section></Shell>;
}
function NotFound(){return <Shell><div className="not-found"><span className="eyebrow muted">A LITTLE OFF COURSE</span><h1>This page took<br/><em>a different turn.</em></h1><Link to="/" className="button button-primary">Back to discover <ArrowRight size={17}/></Link></div></Shell>}
export default function App(){return <Routes><Route path="/" element={<Discover/>}/><Route path="/events/:id" element={<EventDetails/>}/><Route path="/registrations" element={<MyEvents/>}/><Route path="*" element={<NotFound/>}/></Routes>}
