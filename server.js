import express from "express";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(".")); // serve seus arquivos estáticos

// ===== Instituições (Hemope + Hemorio)
const institutions = [
  { id: 'hemope',      name: 'Hemope Recife',  city: 'Recife - PE',  lat: -8.0520, lng: -34.8970 },
  { id: 'hemope-caru', name: 'Hemope Caruaru', city: 'Caruaru - PE', lat: -8.2845, lng: -35.9720 },
  { id: 'hemorio',     name: 'Hemorio',        city: 'Rio de Janeiro - RJ', lat: -22.9120, lng: -43.2000 }
];

let challenge = { title: "Missão 5 mil vidas — desafio do mês.", progress: 1200, goal: 5000 };

app.get("/api/institutions", (req,res)=> res.json(institutions));
app.get("/api/challenge", (req,res)=> res.json(challenge));
app.post("/api/challenge/tick", (req,res)=>{
  const delta = Number(req.body?.delta||50);
  challenge.progress = Math.max(0, Math.min(challenge.goal, challenge.progress + delta));
  res.json(challenge);
});

app.post("/api/donations", (req,res)=>{
  const code = "D"+Math.random().toString(36).slice(2,8).toUpperCase();
  res.json({ ok:true, code });
});

// Lily: respostas acolhedoras
app.post('/api/lily-chat', (req,res)=>{
  const text = String(req.body?.message||'').trim().toLowerCase();
  const sad=/(trist|mal|sofr|angústi|angusti|chorar|chorei|desanim|deprim|ansios|ansiedade|medo|nervos|cansad)/;
  const where=/(onde doar|hemocentro|endere|local|mapa|perto)/;
  const when=/(quando|prazo|intervalo|tempo|frequ|frequencia)/;
  const blood=/(tipo sangu|o-|o\+|a-|a\+|b-|b\+|ab-|ab\+)/;
  const invite=/(convida|link|referral|compartilh|indica|convite)/;
  let reply;

  if(sad.test(text)){
    reply = "Sinto muito que você esteja passando por isso. 🌷 Respira comigo: inspira 4s, segura 4s, solta 6s. Posso te mostrar onde doar ou só ficar aqui conversando um pouquinho. Você não está só. 💌";
  } else if(where.test(text)){
    reply = "Pra encontrar um local pra doar, abre a página Doação ou Instituições — lá tem um mapa com Hemope e parceiros. Quer que eu te leve até lá?";
  } else if(when.test(text)){
    reply = "Intervalos seguros: Mulheres a cada 90 dias (até 3/ano). Homens a cada 60 dias (até 4/ano). Posso te lembrar do próximo. ⏰";
  } else if(blood.test(text)){
    reply = "Compatibilidade: O- doa para todos; AB+ recebe de todos. Quer que eu detalhe conforme o seu tipo?";
  } else if(invite.test(text)){
    reply = "Você gera seu link em Campanhas → Doe e Convida. Cada cadastro pelo seu link rende pontos e medalhas. Abro pra você?";
  } else {
    reply = "Oi! 💖 Eu sou a Lily. Posso ajudar com prazos, locais, compatibilidade, lembretes e convites — ou só conversar. O que você quer fazer agora?";
  }

  res.json({ reply });
});

const PORT = process.env.PORT || 5500;
app.listen(PORT, ()=> console.log("BloodMatch server on http://localhost:"+PORT));
