import { useState, useRef, useEffect, useCallback, useMemo } from "react";

// Inline SVG icons — no react-icons dependency needed
const I = ({d,size=14,style={}}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={style}><path d={d}/></svg>;
const FiGrid = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>;
const FiCode = ({size=14}) => <I size={size} d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>;
const FiBox = ({size=14}) => <I size={size} d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>;
const FiMic = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8"/></svg>;
const FiDroplet = ({size=14}) => <I size={size} d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>;
const FiBook = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>;
const FiTerminal = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>;
const FiMessageSquare = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>;
const FiShield = ({size=14}) => <I size={size} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>;
const FiMaximize2 = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>;
const FiMinimize2 = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="10" y1="14" x2="3" y2="21"/><line x1="21" y1="3" x2="14" y2="10"/></svg>;
const FiDownload = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const FiShare2 = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>;
const FiPlay = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>;
const FiPause = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="4" x2="6" y2="20"/><line x1="18" y1="4" x2="18" y2="20"/></svg>;
const FiZoomIn = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>;
const FiZoomOut = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>;
const FiRotateCcw = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>;
const FiSearch = ({size=14,style={}}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const FiX = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const FiKey = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>;
const FiTrash2 = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;
const FiCheck = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const FiAlertCircle = ({size=14}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>;

// ─── THEMES ──────────────────────────────────────────────────────────────────
const THEMES = {
  midnight: { name: "Midnight", bg: "#030308", bg2: "#0d0d1a", border: "rgba(255,255,255,0.06)", text: "#e2e8f0", sub: "rgba(255,255,255,0.35)", accent: "#a78bfa", accent2: "#38bdf8", gridColor: "rgba(255,255,255,0.04)", axisColor: "rgba(255,255,255,0.1)", sidebar: "#080812" },
  forest: { name: "Forest", bg: "#030a05", bg2: "#0a1a0c", border: "rgba(74,222,128,0.08)", text: "#d1fae5", sub: "rgba(209,250,229,0.4)", accent: "#4ade80", accent2: "#34d399", gridColor: "rgba(74,222,128,0.04)", axisColor: "rgba(74,222,128,0.12)", sidebar: "#050f07" },
  sunset: { name: "Sunset", bg: "#0a0305", bg2: "#1a060a", border: "rgba(251,113,133,0.08)", text: "#ffe4e6", sub: "rgba(255,228,230,0.4)", accent: "#fb7185", accent2: "#f97316", gridColor: "rgba(251,113,133,0.04)", axisColor: "rgba(251,113,133,0.12)", sidebar: "#0d0408" },
  ocean: { name: "Ocean", bg: "#020810", bg2: "#04122a", border: "rgba(56,189,248,0.08)", text: "#e0f2fe", sub: "rgba(224,242,254,0.4)", accent: "#38bdf8", accent2: "#818cf8", gridColor: "rgba(56,189,248,0.04)", axisColor: "rgba(56,189,248,0.12)", sidebar: "#020a14" },
  void: { name: "Void", bg: "#000000", bg2: "#0a0a0a", border: "rgba(255,255,255,0.04)", text: "#ffffff", sub: "rgba(255,255,255,0.3)", accent: "#ffffff", accent2: "#888888", gridColor: "rgba(255,255,255,0.03)", axisColor: "rgba(255,255,255,0.08)", sidebar: "#050505" },
};

// ─── FORMULA GUIDE ───────────────────────────────────────────────────────────
const FORMULA_GUIDE = [
  { category: "Polar Curves", items: [
    { name: "Rose Curve", formula: "r = cos(k·θ)", parametric: "x=cos(kθ)cos(θ), y=cos(kθ)sin(θ)", desc: "k petals if k odd, 2k if k even" },
    { name: "Cardioid", formula: "r = 1 - cos(θ)", parametric: "x=(1-cos t)cos t, y=(1-cos t)sin t", desc: "Heart-shaped closed curve" },
    { name: "Lemniscate", formula: "r² = cos(2θ)", parametric: "x=cos(t)/(1+sin²t), y=sin(t)cos(t)/(1+sin²t)", desc: "Figure-eight infinity shape" },
    { name: "Archimedean Spiral", formula: "r = a·θ", parametric: "x=t·cos(t), y=t·sin(t)", desc: "Equal spacing between turns" },
    { name: "Fermat Spiral", formula: "r = √θ", parametric: "x=√t·cos(t), y=√t·sin(t)", desc: "Sunflower seed arrangement" },
    { name: "Logarithmic Spiral", formula: "r = e^(aθ)", parametric: "x=e^(at)cos(t), y=e^(at)sin(t)", desc: "Found in nautilus shells" },
  ]},
  { category: "Parametric Curves", items: [
    { name: "Lissajous Figure", formula: "x=sin(at+δ), y=sin(bt)", parametric: "a,b integers; δ=phase shift", desc: "Ratio a:b determines shape" },
    { name: "Hypotrochoid", formula: "x=(R-r)cos t+d·cos((R-r)t/r)", parametric: "y=(R-r)sin t-d·sin((R-r)t/r)", desc: "Spirograph inner rolling" },
    { name: "Epitrochoid", formula: "x=(R+r)cos t-d·cos((R+r)t/r)", parametric: "y=(R+r)sin t-d·sin((R+r)t/r)", desc: "Spirograph outer rolling" },
    { name: "Butterfly Curve", formula: "r=e^sin(θ)-2cos(4θ)-sin⁵((2θ-π)/24)", parametric: "Temple Fay, 1989", desc: "Transcendental polar curve" },
    { name: "Superformula", formula: "r=(|cos(mθ/4)/a|^n2+|sin(mθ/4)/b|^n3)^(-1/n1)", parametric: "Gielis 2003", desc: "Unifies all natural shapes" },
  ]},
  { category: "3D Curves", items: [
    { name: "Helix", formula: "x=cos(t), y=sin(t), z=t", parametric: "Uniform spiral in 3D space", desc: "DNA, springs, screws" },
    { name: "Torus Knot", formula: "x=(R+r·cos(qt))cos(pt)", parametric: "y=(R+r·cos(qt))sin(pt), z=r·sin(qt)", desc: "p,q coprime integers" },
    { name: "Lorenz Attractor", formula: "dx=σ(y-x), dy=x(ρ-z)-y, dz=xy-βz", parametric: "σ=10, ρ=28, β=8/3", desc: "Chaotic butterfly attractor" },
    { name: "Viviani Curve", formula: "x=1+cos(t), y=sin(t), z=2sin(t/2)", parametric: "Intersection of sphere and cylinder", desc: "Classic differential geometry" },
    { name: "Trefoil Knot", formula: "x=sin(t)+2sin(2t), y=cos(t)-2cos(2t), z=-sin(3t)", parametric: "Simplest non-trivial knot", desc: "Topology fundamental" },
  ]},
  { category: "Attractors & Fractals", items: [
    { name: "Lorenz System", formula: "Chaotic ODE system", parametric: "σ=10, ρ=28, β=8/3", desc: "Edward Lorenz, 1963" },
    { name: "Rössler Attractor", formula: "dx=-y-z, dy=x+ay, dz=b+z(x-c)", parametric: "a=0.2, b=0.2, c=5.7", desc: "Simpler than Lorenz" },
    { name: "IFS Fern", formula: "Iterated function system", parametric: "Barnsley fern IFS coefficients", desc: "Self-similar fractal" },
  ]},
  { category: "Trigonometric Identities", items: [
    { name: "Pythagorean", formula: "sin²θ + cos²θ = 1", parametric: "1 + tan²θ = sec²θ", desc: "Fundamental trig identity" },
    { name: "Double Angle", formula: "sin(2θ) = 2sin(θ)cos(θ)", parametric: "cos(2θ) = cos²θ - sin²θ", desc: "Used in curve simplification" },
    { name: "Sum to Product", formula: "sin A + sin B = 2sin((A+B)/2)cos((A-B)/2)", parametric: "Used in Fourier analysis", desc: "Signal decomposition" },
    { name: "Euler's Formula", formula: "e^(iθ) = cos(θ) + i·sin(θ)", parametric: "Basis of complex parametrics", desc: "Most beautiful in math" },
  ]},
];

// ─── PRESETS ──────────────────────────────────────────────────────────────────
function hslToHex(h,s,l){h/=360;s/=100;l/=100;let r,g,b;if(s===0){r=g=b=l;}else{const hu=(p,q,t)=>{if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};const q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;r=hu(p,q,h+1/3);g=hu(p,q,h);b=hu(p,q,h-1/3);}return '#'+[r,g,b].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('');}
function shiftHue(hex,deg){try{let r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;const max=Math.max(r,g,b),min=Math.min(r,g,b);let h,s,l=(max+min)/2;if(max===min){h=s=0;}else{const d=max-min;s=l>0.5?d/(2-max-min):d/(max+min);switch(max){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;case b:h=(r-g)/d+4;break;}h/=6;}return hslToHex(((h*360)+deg)%360,s*100,l*100);}catch{return hex;}}

const ROSE_PACK=Array.from({length:12},(_,i)=>{const k=i+2;return{name:`Rose k=${k}`,category:"Polar",mode:"2d",x:"Math.cos(k*t)*Math.cos(t)",y:"Math.cos(k*t)*Math.sin(t)",tMin:0,tMax:"2*Math.PI*7",steps:9000,params:{k},color:hslToHex(k*22,80,62),desc:`r=cos(${k}θ)`};});
const LISSAJOUS_PACK=Array.from({length:10},(_,i)=>{const a=i+2,b=i+3;return{name:`Lissajous ${a}:${b}`,category:"Harmonic",mode:"2d",x:"Math.sin(a*t)",y:"Math.sin(b*t)",tMin:0,tMax:"2*Math.PI",steps:8000,params:{a,b},color:hslToHex(i*28,80,65),desc:`${a}:${b} ratio`};});
const SPIRO_PACK=Array.from({length:8},(_,i)=>{const R=6+i,r=3+(i%4),d=4+i;return{name:`Spiro ${R}:${r}`,category:"Roulette",mode:"2d",x:"(R-r)*Math.cos(t)+d*Math.cos((R-r)/r*t)",y:"(R-r)*Math.sin(t)-d*Math.sin((R-r)/r*t)",tMin:0,tMax:"4*Math.PI*r",steps:12000,params:{R,r,d},color:hslToHex(i*30,80,60),desc:"Hypotrochoid"};});

const PRESETS_2D = [
  {name:"Yeganeh Flower",category:"Yeganeh",mode:"yeganeh",desc:"9 radial ellipses",color:"#22c55e",params:{n:9,R:0.5,a:0.42,b:0.18},layers:[{type:"ellipses",color:"#16a34a",alpha:0.18,lineWidth:1.5,glow:18,passes:6},{type:"ellipses",color:"#4ade80",alpha:0.55,lineWidth:0.8,glow:4},{type:"polar",expr:"Math.cos(4*t)",tMax:"2*Math.PI",steps:6000,scale:0.28,color:"#86efac",alpha:0.7,lineWidth:1,glow:6},{type:"polar",expr:"Math.cos(4*t)",tMax:"2*Math.PI",steps:4000,scale:0.10,color:"#a5f3fc",alpha:0.9,lineWidth:1.2,glow:10},{type:"dot",radius:5,color:"#ef4444",glow:12}]},
  {name:"Yeganeh Wings",category:"Yeganeh",mode:"yeganeh",desc:"12 ellipses",color:"#818cf8",params:{n:12,R:0.5,a:0.4,b:0.14},layers:[{type:"ellipses",color:"#6366f1",alpha:0.15,lineWidth:2,glow:22,passes:5},{type:"ellipses",color:"#c4b5fd",alpha:0.5,lineWidth:0.8,glow:6},{type:"polar",expr:"Math.cos(6*t)",tMax:"2*Math.PI",steps:6000,scale:0.25,color:"#e0e7ff",alpha:0.8,lineWidth:1,glow:8},{type:"dot",radius:5,color:"#f472b6",glow:15}]},
  {name:"Yeganeh Sun",category:"Yeganeh",mode:"yeganeh",desc:"16 ellipses",color:"#fbbf24",params:{n:16,R:0.48,a:0.38,b:0.12},layers:[{type:"ellipses",color:"#d97706",alpha:0.12,lineWidth:2.5,glow:28,passes:7},{type:"ellipses",color:"#fde68a",alpha:0.5,lineWidth:0.8,glow:6},{type:"polar",expr:"Math.cos(8*t)",tMax:"2*Math.PI",steps:8000,scale:0.22,color:"#fff7ed",alpha:0.8,lineWidth:1,glow:10},{type:"dot",radius:6,color:"#f97316",glow:20}]},
  {name:"Butterfly",category:"Polar",mode:"2d",x:"Math.exp(Math.cos(t))-2*Math.cos(4*t)-Math.pow(Math.sin(t/12),5)",y:"Math.sin(t)*(Math.exp(Math.cos(t))-2*Math.cos(4*t)-Math.pow(Math.sin(t/12),5))",tMin:0,tMax:"12*Math.PI",steps:15000,params:{},color:"#ffd700",desc:"Fay curve"},
  {name:"Star Polygon",category:"Polar",mode:"2d",x:"Math.cos(t)*(1+0.5*Math.cos(n*t))",y:"Math.sin(t)*(1+0.5*Math.cos(n*t))",tMin:0,tMax:"2*Math.PI",steps:6000,params:{n:7},color:"#fb923c",desc:"r=1+0.5cos(nθ)"},
  {name:"Maclaurin Spiral",category:"Spiral",mode:"2d",x:"t*Math.cos(t)",y:"t*Math.sin(t)",tMin:0,tMax:"8*Math.PI",steps:8000,params:{},color:"#34d399",desc:"Archimedean"},
  {name:"Fourier Square",category:"Harmonic",mode:"2d",x:"t",y:"Math.sin(t)+Math.sin(3*t)/3+Math.sin(5*t)/5+Math.sin(7*t)/7+Math.sin(9*t)/9",tMin:"-4*Math.PI",tMax:"4*Math.PI",steps:5000,params:{},color:"#38bdf8",desc:"Square wave"},
  {name:"Superformula",category:"Polar",mode:"2d",x:"Math.pow(Math.abs(Math.cos(m*t/4)/a),n2)+Math.pow(Math.abs(Math.sin(m*t/4)/b),n3)>0?Math.cos(t)/Math.pow(Math.pow(Math.abs(Math.cos(m*t/4)/a),n2)+Math.pow(Math.abs(Math.sin(m*t/4)/b),n3),1/n1):0",y:"Math.pow(Math.abs(Math.cos(m*t/4)/a),n2)+Math.pow(Math.abs(Math.sin(m*t/4)/b),n3)>0?Math.sin(t)/Math.pow(Math.pow(Math.abs(Math.cos(m*t/4)/a),n2)+Math.pow(Math.abs(Math.sin(m*t/4)/b),n3),1/n1):0",tMin:"-Math.PI",tMax:"Math.PI",steps:8000,params:{m:6,a:1,b:1,n1:2,n2:7,n3:7},color:"#fbbf24",desc:"Gielis"},
  {name:"Spirograph",category:"Roulette",mode:"2d",x:"(R-r)*Math.cos(t)+d*Math.cos((R-r)/r*t)",y:"(R-r)*Math.sin(t)-d*Math.sin((R-r)/r*t)",tMin:0,tMax:"2*Math.PI*r",steps:10000,params:{R:5,r:3,d:5},color:"#c084fc",desc:"Hypotrochoid"},
  {name:"Epitrochoid",category:"Roulette",mode:"2d",x:"(R+r)*Math.cos(t)-d*Math.cos((R+r)/r*t)",y:"(R+r)*Math.sin(t)-d*Math.sin((R+r)/r*t)",tMin:0,tMax:"2*Math.PI*r",steps:10000,params:{R:3,r:1,d:2.5},color:"#a78bfa",desc:"Outer roulette"},
  {name:"Fermat Spiral",category:"Spiral",mode:"2d",x:"Math.sqrt(t)*Math.cos(t)",y:"Math.sqrt(t)*Math.sin(t)",tMin:0,tMax:"16*Math.PI",steps:8000,params:{},color:"#f472b6",desc:"r=√θ"},
  {name:"Rhodonea 3/2",category:"Polar",mode:"2d",x:"Math.cos(3/2*t)*Math.cos(t)",y:"Math.cos(3/2*t)*Math.sin(t)",tMin:0,tMax:"4*Math.PI",steps:8000,params:{},color:"#e879f9",desc:"r=cos(3θ/2)"},
  {name:"Cardioid",category:"Polar",mode:"2d",x:"(1-Math.cos(t))*Math.cos(t)",y:"(1-Math.cos(t))*Math.sin(t)",tMin:0,tMax:"2*Math.PI",steps:5000,params:{},color:"#f87171",desc:"Heart-shaped curve"},
  {name:"Lemniscate",category:"Polar",mode:"2d",x:"Math.cos(t)/(1+Math.sin(t)*Math.sin(t))",y:"Math.sin(t)*Math.cos(t)/(1+Math.sin(t)*Math.sin(t))",tMin:0,tMax:"2*Math.PI",steps:5000,params:{},color:"#60a5fa",desc:"∞ infinity shape"},
  ...ROSE_PACK,...LISSAJOUS_PACK,...SPIRO_PACK,
];

const PRESETS_3D = [
  {name:"Torus Knot",category:"Knot",desc:"p=2,q=3",color:"#a78bfa",params:{p:2,q:3,R:2,r:0.5},x:"(R+r*Math.cos(q*t))*Math.cos(p*t)",y:"(R+r*Math.cos(q*t))*Math.sin(p*t)",z:"r*Math.sin(q*t)",tMin:0,tMax:"2*Math.PI",steps:8000},
  {name:"Trefoil Knot",category:"Knot",desc:"Classic trefoil",color:"#f472b6",params:{},x:"Math.sin(t)+2*Math.sin(2*t)",y:"Math.cos(t)-2*Math.cos(2*t)",z:"-Math.sin(3*t)",tMin:0,tMax:"2*Math.PI",steps:6000},
  {name:"Viviani Curve",category:"Classic",desc:"Sphere∩cylinder",color:"#34d399",params:{},x:"1+Math.cos(t)",y:"Math.sin(t)",z:"2*Math.sin(t/2)",tMin:0,tMax:"4*Math.PI",steps:6000},
  {name:"Helix",category:"Classic",desc:"3D spiral",color:"#38bdf8",params:{a:1,b:0.3},x:"Math.cos(t)",y:"Math.sin(t)",z:"b*t",tMin:0,tMax:"8*Math.PI",steps:6000},
  {name:"Lorenz Attractor",category:"Attractor",desc:"Chaotic system",color:"#fbbf24",params:{sigma:10,rho:28,beta:2.67},mode:"lorenz",steps:60000},
  {name:"Rossler Attractor",category:"Attractor",desc:"a=0.2,c=5.7",color:"#fb923c",params:{a:0.2,b:0.2,c:5.7},mode:"rossler",steps:40000},
  {name:"3D Rhodonea",category:"Polar3D",desc:"Rose in 3D",color:"#e879f9",params:{k:3},x:"Math.cos(k*t)*Math.cos(t)*Math.cos(t/3)",y:"Math.cos(k*t)*Math.sin(t)",z:"Math.cos(k*t)*Math.cos(t)*Math.sin(t/3)",tMin:0,tMax:"6*Math.PI",steps:8000},
  {name:"Lissajous 3D",category:"Harmonic",desc:"3D harmonics",color:"#00d4ff",params:{a:3,b:2,c:5},x:"Math.sin(a*t)",y:"Math.sin(b*t)",z:"Math.sin(c*t)",tMin:0,tMax:"2*Math.PI",steps:8000},
  {name:"Spherical Spiral",category:"Classic",desc:"On sphere surface",color:"#4ade80",params:{n:20},x:"Math.sin(n*t)*Math.cos(t)",y:"Math.sin(n*t)*Math.sin(t)",z:"Math.cos(n*t)",tMin:0,tMax:"Math.PI",steps:8000},
  {name:"Figure-8 Knot",category:"Knot",desc:"Simplest hyperbolic",color:"#ffd700",params:{},x:"(2+Math.cos(2*t))*Math.cos(3*t)",y:"(2+Math.cos(2*t))*Math.sin(3*t)",z:"Math.sin(4*t)",tMin:0,tMax:"2*Math.PI",steps:6000},
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function evalSafe(expr,vars){try{const k=Object.keys(vars),v=Object.values(vars);return new Function(...k,`"use strict";return(${expr});`)(...v);}catch{return NaN;}}
function computePts2D(preset,params){const{x:xE,y:yE,tMin:tMR,tMax:tMXR,steps}=preset;const av={Math,t:0,...params};const tMn=evalSafe(String(tMR),av),tMx=evalSafe(String(tMXR),av);if(isNaN(tMn)||isNaN(tMx))return[];const pts=[];for(let i=0;i<=steps;i++){const t=tMn+(tMx-tMn)*i/steps;const v={Math,t,...params};const xR=evalSafe(xE,v),yR=evalSafe(yE,v);if(!isNaN(xR)&&!isNaN(yR)&&isFinite(xR)&&isFinite(yR))pts.push([xR,yR]);}return pts;}
function computePts3D(preset,params){
  const steps=preset.steps||6000;
  const pts=[];
  if(preset.mode==="lorenz"){
    const{sigma=10,rho=28,beta=2.67}=params;
    let x=-8,y=8,z=27;const dt=0.005;
    for(let i=0;i<steps;i++){const dx=sigma*(y-x),dy=x*(rho-z)-y,dz=x*y-beta*z;x+=dx*dt;y+=dy*dt;z+=dz*dt;pts.push([x/20,y/20,z/20-1.5]);}
    return pts;
  }
  if(preset.mode==="rossler"){
    const{a=0.2,b=0.2,c=5.7}=params;
    let x=0,y=1,z=0;const dt=0.008;
    for(let i=0;i<steps;i++){const dx=-y-z,dy=x+a*y,dz=b+z*(x-c);x+=dx*dt;y+=dy*dt;z+=dz*dt;pts.push([x/8,y/8,z/8-0.5]);}
    return pts;
  }
  const av={Math,t:0,...params};
  const tMn=evalSafe(String(preset.tMin||0),av),tMx=evalSafe(String(preset.tMax||"2*Math.PI"),av);
  if(isNaN(tMn)||isNaN(tMx))return[];
  for(let i=0;i<=steps;i++){
    const t=tMn+(tMx-tMn)*i/steps;const v={Math,t,...params};
    const x=evalSafe(preset.x,v),y=evalSafe(preset.y,v),z=evalSafe(preset.z||"0",v);
    if(!isNaN(x)&&!isNaN(y)&&!isNaN(z)&&isFinite(x)&&isFinite(y)&&isFinite(z))pts.push([x,y,z]);
  }
  return pts;
}
function getBounds(pts){let xMn=Infinity,xMx=-Infinity,yMn=Infinity,yMx=-Infinity;for(const[x,y]of pts){if(x<xMn)xMn=x;if(x>xMx)xMx=x;if(y<yMn)yMn=y;if(y>yMx)yMx=y;}return{xMin:xMn,xMax:xMx,yMin:yMn,yMax:yMx};}
function project3D(x,y,z,rx,ry,W,H,fov=3){
  const cosX=Math.cos(rx),sinX=Math.sin(rx),cosY=Math.cos(ry),sinY=Math.sin(ry);
  const y2=y*cosX-z*sinX,z2=y*sinX+z*cosX;
  const x3=x*cosY+z2*sinY,z3=-x*sinY+z2*cosY;
  const scale=(fov/(fov+z3+2))*Math.min(W,H)*0.38;
  return[W/2+x3*scale,H/2-y2*scale,z3];
}

// ─── DRAW 2D ─────────────────────────────────────────────────────────────────
function drawBg(ctx,W,H,fade,theme){
  if(fade<1){ctx.fillStyle=`rgba(3,3,8,${fade})`;ctx.fillRect(0,0,W,H);}
  else{const bg=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,W*0.7);bg.addColorStop(0,theme.bg2);bg.addColorStop(1,theme.bg);ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);}
}
function drawGrid(ctx,W,H,zoom,pan,theme){
  ctx.save();ctx.strokeStyle=theme.gridColor;ctx.lineWidth=1;
  const step=60*zoom;const ox=(W/2+pan.x)%step,oy=(H/2+pan.y)%step;
  for(let x=ox;x<W;x+=step){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
  for(let y=oy;y<H;y+=step){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  ctx.strokeStyle=theme.axisColor;
  const cx=W/2+pan.x,cy=H/2+pan.y;
  ctx.beginPath();ctx.moveTo(cx,0);ctx.lineTo(cx,H);ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,cy);ctx.lineTo(W,cy);ctx.stroke();
  ctx.restore();
}
function drawYeganeh(ctx,W,H,preset,params,animP,glow,lw,autoHue,hue){
  for(const layer of preset.layers){
    const col=autoHue?`hsl(${hue},80%,60%)`:layer.color;
    if(layer.type==="ellipses"){
      const{n,R,a,b}=params;const passes=layer.passes||1,N=Math.round(n),total=Math.round(N*animP);
      for(let pass=0;pass<passes;pass++){
        ctx.save();ctx.globalAlpha=layer.alpha/passes;ctx.strokeStyle=col;ctx.lineWidth=lw*layer.lineWidth;ctx.shadowColor=col;ctx.shadowBlur=glow;
        for(let k=0;k<total;k++){const theta=(2*Math.PI*k)/N;const ecx=W/2+R*Math.cos(theta)*W*0.42,ecy=H/2-R*Math.sin(theta)*H*0.42;const sa=a*W*0.42,sb=b*H*0.42;ctx.beginPath();for(let i=0;i<=120;i++){const t=(2*Math.PI*i)/120;const x=ecx+sa*Math.cos(t)*Math.cos(theta)-sb*Math.sin(t)*Math.sin(theta);const y=ecy+sa*Math.cos(t)*Math.sin(theta)+sb*Math.sin(t)*Math.cos(theta);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();ctx.stroke();}
        ctx.restore();
      }
    } else if(layer.type==="polar"){
      const steps2=Math.round((layer.steps||4000)*animP),tMx=evalSafe(layer.tMax||"2*Math.PI",{Math}),sc=layer.scale||0.5;
      const pts=[];for(let i=0;i<=steps2;i++){const t=(tMx*i)/steps2;const r=evalSafe(layer.expr,{Math,t});if(!isNaN(r)&&isFinite(r))pts.push([r*Math.cos(t)*sc*W*0.44+W/2,-r*Math.sin(t)*sc*H*0.44+H/2]);}
      if(pts.length<2)continue;
      ctx.save();ctx.globalAlpha=layer.alpha;ctx.strokeStyle=col;ctx.lineWidth=lw*(layer.lineWidth||1);ctx.shadowColor=col;ctx.shadowBlur=glow;ctx.beginPath();pts.forEach(([x,y],i)=>{if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();ctx.restore();
    } else if(layer.type==="dot"){ctx.save();ctx.beginPath();ctx.arc(W/2,H/2,layer.radius||5,0,Math.PI*2);ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=glow;ctx.fill();ctx.restore();}
  }
}
function drawCurve2D(ctx,W,H,pts,color,lw,glow,autoHue,hue,zoom,pan,gradient){
  if(pts.length<2)return;
  const{xMin,xMax,yMin,yMax}=getBounds(pts);
  const pad=0.08,xRange=xMax-xMin||1,yRange=yMax-yMin||1;
  const bScale=Math.min((W*(1-2*pad))/xRange,(H*(1-2*pad))/yRange)*zoom;
  const ox=W/2-(xMin+xMax)/2*bScale+pan.x,oy=H/2+(yMin+yMax)/2*bScale+pan.y;
  const toS=([x,y])=>[x*bScale+ox,-y*bScale+oy];
  const col=autoHue?`hsl(${hue},80%,60%)`:color;
  ctx.save();ctx.globalAlpha=0.18;ctx.strokeStyle=col;ctx.lineWidth=lw*4;ctx.shadowColor=col;ctx.shadowBlur=glow*2;ctx.lineJoin="round";
  ctx.beginPath();const[gx,gy]=toS(pts[0]);ctx.moveTo(gx,gy);pts.forEach(p=>{const[sx,sy]=toS(p);ctx.lineTo(sx,sy);});ctx.stroke();ctx.restore();
  ctx.save();ctx.lineWidth=lw;ctx.lineJoin="round";ctx.shadowColor=col;ctx.shadowBlur=glow;
  const chunk=Math.max(1,Math.floor(pts.length/600));
  for(let i=0;i<pts.length-chunk;i+=chunk){
    const prog=i/pts.length;ctx.globalAlpha=0.5+0.5*prog;
    if(gradient&&gradient.length>=2){const gi=Math.floor(prog*(gradient.length-1));ctx.strokeStyle=gradient[gi];}
    else ctx.strokeStyle=autoHue?`hsl(${(hue+prog*120)%360},80%,60%)`:shiftHue(color,prog*90);
    const[sx,sy]=toS(pts[i]);const[ex,ey]=toS(pts[i+chunk]);ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);ctx.stroke();
  }
  ctx.restore();
  ctx.save();ctx.globalAlpha=0.65;ctx.strokeStyle="#fff";ctx.lineWidth=Math.max(0.3,lw*0.3);ctx.lineJoin="round";
  ctx.beginPath();const[cx0,cy0]=toS(pts[0]);ctx.moveTo(cx0,cy0);
  for(let i=1;i<pts.length;i+=Math.max(1,Math.floor(pts.length/3000))){const[sx,sy]=toS(pts[i]);ctx.lineTo(sx,sy);}
  ctx.stroke();ctx.restore();
  return toS;
}

// ─── DRAW 3D ─────────────────────────────────────────────────────────────────
function drawCurve3D(ctx,W,H,pts3d,color,lw,glow,autoHue,hue,rx,ry){
  if(pts3d.length<2)return;
  const projected=pts3d.map(([x,y,z])=>project3D(x,y,z,rx,ry,W,H));
  const col=autoHue?`hsl(${hue},80%,60%)`:color;
  // depth sort passes
  ctx.save();ctx.globalAlpha=0.15;ctx.strokeStyle=col;ctx.lineWidth=lw*3;ctx.shadowColor=col;ctx.shadowBlur=glow*2;ctx.lineJoin="round";
  ctx.beginPath();ctx.moveTo(projected[0][0],projected[0][1]);projected.forEach(([sx,sy])=>ctx.lineTo(sx,sy));ctx.stroke();ctx.restore();
  const chunk=Math.max(1,Math.floor(projected.length/500));
  ctx.save();ctx.lineWidth=lw;ctx.lineJoin="round";ctx.shadowColor=col;ctx.shadowBlur=glow;
  for(let i=0;i<projected.length-chunk;i+=chunk){
    const prog=i/projected.length;const depth=(projected[i][2]+3)/6;
    ctx.globalAlpha=Math.max(0.2,0.4+depth*0.6);
    ctx.strokeStyle=autoHue?`hsl(${(hue+prog*120)%360},80%,60%)`:shiftHue(color,prog*90);
    ctx.lineWidth=lw*(0.4+depth*0.8);
    ctx.beginPath();ctx.moveTo(projected[i][0],projected[i][1]);ctx.lineTo(projected[i+chunk][0],projected[i+chunk][1]);ctx.stroke();
  }
  ctx.restore();
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const ADMIN_PASS = "aureaeri";
const LS = {
  get:(k,d)=>{try{const v=localStorage.getItem(k);return v!==null?JSON.parse(v):d;}catch{return d;}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}}
};

export default function App() {
  // Refs
  const canvasRef=useRef(null);
  const graphRef=useRef(null);
  const animRef=useRef(null);
  const animatingRef=useRef(false);
  const timeRef=useRef(0);
  const panRef=useRef({x:0,y:0});
  const zoomRef=useRef(1);
  const dragging=useRef(false);
  const dragStart=useRef({x:0,y:0});
  const panStart=useRef({x:0,y:0});
  const rotX=useRef(0.4);
  const rotY=useRef(-0.5);
  const rotDragStart=useRef({x:0,y:0});
  const rotStart=useRef({x:0,y:0});
  const audioRef=useRef(null);
  const analyserRef=useRef(null);
  const mediaRecRef=useRef(null);
  const recChunks=useRef([]);

  // Core state
  const[view,setView]=useState("2d"); // "2d" | "3d"
  const[navTab,setNavTab]=useState("presets"); // presets|formula|themes|audio
  const[rightPanel,setRightPanel]=useState("controls"); // controls|graph|info
  const[idx2d,setIdx2d]=useState(0);
  const[idx3d,setIdx3d]=useState(0);
  const[params2d,setParams2d]=useState({...PRESETS_2D[0].params});
  const[params3d,setParams3d]=useState({...PRESETS_3D[0].params});
  const[animating,setAnimating]=useState(false);
  const[cat2d,setCat2d]=useState("All");
  const[cat3d,setCat3d]=useState("All");
  const[search,setSearch]=useState("");
  const[zoom,setZoom]=useState(1);
  const[pan,setPan]=useState({x:0,y:0});
  const[mouse,setMouse]=useState(null);
  const[stats,setStats]=useState(null);
  const[fullscreen,setFullscreen]=useState(false);

  // Visual controls
  const[lw,setLw]=useState(1.5);
  const[glow,setGlow]=useState(12);
  const[speed,setSpeed]=useState(1);
  const[trail,setTrail]=useState(1);
  const[autoHue,setAutoHue]=useState(false);
  const[loopMode,setLoopMode]=useState(false);
  const[oscillate,setOscillate]=useState(false);
  const[gradient,setGradient]=useState([]);

  // Theme
  const[themeName,setThemeName]=useState(()=>LS.get("theme","midnight"));
  const theme=THEMES[themeName]||THEMES.midnight;

  // Favorites
  const[favs,setFavs]=useState(()=>LS.get("favs",[]));
  const addFav=(name)=>{const nf=[...new Set([...favs,name])];setFavs(nf);LS.set("favs",nf);};
  const remFav=(name)=>{const nf=favs.filter(f=>f!==name);setFavs(nf);LS.set("favs",nf);};

  // Custom formula
  const[cX,setCX]=useState("Math.cos(k*t)*Math.cos(t)");
  const[cY,setCY]=useState("Math.cos(k*t)*Math.sin(t)");
  const[cTMn,setCTMn]=useState("0");
  const[cTMx,setCTMx]=useState("2*Math.PI*7");
  const[cSteps,setCSteps]=useState(8000);
  const[cColor,setCColor]=useState("#ff6b9d");

  // Modals
  const[showShortcuts,setShowShortcuts]=useState(false);
  const[showGuide,setShowGuide]=useState(false);
  const[showCalc,setShowCalc]=useState(false);
  const[showAdmin,setShowAdmin]=useState(false);
  const[showReviews,setShowReviews]=useState(false);

  // Admin
  const[adminAuthed,setAdminAuthed]=useState(false);
  const[adminPass,setAdminPass]=useState("");
  const[adminError,setAdminError]=useState("");
  const[reviews,setReviews]=useState(()=>LS.get("reviews",[]));
  const[newReview,setNewReview]=useState({name:"",rating:5,text:""});
  const[reviewSent,setReviewSent]=useState(false);

  // Calculator
  const[calcExpr,setCalcExpr]=useState("");
  const[calcResult,setCalcResult]=useState("");
  const[calcHistory,setCalcHistory]=useState([]);

  // Audio reactive
  const[audioActive,setAudioActive]=useState(false);
  const[audioData,setAudioData]=useState(null);

  // Recording
  const[recording,setRecording]=useState(false);

  // URL sharing
  const[shareMsg,setShareMsg]=useState("");

  const preset2d=PRESETS_2D[idx2d];
  const preset3d=PRESETS_3D[idx3d];
  const accent=view==="3d"?preset3d.color:preset2d.color;

  useEffect(()=>{panRef.current=pan;},[pan]);
  useEffect(()=>{zoomRef.current=zoom;},[zoom]);
  useEffect(()=>{LS.set("theme",themeName);},[themeName]);

  // ── READ URL PARAMS ──
  useEffect(()=>{
    const sp=new URLSearchParams(window.location.search);
    const pi=sp.get("preset");if(pi!==null){const i=parseInt(pi);if(!isNaN(i)&&i<PRESETS_2D.length)setIdx2d(i);}
    const th=sp.get("theme");if(th&&THEMES[th])setThemeName(th);
  },[]);

  // ── SHARE URL ──
  const shareURL=()=>{
    const sp=new URLSearchParams({preset:idx2d,theme:themeName});
    const url=`${window.location.origin}${window.location.pathname}?${sp}`;
    navigator.clipboard?.writeText(url).catch(()=>{});
    setShareMsg("Copied!");setTimeout(()=>setShareMsg(""),2000);
  };

  // ── KEYBOARD SHORTCUTS ──
  useEffect(()=>{
    const handler=(e)=>{
      if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")return;
      if(e.key==="f"||e.key==="F")setFullscreen(f=>!f);
      if(e.key==="?"||e.key==="/")setShowShortcuts(s=>!s);
      if(e.key==="g"||e.key==="G")setShowGuide(s=>!s);
      if(e.key==="c"||e.key==="C")setShowCalc(s=>!s);
      if(e.key==="Escape"){setShowShortcuts(false);setShowGuide(false);setShowCalc(false);setShowAdmin(false);setShowReviews(false);}
      if(e.key===" "){e.preventDefault();if(!animating)doAnimate();}
      if(e.key==="r"||e.key==="R")resetView();
      if(e.key==="="||e.key==="+"){const nz=Math.min(20,zoomRef.current*1.2);setZoom(nz);zoomRef.current=nz;}
      if(e.key==="-"){const nz=Math.max(0.05,zoomRef.current*0.83);setZoom(nz);zoomRef.current=nz;}
    };
    window.addEventListener("keydown",handler);
    return()=>window.removeEventListener("keydown",handler);
  },[animating]);

  // ── CALCULATOR ──
  const calcEval=(expr)=>{
    try{
      const result=evalSafe(expr,{Math,pi:Math.PI,e:Math.E,sin:Math.sin,cos:Math.cos,tan:Math.tan,sqrt:Math.sqrt,abs:Math.abs,log:Math.log,pow:Math.pow,floor:Math.floor,ceil:Math.ceil,round:Math.round});
      if(isNaN(result)||!isFinite(result))return"Error";
      return typeof result==="number"?result.toPrecision(10).replace(/\.?0+$/,""):String(result);
    }catch{return"Error";}
  };
  const calcSubmit=()=>{
    if(!calcExpr.trim())return;
    const r=calcEval(calcExpr);
    setCalcResult(r);
    setCalcHistory(h=>[{expr:calcExpr,result:r},...h.slice(0,19)]);
  };

  // ── AUDIO REACTIVE ──
  const toggleAudio=async()=>{
    if(audioActive){
      audioRef.current?.getTracks?.()?.forEach(t=>t.stop());
      analyserRef.current=null;setAudioActive(false);setAudioData(null);return;
    }
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      audioRef.current=stream;
      const ctx2=new AudioContext();
      const src=ctx2.createMediaStreamSource(stream);
      const analyser=ctx2.createAnalyser();analyser.fftSize=256;
      src.connect(analyser);analyserRef.current=analyser;setAudioActive(true);
    }catch(e){alert("Microphone access denied");}
  };
  const getAudioParams=()=>{
    if(!analyserRef.current)return null;
    const data=new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(data);
    const bass=data.slice(0,10).reduce((a,b)=>a+b,0)/10/255;
    const mid=data.slice(10,40).reduce((a,b)=>a+b,0)/30/255;
    const treble=data.slice(40,80).reduce((a,b)=>a+b,0)/40/255;
    return{bass,mid,treble};
  };

  // ── WEBM RECORDING ──
  const toggleRecording=()=>{
    if(recording){mediaRecRef.current?.stop();return;}
    const canvas=canvasRef.current;if(!canvas)return;
    const stream=canvas.captureStream(30);
    const mr=new MediaRecorder(stream,{mimeType:"video/webm;codecs=vp9"});
    recChunks.current=[];
    mr.ondataavailable=e=>{if(e.data.size>0)recChunks.current.push(e.data);};
    mr.onstop=()=>{
      const blob=new Blob(recChunks.current,{type:"video/webm"});
      const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`mathform-${Date.now()}.webm`;a.click();
      setRecording(false);
    };
    mr.start();mediaRecRef.current=mr;setRecording(true);
  };

  // ── SVG EXPORT ──
  const exportSVG=()=>{
    const canvas=canvasRef.current;if(!canvas||view!=="2d"||preset2d.mode==="yeganeh")return;
    const W=canvas.width,H=canvas.height;
    const pts=computePts2D(preset2d,params2d);
    const{xMin,xMax,yMin,yMax}=getBounds(pts);
    const pad=0.08,xRange=xMax-xMin||1,yRange=yMax-yMin||1;
    const bScale=Math.min((W*(1-2*pad))/xRange,(H*(1-2*pad))/yRange)*zoomRef.current;
    const ox=W/2-(xMin+xMax)/2*bScale+panRef.current.x,oy=H/2+(yMin+yMax)/2*bScale+panRef.current.y;
    const d=pts.map(([x,y],i)=>`${i===0?"M":"L"}${(x*bScale+ox).toFixed(2)},${(-y*bScale+oy).toFixed(2)}`).join(" ");
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" style="background:${theme.bg}"><path d="${d}" fill="none" stroke="${preset2d.color}" stroke-width="${lw}" stroke-linejoin="round"/></svg>`;
    const a=document.createElement("a");a.href="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);a.download=`mathform-${preset2d.name}.svg`;a.click();
  };

  // ── PNG EXPORT ──
  const exportPNG=()=>{const c=canvasRef.current;if(!c)return;const a=document.createElement("a");a.download=`mathform-${Date.now()}.png`;a.href=c.toDataURL("image/png");a.click();};

  // ── RENDER 2D ──
  const doRender2D=useCallback((animP=1,t=0,audioP=null)=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const ctx=canvas.getContext("2d");
    const W=canvas.width,H=canvas.height;
    const hue=(t*40)%360;
    const p=panRef.current,z=zoomRef.current;
    drawBg(ctx,W,H,trail<1?trail:1,theme);
    drawGrid(ctx,W,H,z,p,theme);
    let ap={...params2d};
    if(audioP){if(ap.k!==undefined)ap.k=Math.max(1,ap.k+audioP.bass*4);if(ap.n!==undefined)ap.n=Math.max(3,Math.round(ap.n+audioP.bass*6));}
    if(oscillate&&t>0){if(ap.k!==undefined)ap.k=Math.max(1,ap.k+Math.sin(t*0.7)*0.8);if(ap.n!==undefined)ap.n=Math.max(3,Math.round(ap.n+Math.sin(t*0.5)*2));}
    if(preset2d.mode==="yeganeh"){
      drawYeganeh(ctx,W,H,preset2d,ap,animP,glow+(audioP?audioP.treble*20:0),lw,autoHue,hue);
    } else {
      const pts=computePts2D(preset2d,ap);
      const sliced=pts.slice(0,Math.floor(pts.length*animP));
      drawCurve2D(ctx,W,H,sliced,preset2d.color,lw+(audioP?audioP.mid*2:0),glow+(audioP?audioP.treble*20:0),autoHue,hue,z,p,gradient.length>=2?gradient:null);
      if(pts.length>0){const b=getBounds(pts);setStats({points:pts.length,xRange:(b.xMax-b.xMin).toFixed(3),yRange:(b.yMax-b.yMin).toFixed(3),xMin:b.xMin.toFixed(3),xMax:b.xMax.toFixed(3),yMin:b.yMin.toFixed(3),yMax:b.yMax.toFixed(3)});}
    }
    if(mouse){
      ctx.save();ctx.strokeStyle="rgba(255,255,255,0.2)";ctx.lineWidth=1;ctx.setLineDash([4,4]);
      ctx.beginPath();ctx.moveTo(mouse.x,0);ctx.lineTo(mouse.x,H);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,mouse.y);ctx.lineTo(W,mouse.y);ctx.stroke();
      ctx.setLineDash([]);
      const mx=((mouse.x-W/2-p.x)/z).toFixed(2),my=((H/2+p.y-mouse.y)/z).toFixed(2);
      ctx.fillStyle="rgba(0,0,0,0.7)";ctx.fillRect(mouse.x+8,mouse.y-22,110,18);
      ctx.fillStyle="rgba(255,255,255,0.8)";ctx.font="10px monospace";ctx.fillText(`x:${mx}  y:${my}`,mouse.x+12,mouse.y-9);
      ctx.restore();
    }
    renderGraph();
  },[preset2d,params2d,lw,glow,autoHue,trail,oscillate,mouse,zoom,pan,theme,gradient]);

  // ── RENDER 3D ──
  const doRender3D=useCallback((animP=1,t=0)=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const ctx=canvas.getContext("2d");
    const W=canvas.width,H=canvas.height;
    const hue=(t*40)%360;
    drawBg(ctx,W,H,trail<1?trail:1,theme);
    drawGrid(ctx,W,H,1,{x:0,y:0},theme);
    const pts3d=computePts3D(preset3d,params3d);
    const sliced=pts3d.slice(0,Math.floor(pts3d.length*animP));
    drawCurve3D(ctx,W,H,sliced,preset3d.color,lw,glow,autoHue,hue,rotX.current,rotY.current);
    renderGraph();
  },[preset3d,params3d,lw,glow,autoHue,trail,theme]);

  const renderGraph=useCallback(()=>{
    const gc=graphRef.current;if(!gc)return;
    const ctx=gc.getContext("2d");const W=gc.width,H=gc.height;
    ctx.clearRect(0,0,W,H);ctx.fillStyle=theme.sidebar;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle=theme.border;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,H/2);ctx.lineTo(W,H/2);ctx.stroke();
    if(view!=="2d"||preset2d.mode!=="2d")return;
    const pts=computePts2D(preset2d,params2d);if(pts.length<2)return;
    const n=Math.min(pts.length,400),step=Math.floor(pts.length/n);
    const xs=[],ys=[];for(let i=0;i<pts.length;i+=step){xs.push(pts[i][0]);ys.push(pts[i][1]);}
    const drawLine=(data,col,yOff)=>{const mn=Math.min(...data),mx=Math.max(...data),rng=mx-mn||1;const pH=H/2-14;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=1.2;ctx.shadowColor=col;ctx.shadowBlur=5;ctx.beginPath();data.forEach((v,i)=>{const px=(i/data.length)*W;const py=yOff+pH-((v-mn)/rng)*pH;if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);});ctx.stroke();ctx.restore();};
    ctx.fillStyle=theme.accent+"99";ctx.font="9px monospace";ctx.fillText("x(t)",3,12);
    ctx.fillStyle=theme.accent2+"99";ctx.fillText("y(t)",3,H/2+13);
    drawLine(xs,theme.accent,5);drawLine(ys,theme.accent2,H/2+5);
  },[view,preset2d,params2d,theme]);

  // ── ANIMATE ──
  const doAnimate=useCallback(()=>{
    if(animRef.current)cancelAnimationFrame(animRef.current);
    animatingRef.current=true;timeRef.current=0;setAnimating(true);
    const start=performance.now();
    const dur=view==="3d"?3500:(preset2d.mode==="yeganeh"?3200:2500);
    const canvas=canvasRef.current;
    const tick=(now)=>{
      if(!animatingRef.current)return;
      timeRef.current+=0.016*speed;
      const raw=Math.min((now-start)/dur,1);
      const ease=raw<0.5?2*raw*raw:-1+(4-2*raw)*raw;
      const audioP=audioActive?getAudioParams():null;
      if(view==="3d")doRender3D(ease,timeRef.current);
      else doRender2D(ease,timeRef.current,audioP);
      if(raw<1){animRef.current=requestAnimationFrame(tick);}
      else if(loopMode||audioActive){
        const loopTick=(t2)=>{
          if(!animatingRef.current)return;
          timeRef.current+=0.016*speed;
          const aP=audioActive?getAudioParams():null;
          if(view==="3d")doRender3D(1,timeRef.current);
          else doRender2D(1,timeRef.current,aP);
          animRef.current=requestAnimationFrame(loopTick);
        };
        animRef.current=requestAnimationFrame(loopTick);
      } else {animatingRef.current=false;setAnimating(false);}
    };
    animRef.current=requestAnimationFrame(tick);
  },[view,preset2d,preset3d,params2d,params3d,speed,lw,glow,autoHue,trail,oscillate,loopMode,audioActive,doRender2D,doRender3D]);

  const applyPreset2d=useCallback((i)=>{
    if(animRef.current){cancelAnimationFrame(animRef.current);animatingRef.current=false;}
    setIdx2d(i);const p={...PRESETS_2D[i].params};setParams2d(p);setStats(null);
    if(PRESETS_2D[i].mode==="2d"){setCX(PRESETS_2D[i].x);setCY(PRESETS_2D[i].y);setCTMn(String(PRESETS_2D[i].tMin));setCTMx(String(PRESETS_2D[i].tMax));setCSteps(PRESETS_2D[i].steps);setCColor(PRESETS_2D[i].color);}
    setTimeout(doAnimate,30);
  },[doAnimate]);

  const applyPreset3d=useCallback((i)=>{
    if(animRef.current){cancelAnimationFrame(animRef.current);animatingRef.current=false;}
    setIdx3d(i);const p={...PRESETS_3D[i].params};setParams3d(p);
    setTimeout(doAnimate,30);
  },[doAnimate]);

  useEffect(()=>{doAnimate();},[]);
  useEffect(()=>{if(!animating){if(view==="3d")doRender3D(1,0);else doRender2D(1,0);}},[ lw,glow,autoHue,zoom,pan,mouse,trail,theme]);
  useEffect(()=>{renderGraph();},[renderGraph]);

  // ── MOUSE/WHEEL ──
  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const onWheel=(e)=>{e.preventDefault();const f=e.deltaY<0?1.12:0.89;const nz=Math.min(20,Math.max(0.05,zoomRef.current*f));zoomRef.current=nz;setZoom(nz);};
    canvas.addEventListener("wheel",onWheel,{passive:false});
    return()=>canvas.removeEventListener("wheel",onWheel);
  },[view,idx2d,idx3d]);

  const onMD=(e)=>{if(e.button!==0)return;dragging.current=true;dragStart.current={x:e.clientX,y:e.clientY};if(view==="2d"){panStart.current={...panRef.current};}else{rotDragStart.current={x:e.clientX,y:e.clientY};rotStart.current={x:rotX.current,y:rotY.current};}};
  const onMM=(e)=>{
    const rect=canvasRef.current?.getBoundingClientRect();
    if(rect)setMouse({x:e.clientX-rect.left,y:e.clientY-rect.top});
    if(!dragging.current)return;
    const dx=e.clientX-dragStart.current.x,dy=e.clientY-dragStart.current.y;
    if(view==="2d"){const np={x:panStart.current.x+dx,y:panStart.current.y+dy};panRef.current=np;setPan(np);}
    else{rotX.current=rotStart.current.x+dy*0.008;rotY.current=rotStart.current.y+dx*0.008;if(!animating){doRender3D(1,0);}}
  };
  const onMU=()=>{dragging.current=false;};
  const onML=()=>{dragging.current=false;setMouse(null);};

  const resetView=()=>{setZoom(1);setPan({x:0,y:0});zoomRef.current=1;panRef.current={x:0,y:0};rotX.current=0.4;rotY.current=-0.5;};

  // ── FILTERED PRESETS ──
  const cats2d=["All","Favorites",...new Set(PRESETS_2D.map(p=>p.category))];
  const cats3d=["All",...new Set(PRESETS_3D.map(p=>p.category))];
  const filtered2d=useMemo(()=>{
    let list=PRESETS_2D;
    if(cat2d==="Favorites")list=list.filter(p=>favs.includes(p.name));
    else if(cat2d!=="All")list=list.filter(p=>p.category===cat2d);
    if(search)list=list.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())||p.desc?.toLowerCase().includes(search.toLowerCase()));
    return list;
  },[cat2d,search,favs]);
  const filtered3d=useMemo(()=>{
    let list=PRESETS_3D;
    if(cat3d!=="All")list=list.filter(p=>p.category===cat3d);
    if(search)list=list.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()));
    return list;
  },[cat3d,search]);

  // ── REVIEWS ──
  const submitReview=()=>{
    if(!newReview.name.trim()||!newReview.text.trim())return;
    const r=[...reviews,{...newReview,date:new Date().toLocaleDateString(),id:Date.now()}];
    setReviews(r);LS.set("reviews",r);setNewReview({name:"",rating:5,text:""});setReviewSent(true);setTimeout(()=>setReviewSent(false),2000);
  };
  const deleteReview=(id)=>{const r=reviews.filter(rv=>rv.id!==id);setReviews(r);LS.set("reviews",r);};
  const adminLogin=()=>{if(adminPass===ADMIN_PASS){setAdminAuthed(true);setAdminError("");}else{setAdminError("Invalid password");}};

  // ── UI COMPONENTS ──
  const Slider=({label,value,min,max,step=0.1,onChange,color,fmt})=>(
    <div style={{marginBottom:10}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
        <span style={{fontSize:9,color:theme.sub,letterSpacing:1}}>{label}</span>
        <span style={{fontSize:9,color:color||theme.accent,fontFamily:"monospace"}}>{fmt?fmt(value):value}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))} style={{width:"100%",accentColor:color||theme.accent,height:3,cursor:"pointer"}} />
    </div>
  );
  const Toggle=({label,value,onChange,color})=>(
    <div onClick={onChange} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",cursor:"pointer",userSelect:"none"}}>
      <div style={{width:28,height:15,borderRadius:8,background:value?(color||theme.accent):"rgba(255,255,255,0.08)",position:"relative",transition:"background 0.2s",flexShrink:0,border:`1px solid ${value?(color||theme.accent):"rgba(255,255,255,0.1)"}`}}>
        <div style={{position:"absolute",top:2,left:value?14:2,width:9,height:9,borderRadius:"50%",background:value?"#fff":"rgba(255,255,255,0.3)",transition:"left 0.2s"}} />
      </div>
      <span style={{fontSize:9,color:value?(color||theme.accent):theme.sub,letterSpacing:1}}>{label}</span>
    </div>
  );
  const Btn=({children,onClick,style,disabled,color})=>(
    <button onClick={onClick} disabled={disabled} style={{padding:"6px 12px",background:"rgba(255,255,255,0.04)",border:`1px solid ${color||theme.border}`,borderRadius:5,color:color||theme.sub,cursor:disabled?"default":"pointer",fontSize:9,fontFamily:"'Courier New',monospace",letterSpacing:1,transition:"all 0.15s",...style}} children={children} />
  );
  const Modal=({title,onClose,children,width=500})=>(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.75)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:theme.bg2,border:`1px solid ${theme.border}`,borderRadius:12,padding:24,width,maxWidth:"90vw",maxHeight:"85vh",overflowY:"auto",color:theme.text,fontFamily:"'Courier New',monospace"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div style={{fontWeight:700,fontSize:14,color:theme.accent,letterSpacing:2}}>{title}</div>
          <button onClick={onClose} style={{background:"none",border:"none",color:theme.sub,cursor:"pointer",fontSize:16,padding:4}}><FiX /></button>
        </div>
        {children}
      </div>
    </div>
  );

  // ── LEFT NAV ──
  const navItems=[
    {id:"presets",icon:<FiGrid size={16}/>,label:"Presets"},
    {id:"formula",icon:<FiCode size={16}/>,label:"Formula"},
    {id:"themes",icon:<FiDroplet size={16}/>,label:"Themes"},
    {id:"audio",icon:<FiMic size={16}/>,label:"Audio"},
  ];

  return (
    <div style={{fontFamily:"'Courier New',monospace",background:theme.bg,height:"100vh",display:"flex",flexDirection:"column",color:theme.text,overflow:"hidden"}}>

      {/* ── TOP BAR ── */}
      <div style={{padding:"8px 16px",borderBottom:`1px solid ${theme.border}`,display:"flex",alignItems:"center",gap:10,background:theme.sidebar,flexShrink:0,zIndex:10}}>
        <div style={{fontSize:16,letterSpacing:7,fontWeight:700,color:theme.accent,textShadow:`0 0 20px ${theme.accent}66`}}>∿ MATHFORM</div>
        <div style={{width:1,height:14,background:theme.border}} />
        <div style={{fontSize:8,color:theme.sub,letterSpacing:2}}>v3</div>

        {/* 2D/3D toggle */}
        <div style={{display:"flex",borderRadius:6,overflow:"hidden",border:`1px solid ${theme.border}`,marginLeft:4}}>
          {["2d","3d"].map(v=>(
            <button key={v} onClick={()=>{setView(v);setTimeout(v==="3d"?()=>doRender3D(1,0):()=>doRender2D(1,0),30);}} style={{padding:"4px 12px",background:view===v?`${theme.accent}22`:"transparent",border:"none",color:view===v?theme.accent:theme.sub,cursor:"pointer",fontSize:9,fontFamily:"'Courier New',monospace",letterSpacing:1}}>
              {v.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{position:"relative",marginLeft:4}}>
          <FiSearch size={11} style={{position:"absolute",left:8,top:"50%",transform:"translateY(-50%)",color:theme.sub}} />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="search presets…" style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${theme.border}`,borderRadius:5,color:theme.text,fontFamily:"monospace",fontSize:9,padding:"4px 8px 4px 24px",outline:"none",width:150}} />
        </div>

        <div style={{flex:1}} />

        {/* Zoom */}
        <div style={{display:"flex",alignItems:"center",gap:4}}>
          <button onClick={()=>{const nz=Math.min(20,zoom*1.25);setZoom(nz);zoomRef.current=nz;}} style={tbBtnStyle(theme)}><FiZoomIn size={12}/></button>
          <span style={{fontSize:9,color:theme.sub,minWidth:34,textAlign:"center"}}>{(zoom*100).toFixed(0)}%</span>
          <button onClick={()=>{const nz=Math.max(0.05,zoom*0.8);setZoom(nz);zoomRef.current=nz;}} style={tbBtnStyle(theme)}><FiZoomOut size={12}/></button>
          <button onClick={resetView} style={tbBtnStyle(theme)} title="Reset view (R)"><FiRotateCcw size={12}/></button>
        </div>

        <div style={{width:1,height:14,background:theme.border}} />

        {/* Actions */}
        <button onClick={()=>setShowCalc(s=>!s)} style={tbBtnStyle(theme)} title="Calculator (C)"><FiTerminal size={12}/></button>
        <button onClick={()=>setShowGuide(s=>!s)} style={tbBtnStyle(theme)} title="Formula Guide (G)"><FiBook size={12}/></button>
        <button onClick={()=>setShowShortcuts(s=>!s)} style={tbBtnStyle(theme)} title="Shortcuts (/)"><FiKey size={12}/></button>
        <button onClick={()=>setShowReviews(true)} style={tbBtnStyle(theme)} title="Reviews"><FiMessageSquare size={12}/></button>
        <button onClick={()=>setShowAdmin(true)} style={tbBtnStyle(theme)} title="Admin"><FiShield size={12}/></button>
        <button onClick={()=>setFullscreen(f=>!f)} style={tbBtnStyle(theme)} title="Fullscreen (F)">{fullscreen?<FiMinimize2 size={12}/>:<FiMaximize2 size={12}/>}</button>

        <div style={{width:1,height:14,background:theme.border}} />

        {/* Export */}
        <button onClick={exportPNG} style={{...tbBtnStyle(theme),color:theme.accent}} title="Export PNG"><FiDownload size={12}/> <span style={{fontSize:8,marginLeft:2}}>PNG</span></button>
        <button onClick={exportSVG} style={{...tbBtnStyle(theme),color:theme.accent2}} title="Export SVG"><FiDownload size={12}/> <span style={{fontSize:8,marginLeft:2}}>SVG</span></button>
        <button onClick={toggleRecording} style={{...tbBtnStyle(theme),color:recording?"#ef4444":theme.sub}} title="Record WebM">{recording?<FiPause size={12}/>:<FiPlay size={12}/>} <span style={{fontSize:8,marginLeft:2}}>{recording?"STOP":"REC"}</span></button>
        <button onClick={shareURL} style={{...tbBtnStyle(theme),color:shareMsg?theme.accent:theme.sub}}><FiShare2 size={12}/> {shareMsg&&<span style={{fontSize:8,marginLeft:2}}>{shareMsg}</span>}</button>

        <div style={{width:1,height:14,background:theme.border}} />
        <button onClick={doAnimate} disabled={animating} style={{padding:"5px 14px",background:animating?`${theme.accent}0a`:`${theme.accent}18`,border:`1px solid ${animating?theme.border:theme.accent+"55"}`,borderRadius:5,color:animating?theme.sub:theme.accent,cursor:animating?"default":"pointer",fontSize:9,fontFamily:"'Courier New',monospace",letterSpacing:2}}>
          {animating?"DRAWING…":"▶ ANIMATE"}
        </button>
        <div style={{fontSize:9,color:theme.sub,marginLeft:2}}>by <span style={{color:theme.accent,textShadow:`0 0 10px ${theme.accent}88`}}>aureaeri</span> ♡</div>
      </div>

      <div style={{display:"flex",flex:1,minHeight:0}}>

        {/* ── LEFT NAV BAR ── */}
        <div style={{width:44,borderRight:`1px solid ${theme.border}`,display:"flex",flexDirection:"column",alignItems:"center",paddingTop:8,gap:4,background:theme.sidebar,flexShrink:0}}>
          {navItems.map(item=>(
            <button key={item.id} onClick={()=>setNavTab(t=>t===item.id?"":item.id)} title={item.label} style={{width:32,height:32,borderRadius:7,background:navTab===item.id?`${theme.accent}22`:"transparent",border:`1px solid ${navTab===item.id?theme.accent+"44":theme.border}`,color:navTab===item.id?theme.accent:theme.sub,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s"}}>
              {item.icon}
            </button>
          ))}
        </div>

        {/* ── LEFT PANEL ── */}
        {navTab&&(
          <div style={{width:248,borderRight:`1px solid ${theme.border}`,display:"flex",flexDirection:"column",overflowY:"auto",flexShrink:0,background:theme.sidebar}}>

            {/* PRESETS TAB */}
            {navTab==="presets"&&(
              <div style={{flex:1}}>
                <div style={{padding:"8px 10px 2px",display:"flex",flexWrap:"wrap",gap:3}}>
                  {(view==="2d"?cats2d:cats3d).map(c=>(
                    <button key={c} onClick={()=>view==="2d"?setCat2d(c):setCat3d(c)} style={{padding:"2px 7px",borderRadius:20,border:`1px solid ${(view==="2d"?cat2d:cat3d)===c?theme.accent:theme.border}`,background:(view==="2d"?cat2d:cat3d)===c?`${theme.accent}18`:"transparent",color:(view==="2d"?cat2d:cat3d)===c?theme.accent:theme.sub,cursor:"pointer",fontSize:7.5,fontFamily:"monospace"}}>
                      {c==="Favorites"?"★ "+c:c}
                    </button>
                  ))}
                </div>
                <div style={{fontSize:7.5,color:theme.sub+"77",padding:"0 10px 5px",letterSpacing:1}}>
                  {(view==="2d"?filtered2d:filtered3d).length} presets
                </div>
                {(view==="2d"?filtered2d:filtered3d).map((pr,fi)=>{
                  const i=view==="2d"?PRESETS_2D.indexOf(pr):PRESETS_3D.indexOf(pr);
                  const isActive=view==="2d"?idx2d===i:idx3d===i;
                  const isFav=favs.includes(pr.name);
                  return(
                    <div key={pr.name+i} onClick={()=>view==="2d"?applyPreset2d(i):applyPreset3d(i)} style={{padding:"7px 10px 7px 12px",cursor:"pointer",borderLeft:`2px solid ${isActive?pr.color:"transparent"}`,background:isActive?"rgba(255,255,255,0.035)":"transparent",transition:"all 0.12s",display:"flex",alignItems:"flex-start",gap:6}}>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:2}}>
                          <div style={{width:6,height:6,borderRadius:"50%",background:pr.color,boxShadow:`0 0 5px ${pr.color}`,flexShrink:0}} />
                          <span style={{fontWeight:600,fontSize:10.5,color:isActive?"#fff":theme.text+"99",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{pr.name}</span>
                          {pr.mode==="yeganeh"&&<span style={{fontSize:6.5,padding:"1px 4px",borderRadius:2,background:"rgba(34,197,94,0.1)",color:"#4ade80",border:"1px solid rgba(34,197,94,0.18)",flexShrink:0}}>YEG</span>}
                          {pr.category==="Attractor"&&<span style={{fontSize:6.5,padding:"1px 4px",borderRadius:2,background:"rgba(251,191,36,0.1)",color:"#fbbf24",border:"1px solid rgba(251,191,36,0.18)",flexShrink:0}}>CHAOS</span>}
                          {pr.category==="Knot"&&<span style={{fontSize:6.5,padding:"1px 4px",borderRadius:2,background:"rgba(167,139,250,0.1)",color:"#a78bfa",border:"1px solid rgba(167,139,250,0.18)",flexShrink:0}}>KNOT</span>}
                        </div>
                        <div style={{fontSize:8,color:theme.sub+"66",fontFamily:"monospace"}}>{pr.desc}</div>
                      </div>
                      <button onClick={e=>{e.stopPropagation();isFav?remFav(pr.name):addFav(pr.name);}} style={{background:"none",border:"none",cursor:"pointer",color:isFav?"#fbbf24":theme.sub+"44",fontSize:12,padding:2,flexShrink:0}}>★</button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* FORMULA TAB */}
            {navTab==="formula"&&(
              <div style={{flex:1,padding:12,display:"flex",flexDirection:"column",gap:10,overflowY:"auto"}}>
                {view==="2d"&&preset2d.mode==="yeganeh"?(
                  <div style={{padding:10,background:`${theme.accent}08`,border:`1px solid ${theme.accent}22`,borderRadius:8,fontSize:9.5,color:theme.text,lineHeight:1.7}}>
                    <div style={{fontWeight:700,marginBottom:4,color:theme.accent}}>YEGANEH METHOD</div>
                    Ellipse k centered at (R·cos(2πk/n), R·sin(2πk/n)) with semi-axes <code style={{color:theme.accent2}}>a × b</code>
                  </div>
                ):(
                  <>
                    <div>
                      <label style={{fontSize:8,color:theme.accent,letterSpacing:2,display:"block",marginBottom:3}}>x(t) =</label>
                      <textarea value={cX} onChange={e=>setCX(e.target.value)} rows={3} style={taStyle(theme,theme.accent)} />
                    </div>
                    <div>
                      <label style={{fontSize:8,color:theme.accent2,letterSpacing:2,display:"block",marginBottom:3}}>y(t) =</label>
                      <textarea value={cY} onChange={e=>setCY(e.target.value)} rows={3} style={taStyle(theme,theme.accent2)} />
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                      <div><label style={{fontSize:8,color:theme.sub,display:"block",marginBottom:2}}>t min</label><input value={cTMn} onChange={e=>setCTMn(e.target.value)} style={inStyle(theme)} /></div>
                      <div><label style={{fontSize:8,color:theme.sub,display:"block",marginBottom:2}}>t max</label><input value={cTMx} onChange={e=>setCTMx(e.target.value)} style={inStyle(theme)} /></div>
                    </div>
                    <div><label style={{fontSize:8,color:theme.sub,display:"block",marginBottom:2}}>Steps: {cSteps.toLocaleString()}</label><input type="range" min={500} max={30000} step={500} value={cSteps} onChange={e=>setCSteps(Number(e.target.value))} style={{width:"100%",accentColor:theme.accent}} /></div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                      <button onClick={()=>{const cp={mode:"2d",x:cX,y:cY,tMin:cTMn,tMax:cTMx,steps:cSteps};const c=canvasRef.current;const ctx=c.getContext("2d");drawBg(ctx,c.width,c.height,1,theme);drawGrid(ctx,c.width,c.height,zoomRef.current,panRef.current,theme);const pts=computePts2D(cp,params2d);drawCurve2D(ctx,c.width,c.height,pts,cColor,lw,glow,autoHue,0,zoomRef.current,panRef.current,null);}} style={{padding:"7px 0",background:"rgba(255,255,255,0.04)",border:`1px solid ${theme.border}`,borderRadius:5,color:theme.sub,cursor:"pointer",fontSize:8,fontFamily:"monospace"}}>RENDER</button>
                      <button onClick={()=>doAnimate()} style={{padding:"7px 0",background:`${theme.accent}12`,border:`1px solid ${theme.accent}44`,borderRadius:5,color:theme.accent,cursor:"pointer",fontSize:8,fontFamily:"monospace"}}>▶ ANIMATE</button>
                    </div>
                  </>
                )}
                {/* Params */}
                {Object.keys(view==="2d"?params2d:params3d).length>0&&(
                  <div style={{borderTop:`1px solid ${theme.border}`,paddingTop:10}}>
                    <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>PARAMETERS</div>
                    {Object.entries(view==="2d"?params2d:params3d).map(([k,v])=>(
                      <Slider key={k} label={k} value={v} min={k==="n"?3:k==="R"||k==="rho"?0.05:0.1} max={k==="n"?24:k==="R"?0.9:k==="rho"?35:10} step={k==="n"?1:0.01} color="#fbbf24"
                        fmt={x=>Number(x).toFixed(k==="n"?0:2)}
                        onChange={nv=>{
                          if(view==="2d"){const np={...params2d,[k]:nv};setParams2d(np);if(!animating)doRender2D(1,0);}
                          else{const np={...params3d,[k]:nv};setParams3d(np);if(!animating)doRender3D(1,0);}
                        }} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* THEMES TAB */}
            {navTab==="themes"&&(
              <div style={{flex:1,padding:12}}>
                <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:12}}>COLOR THEMES</div>
                {Object.entries(THEMES).map(([key,th])=>(
                  <div key={key} onClick={()=>setThemeName(key)} style={{padding:"10px 12px",borderRadius:8,border:`1px solid ${themeName===key?th.accent:theme.border}`,marginBottom:8,cursor:"pointer",background:themeName===key?`${th.accent}10`:theme.bg2,transition:"all 0.15s"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:12,height:12,borderRadius:"50%",background:th.accent,boxShadow:`0 0 6px ${th.accent}88`}} />
                      <span style={{fontSize:11,color:themeName===key?th.accent:theme.text,fontWeight:600}}>{th.name}</span>
                      {themeName===key&&<FiCheck size={11} style={{marginLeft:"auto",color:th.accent}} />}
                    </div>
                    <div style={{display:"flex",gap:4,marginTop:6}}>
                      {[th.bg,th.bg2,th.accent,th.accent2,th.sidebar].map((c,i)=><div key={i} style={{width:18,height:10,borderRadius:3,background:c,border:"1px solid rgba(255,255,255,0.08)"}} />)}
                    </div>
                  </div>
                ))}
                <div style={{borderTop:`1px solid ${theme.border}`,paddingTop:12,marginTop:4}}>
                  <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>GRADIENT EDITOR</div>
                  <div style={{fontSize:8,color:theme.sub,marginBottom:8,lineHeight:1.6}}>Add colors to create a custom gradient for curve coloring.</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
                    {gradient.map((c,i)=>(
                      <div key={i} style={{position:"relative"}}>
                        <div style={{width:24,height:24,borderRadius:5,background:c,border:`1px solid ${theme.border}`}} />
                        <button onClick={()=>setGradient(g=>g.filter((_,j)=>j!==i))} style={{position:"absolute",top:-4,right:-4,background:"#ef4444",border:"none",borderRadius:"50%",width:12,height:12,color:"#fff",cursor:"pointer",fontSize:8,display:"flex",alignItems:"center",justifyContent:"center",padding:0}}>×</button>
                      </div>
                    ))}
                    <label style={{width:24,height:24,borderRadius:5,border:`1px dashed ${theme.accent}66`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:theme.accent,fontSize:16}}>
                      +<input type="color" style={{display:"none"}} onChange={e=>setGradient(g=>[...g,e.target.value])} />
                    </label>
                  </div>
                  {gradient.length>0&&(
                    <div style={{height:12,borderRadius:6,background:`linear-gradient(to right,${gradient.join(",")})`,marginBottom:8,border:`1px solid ${theme.border}`}} />
                  )}
                  <button onClick={()=>setGradient([])} style={{fontSize:8,color:theme.sub,background:"none",border:`1px solid ${theme.border}`,borderRadius:4,padding:"3px 8px",cursor:"pointer",fontFamily:"monospace"}}>Clear gradient</button>
                </div>
              </div>
            )}

            {/* AUDIO TAB */}
            {navTab==="audio"&&(
              <div style={{flex:1,padding:12}}>
                <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:12}}>AUDIO REACTIVE</div>
                <div style={{padding:10,background:audioActive?`${theme.accent}10`:"rgba(255,255,255,0.03)",border:`1px solid ${audioActive?theme.accent:theme.border}`,borderRadius:8,marginBottom:12}}>
                  <div style={{fontSize:10,color:audioActive?theme.accent:theme.sub,marginBottom:6}}>{audioActive?"🎤 Listening…":"🎤 Microphone off"}</div>
                  <div style={{fontSize:8,color:theme.sub,lineHeight:1.7,marginBottom:8}}>Bass → parameter k/n<br/>Mid → line width<br/>Treble → glow intensity</div>
                  <button onClick={toggleAudio} style={{width:"100%",padding:"8px 0",background:audioActive?`${theme.accent}22`:"rgba(255,255,255,0.05)",border:`1px solid ${audioActive?theme.accent:theme.border}`,borderRadius:6,color:audioActive?theme.accent:theme.sub,cursor:"pointer",fontSize:9,fontFamily:"monospace",letterSpacing:1}}>
                    {audioActive?"STOP LISTENING":"START LISTENING"}
                  </button>
                </div>
                {audioActive&&<div style={{fontSize:9,color:theme.sub,lineHeight:1.8}}>
                  ▶ Press Animate to start the audio-reactive loop.<br/>
                  Loop mode will auto-enable for continuous reaction.
                </div>}
                <div style={{borderTop:`1px solid ${theme.border}`,paddingTop:12,marginTop:12}}>
                  <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>RECORDING</div>
                  <button onClick={toggleRecording} style={{width:"100%",padding:"8px 0",background:recording?"rgba(239,68,68,0.12)":"rgba(255,255,255,0.04)",border:`1px solid ${recording?"#ef4444":theme.border}`,borderRadius:6,color:recording?"#ef4444":theme.sub,cursor:"pointer",fontSize:9,fontFamily:"monospace",letterSpacing:1}}>
                    {recording?"⏹ STOP & SAVE WEBM":"⏺ RECORD WEBM"}
                  </button>
                  <div style={{fontSize:8,color:theme.sub+"66",marginTop:6,lineHeight:1.6}}>Records canvas to WebM video. Press Stop to download.</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── CANVAS ── */}
        <div style={{flex:1,position:"relative",overflow:"hidden",background:theme.bg}}>
          <canvas ref={canvasRef} width={1200} height={900}
            style={{display:"block",width:"100%",height:"100%",cursor:dragging.current?"grabbing":"crosshair"}}
            onMouseDown={onMD} onMouseMove={onMM} onMouseUp={onMU} onMouseLeave={onML} />

          {/* Canvas overlays */}
          <div style={{position:"absolute",top:12,left:14,pointerEvents:"none"}}>
            <div style={{fontSize:13,fontWeight:700,color:accent,textShadow:`0 0 14px ${accent}99`,letterSpacing:2}}>
              {view==="2d"?preset2d.name:preset3d.name}
            </div>
            <div style={{fontSize:7.5,color:theme.sub+"88",letterSpacing:1}}>
              {view==="2d"?preset2d.desc:preset3d.desc}
            </div>
          </div>
          <div style={{position:"absolute",top:12,right:12,display:"flex",gap:8,alignItems:"center"}}>
            {recording&&<div style={{display:"flex",alignItems:"center",gap:5,background:"rgba(239,68,68,0.15)",border:"1px solid rgba(239,68,68,0.4)",borderRadius:4,padding:"3px 8px"}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:"#ef4444",animation:"pulse 1s infinite"}} />
              <span style={{fontSize:8,color:"#ef4444",letterSpacing:1}}>REC</span>
            </div>}
            <div style={{fontSize:9,color:theme.sub+"66",background:`${theme.bg}99`,padding:"3px 8px",borderRadius:4,letterSpacing:1}}>
              {view==="3d"?"drag to rotate · scroll zoom":Math.round(zoom*100)+"%"}
            </div>
          </div>
          <div style={{position:"absolute",bottom:10,left:"50%",transform:"translateX(-50%)",fontSize:8,color:theme.sub+"44",letterSpacing:1,pointerEvents:"none"}}>
            {view==="2d"?"scroll to zoom · drag to pan · crosshair shows coords":"drag to rotate · scroll to zoom"}
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div style={{width:228,borderLeft:`1px solid ${theme.border}`,display:"flex",flexDirection:"column",flexShrink:0,background:theme.sidebar}}>
          <div style={{display:"flex",borderBottom:`1px solid ${theme.border}`,flexShrink:0}}>
            {["controls","graph","info"].map(p=>(
              <button key={p} onClick={()=>setRightPanel(p)} style={{flex:1,padding:"8px 0",background:rightPanel===p?`${theme.accent}0d`:"transparent",border:"none",color:rightPanel===p?theme.accent:theme.sub,cursor:"pointer",fontSize:8,letterSpacing:1,textTransform:"uppercase",borderBottom:rightPanel===p?`2px solid ${theme.accent}`:"2px solid transparent",fontFamily:"monospace"}}>
                {p}
              </button>
            ))}
          </div>

          {rightPanel==="controls"&&(
            <div style={{flex:1,overflowY:"auto",padding:13}}>
              <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:10}}>VISUAL</div>
              <Slider label="LINE WIDTH" value={lw} min={0.3} max={8} step={0.1} onChange={setLw} color={theme.accent} fmt={x=>x.toFixed(1)} />
              <Slider label="GLOW" value={glow} min={0} max={40} step={1} onChange={setGlow} color={theme.accent2} fmt={x=>Math.round(x)} />
              <Slider label="TRAIL FADE" value={trail} min={0.02} max={1} step={0.01} onChange={setTrail} color="#fb923c" fmt={x=>x>=1?"OFF":x.toFixed(2)} />
              <div style={{borderTop:`1px solid ${theme.border}`,margin:"10px 0"}} />
              <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:10}}>ANIMATION</div>
              <Slider label="SPEED" value={speed} min={0.1} max={5} step={0.1} onChange={setSpeed} color="#4ade80" fmt={x=>x.toFixed(1)+"x"} />
              <Toggle label="AUTO HUE ROTATE" value={autoHue} onChange={()=>setAutoHue(h=>!h)} color="#f472b6" />
              <Toggle label="LOOP MODE" value={loopMode} onChange={()=>setLoopMode(l=>!l)} color={theme.accent} />
              <Toggle label="OSCILLATE PARAMS" value={oscillate} onChange={()=>setOscillate(o=>!o)} color="#fbbf24" />
              <div style={{borderTop:`1px solid ${theme.border}`,margin:"10px 0"}} />
              <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>VIEW</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5,marginBottom:5}}>
                <button onClick={()=>{const nz=Math.min(20,zoom*1.5);setZoom(nz);zoomRef.current=nz;}} style={rpBtnStyle(theme)}>+ ZOOM</button>
                <button onClick={()=>{const nz=Math.max(0.05,zoom*0.67);setZoom(nz);zoomRef.current=nz;}} style={rpBtnStyle(theme)}>− ZOOM</button>
              </div>
              <button onClick={resetView} style={{...rpBtnStyle(theme),width:"100%",marginBottom:5}}>↺ RESET VIEW</button>
              <button onClick={exportPNG} style={{...rpBtnStyle(theme),width:"100%",marginBottom:5,color:theme.accent,border:`1px solid ${theme.accent}33`}}>⬇ EXPORT PNG</button>
              <button onClick={exportSVG} style={{...rpBtnStyle(theme),width:"100%",color:theme.accent2,border:`1px solid ${theme.accent2}33`}}>⬇ EXPORT SVG</button>
            </div>
          )}

          {rightPanel==="graph"&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",padding:12}}>
              <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>COMPONENT GRAPHS</div>
              <canvas ref={graphRef} width={200} height={230} style={{borderRadius:7,border:`1px solid ${theme.border}`,width:"100%"}} />
              <div style={{marginTop:8,display:"flex",gap:10}}>
                <div style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:14,height:2,background:theme.accent}} /><span style={{fontSize:8,color:theme.sub}}>x(t)</span></div>
                <div style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:14,height:2,background:theme.accent2}} /><span style={{fontSize:8,color:theme.sub}}>y(t)</span></div>
              </div>
              {(view!=="2d"||preset2d.mode!=="2d")&&<div style={{marginTop:8,fontSize:8,color:theme.sub+"55",lineHeight:1.7}}>Graphs available for 2D parametric curves.</div>}
              <button onClick={renderGraph} style={{...rpBtnStyle(theme),marginTop:10,color:theme.accent2,border:`1px solid ${theme.accent2}33`}}>↺ REFRESH</button>
            </div>
          )}

          {rightPanel==="info"&&(
            <div style={{flex:1,overflowY:"auto",padding:13}}>
              <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>CURVE STATS</div>
              {stats?(
                <div style={{display:"flex",flexDirection:"column",gap:4}}>
                  {[["POINTS",stats.points.toLocaleString()],["X RANGE",stats.xRange],["Y RANGE",stats.yRange],["X MIN",stats.xMin],["X MAX",stats.xMax],["Y MIN",stats.yMin],["Y MAX",stats.yMax]].map(([k,v])=>(
                    <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:`1px solid ${theme.border}`}}>
                      <span style={{fontSize:8,color:theme.sub+"77",letterSpacing:1}}>{k}</span>
                      <span style={{fontSize:8,color:theme.text,fontFamily:"monospace"}}>{v}</span>
                    </div>
                  ))}
                </div>
              ):<div style={{fontSize:8,color:theme.sub+"55",lineHeight:1.8}}>Render a 2D curve to see stats.</div>}

              <div style={{borderTop:`1px solid ${theme.border}`,marginTop:12,paddingTop:12}}>
                <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>SHORTCUTS</div>
                {[["space","Animate"],["f","Fullscreen"],["r","Reset view"],["g","Formula guide"],["c","Calculator"],["?","Shortcuts"],["+ / −","Zoom"],["Esc","Close modal"]].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"3px 0",alignItems:"center"}}>
                    <span style={{fontSize:7.5,color:theme.sub,fontFamily:"monospace",background:"rgba(255,255,255,0.06)",padding:"1px 5px",borderRadius:3}}>{k}</span>
                    <span style={{fontSize:7.5,color:theme.sub+"88"}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── MODALS ── */}
      {showShortcuts&&(
        <Modal title="⌨ KEYBOARD SHORTCUTS" onClose={()=>setShowShortcuts(false)} width={420}>
          <div style={{display:"flex",flexDirection:"column",gap:4}}>
            {[["space","Animate / play"],["f","Toggle fullscreen"],["r","Reset view"],["g","Open formula guide"],["c","Open calculator"],["? or /","Show this panel"],["+ / =","Zoom in"],["−","Zoom out"],["Escape","Close any modal"],["scroll","Zoom canvas"],["drag","Pan (2D) / Rotate (3D)"]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${theme.border}`,alignItems:"center"}}>
                <code style={{fontSize:10,background:"rgba(255,255,255,0.07)",padding:"2px 8px",borderRadius:4,color:theme.accent}}>{k}</code>
                <span style={{fontSize:10,color:theme.sub}}>{v}</span>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {showCalc&&(
        <Modal title="🧮 CALCULATOR" onClose={()=>setShowCalc(false)} width={400}>
          <div style={{marginBottom:8,fontSize:9,color:theme.sub}}>Supports: sin, cos, tan, sqrt, pow, log, abs, floor, ceil, round, pi, e</div>
          <div style={{display:"flex",gap:8,marginBottom:12}}>
            <input value={calcExpr} onChange={e=>setCalcExpr(e.target.value)} onKeyDown={e=>e.key==="Enter"&&calcSubmit()} placeholder="e.g. sin(pi/4) * sqrt(2)" style={{flex:1,...inStyle(theme)}} />
            <button onClick={calcSubmit} style={{padding:"5px 14px",background:`${theme.accent}18`,border:`1px solid ${theme.accent}44`,borderRadius:5,color:theme.accent,cursor:"pointer",fontSize:10,fontFamily:"monospace"}}>=</button>
          </div>
          {calcResult&&(
            <div style={{padding:"10px 14px",background:"rgba(255,255,255,0.04)",borderRadius:8,border:`1px solid ${theme.border}`,marginBottom:12}}>
              <div style={{fontSize:9,color:theme.sub,marginBottom:3}}>RESULT</div>
              <div style={{fontSize:18,color:theme.accent,fontFamily:"monospace",fontWeight:700}}>{calcResult}</div>
            </div>
          )}
          {calcHistory.length>0&&(
            <div>
              <div style={{fontSize:8,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>HISTORY</div>
              {calcHistory.map((h,i)=>(
                <div key={i} onClick={()=>{setCalcExpr(h.expr);setCalcResult(h.result);}} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${theme.border}`,cursor:"pointer",alignItems:"center"}}>
                  <span style={{fontSize:9,color:theme.sub,fontFamily:"monospace"}}>{h.expr}</span>
                  <span style={{fontSize:9,color:theme.accent,fontFamily:"monospace"}}>{h.result}</span>
                </div>
              ))}
            </div>
          )}
        </Modal>
      )}

      {showGuide&&(
        <Modal title="📐 FORMULA GUIDE" onClose={()=>setShowGuide(false)} width={620}>
          {FORMULA_GUIDE.map(section=>(
            <div key={section.category} style={{marginBottom:20}}>
              <div style={{fontSize:10,color:theme.accent,letterSpacing:2,fontWeight:700,marginBottom:10,paddingBottom:5,borderBottom:`1px solid ${theme.border}`}}>{section.category}</div>
              {section.items.map(item=>(
                <div key={item.name} style={{marginBottom:12,padding:"10px 12px",background:"rgba(255,255,255,0.03)",borderRadius:8,border:`1px solid ${theme.border}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <span style={{fontSize:11,fontWeight:700,color:theme.text}}>{item.name}</span>
                  </div>
                  <code style={{fontSize:10,color:theme.accent,display:"block",marginBottom:3}}>{item.formula}</code>
                  <code style={{fontSize:9,color:theme.accent2,display:"block",marginBottom:4}}>{item.parametric}</code>
                  <div style={{fontSize:9,color:theme.sub,fontStyle:"italic"}}>{item.desc}</div>
                </div>
              ))}
            </div>
          ))}
        </Modal>
      )}

      {showReviews&&(
        <Modal title="⭐ REVIEWS" onClose={()=>setShowReviews(false)} width={500}>
          <div style={{marginBottom:20}}>
            <div style={{fontSize:9,color:theme.sub+"77",letterSpacing:2,marginBottom:10}}>LEAVE A REVIEW</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:8,marginBottom:8}}>
              <input value={newReview.name} onChange={e=>setNewReview(r=>({...r,name:e.target.value}))} placeholder="Your name" style={inStyle(theme)} />
              <select value={newReview.rating} onChange={e=>setNewReview(r=>({...r,rating:Number(e.target.value)}))} style={{...inStyle(theme),width:80}}>
                {[5,4,3,2,1].map(n=><option key={n} value={n}>{n} ★</option>)}
              </select>
            </div>
            <textarea value={newReview.text} onChange={e=>setNewReview(r=>({...r,text:e.target.value}))} placeholder="What do you think?" rows={3} style={{...taStyle(theme,theme.accent),width:"100%",marginBottom:8}} />
            <button onClick={submitReview} style={{padding:"8px 16px",background:`${theme.accent}18`,border:`1px solid ${theme.accent}44`,borderRadius:6,color:theme.accent,cursor:"pointer",fontSize:10,fontFamily:"monospace"}}>
              {reviewSent?"✓ SENT!":"SUBMIT REVIEW"}
            </button>
          </div>
          <div style={{borderTop:`1px solid ${theme.border}`,paddingTop:16}}>
            <div style={{fontSize:9,color:theme.sub+"77",letterSpacing:2,marginBottom:10}}>ALL REVIEWS ({reviews.length})</div>
            {reviews.length===0&&<div style={{fontSize:9,color:theme.sub+"55",fontStyle:"italic"}}>No reviews yet. Be the first!</div>}
            {reviews.map(r=>(
              <div key={r.id} style={{padding:"10px 12px",background:"rgba(255,255,255,0.03)",borderRadius:8,border:`1px solid ${theme.border}`,marginBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:10,fontWeight:700,color:theme.text}}>{r.name}</span>
                  <span style={{fontSize:10,color:"#fbbf24"}}>{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span>
                </div>
                <div style={{fontSize:9,color:theme.sub,marginBottom:4}}>{r.text}</div>
                <div style={{fontSize:8,color:theme.sub+"55"}}>{r.date}</div>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {showAdmin&&(
        <Modal title="🛡 ADMIN PANEL" onClose={()=>{setShowAdmin(false);setAdminAuthed(false);setAdminPass("");}} width={520}>
          {!adminAuthed?(
            <div>
              <div style={{fontSize:9,color:theme.sub,marginBottom:12}}>Enter admin password to access the panel.</div>
              <div style={{display:"flex",gap:8}}>
                <input type="password" value={adminPass} onChange={e=>setAdminPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&adminLogin()} placeholder="Password" style={{flex:1,...inStyle(theme)}} />
                <button onClick={adminLogin} style={{padding:"5px 16px",background:`${theme.accent}18`,border:`1px solid ${theme.accent}44`,borderRadius:5,color:theme.accent,cursor:"pointer",fontSize:10,fontFamily:"monospace"}}>LOGIN</button>
              </div>
              {adminError&&<div style={{fontSize:9,color:"#ef4444",marginTop:8,display:"flex",alignItems:"center",gap:4}}><FiAlertCircle size={11}/> {adminError}</div>}
            </div>
          ):(
            <div>
              <div style={{padding:"8px 12px",background:`${theme.accent}10`,border:`1px solid ${theme.accent}33`,borderRadius:6,marginBottom:16,fontSize:9,color:theme.accent}}>
                ✓ Authenticated as admin
              </div>
              {/* Stats */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16}}>
                {[["Total Reviews",reviews.length],["Avg Rating",(reviews.reduce((a,r)=>a+r.rating,0)/Math.max(reviews.length,1)).toFixed(1)+"★"],["Favorites",favs.length]].map(([k,v])=>(
                  <div key={k} style={{padding:"10px",background:"rgba(255,255,255,0.04)",borderRadius:8,border:`1px solid ${theme.border}`,textAlign:"center"}}>
                    <div style={{fontSize:18,fontWeight:700,color:theme.accent,fontFamily:"monospace"}}>{v}</div>
                    <div style={{fontSize:8,color:theme.sub,marginTop:2}}>{k}</div>
                  </div>
                ))}
              </div>
              {/* Manage reviews */}
              <div style={{fontSize:9,color:theme.sub+"77",letterSpacing:2,marginBottom:8}}>MANAGE REVIEWS</div>
              {reviews.length===0&&<div style={{fontSize:9,color:theme.sub+"55"}}>No reviews.</div>}
              {reviews.map(r=>(
                <div key={r.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 10px",background:"rgba(255,255,255,0.03)",borderRadius:6,border:`1px solid ${theme.border}`,marginBottom:6}}>
                  <div>
                    <span style={{fontSize:10,color:theme.text,fontWeight:700}}>{r.name}</span>
                    <span style={{fontSize:9,color:"#fbbf24",marginLeft:8}}>{"★".repeat(r.rating)}</span>
                    <div style={{fontSize:8,color:theme.sub}}>{r.text.slice(0,60)}{r.text.length>60?"…":""}</div>
                  </div>
                  <button onClick={()=>deleteReview(r.id)} style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.3)",borderRadius:5,color:"#ef4444",cursor:"pointer",padding:"4px 8px",fontSize:9,fontFamily:"monospace",flexShrink:0}}>
                    <FiTrash2 size={11}/>
                  </button>
                </div>
              ))}
              <div style={{borderTop:`1px solid ${theme.border}`,paddingTop:12,marginTop:8}}>
                <button onClick={()=>{if(confirm("Clear ALL reviews?")){{const r=[];setReviews(r);LS.set("reviews",r);}}}} style={{fontSize:9,color:"#ef4444",background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.25)",borderRadius:5,padding:"5px 12px",cursor:"pointer",fontFamily:"monospace"}}>Clear all reviews</button>
              </div>
            </div>
          )}
        </Modal>
      )}

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        input[type=range]::-webkit-slider-thumb { cursor:pointer; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.1); border-radius:10px; }
      `}</style>
    </div>
  );
}

// ── Style helpers ──────────────────────────────────────────────────────────────
const tbBtnStyle=(theme)=>({padding:"5px 8px",background:"rgba(255,255,255,0.04)",border:`1px solid ${theme.border}`,borderRadius:5,color:theme.sub,cursor:"pointer",fontSize:11,display:"flex",alignItems:"center",gap:3,fontFamily:"'Courier New',monospace"});
const rpBtnStyle=(theme)=>({padding:"7px 0",background:"rgba(255,255,255,0.04)",border:`1px solid ${theme.border}`,borderRadius:5,color:theme.sub,cursor:"pointer",fontSize:8,fontFamily:"monospace",letterSpacing:1});
const taStyle=(theme,col)=>({width:"100%",background:"rgba(255,255,255,0.03)",border:`1px solid ${col}33`,borderRadius:5,color:theme.text,fontFamily:"monospace",fontSize:10,padding:"6px 8px",resize:"vertical",outline:"none",boxSizing:"border-box",lineHeight:1.5});
const inStyle=(theme)=>({width:"100%",background:"rgba(255,255,255,0.03)",border:`1px solid ${theme.border}`,borderRadius:5,color:theme.text,fontFamily:"monospace",fontSize:10,padding:"5px 8px",outline:"none",boxSizing:"border-box"});
