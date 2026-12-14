// Genera en.html a partir de index.html (mismo HTML; los textos salen de js/datos.js según <html lang>).
// Uso: node herramientas/en.mjs
import { readFileSync, writeFileSync } from 'node:fs';
let s = readFileSync('index.html', 'utf8');
const cambios = [
  ['<html lang="es">', '<html lang="en">'],
  ['<title>David Santiago — Desarrollador · IA aplicada y datos · Granada</title>', '<title>David Santiago — Developer · Applied AI &amp; Data · Granada</title>'],
  ['content="David Santiago Bermúdez, desarrollador de IA aplicada y datos en Granada. Apps con IA que se puede comprobar, modelos de machine learning en producción (FastAPI, Docker, MLflow) y experiencia en empresa."',
   'content="David Santiago Bermúdez, applied AI and data developer in Granada, Spain. Apps with verifiable AI, machine learning models in production (FastAPI, Docker, MLflow) and hands-on company experience."'],
  ['<link rel="canonical" href="https://portfoliodsb.vercel.app/"/>', '<link rel="canonical" href="https://portfoliodsb.vercel.app/en.html"/>'],
  ['content="es_ES"', 'content="en_GB"'],
  ['<meta property="og:url" content="https://portfoliodsb.vercel.app/"/>', '<meta property="og:url" content="https://portfoliodsb.vercel.app/en.html"/>'],
  ['content="David Santiago — Desarrollador · IA aplicada y datos · Granada"', 'content="David Santiago — Developer · Applied AI &amp; Data · Granada"'],
  ['content="Apps con IA que se puede comprobar, modelos de machine learning en producción y experiencia en empresa."', 'content="Apps with verifiable AI, machine learning models in production and hands-on company experience."'],
  ['og.png"', 'og-en.png"'],
  ['Saltar al contenido', 'Skip to content'],
  ['<p>Desarrollador de IA aplicada y datos en Granada. Proyectos: Eat-em, Run-In-Out, Precios-ML y aforo-ml.</p>', '<p>Applied AI and data developer in Granada, Spain. Projects: Eat-em, Run-In-Out, Precios-ML and aforo-ml.</p>'],
];
for (const [a, b] of cambios) { if (!s.includes(a)) throw new Error('No encuentro: ' + a.slice(0, 60)); s = s.split(a).join(b); }
writeFileSync('en.html', s);
console.log('en.html generado');
