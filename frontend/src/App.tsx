import { STATIC_DATA, FAQ_ANSWERS } from './staticData';
import { useEffect, useState } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Code2, Download, GraduationCap, House, Linkedin, Mail, Menu, MessageCircle, Rocket, Sparkles, Sun, Moon, UserRound, X, FileText, BookOpen, Network, Workflow, FlaskConical, BookOpenCheck } from 'lucide-react';

type Profile={name:string;headline:string;location:string;summary:string;links:Record<string,string>;achievements:string[]};
type Education={institution:string;degree:string;field:string;period:string;cgpa:string};
type Experience={role:string;organisation:string;technologies:string[];highlights:string[];period?:string};
type Project={slug:string;title:string;category:string;stack:string[];summary:string;details:string[];metrics:{label:string;value:string;qualifier?:string}[];case_study?:{problem?:string;architecture?:string[];engineering_decisions?:string[];evidence?:string[];limitations?:string[]}};
const resume=`${import.meta.env.BASE_URL}Bondu_ChanduResume.pdf`;
const nav=[['Home',House],['About',UserRound],['Skills',Code2],['Projects',Rocket],['Playground',FlaskConical],['Engineering Notes',BookOpenCheck],['Experience',BriefcaseBusiness],['Education',GraduationCap],['Resume',FileText]] as const;

const skillBrandIcons:Record<string,string>={
  'C':'c','C++':'cplusplus','Python':'python','SQL':'mysql','Bash':'gnubash','CUDA C++':'nvidia',
  'PyTorch':'pytorch','TensorFlow':'tensorflow','Scikit-learn':'scikitlearn','NumPy':'numpy','Pandas':'pandas',
  'LangChain':'langchain','LangGraph':'langgraph','LangSmith':'langchain','ChromaDB':'chroma','Ollama':'ollama',
  'OpenAI API':'openai','FastAPI':'fastapi','Pydantic':'pydantic','SQLite':'sqlite','MySQL':'mysql','PostgreSQL':'postgresql',
  'Docker':'docker','Git':'git','GitHub':'github','Linux':'linux','Visual Studio Code':'visualstudiocode','Visual Studio':'visualstudio'
};
const skillConceptIcons:Record<string,string>={
  'Tcl':'code-braces','Qwen':'brain','Gemma':'brain','FAISS':'database-search','RAG':'book-search','RAG Pipelines':'source-branch',
  'Vector Storage':'database-cog','Local LLM Execution':'brain','Embeddings':'vector-triangle','OpenMP':'parallel','Pthreads':'sync',
  'AVX2':'cpu-64-bit','Systems Programming':'memory','Multithreading':'transit-connection-variant','Concurrency':'sync-circle',
  'Memory Management':'memory','Operating Systems':'monitor-shimmer','Computer Architecture':'chip','File Systems':'folder-tree',
  'Multithreading and Scheduling':'calendar-clock','Networking':'lan','Distributed Systems':'cloud-sync','API Design':'api',
  'REST APIs':'api','HTTP':'web','JSON':'code-json','Build Systems':'hammer-wrench','Testing and Debugging':'bug-check',
  'Benchmarking':'speedometer','Performance Profiling':'chart-box','Performance Analysis':'chart-line','WSL':'linux','PyInstaller':'package-variant'
};
function SkillMark({name}:{name:string}){
  const brand=skillBrandIcons[name];
  const concept=skillConceptIcons[name]||'puzzle';
  const [failed,setFailed]=useState(false);
  const src=brand&&!failed?'https://cdn.simpleicons.org/'+brand:'https://api.iconify.design/mdi/'+concept+'.svg?color=%234b83c4';
  return <span className="skill-mark-wrap"><img className="skill-logo" src={src} alt="" loading="lazy" onError={()=>{if(brand&&!failed)setFailed(true)}}/><span className="sr-only">{name} icon</span></span>;
}

