import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Code2,Brain,BookOpen,Globe2,PenTool,Layers} from 'lucide-react';
import {projects} from '../data';
const filters=[['ALL','All'],['PRODUCT','Product'],['AI','AI'],['WRITING','Writing'],['WEB','Web'],['CREATIVE','Creative']] as const;
const icons=[Layers,Brain,BookOpen,Globe2,PenTool];
const kinds=['PRODUCT BUILD','AI PRODUCT','BOOK / RESEARCH','WEB / SEO','CREATIVE WORK'];
export default function Work(){
 const [active,setActive]=useState('ALL');
 const visible=useMemo(()=>projects.filter(p=>active==='ALL'||(active==='PRODUCT'&&p.category.includes('E-COMMERCE'))||(active==='AI'&&p.category.includes('AI'))||(active==='WRITING'&&p.category.includes('AUTHORSHIP'))||(active==='WEB'&&p.category.includes('WORDPRESS'))||(active==='CREATIVE'&&p.category.includes('INTERNSHIP'))),[active]);
 return <main className="page wrap work-page" id="top">
  <div className="page-top"><span className="eyebrow">02 / PROJECT ARCHIVE</span><span className="mono muted">REAL WORK · HONEST STATUS</span></div>
  <div className="work-heading"><div><p className="eyebrow orange-text">SELECTED BUILDS & CREATIVE WORK</p><h1 className="page-title">Ideas into<br/><i>evidence.</i></h1></div><p className="work-intro">A growing archive of products, experiments, writing and client-style practice. Open a case file to see the objective, my role, tools and honest progress.</p></div>
  <div className="work-toolbar"><span className="eyebrow">FILTER THE ARCHIVE</span><div className="work-filters">{filters.map(([id,label])=><button key={id} className={active===id?'active':''} onClick={()=>setActive(id)}>{label}<span>{id==='ALL'?projects.length:projects.filter(p=>(id==='PRODUCT'&&p.category.includes('E-COMMERCE'))||(id==='AI'&&p.category.includes('AI'))||(id==='WRITING'&&p.category.includes('AUTHORSHIP'))||(id==='WEB'&&p.category.includes('WORDPRESS'))||(id==='CREATIVE'&&p.category.includes('INTERNSHIP'))).length}</span></button>)}</div></div>
  <div className="work-cards">{visible.map((p)=>{const original=projects.findIndex(x=>x.slug===p.slug);const Icon=icons[original];return <Link className={'work-card card-'+p.slug} to={'/work/'+p.slug} key={p.slug}>
    <div className="work-card-art"><span className="work-card-index">{p.number} / 05</span><div className="work-card-symbol"><Icon/></div><span className="work-card-kind">{kinds[original]}</span><ArrowUpRight className="work-card-open"/></div>
    <div className="work-card-copy"><div className="work-card-meta"><span>{p.category}</span><span>CASE FILE ↗</span></div><h2>{p.name}</h2><p>{p.intro}</p><div className="work-card-bottom"><span>{p.status}</span><span>EXPLORE <ArrowUpRight/></span></div></div>
  </Link>})}</div>
  <div className="work-footnote"><Code2/><p>Every project is presented with its actual scope and current status. No borrowed work, invented metrics or unverified launch claims.</p></div>
 </main>
}
