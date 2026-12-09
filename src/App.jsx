import React, { useState, useEffect, useRef } from 'react';
import {
  Users,
  DollarSign,
  Dumbbell,
  Activity,
  TrendingUp,
  Search,
  Plus,
  MessageCircle,
  CheckCircle2,
  Clock,
  FileText,
  Play,
  Sliders,
  Award,
  Calendar,
  QrCode,
  ArrowUpRight,
  Smartphone,
  ShieldCheck,
  X,
  Download,
  ExternalLink,
  Copy,
  Check,
  Edit3,
  Trash2,
  Upload,
  Camera,
  CopyPlus,
  RefreshCw,
  LogOut,
  Lock,
  UserCheck,
  Bluetooth,
  Scale,
  ChevronLeft,
  ChevronRight,
  MapPin
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

const defaultTrainerConfig = {
  brandName: 'HAF Performance & Consultoria',
  trainerName: 'Prof. Derlam Henrique',
  cref: 'CREF 012345-G/MG',
  instagram: '@haf.consultoria',
  city: 'Viçosa - MG',
  pixKey: '000.111.222-33',
  logoUrl: '',
  billingTemplate:
    'Olá, {primeiroNome}! Tudo bem? Passando para lembrar da sua mensalidade da *{marca}* ({plano}) no valor de *R$ {valor}*, com vencimento em *{vencimento}*. Chave Pix: `{pix}`.',
  congratsTemplate:
    'Parabéns, {primeiroNome}! Excelente evolução na sua avaliação da *{marca}*: saímos de *{bfAnterior}%* para *{bfAtual}% de gordura* ({conquista}) e massa magra atual de *{massaMagra} kg*. Seguimos firmes!',
  assessmentSummaryTemplate:
    'Olá, {primeiroNome}! Segue o resumo da sua *Avaliação Física ({marca})*:\n• Peso: *{peso} kg*\n• Gordura Corporal: *{bfAtual}%*\n• Massa Magra: *{massaMagra} kg*\n• Massa Gorda: *{massaGorda} kg*\n• Cintura: *{cintura} cm* (RCQ: {rcq})\nSeu Laudo PDF completo já está pronto!'
};

const initialStudents = [
  {
    id: '1',
    name: 'Carlos Eduardo Santos',
    phone: '5531998765432',
    plan: 'Consultoria Trimestral PRO',
    monthlyFee: 320,
    dueDate: '2026-12-16',
    weight: 84.5,
    height: 178,
    bodyFat: 18.4,
    goal: 'Hipertrofia & Definição Abdominal',
    avatar: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&q=80',
    workoutPlan: 'Periodização A/B/C - Hipertrofia',
    lastAccess: 'Hoje, 08:15'
  },
  {
    id: '2',
    name: 'Mariana Oliveira Lima',
    phone: '5531997654321',
    plan: 'Consultoria Mensal VIP',
    monthlyFee: 280,
    dueDate: '2026-12-21',
    weight: 62.0,
    height: 165,
    bodyFat: 21.5,
    goal: 'Recomposição Corporal & Glúteos',
    avatar: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&q=80',
    workoutPlan: 'Divisão Inferior/Superior 4x',
    lastAccess: 'Ontem, 19:40'
  },
  {
    id: '3',
    name: 'Rafael Mendes Costa',
    phone: '5531996543210',
    plan: 'Consultoria Semestral',
    monthlyFee: 260,
    dueDate: '2026-12-28',
    weight: 91.2,
    height: 182,
    bodyFat: 15.2,
    goal: 'Força Pura & Performance',
    avatar: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&q=80',
    workoutPlan: 'Upper / Lower Força',
    lastAccess: 'Hoje, 06:50'
  }
];

const initialAppointments = [
  {
    id: 'ag-1',
    studentId: '1',
    date: '2026-12-03',
    time: '08:30',
    type: 'Avaliação Física Presencial',
    location: 'Studio HAF / Academia Central',
    notes: 'Levar roupa leve para dobra cutânea e registro fotográfico 4 ângulos.',
    status: 'Confirmado'
  },
  {
    id: 'ag-2',
    studentId: '2',
    date: '2026-12-03',
    time: '10:00',
    type: 'Treino Presencial (Personal)',
    location: 'Academia Central',
    notes: 'Ajuste de execução no Agachamento Búlgaro e Elevação Pélvica.',
    status: 'Confirmado'
  },
  {
    id: 'ag-3',
    studentId: '3',
    date: '2026-12-05',
    time: '18:00',
    type: 'Check-in & Ajuste de Periodização',
    location: 'Online (Videochamada)',
    notes: 'Revisão de cargas e transição para novo mesociclo.',
    status: 'Pendente'
  }
];

const initialExerciseLibrary = [
  { id: 'ex1', name: 'Supino Reto com Barra', muscle: 'Peitoral', duration: '18s', videoUrl: 'https://www.youtube.com/shorts/rT7DgCr-3pg', tip: 'Escápulas aduzidas, pés firmes no chão e barra tocando a linha mamilar.' },
  { id: 'ex2', name: 'Supino Inclinado com Halteres', muscle: 'Peitoral', duration: '20s', videoUrl: 'https://www.youtube.com/shorts/8iPEnn-ltC8', tip: 'Banco a 30°-45°, cotovelos levemente fechados a 45° do tronco.' },
  { id: 'ex3', name: 'Puxada Frontal Aberta (Pulley)', muscle: 'Costas', duration: '19s', videoUrl: 'https://www.youtube.com/shorts/CAwf7n6Luuc', tip: 'Inicie deprimindo os ombros e puxe a barra até a parte superior do peito.' },
  { id: 'ex4', name: 'Remada Curvada com Barra', muscle: 'Costas', duration: '21s', videoUrl: 'https://www.youtube.com/shorts/FWJR5Ve8bnQ', tip: 'Coluna neutra, tronco inclinado a 45° e puxe a barra em direção ao umbigo.' },
  { id: 'ex5', name: 'Agachamento Livre com Barra', muscle: 'Quadríceps', duration: '22s', videoUrl: 'https://www.youtube.com/shorts/ultWZbUMPL8', tip: 'Joelhos alinhados à ponta dos pés, bracing abdominal ativo e quebra da paralela.' },
  { id: 'ex6', name: 'Elevação Pélvica com Barra', muscle: 'Glúteos', duration: '20s', videoUrl: 'https://www.youtube.com/shorts/SEdqd1n0cvg', tip: 'Queixo no peito, tíbias verticais no topo e contração máxima de 2 segundos.' },
  { id: 'ex7', name: 'Elevação Lateral com Halteres', muscle: 'Ombros', duration: '16s', videoUrl: 'https://www.youtube.com/shorts/3VcKaXpzqRo', tip: 'Eleve no plano escapular até a linha dos ombros sem balançar o tronco.' },
  { id: 'ex8', name: 'Rosca Direta com Barra W', muscle: 'Bíceps', duration: '17s', videoUrl: 'https://www.youtube.com/shorts/kwG2ipFRgfo', tip: 'Cotovelos fixos ao lado do corpo, sem jogar os ombros para frente.' },
  { id: 'ex9', name: 'Tríceps Pulley com Corda', muscle: 'Tríceps', duration: '16s', videoUrl: 'https://www.youtube.com/shorts/vB5OHsJ3EME', tip: 'Abra a corda no final da extensão mantendo os cotovelos travados ao lado.' }
];

const initialWorkouts = {
  '1': [
    {
      id: 'w-a',
      title: 'Treino A — Peitoral, Ombros & Tríceps',
      focus: 'Empurrar / Hipertrofia Miofibrilar',
      exercises: [
        { id: 'we1', exerciseId: 'ex1', name: 'Supino Reto com Barra', sets: '4', reps: '8-10', load: '70 kg', rest: '90s', method: 'Pirâmide Crescente', videoUrl: 'https://www.youtube.com/shorts/rT7DgCr-3pg' },
        { id: 'we2', exerciseId: 'ex2', name: 'Supino Inclinado com Halteres', sets: '3', reps: '10-12', load: '26 kg', rest: '75s', method: 'Cadência 3-0-1', videoUrl: 'https://www.youtube.com/shorts/8iPEnn-ltC8' },
        { id: 'we3', exerciseId: 'ex7', name: 'Elevação Lateral com Halteres', sets: '4', reps: '12-15', load: '12 kg', rest: '60s', method: 'Drop-set última série', videoUrl: 'https://www.youtube.com/shorts/3VcKaXpzqRo' },
        { id: 'we4', exerciseId: 'ex9', name: 'Tríceps Pulley com Corda', sets: '3', reps: '12-15', load: '35 kg', rest: '60s', method: 'Pico de contração 1s', videoUrl: 'https://www.youtube.com/shorts/vB5OHsJ3EME' }
      ]
    },
    {
      id: 'w-b',
      title: 'Treino B — Costas & Bíceps',
      focus: 'Puxar / Densidade Dorsal',
      exercises: [
        { id: 'we5', exerciseId: 'ex3', name: 'Puxada Frontal Aberta (Pulley)', sets: '4', reps: '10-12', load: '60 kg', rest: '75s', method: 'Convencional', videoUrl: 'https://www.youtube.com/shorts/CAwf7n6Luuc' },
        { id: 'we6', exerciseId: 'ex4', name: 'Remada Curvada com Barra', sets: '4', reps: '8-10', load: '55 kg', rest: '90s', method: 'Rest-Pause', videoUrl: 'https://www.youtube.com/shorts/FWJR5Ve8bnQ' },
        { id: 'we7', exerciseId: 'ex8', name: 'Rosca Direta com Barra W', sets: '3', reps: '10-12', load: '28 kg', rest: '60s', method: 'Cadência 3-1-1', videoUrl: 'https://www.youtube.com/shorts/kwG2ipFRgfo' }
      ]
    }
  ],
  '2': [
    {
      id: 'w-2a',
      title: 'Treino A — Inferiores Completo (Foco Glúteos)',
      focus: 'Membros Inferiores',
      exercises: [
        { id: 'we21', exerciseId: 'ex6', name: 'Elevação Pélvica com Barra', sets: '4', reps: '10-12', load: '80 kg', rest: '90s', method: 'Isometria 2s no topo', videoUrl: 'https://www.youtube.com/shorts/SEdqd1n0cvg' },
        { id: 'we22', exerciseId: 'ex5', name: 'Agachamento Livre com Barra', sets: '3', reps: '10', load: '50 kg', rest: '75s', method: 'Cadência 3-0-1', videoUrl: 'https://www.youtube.com/shorts/ultWZbUMPL8' }
      ]
    }
  ]
};

const initialLedger = [
  { id: 'tx1', date: '01/12/2026', student: 'Carlos Eduardo Santos', desc: 'Consultoria Trimestral PRO', amount: 320, status: 'Pago' },
  { id: 'tx2', date: '01/12/2026', student: 'Rafael Mendes Costa', desc: 'Consultoria Semestral', amount: 260, status: 'Pago' },
  { id: 'tx3', date: '01/12/2026', student: 'Mariana Oliveira Lima', desc: 'Consultoria Mensal VIP', amount: 280, status: 'Pago' }
];

const posturalDeviationCategories = [
  {
    region: 'Coluna Vertebral',
    items: ['Hiperlordose lombar', 'Hiperlordose cervical', 'Hipercifose', 'Escoliose']
  },
  {
    region: 'Cintura Escapular',
    items: [
      'Rotação interna de ombros (RIO)',
      'Triângulo de Tales assimétrico',
      'Protação escapular',
      'Retração escapular',
      'Depressão escapular',
      'Encurtamento de trapézio',
      'Ombros assimétricos'
    ]
  },
  {
    region: 'Cintura Pélvica',
    items: ['Desvio de quadril', 'Assimetria de quadril', 'Protusão abdominal']
  },
  {
    region: 'Membros Inferiores (Joelhos)',
    items: ['Genu flexo', 'Genu recurvato', 'Genu valgo', 'Genu varo']
  },
  {
    region: 'Pés',
    items: ['Pé abduto', 'Pé aduto', 'Pé valgo', 'Pé calcâneo', 'Pé varo', 'Pé plano', 'Pé cavo', 'Pé equino']
  }
];

const commonHealthConditions = [
  'Hipertensão Arterial',
  'Diabetes (Tipo 1 ou 2)',
  'Cardiopatia / Arritmia',
  'Asma / Bronquite',
  'Hérnia de Disco / Lombalgia',
  'Condromalácia / Dor no Joelho',
  'Tendinite / Bursite de Ombro',
  'Hipotireoidismo / Hipertireoidismo',
  'Dislipidemia (Colesterol Alto)',
  'Labirintite / Tonturas'
];

const calculateAgeFromBirthDate = (birthDateStr) => {
  if (!birthDateStr) return null;
  const birth = new Date(`${birthDateStr}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 && age < 120 ? age : null;
};

const PosturalDeviationIllustration = ({ deviation }) => {
  const lower = String(deviation || '').toLowerCase();

  let title = 'Padrão Postural';
  let cue = 'Observação anatômica do segmento avaliado.';
  let highlightType = 'spine';

  if (lower.includes('hiperlordose lombar')) {
    title = 'Hiperlordose Lombar';
    cue = 'Acentuação da curvatura côncava lombar com anteversão pélvica.';
    highlightType = 'lumbar';
  } else if (lower.includes('hiperlordose cervical')) {
    title = 'Hiperlordose Cervical';
    cue = 'Aumento da curvatura cervical com anteriorização da cabeça.';
    highlightType = 'cervical';
  } else if (lower.includes('hipercifose')) {
    title = 'Hipercifose Torácica';
    cue = 'Aumento da curvatura convexa da coluna torácica.';
    highlightType = 'thoracic';
  } else if (lower.includes('escoliose')) {
    title = 'Escoliose';
    cue = 'Desvio lateral da coluna vertebral no plano frontal.';
    highlightType = 'scoliosis';
  } else if (lower.includes('rotação interna')) {
    title = 'Rotação Interna de Ombros (RIO)';
    cue = 'Cabeça do úmero e cotovelos voltados internamente.';
    highlightType = 'rio';
  } else if (lower.includes('triângulo de tales')) {
    title = 'Triângulo de Tales Assimétrico';
    cue = 'Espaço entre braço e tronco diferente entre lados direito e esquerdo.';
    highlightType = 'tales';
  } else if (lower.includes('protação escapular')) {
    title = 'Protação Escapular';
    cue = 'Escápulas afastadas da coluna e projetadas para frente.';
    highlightType = 'protraction';
  } else if (lower.includes('retração escapular')) {
    title = 'Retração Escapular';
    cue = 'Escápulas aproximadas em excesso da linha média.';
    highlightType = 'retraction';
  } else if (lower.includes('depressão escapular')) {
    title = 'Depressão Escapular';
    cue = 'Cintura escapular rebaixada em relação ao padrão neutro.';
    highlightType = 'depression';
  } else if (lower.includes('encurtamento de trapézio')) {
    title = 'Encurtamento de Trapézio';
    cue = 'Tensão/elevação na região superior do trapézio.';
    highlightType = 'trapezius';
  } else if (lower.includes('ombros assimétricos')) {
    title = 'Ombros Assimétricos';
    cue = 'Desnível de altura entre ombro direito e esquerdo.';
    highlightType = 'shoulders';
  } else if (lower.includes('desvio de quadril')) {
    title = 'Desvio de Quadril';
    cue = 'Translação lateral da pelve fora do eixo central.';
    highlightType = 'hipShift';
  } else if (lower.includes('assimetria de quadril')) {
    title = 'Assimetria de Quadril';
    cue = 'Desnível entre cristas ilíacas / espinhas ilíacas.';
    highlightType = 'hipAsym';
  } else if (lower.includes('protusão abdominal')) {
    title = 'Protusão Abdominal';
    cue = 'Projeção anterior da parede abdominal.';
    highlightType = 'abdomen';
  } else if (lower.includes('genu flexo')) {
    title = 'Genu Flexo';
    cue = 'Joelhos mantidos em leve flexão na postura ortostática.';
    highlightType = 'flexo';
  } else if (lower.includes('genu recurvato')) {
    title = 'Genu Recurvato';
    cue = 'Hiperextensão dos joelhos com concavidade posterior.';
    highlightType = 'recurvato';
  } else if (lower.includes('genu valgo')) {
    title = 'Genu Valgo';
    cue = 'Joelhos aproximados ("em X") e tornozelos afastados.';
    highlightType = 'valgo';
  } else if (lower.includes('genu varo')) {
    title = 'Genu Varo';
    cue = 'Joelhos afastados ("arqueados") com tornozelos próximos.';
    highlightType = 'varo';
  } else if (
    lower.includes('abduto') ||
    lower.includes('aduto') ||
    lower.includes('pé valgo') ||
    lower.includes('calcâneo') ||
    lower.includes('pé varo') ||
    lower.includes('plano') ||
    lower.includes('cavo') ||
    lower.includes('equino')
  ) {
    title = deviation;
    cue = 'Alinhamento plantar / retropé e antepé no apoio.';
    highlightType = 'footSide';
  }

  return (
    <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-lg p-1.5 flex items-center gap-2 mt-1.5">
      <svg viewBox="0 0 64 76" className="w-9 h-11 shrink-0 bg-zinc-900 rounded border border-zinc-800 p-0.5">
        <circle cx="32" cy="11" r="5.5" fill="none" stroke="#71717a" strokeWidth="1.6" />
        <line x1="32" y1="17" x2="32" y2="44" stroke="#71717a" strokeWidth="2" />
        <line x1="18" y1="24" x2="46" y2="24" stroke="#71717a" strokeWidth="1.8" />
        <line x1="32" y1="44" x2="22" y2="68" stroke="#71717a" strokeWidth="1.8" />
        <line x1="32" y1="44" x2="42" y2="68" stroke="#71717a" strokeWidth="1.8" />

        {highlightType === 'cervical' && <circle cx="32" cy="18" r="4" fill="none" stroke="#86FE00" strokeWidth="2" />}
        {highlightType === 'thoracic' && <path d="M26,24 Q38,31 28,37" fill="none" stroke="#86FE00" strokeWidth="2.2" />}
        {highlightType === 'lumbar' && <path d="M28,36 Q38,42 28,48" fill="none" stroke="#86FE00" strokeWidth="2.2" />}
        {highlightType === 'scoliosis' && <path d="M32,18 Q24,28 38,38 Q28,46 32,52" fill="none" stroke="#86FE00" strokeWidth="2.2" />}
        {(highlightType === 'rio' ||
          highlightType === 'protraction' ||
          highlightType === 'retraction' ||
          highlightType === 'depression' ||
          highlightType === 'trapezius' ||
          highlightType === 'shoulders') && (
          <line
            x1="17"
            y1={highlightType === 'depression' ? '27' : '24'}
            x2="47"
            y2={highlightType === 'shoulders' ? '21' : '24'}
            stroke="#86FE00"
            strokeWidth="2.4"
          />
        )}
        {highlightType === 'tales' && <rect x="18" y="25" width="9" height="16" fill="none" stroke="#86FE00" strokeWidth="1.8" strokeDasharray="2 1" />}
        {(highlightType === 'hipShift' || highlightType === 'hipAsym' || highlightType === 'abdomen') && (
          <ellipse cx="32" cy="44" rx="11" ry="4" fill="none" stroke="#86FE00" strokeWidth="2" />
        )}
        {highlightType === 'valgo' && <path d="M22,68 L28,55 L36,55 L42,68" fill="none" stroke="#86FE00" strokeWidth="2" />}
        {highlightType === 'varo' && <path d="M24,68 L17,55 L47,55 L40,68" fill="none" stroke="#86FE00" strokeWidth="2" />}
        {(highlightType === 'flexo' || highlightType === 'recurvato') && (
          <circle cx="27" cy="56" r="4" fill="none" stroke="#86FE00" strokeWidth="2" />
        )}
        {highlightType === 'footSide' && (
          <g>
            <line x1="17" y1="68" x2="26" y2="68" stroke="#86FE00" strokeWidth="2.4" />
            <line x1="38" y1="68" x2="47" y2="68" stroke="#86FE00" strokeWidth="2.4" />
          </g>
        )}
      </svg>
      <div className="min-w-0">
        <div className="text-[10px] font-black text-[#86FE00] truncate">{title}</div>
        <p className="text-[9.5px] text-zinc-400 leading-tight">{cue}</p>
      </div>
    </div>
  );
};

const defaultAssessment = {
  protocol: 'pollock7',
  gender: 'M',
  birthDate: '1997-05-14',
  age: 29,
  weight: 84.5,
  height: 178,
  vitals: {
    bloodPressure: '120/80',
    restingHeartRate: 68
  },
  anamnesis: {
    sleepHours: '7h30',
    sleepSufficient: 'Sim, acorda disposto(a)',
    profession: 'Engenheiro Civil',
    workHoursPerDay: '8h',
    healthConditions: [],
    otherHealthConditions: '',
    hasSurgery: 'Não',
    surgeriesDetails: '',
    injuries: 'Leve desconforto em ombro direito em abdução acima de 120°',
    medications: 'Nenhum',
    activityLevel: 'Treina 4x/semana há 2 anos'
  },
  bioimpedance: {
    enabled: false,
    deviceName: '',
    bodyFatPct: 18.2,
    muscleMassKg: 65.4,
    visceralFat: 6,
    bodyWaterPct: 59.5,
    bmrKcal: 1920,
    metabolicAge: 26
  },
  skinfolds: {
    chest: 11,
    midaxillary: 12,
    triceps: 10,
    subscapular: 14,
    abdomen: 22,
    suprailiac: 18,
    thigh: 15
  },
  circumferences: {
    scapular: 108,
    chest: 103,
    waist: 83,
    abdomen: 86,
    hip: 99,
    armRight: 38.5,
    armLeft: 38.2,
    forearmRight: 30.5,
    forearmLeft: 30.2,
    thighRight: 59.5,
    thighLeft: 59.0,
    calfRight: 38.0,
    calfLeft: 37.8
  },
  tests: {
    bench1RM: 92,
    squat1RM: 124,
    pushupsMax: 34,
    plankSeconds: 115,
    wellsCm: 28,
    ohsScore: 'Grau 2 — Compensação leve (tronco inclinado)'
  },
  posturalDeviations: ['Protação escapular', 'Hipercifose'],
  postureNotes: 'Leve anteriorização de ombros (protração escapular). Simetria de membros inferiores preservada.',
  photos: {
    frontal: '',
    rightSide: '',
    posterior: '',
    leftSide: ''
  }
};

const evolutionHistoryMock = [
  { month: 'Ago/26', weight: 88.2, bodyFat: 22.0, leanMass: 68.8, benchPress: 78, squat: 105 },
  { month: 'Set/26', weight: 86.4, bodyFat: 20.3, leanMass: 68.9, benchPress: 84, squat: 114 },
  { month: 'Out/26', weight: 85.1, bodyFat: 19.1, leanMass: 68.8, benchPress: 88, squat: 120 },
  { month: 'Nov/26', weight: 84.5, bodyFat: 18.4, leanMass: 69.0, benchPress: 92, squat: 124 }
];

const postureRadarData = [
  { metric: 'Alinhamento Cervical', score: 88 },
  { metric: 'Simetria Escapular', score: 78 },
  { metric: 'Estabilidade Core', score: 92 },
  { metric: 'Alinhamento Pélvico', score: 86 },
  { metric: 'Mobilidade Tornozelo', score: 84 }
];

const loadSavedState = (key, fallback) => {
  try {
    const raw = localStorage.getItem(`fitconsult_pro_${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const buildMonthCalendarGrid = (monthDate) => {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDayWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstDayWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    cells.push({ day, iso });
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
};

const getYouTubeEmbedUrl = (url) => {
  if (!url) return '';
  try {
    const clean = url.trim();
    let videoId = '';
    if (clean.includes('/shorts/')) {
      videoId = clean.split('/shorts/')[1].split(/[?&/]/)[0];
    } else if (clean.includes('youtu.be/')) {
      videoId = clean.split('youtu.be/')[1].split(/[?&/]/)[0];
    } else if (clean.includes('watch?v=')) {
      videoId = clean.split('watch?v=')[1].split(/[?&/]/)[0];
    } else if (clean.includes('/embed/')) {
      videoId = clean.split('/embed/')[1].split(/[?&/]/)[0];
    }
    if (!videoId) return clean;
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&rel=0`;
  } catch {
    return url;
  }
};

const SkinfoldGuideIllustration = ({ type }) => {
  const specs = {
    chest: {
      title: 'Peitoral (Diagonal)',
      cue: 'Ponto médio entre a linha axilar anterior e o mamilo (homens) ou 1/3 proximal (mulheres). Pegada diagonal.',
      cx: 62,
      cy: 42,
      angle: -35,
      view: 'front'
    },
    midaxillary: {
      title: 'Axilar Média (Vertical)',
      cue: 'Interseção da linha axilar média com uma linha horizontal na altura do processo xifoide. Pegada vertical.',
      cx: 74,
      cy: 52,
      angle: 0,
      view: 'front'
    },
    triceps: {
      title: 'Tríceps (Vertical)',
      cue: 'Face posterior do braço, ponto médio entre o acrômio e o olécrano, com o braço relaxado. Pegada vertical.',
      cx: 82,
      cy: 50,
      angle: 0,
      view: 'back'
    },
    subscapular: {
      title: 'Subescapular (Diagonal 45°)',
      cue: '1 a 2 cm abaixo do ângulo inferior da escápula, acompanhando a inclinação natural de 45°. Pegada oblíqua.',
      cx: 64,
      cy: 48,
      angle: 45,
      view: 'back'
    },
    abdomen: {
      title: 'Abdominal (Vertical)',
      cue: '2 cm à direita da cicatriz umbilical, paralelo ao eixo longitudinal do corpo. Pegada vertical.',
      cx: 54,
      cy: 64,
      angle: 0,
      view: 'front'
    },
    suprailiac: {
      title: 'Suprailíaca (Oblíqua)',
      cue: 'Logo acima da crista ilíaca, na linha axilar anterior, seguindo a inclinação natural da crista. Pegada oblíqua.',
      cx: 68,
      cy: 66,
      angle: -35,
      view: 'front'
    },
    thigh: {
      title: 'Coxa Medial (Vertical)',
      cue: 'Face anterior da coxa, ponto médio entre a prega inguinal e a borda superior da patela. Pegada vertical.',
      cx: 60,
      cy: 96,
      angle: 0,
      view: 'front'
    }
  };

  const item = specs[type] || specs.chest;

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-2.5 flex items-center gap-2.5">
      <svg viewBox="0 0 110 130" className="w-14 h-16 shrink-0 bg-zinc-950 rounded-lg border border-zinc-800/80 p-1">
        <circle cx="55" cy="15" r="8" fill="none" stroke="#52525b" strokeWidth="2" />
        <path
          d="M36,30 Q55,25 74,30 L78,66 L70,68 L68,122 L58,122 L56,82 L54,82 L52,122 L42,122 L40,68 L32,66 Z"
          fill="#18181b"
          stroke="#52525b"
          strokeWidth="1.8"
        />
        <path d="M35,31 L24,68 L30,70 L38,42" fill="none" stroke="#52525b" strokeWidth="1.8" />
        <path d="M75,31 L86,68 L80,70 L72,42" fill="none" stroke="#52525b" strokeWidth="1.8" />
        {item.view === 'back' && (
          <path d="M44,36 L50,52 L41,50 Z M66,36 L60,52 L69,50 Z" fill="none" stroke="#3f3f46" strokeWidth="1.2" />
        )}
        <g transform={`translate(${item.cx}, ${item.cy}) rotate(${item.angle})`}>
          <line x1="0" y1="-9" x2="0" y2="9" stroke="#86FE00" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="3.2" fill="#86FE00" />
          <path d="M-7,-3 L-3,0 L-7,3 M7,-3 L3,0 L7,3" fill="none" stroke="#86FE00" strokeWidth="1.5" />
        </g>
      </svg>
      <div className="min-w-0 space-y-0.5">
        <div className="text-[11px] font-black text-[#86FE00] truncate">{item.title}</div>
        <p className="text-[10px] text-zinc-400 leading-snug">{item.cue}</p>
      </div>
    </div>
  );
};

const CircumferenceGuideIllustration = ({ type }) => {
  const tapeSpecs = {
    scapular: { label: 'Escapular', y: 36, cue: 'Fita horizontal passando sobre as escápulas e linha axilar superior, com braços relaxados.' },
    chest: { label: 'Tórax', y: 44, cue: 'Fita horizontal na altura dos mamilos / linha axilar, ao final da expiração normal.' },
    waist: { label: 'Cintura', y: 57, cue: 'Menor circunferência do tronco, entre a última costela e a crista ilíaca.' },
    abdomen: { label: 'Abdômen', y: 65, cue: 'Fita nivelada exatamente sobre a cicatriz umbilical, sem comprimir a pele.' },
    hip: { label: 'Quadril', y: 74, cue: 'Maior protuberância glútea, com os pés unidos e fita paralela ao solo.' },
    armRight: { label: 'Braço Direito', y: 43, arm: 'right', cue: 'Ponto médio entre acrômio e olécrano (braço relaxado ou contraído a 90°).' },
    armLeft: { label: 'Braço Esquerdo', y: 43, arm: 'left', cue: 'Mesmo nível anatômico do braço direito para avaliar simetria bilateral.' },
    forearmRight: { label: 'Antebraço Direito', y: 55, arm: 'right', cue: 'Maior perímetro proximal do antebraço direito, logo abaixo do cotovelo.' },
    forearmLeft: { label: 'Antebraço Esquerdo', y: 55, arm: 'left', cue: 'Maior perímetro proximal do antebraço esquerdo para comparação bilateral.' },
    thighRight: { label: 'Coxa Direita', y: 90, leg: 'right', cue: 'Ponto médio da coxa ou logo abaixo da prega glútea, peso distribuído.' },
    thighLeft: { label: 'Coxa Esquerda', y: 90, leg: 'left', cue: 'Mesma altura da coxa direita para comparar simetria muscular.' },
    calfRight: { label: 'Panturrilha Direita', y: 110, leg: 'right', cue: 'Maior perímetro do gastrocnêmio direito em pé, com peso distribuído.' },
    calfLeft: { label: 'Panturrilha Esquerda', y: 110, leg: 'left', cue: 'Maior perímetro do gastrocnêmio esquerdo para avaliar simetria.' }
  };

  const t = tapeSpecs[type] || tapeSpecs.waist;

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-2 flex items-center gap-2">
      <svg viewBox="0 0 90 125" className="w-11 h-14 shrink-0 bg-zinc-950 rounded-lg border border-zinc-800/80 p-1">
        <circle cx="45" cy="14" r="7" fill="none" stroke="#52525b" strokeWidth="1.8" />
        <path
          d="M28,28 Q45,23 62,28 L66,64 L58,66 L56,118 L48,118 L45,78 L42,118 L34,118 L32,66 L24,64 Z"
          fill="#18181b"
          stroke="#52525b"
          strokeWidth="1.6"
        />
        <path d="M27,29 L17,64 L22,66 L30,39 M63,29 L73,64 L68,66 L60,39" fill="none" stroke="#52525b" strokeWidth="1.6" />
        {t.arm === 'right' && <ellipse cx={t.y > 50 ? 69 : 66} cy={t.y} rx="5.5" ry="2.2" fill="none" stroke="#86FE00" strokeWidth="2.2" />}
        {t.arm === 'left' && <ellipse cx={t.y > 50 ? 21 : 24} cy={t.y} rx="5.5" ry="2.2" fill="none" stroke="#86FE00" strokeWidth="2.2" />}
        {t.leg === 'right' && <ellipse cx="52" cy={t.y} rx="6.5" ry="2.2" fill="none" stroke="#86FE00" strokeWidth="2.2" />}
        {t.leg === 'left' && <ellipse cx="38" cy={t.y} rx="6.5" ry="2.2" fill="none" stroke="#86FE00" strokeWidth="2.2" />}
        {!t.arm && !t.leg && <ellipse cx="45" cy={t.y} rx="17" ry="3.2" fill="none" stroke="#86FE00" strokeWidth="2.2" />}
      </svg>
      <div className="min-w-0">
        <div className="text-[10px] font-black text-[#86FE00] truncate">Fita: {t.label}</div>
        <p className="text-[9.5px] text-zinc-400 leading-tight">{t.cue}</p>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState(() => loadSavedState('students', initialStudents));
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [authSession, setAuthSession] = useState(() =>
    loadSavedState('authSession', { role: 'admin', email: 'admin@hafconsultoria.com', mode: 'local' })
  );
  const [loginRoleTab, setLoginRoleTab] = useState('admin');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginStudentId, setLoginStudentId] = useState('1');
  const [loginError, setLoginError] = useState('');

  const [studentPortalSection, setStudentPortalSection] = useState('workouts');

  const [appointments, setAppointments] = useState(() => loadSavedState('appointments', initialAppointments));
  const [agendaFilterStudentId, setAgendaFilterStudentId] = useState('all');
  const [agendaFilterStatus, setAgendaFilterStatus] = useState('all');
  const [agendaToast, setAgendaToast] = useState('');
  const [calendarMonthDate, setCalendarMonthDate] = useState(() => new Date(2026, 11, 1));
  const [selectedAgendaDate, setSelectedAgendaDate] = useState('2026-12-03');
  const [studentCalendarMonthDate, setStudentCalendarMonthDate] = useState(() => new Date(2026, 11, 1));
  const [selectedStudentAgendaDate, setSelectedStudentAgendaDate] = useState('2026-12-03');

  const [exerciseLibrary, setExerciseLibrary] = useState(() => loadSavedState('exerciseLibrary', initialExerciseLibrary));
  const [muscleFilter, setMuscleFilter] = useState('Todos');
  const [librarySearch, setLibrarySearch] = useState('');
  const [workoutsByStudent, setWorkoutsByStudent] = useState(() => loadSavedState('workoutsByStudent', initialWorkouts));
  const [quickExerciseId, setQuickExerciseId] = useState('ex1');
  const [quickDivisionId, setQuickDivisionId] = useState('');
  const [showNewDivisionInput, setShowNewDivisionInput] = useState(false);
  const [newDivisionTitle, setNewDivisionTitle] = useState('');
  const [newDivisionFocus, setNewDivisionFocus] = useState('');

  const [videoModal, setVideoModal] = useState(null);
  const [exerciseEditorModal, setExerciseEditorModal] = useState(null);
  const [prescribeModal, setPrescribeModal] = useState(null);
  const [cloneModal, setCloneModal] = useState(null);
  const [workoutToast, setWorkoutToast] = useState('');
  const [copiedWorkoutId, setCopiedWorkoutId] = useState('');

  const [trainerConfig, setTrainerConfig] = useState(() => loadSavedState('trainerConfig', defaultTrainerConfig));
  const [showTrainerSettings, setShowTrainerSettings] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [confirmDeleteStudentId, setConfirmDeleteStudentId] = useState(null);
  const [newlyCreatedStudent, setNewlyCreatedStudent] = useState(null);
  const [copiedInviteLink, setCopiedInviteLink] = useState(false);

  const [ledger, setLedger] = useState(() => loadSavedState('ledger', initialLedger));
  const [pixModalStudent, setPixModalStudent] = useState(null);
  const [copiedPix, setCopiedPix] = useState(false);

  const [assessmentStep, setAssessmentStep] = useState(1);
  const [assessmentsByStudent, setAssessmentsByStudent] = useState(() => loadSavedState('assessmentsByStudent', { '1': defaultAssessment }));
  const [assessmentHistoryByStudent, setAssessmentHistoryByStudent] = useState(() => loadSavedState('assessmentHistoryByStudent', {}));
  const [selectedCompareRecordId, setSelectedCompareRecordId] = useState('');
  const [assessmentSavedToast, setAssessmentSavedToast] = useState('');
  const [photoCompareAngle, setPhotoCompareAngle] = useState('frontal');
  const [photoCompareMode, setPhotoCompareMode] = useState('sideBySide');
  const [sliderPosition, setSliderPosition] = useState(50);
  const [photoUploadError, setPhotoUploadError] = useState('');
  const [bioScaleStatus, setBioScaleStatus] = useState('');
  const [isConnectingScale, setIsConnectingScale] = useState(false);

  const [showReportModal, setShowReportModal] = useState(false);
  const [pdfDocType, setPdfDocType] = useState('assessment');
  const [pdfZoom, setPdfZoom] = useState(100);
  const [pdfToast, setPdfToast] = useState('');
  const [lastSavedAt, setLastSavedAt] = useState(() => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
  const backupInputRef = useRef(null);
  const logoInputRef = useRef(null);

  const safeStudents = Array.isArray(students) && students.length > 0 ? students : initialStudents;
  const activeStudent = safeStudents.find(s => s.id === selectedStudentId) || null;
  const selectedStudent = activeStudent || safeStudents[0];
  const currentStudentWorkouts = activeStudent ? (workoutsByStudent[activeStudent.id] || []) : [];
  const currentStudentHistory = activeStudent ? (assessmentHistoryByStudent[activeStudent.id] || []) : [];

  const readEnvVar = (key) => {
    try {
      const globalScope = typeof globalThis !== 'undefined' ? globalThis : {};
      if (globalScope && globalScope[key]) return String(globalScope[key]);
      if (typeof process !== 'undefined' && process.env && process.env[key]) {
        return String(process.env[key]);
      }
      return '';
    } catch {
      return '';
    }
  };

  const supabaseUrl = readEnvVar('VITE_SUPABASE_URL') || readEnvVar('REACT_APP_SUPABASE_URL');
  const supabaseAnonKey = readEnvVar('VITE_SUPABASE_ANON_KEY') || readEnvVar('REACT_APP_SUPABASE_ANON_KEY');
  const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (isSupabaseConfigured) {
      try {
        const authRes = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=password`, {
          method: 'POST',
          headers: {
            apikey: supabaseAnonKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword })
        });
        const authData = await authRes.json();
        if (!authRes.ok || !authData.access_token) {
          setLoginError(authData.error_description || 'E-mail ou senha inválidos no Supabase.');
          return;
        }

        const profileRes = await fetch(
          `${supabaseUrl}/rest/v1/profiles?id=eq.${authData.user.id}&select=*`,
          {
            headers: {
              apikey: supabaseAnonKey,
              Authorization: `Bearer ${authData.access_token}`
            }
          }
        );
        const profiles = await profileRes.json();
        const userProfile = profiles?.[0];
        const role = userProfile?.role || 'student';

        const sessionObj = {
          role,
          email: authData.user.email,
          userId: authData.user.id,
          accessToken: authData.access_token,
          studentId: userProfile?.student_id || selectedStudentId
        };
        setAuthSession(sessionObj);
        localStorage.setItem('fitconsult_pro_authSession', JSON.stringify(sessionObj));
        if (role === 'student') {
          if (sessionObj.studentId) setSelectedStudentId(sessionObj.studentId);
          setStudentPortalSection('workouts');
          setActiveTab('studentApp');
        }
        return;
      } catch {
        setLoginError('Falha ao conectar ao Supabase.');
        return;
      }
    }

    if (loginRoleTab === 'admin') {
      const sessionObj = { role: 'admin', email: loginEmail.trim() || 'admin@hafconsultoria.com', mode: 'local' };
      setAuthSession(sessionObj);
      localStorage.setItem('fitconsult_pro_authSession', JSON.stringify(sessionObj));
      setActiveTab('dashboard');
    } else {
      const targetSt = safeStudents.find(s => s.id === loginStudentId) || safeStudents[0];
      const sessionObj = {
        role: 'student',
        email: loginEmail.trim() || `${targetSt.name.toLowerCase().replace(/\s+/g, '.')}@aluno.app`,
        studentId: targetSt.id,
        mode: 'local'
      };
      setSelectedStudentId(targetSt.id);
      setStudentPortalSection('workouts');
      setAuthSession(sessionObj);
      localStorage.setItem('fitconsult_pro_authSession', JSON.stringify(sessionObj));
      setActiveTab('studentApp');
    }
  };

  const handleLogout = () => {
    setAuthSession(null);
    localStorage.removeItem('fitconsult_pro_authSession');
  };

  const rawAssessment = assessmentsByStudent[selectedStudent.id] || {
    ...defaultAssessment,
    weight: selectedStudent.weight || defaultAssessment.weight,
    height: selectedStudent.height || defaultAssessment.height
  };

  const assessmentData = {
    ...defaultAssessment,
    ...rawAssessment,
    vitals: { ...defaultAssessment.vitals, ...(rawAssessment.vitals || {}) },
    anamnesis: {
      ...defaultAssessment.anamnesis,
      ...(rawAssessment.anamnesis || {}),
      healthConditions: Array.isArray(rawAssessment.anamnesis?.healthConditions)
        ? rawAssessment.anamnesis.healthConditions
        : defaultAssessment.anamnesis.healthConditions
    },
    bioimpedance: { ...defaultAssessment.bioimpedance, ...(rawAssessment.bioimpedance || {}) },
    skinfolds: { ...defaultAssessment.skinfolds, ...(rawAssessment.skinfolds || {}) },
    circumferences: { ...defaultAssessment.circumferences, ...(rawAssessment.circumferences || {}) },
    tests: { ...defaultAssessment.tests, ...(rawAssessment.tests || {}) },
    posturalDeviations: Array.isArray(rawAssessment.posturalDeviations)
      ? rawAssessment.posturalDeviations
      : defaultAssessment.posturalDeviations,
    photos: { ...defaultAssessment.photos, ...(rawAssessment.photos || {}) }
  };

  const setAssessmentData = (updater) => {
    setAssessmentsByStudent(prev => {
      const currentRaw = prev[selectedStudent.id] || {
        ...defaultAssessment,
        weight: selectedStudent.weight || defaultAssessment.weight,
        height: selectedStudent.height || defaultAssessment.height
      };
      const currentNormalized = {
        ...defaultAssessment,
        ...currentRaw,
        vitals: { ...defaultAssessment.vitals, ...(currentRaw.vitals || {}) },
        anamnesis: {
          ...defaultAssessment.anamnesis,
          ...(currentRaw.anamnesis || {}),
          healthConditions: Array.isArray(currentRaw.anamnesis?.healthConditions)
            ? currentRaw.anamnesis.healthConditions
            : defaultAssessment.anamnesis.healthConditions
        },
        bioimpedance: { ...defaultAssessment.bioimpedance, ...(currentRaw.bioimpedance || {}) },
        skinfolds: { ...defaultAssessment.skinfolds, ...(currentRaw.skinfolds || {}) },
        circumferences: { ...defaultAssessment.circumferences, ...(currentRaw.circumferences || {}) },
        tests: { ...defaultAssessment.tests, ...(currentRaw.tests || {}) },
        posturalDeviations: Array.isArray(currentRaw.posturalDeviations)
          ? currentRaw.posturalDeviations
          : defaultAssessment.posturalDeviations,
        photos: { ...defaultAssessment.photos, ...(currentRaw.photos || {}) }
      };
      const next = typeof updater === 'function' ? updater(currentNormalized) : updater;
      return { ...prev, [selectedStudent.id]: next };
    });
  };

  useEffect(() => {
    try {
      localStorage.setItem('fitconsult_pro_students', JSON.stringify(students));
      localStorage.setItem('fitconsult_pro_appointments', JSON.stringify(appointments));
      localStorage.setItem('fitconsult_pro_exerciseLibrary', JSON.stringify(exerciseLibrary));
      localStorage.setItem('fitconsult_pro_workoutsByStudent', JSON.stringify(workoutsByStudent));
      localStorage.setItem('fitconsult_pro_trainerConfig', JSON.stringify(trainerConfig));
      localStorage.setItem('fitconsult_pro_ledger', JSON.stringify(ledger));
      localStorage.setItem('fitconsult_pro_assessmentsByStudent', JSON.stringify(assessmentsByStudent));
      localStorage.setItem('fitconsult_pro_assessmentHistoryByStudent', JSON.stringify(assessmentHistoryByStudent));
      setLastSavedAt(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
    } catch {
      // ignora erro de quota local
    }
  }, [students, appointments, exerciseLibrary, workoutsByStudent, trainerConfig, ledger, assessmentsByStudent, assessmentHistoryByStudent]);

  const handlePairBluetoothScale = async () => {
    setBioScaleStatus('');
    if (typeof navigator === 'undefined' || !navigator.bluetooth) {
      setBioScaleStatus('Bluetooth Web indisponível neste navegador/iframe. Use Chrome/Edge no PC ou Android, ou preencha os campos manuais abaixo.');
      return;
    }
    try {
      setIsConnectingScale(true);
      setBioScaleStatus('Procurando balança de bioimpedância próxima...');
      const device = await navigator.bluetooth.requestDevice({
        filters: [
          { services: ['weight_scale'] },
          { services: ['body_composition'] },
          { namePrefix: 'MI' },
          { namePrefix: 'MIBFS' },
          { namePrefix: 'Scale' },
          { namePrefix: 'Omron' },
          { namePrefix: 'Renpho' },
          { namePrefix: 'eufy' }
        ],
        optionalServices: ['weight_scale', 'body_composition', 'battery_service']
      });

      const server = await device.gatt.connect();
      try {
        const wsService = await server.getPrimaryService('weight_scale');
        const wsChar = await wsService.getCharacteristic('weight_measurement');
        await wsChar.startNotifications();
        wsChar.addEventListener('characteristicvaluechanged', (ev) => {
          const dv = ev.target.value;
          const flags = dv.getUint8(0);
          const isImperial = (flags & 0x01) !== 0;
          const rawW = dv.getUint16(1, true);
          const capturedWeight = isImperial ? +(rawW * 0.01 * 0.453592).toFixed(1) : +(rawW * 0.005).toFixed(1);
          if (capturedWeight > 20 && capturedWeight < 300) {
            setAssessmentData(prev => ({
              ...prev,
              weight: capturedWeight,
              bioimpedance: { ...prev.bioimpedance, enabled: true, deviceName: device.name || 'Balança BLE' }
            }));
          }
        });
      } catch {
        // Perfil proprietário pode exigir leitura manual
      }

      setAssessmentData(prev => ({
        ...prev,
        bioimpedance: { ...prev.bioimpedance, enabled: true, deviceName: device.name || 'Balança Bluetooth Pareada' }
      }));
      setBioScaleStatus(
        `Pareado com "${device.name || 'Balança BLE'}"! Suba na balança ou confirme os valores lidos nos campos abaixo.`
      );
    } catch (err) {
      if (err?.name === 'NotFoundError') {
        setBioScaleStatus('Pareamento cancelado pelo usuário.');
      } else {
        setBioScaleStatus('Não foi possível parear automaticamente. Verifique se o Bluetooth está ativo ou insira os dados manualmente.');
      }
    } finally {
      setIsConnectingScale(false);
    }
  };

  const handleCreateAppointment = (e) => {
    e.preventDefault();
    const form = e.target;
    const targetStId = form.agStudentId.value;
    const stObj = safeStudents.find(s => s.id === targetStId);

    const newAppt = {
      id: `ag-${Date.now()}`,
      studentId: targetStId,
      date: form.agDate.value,
      time: form.agTime.value,
      type: form.agType.value,
      location: form.agLocation.value.trim() || 'Consultoria / Academia',
      notes: form.agNotes.value.trim(),
      status: 'Confirmado'
    };

    setAppointments(prev =>
      [...prev, newAppt].sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
    );
    form.reset();
    setAgendaToast(`Agendamento marcado para ${stObj?.name || 'o aluno'} em ${new Date(`${newAppt.date}T00:00:00`).toLocaleDateString('pt-BR')} às ${newAppt.time}!`);
    setTimeout(() => setAgendaToast(''), 4000);
  };

  const handleToggleAppointmentStatus = (apptId) => {
    const order = ['Confirmado', 'Pendente', 'Concluído'];
    setAppointments(prev =>
      prev.map(item => {
        if (item.id !== apptId) return item;
        const nextStatus = order[(order.indexOf(item.status) + 1) % order.length];
        return { ...item, status: nextStatus };
      })
    );
  };

  const handleDeleteAppointment = (apptId) => {
    setAppointments(prev => prev.filter(item => item.id !== apptId));
  };

  const buildAppointmentWhatsAppLink = (appt, studentObj) => {
    if (!studentObj) return '#';
    const firstName = studentObj.name.split(' ')[0];
    const dateBr = new Date(`${appt.date}T00:00:00`).toLocaleDateString('pt-BR');
    const msg = `Olá, *${firstName}*! Confirmando nosso horário na *${trainerConfig.brandName}*:\n• Atendimento: *${appt.type}*\n• Data: *${dateBr}* às *${appt.time}*\n• Local: _${appt.location}_${appt.notes ? `\n• Obs: ${appt.notes}` : ''}\nQualquer imprevisto, me avise por aqui!`;
    return `https://wa.me/${studentObj.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
  };

  const calculateBodyComposition = () => {
    const sf = assessmentData.skinfolds;
    const sum7 =
      Number(sf.chest || 0) +
      Number(sf.midaxillary || 0) +
      Number(sf.triceps || 0) +
      Number(sf.subscapular || 0) +
      Number(sf.abdomen || 0) +
      Number(sf.suprailiac || 0) +
      Number(sf.thigh || 0);

    const age = Number(assessmentData.age || 28);
    const weight = Number(assessmentData.weight || selectedStudent.weight || 80);
    const heightM = Number(assessmentData.height || selectedStudent.height || 175) / 100;

    let bf = 15.0;
    if (assessmentData.protocol === 'faulkner') {
      const sum4 = Number(sf.triceps || 0) + Number(sf.subscapular || 0) + Number(sf.suprailiac || 0) + Number(sf.abdomen || 0);
      bf = sum4 * 0.153 + 5.783;
    } else if (assessmentData.gender === 'M') {
      const density = 1.112 - 0.00043499 * sum7 + 0.00000055 * sum7 * sum7 - 0.00028826 * age;
      bf = (4.95 / density - 4.5) * 100;
    } else {
      const density = 1.097 - 0.00046971 * sum7 + 0.00000056 * sum7 * sum7 - 0.00012828 * age;
      bf = (4.95 / density - 4.5) * 100;
    }

    bf = Math.max(4, Math.min(48, bf));
    const fatMass = +(weight * (bf / 100)).toFixed(1);
    const leanMass = +(weight - fatMass).toFixed(1);
    const imc = +(weight / (heightM * heightM)).toFixed(1);
    const rcq = +(Number(assessmentData.circumferences.waist || 80) / Number(assessmentData.circumferences.hip || 98)).toFixed(2);

    return {
      sum7,
      bf: bf.toFixed(1),
      fatMass: fatMass.toFixed(1),
      leanMass: leanMass.toFixed(1),
      imc: imc.toFixed(1),
      rcq: rcq.toFixed(2)
    };
  };

  const bodyComp = calculateBodyComposition();

  const handleTogglePosturalDeviation = (deviationLabel) => {
    setAssessmentData(prev => {
      const currentList = Array.isArray(prev.posturalDeviations) ? prev.posturalDeviations : [];
      const exists = currentList.includes(deviationLabel);
      return {
        ...prev,
        posturalDeviations: exists
          ? currentList.filter(item => item !== deviationLabel)
          : [...currentList, deviationLabel]
      };
    });
  };

  const handleToggleHealthCondition = (conditionLabel) => {
    setAssessmentData(prev => {
      const currentList = Array.isArray(prev.anamnesis?.healthConditions) ? prev.anamnesis.healthConditions : [];
      const exists = currentList.includes(conditionLabel);
      return {
        ...prev,
        anamnesis: {
          ...prev.anamnesis,
          healthConditions: exists
            ? currentList.filter(item => item !== conditionLabel)
            : [...currentList, conditionLabel]
        }
      };
    });
  };

  const handlePhotoFileUpload = (slotKey, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoUploadError('');
    if (!file.type.startsWith('image/')) {
      setPhotoUploadError('Selecione um arquivo de imagem válido (JPG ou PNG).');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setPhotoUploadError('A imagem deve ter no máximo 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setAssessmentData(prev => ({
        ...prev,
        photos: { ...(prev.photos || {}), [slotKey]: String(reader.result || '') }
      }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSaveAssessmentSnapshot = () => {
    const now = new Date();
    const fullDate = now.toLocaleDateString('pt-BR');
    const shortLabel = now.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
    const record = {
      id: `eval-${Date.now()}`,
      dateIso: now.toISOString(),
      fullDate,
      label: shortLabel,
      weight: Number(assessmentData.weight || selectedStudent.weight),
      bodyFat: Number(bodyComp.bf),
      leanMass: Number(bodyComp.leanMass),
      benchPress: Number(assessmentData.tests?.bench1RM || 0),
      squat: Number(assessmentData.tests?.squat1RM || 0),
      photos: { ...(assessmentData.photos || {}) }
    };

    setAssessmentHistoryByStudent(prev => ({
      ...prev,
      [selectedStudent.id]: [...(prev[selectedStudent.id] || []), record]
    }));

    setStudents(prev =>
      prev.map(st =>
        st.id === selectedStudent.id
          ? { ...st, weight: record.weight, bodyFat: record.bodyFat }
          : st
      )
    );

    setAssessmentSavedToast(`Avaliação de ${fullDate} salva no histórico de ${selectedStudent.name}!`);
    setTimeout(() => setAssessmentSavedToast(''), 4000);
  };

  const handleDeleteAssessmentSnapshot = (recordId) => {
    setAssessmentHistoryByStudent(prev => ({
      ...prev,
      [selectedStudent.id]: (prev[selectedStudent.id] || []).filter(r => r.id !== recordId)
    }));
    if (selectedCompareRecordId === recordId) {
      setSelectedCompareRecordId('');
    }
  };

  const computeGoalComparison = () => {
    const history = assessmentHistoryByStudent[selectedStudent.id] || [];
    const chosenRecord = selectedCompareRecordId
      ? history.find(r => r.id === selectedCompareRecordId) || history[0]
      : history[0];

    const initialBf = chosenRecord ? Number(chosenRecord.bodyFat) : +(Number(selectedStudent.bodyFat || 18) + 3.2).toFixed(1);
    const currentBf = Number(bodyComp.bf);
    const deltaBf = +(currentBf - initialBf).toFixed(1);
    const deltaLeanMass = +(Number(bodyComp.leanMass) - (chosenRecord ? Number(chosenRecord.leanMass) : +(Number(bodyComp.leanMass) - 1.4).toFixed(1))).toFixed(1);
    const hasGoalHit = deltaBf <= -1.0 || deltaLeanMass >= 1.0;
    const baselineLabel = chosenRecord ? `Avaliação (${chosenRecord.fullDate})` : 'Avaliação Inicial';
    const baselinePhoto = chosenRecord?.photos?.[photoCompareAngle] || selectedStudent.avatar;

    return {
      initialBf,
      currentBf,
      deltaBf,
      deltaLeanMass,
      hasGoalHit,
      baselineLabel,
      baselinePhoto
    };
  };

  const goalStats = computeGoalComparison();

  const applyTemplateVars = (tpl, studentObj) => {
    const firstName = (studentObj?.name || 'Aluno').split(' ')[0];
    const conquistaText =
      goalStats.deltaBf < 0
        ? `-${Math.abs(goalStats.deltaBf)}% de gordura`
        : goalStats.deltaLeanMass > 0
        ? `+${goalStats.deltaLeanMass} kg de massa magra`
        : 'consistência nos treinos';

    return String(tpl || '')
      .replace(/\{primeiroNome\}/g, firstName)
      .replace(/\{nome\}/g, studentObj?.name || '')
      .replace(/\{marca\}/g, trainerConfig.brandName || '')
      .replace(/\{plano\}/g, studentObj?.plan || '')
      .replace(/\{valor\}/g, String(studentObj?.monthlyFee || 0))
      .replace(/\{vencimento\}/g, studentObj?.dueDate ? new Date(`${studentObj.dueDate}T00:00:00`).toLocaleDateString('pt-BR') : '')
      .replace(/\{pix\}/g, trainerConfig.pixKey || '')
      .replace(/\{bfAnterior\}/g, String(goalStats.initialBf))
      .replace(/\{bfAtual\}/g, String(bodyComp.bf))
      .replace(/\{conquista\}/g, conquistaText)
      .replace(/\{massaMagra\}/g, String(bodyComp.leanMass))
      .replace(/\{massaGorda\}/g, String(bodyComp.fatMass))
      .replace(/\{peso\}/g, String(assessmentData.weight || studentObj?.weight || 0))
      .replace(/\{cintura\}/g, String(assessmentData.circumferences?.waist || 0))
      .replace(/\{rcq\}/g, String(bodyComp.rcq));
  };

  const buildBillingWhatsAppLink = (studentObj) => {
    const phone = String(studentObj?.phone || '').replace(/\D/g, '');
    const text = applyTemplateVars(trainerConfig.billingTemplate, studentObj);
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const buildDirectChargeSummaryText = (studentObj) => {
    const dueBr = studentObj?.dueDate ? new Date(`${studentObj.dueDate}T00:00:00`).toLocaleDateString('pt-BR') : '';
    return `Aluno: ${studentObj?.name}\nPlano: ${studentObj?.plan}\nValor: R$ ${studentObj?.monthlyFee},00\nVencimento: ${dueBr}\nChave Pix (${trainerConfig.brandName}): ${trainerConfig.pixKey}`;
  };

  const buildGoalCongratsWhatsAppLink = () => {
    const phone = String(selectedStudent?.phone || '').replace(/\D/g, '');
    const text = applyTemplateVars(trainerConfig.congratsTemplate, selectedStudent);
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const buildAssessmentSummaryWhatsAppLink = () => {
    const phone = String(selectedStudent?.phone || '').replace(/\D/g, '');
    const text = applyTemplateVars(trainerConfig.assessmentSummaryTemplate, selectedStudent);
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const formatWorkoutPlanText = (divisions) => {
    const lines = [
      `*${trainerConfig.brandName}* — Ficha de Treino`,
      `Aluno(a): *${selectedStudent.name}*`,
      `Objetivo: ${selectedStudent.goal}`,
      ''
    ];
    (divisions || []).forEach((div, dIdx) => {
      lines.push(`*${String.fromCharCode(65 + dIdx)}. ${div.title}* (${div.focus})`);
      (div.exercises || []).forEach((ex, eIdx) => {
        lines.push(
          `${eIdx + 1}. *${ex.name}* — ${ex.sets}x ${ex.reps} | Carga: *${ex.load}* | Pausa: ${ex.rest}${
            ex.method && ex.method !== 'Convencional' ? ` (${ex.method})` : ''
          }`
        );
      });
      lines.push('');
    });
    return lines.join('\n').trim();
  };

  const buildWorkoutWhatsAppLink = (divisions) => {
    const phone = String(selectedStudent?.phone || '').replace(/\D/g, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(formatWorkoutPlanText(divisions))}`;
  };

  const handleCopyWorkoutText = (divisions, idKey) => {
    navigator.clipboard?.writeText(formatWorkoutPlanText(divisions));
    setCopiedWorkoutId(idKey);
    setTimeout(() => setCopiedWorkoutId(''), 2500);
  };

  const getFinancialStatus = (dueDateStr) => {
    if (!dueDateStr) {
      return { level: 'ok', label: 'Em dia', badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' };
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(`${dueDateStr}T00:00:00`);
    const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        level: 'overdue',
        label: `Vencido há ${Math.abs(diffDays)}d`,
        badgeClass: 'bg-red-500/15 text-red-400 border-red-500/30'
      };
    }
    if (diffDays <= 5) {
      return {
        level: 'dueSoon',
        label: diffDays === 0 ? 'Vence hoje' : `Vence em ${diffDays}d`,
        badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30'
      };
    }
    return {
      level: 'ok',
      label: `Em dia (${diffDays}d)`,
      badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
    };
  };

  const handleMarkAsPaid = (studentObj) => {
    const currentDue = new Date(`${studentObj.dueDate || new Date().toISOString().split('T')[0]}T00:00:00`);
    currentDue.setMonth(currentDue.getMonth() + 1);
    const nextDueIso = currentDue.toISOString().split('T')[0];

    setStudents(prev => prev.map(s => (s.id === studentObj.id ? { ...s, dueDate: nextDueIso } : s)));
    setLedger(prev => [
      {
        id: `tx-${Date.now()}`,
        date: new Date().toLocaleDateString('pt-BR'),
        student: studentObj.name,
        desc: `${studentObj.plan} (Renovação)`,
        amount: Number(studentObj.monthlyFee || 0),
        status: 'Pago'
      },
      ...prev
    ]);
  };

  const addExerciseToStudentDivision = (studentId, divisionId, exObj, customPrescription = {}) => {
    if (!exObj) return;
    const newItem = {
      id: `we-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      exerciseId: exObj.id,
      name: exObj.name,
      sets: customPrescription.sets || '4',
      reps: customPrescription.reps || '10-12',
      load: customPrescription.load || '20 kg',
      rest: customPrescription.rest || '60s',
      method: customPrescription.method || 'Convencional',
      videoUrl: exObj.videoUrl || ''
    };

    setWorkoutsByStudent(prev => {
      const existingDivs = prev[studentId] || [];
      if (existingDivs.length === 0) {
        return {
          ...prev,
          [studentId]: [
            {
              id: `div-${Date.now()}`,
              title: 'Treino A — Prescrição Principal',
              focus: 'Hipertrofia & Condicionamento',
              exercises: [newItem]
            }
          ]
        };
      }
      const targetId = divisionId || existingDivs[0].id;
      return {
        ...prev,
        [studentId]: existingDivs.map(div =>
          div.id === targetId ? { ...div, exercises: [...div.exercises, newItem] } : div
        )
      };
    });
  };

  const handleQuickAddExercise = (e) => {
    e.preventDefault();
    if (!activeStudent) return;
    const exObj = exerciseLibrary.find(item => item.id === quickExerciseId) || exerciseLibrary[0];
    if (!exObj) return;
    const targetDivId = quickDivisionId || currentStudentWorkouts[0]?.id || '';
    addExerciseToStudentDivision(activeStudent.id, targetDivId, exObj);
    setWorkoutToast(`"${exObj.name}" adicionado à ficha de ${activeStudent.name}!`);
    setTimeout(() => setWorkoutToast(''), 3000);
  };

  const handleCreateDivision = (e) => {
    e.preventDefault();
    if (!activeStudent || !newDivisionTitle.trim()) return;
    const newDiv = {
      id: `div-${Date.now()}`,
      title: newDivisionTitle.trim(),
      focus: newDivisionFocus.trim() || 'Hipertrofia',
      exercises: []
    };
    setWorkoutsByStudent(prev => ({
      ...prev,
      [activeStudent.id]: [...(prev[activeStudent.id] || []), newDiv]
    }));
    setQuickDivisionId(newDiv.id);
    setNewDivisionTitle('');
    setNewDivisionFocus('');
    setShowNewDivisionInput(false);
  };

  const handleDeleteDivision = (divId) => {
    if (!activeStudent) return;
    setWorkoutsByStudent(prev => ({
      ...prev,
      [activeStudent.id]: (prev[activeStudent.id] || []).filter(d => d.id !== divId)
    }));
  };

  const handleUpdatePrescribedExercise = (divId, exId, field, value) => {
    if (!activeStudent) return;
    setWorkoutsByStudent(prev => ({
      ...prev,
      [activeStudent.id]: (prev[activeStudent.id] || []).map(div => {
        if (div.id !== divId) return div;
        return {
          ...div,
          exercises: div.exercises.map(ex => (ex.id === exId ? { ...ex, [field]: value } : ex))
        };
      })
    }));
  };

  const handleRemovePrescribedExercise = (divId, exId) => {
    if (!activeStudent) return;
    setWorkoutsByStudent(prev => ({
      ...prev,
      [activeStudent.id]: (prev[activeStudent.id] || []).map(div => {
        if (div.id !== divId) return div;
        return {
          ...div,
          exercises: div.exercises.filter(ex => ex.id !== exId)
        };
      })
    }));
  };

  const handleConfirmPrescribeModal = (e) => {
    e.preventDefault();
    if (!prescribeModal) return;
    const form = e.target;
    const targetStId = form.targetStudentId.value;
    const targetDivId = form.targetDivisionId.value;
    addExerciseToStudentDivision(targetStId, targetDivId, prescribeModal, {
      sets: form.sets.value,
      reps: form.reps.value,
      load: form.load.value,
      rest: form.rest.value,
      method: form.method.value
    });
    const stObj = safeStudents.find(s => s.id === targetStId);
    setPrescribeModal(null);
    setWorkoutToast(`"${prescribeModal.name}" prescrito para ${stObj?.name || 'o aluno'}!`);
    setTimeout(() => setWorkoutToast(''), 3000);
  };

  const handleConfirmCloneDivision = (e) => {
    e.preventDefault();
    if (!cloneModal) return;
    const destStudentId = cloneModal.mode === 'student' ? cloneModal.targetStudentId : selectedStudent.id;
    const stepFactor =
      cloneModal.loadStep === '2.5'
        ? { type: 'add', val: 2.5 }
        : cloneModal.loadStep === '5'
        ? { type: 'add', val: 5 }
        : cloneModal.loadStep === '5pct'
        ? { type: 'pct', val: 0.05 }
        : null;

    const clonedDiv = {
      ...cloneModal.division,
      id: `div-${Date.now()}`,
      title: cloneModal.newTitle.trim() || `${cloneModal.division.title} (Cópia)`,
      exercises: (cloneModal.division.exercises || []).map((ex, idx) => {
        let nextLoad = ex.load;
        if (stepFactor) {
          const match = String(ex.load || '').match(/(\d+(?:[.,]\d+)?)/);
          if (match) {
            const num = parseFloat(match[1].replace(',', '.'));
            const unit = String(ex.load).replace(match[0], '').trim() || 'kg';
            const updatedNum =
              stepFactor.type === 'add'
                ? +(num + stepFactor.val).toFixed(1)
                : +(num * (1 + stepFactor.val)).toFixed(1);
            nextLoad = `${updatedNum} ${unit}`;
          }
        }
        return {
          ...ex,
          id: `we-${Date.now()}-${idx}`,
          load: nextLoad
        };
      })
    };

    setWorkoutsByStudent(prev => ({
      ...prev,
      [destStudentId]: [...(prev[destStudentId] || []), clonedDiv]
    }));
    setCloneModal(null);
    setWorkoutToast(`Ficha "${clonedDiv.title}" criada com sucesso!`);
    setTimeout(() => setWorkoutToast(''), 3000);
  };

  const handleOneClickPdfDownload = () => {
    setPdfToast('Abrindo visualização de impressão / salvar PDF A4...');
    setTimeout(() => {
      window.print();
      setTimeout(() => setPdfToast(''), 2500);
    }, 150);
  };

  const handleSaveLibraryExercise = (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      id: exerciseEditorModal?.id || `ex-${Date.now()}`,
      name: form.exName.value.trim(),
      muscle: form.exMuscle.value,
      duration: form.exDuration.value.trim() || '18s',
      videoUrl: form.exVideoUrl.value.trim(),
      tip: form.exTip.value.trim() || 'Execução controlada com amplitude completa.'
    };

    if (!payload.name) return;

    setExerciseLibrary(prev => {
      const exists = prev.some(item => item.id === payload.id);
      if (exists) {
        return prev.map(item => (item.id === payload.id ? payload : item));
      }
      return [payload, ...prev];
    });
    setExerciseEditorModal(null);
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    const form = e.target;
    const newSt = {
      id: `st-${Date.now()}`,
      name: form.studentName.value.trim(),
      phone: form.studentPhone.value.replace(/\D/g, '') || '5531999999999',
      plan: form.studentPlan.value,
      monthlyFee: Number(form.studentFee.value || 290),
      dueDate: form.studentDueDate.value || new Date().toISOString().split('T')[0],
      weight: Number(form.studentWeight.value || 75),
      height: Number(form.studentHeight.value || 175),
      bodyFat: 18.0,
      goal: form.studentGoal.value.trim() || 'Hipertrofia & Saúde',
      avatar:
        form.studentAvatar.value.trim() ||
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300&q=80',
      workoutPlan: 'Treino A/B Inicial',
      lastAccess: 'Agora'
    };

    if (!newSt.name) return;
    setStudents(prev => [...prev, newSt]);
    setSelectedStudentId(newSt.id);
    setShowAddStudent(false);
    setNewlyCreatedStudent(newSt);
  };

  const handleUpdateStudent = (e) => {
    e.preventDefault();
    if (!editingStudent) return;
    const form = e.target;
    const updated = {
      ...editingStudent,
      name: form.studentName.value.trim() || editingStudent.name,
      phone: form.studentPhone.value.replace(/\D/g, '') || editingStudent.phone,
      plan: form.studentPlan.value,
      monthlyFee: Number(form.studentFee.value || editingStudent.monthlyFee),
      dueDate: form.studentDueDate.value || editingStudent.dueDate,
      weight: Number(form.studentWeight.value || editingStudent.weight),
      height: Number(form.studentHeight.value || editingStudent.height),
      bodyFat: Number(form.studentBodyFat.value ?? editingStudent.bodyFat),
      goal: form.studentGoal.value.trim() || editingStudent.goal,
      avatar: form.studentAvatar.value.trim() || editingStudent.avatar
    };

    setStudents(prev => prev.map(st => (st.id === updated.id ? updated : st)));
    setEditingStudent(null);
    setConfirmDeleteStudentId(null);
  };

  const handleDeleteStudent = (studentId) => {
    if (safeStudents.length <= 1) return;
    const remaining = safeStudents.filter(st => st.id !== studentId);
    setStudents(remaining);
    if (selectedStudentId === studentId) {
      setSelectedStudentId('');
    }
    setEditingStudent(null);
    setConfirmDeleteStudentId(null);
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      trainerConfig,
      students,
      appointments,
      exerciseLibrary,
      workoutsByStudent,
      ledger,
      assessmentsByStudent,
      assessmentHistoryByStudent
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_fitconsult_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (parsed.trainerConfig) setTrainerConfig(prev => ({ ...prev, ...parsed.trainerConfig }));
        if (Array.isArray(parsed.students) && parsed.students.length > 0) setStudents(parsed.students);
        if (Array.isArray(parsed.appointments)) setAppointments(parsed.appointments);
        if (Array.isArray(parsed.exerciseLibrary) && parsed.exerciseLibrary.length > 0) setExerciseLibrary(parsed.exerciseLibrary);
        if (parsed.workoutsByStudent) setWorkoutsByStudent(parsed.workoutsByStudent);
        if (Array.isArray(parsed.ledger)) setLedger(parsed.ledger);
        if (parsed.assessmentsByStudent) setAssessmentsByStudent(parsed.assessmentsByStudent);
        if (parsed.assessmentHistoryByStudent) setAssessmentHistoryByStudent(parsed.assessmentHistoryByStudent);
      } catch {
        // ignora arquivo inválido
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetDemoData = () => {
    setTrainerConfig(defaultTrainerConfig);
    setStudents(initialStudents);
    setSelectedStudentId('');
    setAppointments(initialAppointments);
    setExerciseLibrary(initialExerciseLibrary);
    setWorkoutsByStudent(initialWorkouts);
    setLedger(initialLedger);
    setAssessmentsByStudent({ '1': defaultAssessment });
    setAssessmentHistoryByStudent({});
    localStorage.clear();
  };

  const mrrTotal = safeStudents.reduce((acc, s) => acc + Number(s.monthlyFee || 0), 0);
  const overdueCount = safeStudents.filter(s => getFinancialStatus(s.dueDate).level === 'overdue').length;
  const dueSoonCount = safeStudents.filter(s => getFinancialStatus(s.dueDate).level === 'dueSoon').length;

  const filteredStudents = safeStudents.filter(
    s =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.plan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredLibrary = exerciseLibrary.filter(ex => {
    const matchesMuscle = muscleFilter === 'Todos' || ex.muscle === muscleFilter;
    const q = librarySearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      ex.name.toLowerCase().includes(q) ||
      ex.muscle.toLowerCase().includes(q) ||
      ex.tip.toLowerCase().includes(q);
    return matchesMuscle && matchesQuery;
  });

  const adminFilteredAppointments = appointments
    .filter(a => (agendaFilterStudentId === 'all' ? true : a.studentId === agendaFilterStudentId))
    .filter(a => (agendaFilterStatus === 'all' ? true : a.status === agendaFilterStatus))
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));

  const selectedStudentAppointments = appointments
    .filter(a => a.studentId === selectedStudent.id)
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));

  const renderNoStudentSelectedCard = (contextLabel) => (
    <div className="bg-[#121215] border border-zinc-800 rounded-3xl p-8 sm:p-10 text-center max-w-xl mx-auto my-8 space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-[#86FE00]/15 border border-[#86FE00]/30 text-[#86FE00] flex items-center justify-center mx-auto">
        <Users className="w-7 h-7" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-black text-white">Nenhum aluno selecionado</h3>
        <p className="text-xs text-zinc-400">
          Selecione um aluno abaixo para abrir <strong className="text-zinc-200">{contextLabel}</strong>.
        </p>
      </div>
      <div className="max-w-sm mx-auto space-y-2.5">
        <select
          value=""
          onChange={(e) => setSelectedStudentId(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-xs font-bold text-white focus:outline-none focus:border-[#86FE00]"
        >
          <option value="" disabled>
            — Selecione um aluno da carteira —
          </option>
          {safeStudents.map(st => (
            <option key={st.id} value={st.id}>
              {st.name} ({st.plan})
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setShowAddStudent(true)}
          className="text-xs font-bold text-[#86FE00] hover:underline inline-flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" /> Ou cadastrar um novo aluno agora
        </button>
      </div>
    </div>
  );

  const renderStudentPortalContent = () => {
    const studentMonthCells = buildMonthCalendarGrid(studentCalendarMonthDate);
    const studentMonthLabel = studentCalendarMonthDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    const studentDayAppts = selectedStudentAppointments.filter(a => a.date === selectedStudentAgendaDate);
    const totalExercisesCount = currentStudentWorkouts.reduce((acc, d) => acc + (d.exercises?.length || 0), 0);

    return (
      <div className="bg-[#121215] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row min-h-[540px]">
          <aside className="w-full md:w-64 bg-zinc-950/90 border-b md:border-b-0 md:border-r border-zinc-800/90 p-4 flex flex-col justify-between shrink-0 space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-3">
                <img
                  src={selectedStudent.avatar}
                  alt={selectedStudent.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-[#86FE00] shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#86FE00] block">Aluno(a)</span>
                  <h3 className="text-xs font-black text-white truncate">{selectedStudent.name}</h3>
                  <p className="text-[10px] text-zinc-400 truncate">{selectedStudent.goal}</p>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 px-2 block mb-1.5">
                  Menu do Aluno
                </span>
                <button
                  type="button"
                  onClick={() => setStudentPortalSection('workouts')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                    studentPortalSection === 'workouts'
                      ? 'bg-[#86FE00] text-black'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 shrink-0" />
                    <span>Meus Treinos</span>
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${studentPortalSection === 'workouts' ? 'bg-black/20 text-black' : 'bg-zinc-800 text-[#86FE00]'}`}>
                    {currentStudentWorkouts.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudentPortalSection('agenda')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                    studentPortalSection === 'agenda'
                      ? 'bg-[#86FE00] text-black'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Calendário / Agenda</span>
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${studentPortalSection === 'agenda' ? 'bg-black/20 text-black' : 'bg-zinc-800 text-[#86FE00]'}`}>
                    {selectedStudentAppointments.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudentPortalSection('assessment')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                    studentPortalSection === 'assessment'
                      ? 'bg-[#86FE00] text-black'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Activity className="w-4 h-4 shrink-0" />
                    <span>Minha Avaliação</span>
                  </span>
                </button>
              </div>

              {studentPortalSection === 'workouts' && currentStudentWorkouts.length > 0 && (
                <div className="pt-3 border-t border-zinc-800/80 space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 px-2 block">
                    Divisões Prescritas
                  </span>
                  {currentStudentWorkouts.map((div, idx) => (
                    <a
                      key={div.id}
                      href={`#student-div-${div.id}`}
                      className="block px-3 py-2 rounded-xl bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800/80 text-[11px] text-zinc-200 transition truncate"
                    >
                      <strong className="text-[#86FE00] mr-1">{String.fromCharCode(65 + idx)}.</strong>
                      {div.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-3 text-[11px] space-y-1">
              <div className="text-zinc-400">Treinador Responsável</div>
              <div className="font-bold text-white">{trainerConfig.trainerName}</div>
              <div className="text-[10px] text-[#86FE00]">{trainerConfig.cref}</div>
            </div>
          </aside>

          <div className="flex-1 p-4 sm:p-6 space-y-5">
            {studentPortalSection === 'workouts' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-800">
                  <div>
                    <h4 className="text-base font-black text-white">Meus Treinos Prescritos</h4>
                    <p className="text-[11px] text-zinc-400">
                      {currentStudentWorkouts.length} divisão(ões) separada(s) • {totalExercisesCount} exercício(s)
                    </p>
                  </div>
                  {currentStudentWorkouts.length > 0 && (
                    <a
                      href={buildWorkoutWhatsAppLink(currentStudentWorkouts)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 px-3 py-2 rounded-xl text-xs font-bold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> Tirar Dúvida no WhatsApp
                    </a>
                  )}
                </div>

                {currentStudentWorkouts.length === 0 ? (
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 text-center text-xs text-zinc-400">
                    Nenhuma ficha de treino prescrita até o momento.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {currentStudentWorkouts.map((div, idx) => (
                      <div
                        key={div.id}
                        id={`student-div-${div.id}`}
                        className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden"
                      >
                        <div className="bg-zinc-900/90 px-4 py-3 border-b border-zinc-800 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-wider text-[#86FE00]">
                              Bloco {String.fromCharCode(65 + idx)} • {div.focus}
                            </span>
                            <h5 className="text-sm font-black text-white">{div.title}</h5>
                          </div>
                          <span className="text-[11px] font-bold text-zinc-400 bg-zinc-950 border border-zinc-800 px-2.5 py-1 rounded-full">
                            {div.exercises.length} exerc.
                          </span>
                        </div>
                        <div className="divide-y divide-zinc-800/70">
                          {div.exercises.map((ex, eIdx) => (
                            <div key={ex.id} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <div>
                                <div className="text-xs font-black text-white">
                                  <span className="text-[#86FE00] mr-1.5">{eIdx + 1}.</span>
                                  {ex.name}
                                </div>
                                <div className="text-[11px] text-zinc-400 mt-0.5">
                                  <strong className="text-zinc-200">{ex.sets}</strong> séries •{' '}
                                  <strong className="text-zinc-200">{ex.reps}</strong> reps • Carga:{' '}
                                  <strong className="text-[#86FE00]">{ex.load}</strong> • Pausa: {ex.rest}
                                  {ex.method && ex.method !== 'Convencional' ? ` • ${ex.method}` : ''}
                                </div>
                              </div>
                              {ex.videoUrl && (
                                <button
                                  type="button"
                                  onClick={() => setVideoModal(ex)}
                                  className="inline-flex items-center gap-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[11px] font-bold text-[#86FE00] px-3 py-1.5 rounded-xl shrink-0"
                                >
                                  <Play className="w-3.5 h-3.5" /> Ver Execução
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {studentPortalSection === 'agenda' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                  <div>
                    <h4 className="text-base font-black text-white">Meu Calendário & Agenda</h4>
                    <p className="text-[11px] text-zinc-400 capitalize">{studentMonthLabel}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setStudentCalendarMonthDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
                      }
                      className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setStudentCalendarMonthDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
                      }
                      className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-7 bg-zinc-950 border border-zinc-800 rounded-2xl p-3">
                    <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-black text-zinc-500 mb-2">
                      {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
                        <div key={d} className="py-1">{d}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {studentMonthCells.map((cell, idx) => {
                        if (!cell) return <div key={`empty-st-${idx}`} className="h-14 rounded-xl bg-zinc-900/20" />;
                        const dayList = selectedStudentAppointments.filter(a => a.date === cell.iso);
                        const isSelected = selectedStudentAgendaDate === cell.iso;
                        return (
                          <button
                            key={cell.iso}
                            type="button"
                            onClick={() => setSelectedStudentAgendaDate(cell.iso)}
                            className={`h-14 rounded-xl p-1.5 border text-left flex flex-col justify-between transition ${
                              isSelected
                                ? 'bg-[#86FE00]/15 border-[#86FE00] text-white'
                                : dayList.length > 0
                                ? 'bg-zinc-900 border-zinc-700 text-white hover:border-[#86FE00]/50'
                                : 'bg-zinc-950 border-zinc-800/70 text-zinc-400 hover:border-zinc-700'
                            }`}
                          >
                            <span className="text-[11px] font-black">{cell.day}</span>
                            {dayList.length > 0 && (
                              <span className="text-[9px] font-black bg-[#86FE00] text-black px-1.5 py-0.2 rounded-full self-start truncate max-w-full">
                                {dayList.length}x
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-3">
                    <h5 className="text-xs font-black text-white">
                      Horários em {new Date(`${selectedStudentAgendaDate}T00:00:00`).toLocaleDateString('pt-BR')}
                    </h5>
                    {studentDayAppts.length === 0 ? (
                      <p className="text-xs text-zinc-500 py-6 text-center">Nenhum atendimento marcado neste dia.</p>
                    ) : (
                      <div className="space-y-2.5">
                        {studentDayAppts.map(appt => (
                          <div key={appt.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 space-y-1 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-black text-[#86FE00]">{appt.time}</span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-200">
                                {appt.status}
                              </span>
                            </div>
                            <div className="font-bold text-white">{appt.type}</div>
                            <div className="text-[11px] text-zinc-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-zinc-500" /> {appt.location}
                            </div>
                            {appt.notes && <p className="text-[11px] text-zinc-400 pt-1">{appt.notes}</p>}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {studentPortalSection === 'assessment' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-800">
                  <div>
                    <h4 className="text-base font-black text-white">Minha Avaliação Física</h4>
                    <p className="text-[11px] text-zinc-400">
                      Composição corporal, medidas, testes e parecer postural
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPdfDocType('assessment');
                      setShowReportModal(true);
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#86FE00] text-black font-black px-3.5 py-2 rounded-xl text-xs"
                  >
                    <FileText className="w-3.5 h-3.5" /> Abrir Laudo PDF A4
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-3.5">
                    <span className="text-[10px] text-zinc-400 block">Peso Corporal</span>
                    <span className="text-xl font-black text-white">{assessmentData.weight} kg</span>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-3.5">
                    <span className="text-[10px] text-zinc-400 block">% Gordura</span>
                    <span className="text-xl font-black text-[#86FE00]">{bodyComp.bf}%</span>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-3.5">
                    <span className="text-[10px] text-zinc-400 block">Massa Magra</span>
                    <span className="text-xl font-black text-white">{bodyComp.leanMass} kg</span>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-3.5">
                    <span className="text-[10px] text-zinc-400 block">IMC / RCQ</span>
                    <span className="text-lg font-black text-zinc-200">{bodyComp.imc} • {bodyComp.rcq}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-2 text-xs">
                    <h5 className="font-black text-white uppercase text-[11px]">Testes & Flexibilidade</h5>
                    <p className="text-zinc-300">Banco de Wells: <strong className="text-[#86FE00]">{assessmentData.tests.wellsCm} cm</strong></p>
                    <p className="text-zinc-300">OHS: <strong>{assessmentData.tests.ohsScore}</strong></p>
                    <p className="text-zinc-400">Supino 1RM: {assessmentData.tests.bench1RM} kg • Agachamento 1RM: {assessmentData.tests.squat1RM} kg</p>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-2 text-xs">
                    <h5 className="font-black text-white uppercase text-[11px]">Análise Postural</h5>
                    {assessmentData.posturalDeviations?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {assessmentData.posturalDeviations.map(d => (
                          <span key={d} className="px-2 py-0.5 rounded-full bg-[#86FE00]/15 text-[#86FE00] text-[10px] font-bold">
                            {d}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="text-zinc-300">{assessmentData.postureNotes}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (!authSession) {
    return (
      <div className="min-h-screen bg-[#09090B] text-zinc-100 flex items-center justify-center p-4">
        <form onSubmit={handleLoginSubmit} className="bg-[#121215] border border-zinc-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#86FE00] text-black flex items-center justify-center font-black text-base">
              FC
            </div>
            <div>
              <h1 className="text-base font-black text-white">{trainerConfig.brandName}</h1>
              <p className="text-[11px] text-zinc-400">Acesso Administrador & Portal do Aluno</p>
            </div>
          </div>

          {!isSupabaseConfigured && (
            <div className="grid grid-cols-2 gap-2 bg-zinc-950 p-1 rounded-2xl border border-zinc-800 text-xs">
              <button
                type="button"
                onClick={() => setLoginRoleTab('admin')}
                className={`py-2 rounded-xl font-black transition ${
                  loginRoleTab === 'admin' ? 'bg-[#86FE00] text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Administrador
              </button>
              <button
                type="button"
                onClick={() => setLoginRoleTab('student')}
                className={`py-2 rounded-xl font-black transition ${
                  loginRoleTab === 'student' ? 'bg-[#86FE00] text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Sou Aluno(a)
              </button>
            </div>
          )}

          {loginError && (
            <div className="bg-red-500/15 border border-red-500/30 text-red-400 px-3 py-2 rounded-xl text-xs">
              {loginError}
            </div>
          )}

          <div className="space-y-3 text-xs">
            {!isSupabaseConfigured && loginRoleTab === 'student' && (
              <div>
                <label className="text-zinc-400 block mb-1">Selecione o Perfil do Aluno</label>
                <select
                  value={loginStudentId}
                  onChange={(e) => setLoginStudentId(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-white font-bold"
                >
                  {safeStudents.map(st => (
                    <option key={st.id} value={st.id}>{st.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="text-zinc-400 block mb-1">E-mail</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-white"
              />
            </div>

            <div>
              <label className="text-zinc-400 block mb-1">Senha</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-white"
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-[#86FE00] hover:bg-[#77e300] text-black font-black py-3 rounded-xl text-xs transition flex items-center justify-center gap-2">
            <Lock className="w-4 h-4" /> Entrar no Aplicativo
          </button>
        </form>
      </div>
    );
  }

  if (authSession.role === 'student') {
    return (
      <div className="min-h-screen bg-[#09090B] text-zinc-100">
        <header className="sticky top-0 z-30 bg-[#09090B]/95 backdrop-blur-md border-b border-zinc-800/80 px-4 py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {trainerConfig.logoUrl ? (
                <img src={trainerConfig.logoUrl} alt="Logo" className="w-9 h-9 rounded-xl object-cover border border-zinc-700" />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-[#86FE00] text-black flex items-center justify-center font-black text-xs">
                  FC
                </div>
              )}
              <div>
                <h1 className="text-sm font-black text-white">{trainerConfig.brandName}</h1>
                <span className="text-[10px] font-bold text-[#86FE00]">Área Exclusiva do Aluno</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-bold text-zinc-300 flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" /> Sair
            </button>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-6">
          {renderStudentPortalContent()}
        </main>
      </div>
    );
  }

  const adminMonthCells = buildMonthCalendarGrid(calendarMonthDate);
  const adminMonthLabel = calendarMonthDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  const selectedDayAppointments = adminFilteredAppointments.filter(a => a.date === selectedAgendaDate);

  const skinfoldReportRows = [
    { label: 'Peitoral', value: `${assessmentData.skinfolds.chest} mm` },
    { label: 'Axilar Média', value: `${assessmentData.skinfolds.midaxillary} mm` },
    { label: 'Tríceps', value: `${assessmentData.skinfolds.triceps} mm` },
    { label: 'Subescapular', value: `${assessmentData.skinfolds.subscapular} mm` },
    { label: 'Abdominal', value: `${assessmentData.skinfolds.abdomen} mm` },
    { label: 'Suprailíaca', value: `${assessmentData.skinfolds.suprailiac} mm` },
    { label: 'Coxa Medial', value: `${assessmentData.skinfolds.thigh} mm` },
    { label: 'Somatório Total (7 Dobras)', value: `${bodyComp.sum7} mm`, isSummary: true }
  ];

  const circumferenceReportRows = [
    { label: 'Escapular', value: `${assessmentData.circumferences.scapular} cm` },
    { label: 'Tórax', value: `${assessmentData.circumferences.chest} cm` },
    { label: 'Cintura', value: `${assessmentData.circumferences.waist} cm` },
    { label: 'Abdômen', value: `${assessmentData.circumferences.abdomen} cm` },
    { label: 'Quadril', value: `${assessmentData.circumferences.hip} cm` },
    { label: 'Braço Direito / Esquerdo', value: `Dir: ${assessmentData.circumferences.armRight} cm • Esq: ${assessmentData.circumferences.armLeft} cm` },
    { label: 'Antebraço Direito / Esquerdo', value: `Dir: ${assessmentData.circumferences.forearmRight} cm • Esq: ${assessmentData.circumferences.forearmLeft} cm` },
    { label: 'Coxa Direita / Esquerda', value: `Dir: ${assessmentData.circumferences.thighRight} cm • Esq: ${assessmentData.circumferences.thighLeft} cm` },
    { label: 'Panturrilha Direita / Esquerda', value: `Dir: ${assessmentData.circumferences.calfRight} cm • Esq: ${assessmentData.circumferences.calfLeft} cm` }
  ];

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 font-sans selection:bg-[#86FE00] selection:text-black">
      <header className="sticky top-0 z-30 bg-[#09090B]/95 backdrop-blur-md border-b border-zinc-800/80 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {trainerConfig.logoUrl ? (
                <img
                  src={trainerConfig.logoUrl}
                  alt={trainerConfig.brandName}
                  className="w-10 h-10 rounded-xl object-cover border border-zinc-700 shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-[#86FE00] text-black flex items-center justify-center font-black text-sm shrink-0">
                  FC
                </div>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-sm sm:text-base font-black text-white truncate">{trainerConfig.brandName}</h1>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">
                    <RefreshCw className="w-2.5 h-2.5 text-[#86FE00]" /> Salvo {lastSavedAt}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 truncate">
                  {trainerConfig.trainerName} • {trainerConfig.cref}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 lg:hidden">
              <button
                type="button"
                onClick={() => setShowTrainerSettings(true)}
                className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
                title="Configurações da Marca"
              >
                <Sliders className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
                title="Sair"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 flex-1 sm:flex-initial min-w-[210px]">
              <UserCheck className="w-4 h-4 text-[#86FE00] shrink-0 hidden sm:block" />
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full sm:w-60 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-[#86FE00]"
              >
                <option value="">— Selecione um aluno —</option>
                {safeStudents.map(st => (
                  <option key={st.id} value={st.id}>
                    {st.name}
                  </option>
                ))}
              </select>
              {activeStudent && (
                <>
                  <button
                    type="button"
                    onClick={() => setEditingStudent(activeStudent)}
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-[#86FE00]"
                    title="Editar Aluno"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedStudentId('')}
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white"
                    title="Limpar Seleção de Aluno"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowAddStudent(true)}
              className="bg-[#86FE00] hover:bg-[#77e300] text-black font-black px-3 py-2 rounded-xl text-xs flex items-center gap-1 transition"
            >
              <Plus className="w-3.5 h-3.5" /> Novo Aluno
            </button>

            <button
              type="button"
              onClick={() => {
                setPdfDocType(activeTab === 'workouts' ? 'workout' : 'assessment');
                setShowReportModal(true);
              }}
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition"
            >
              <FileText className="w-3.5 h-3.5 text-[#86FE00]" /> Laudo / PDF A4
            </button>

            <button
              type="button"
              onClick={() => setShowTrainerSettings(true)}
              className="hidden lg:inline-flex bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white font-bold px-3 py-2 rounded-xl text-xs items-center gap-1.5 transition"
            >
              <Sliders className="w-3.5 h-3.5 text-[#86FE00]" /> Marca & Pix
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="hidden lg:inline-flex bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white font-bold px-2.5 py-2 rounded-xl text-xs items-center gap-1 transition"
              title="Sair"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <nav className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto pt-3 pb-1">
          {[
            { id: 'dashboard', label: 'Visão Geral & CRM', icon: Users },
            { id: 'agenda', label: 'Agenda & Calendário', icon: Calendar },
            { id: 'workouts', label: 'Fichas de Treino', icon: Dumbbell },
            { id: 'library', label: 'Biblioteca & Vídeos', icon: Play },
            { id: 'assessment', label: 'Avaliação Física PRO', icon: Activity },
            { id: 'evolution', label: 'Evolução & Gráficos', icon: TrendingUp },
            { id: 'finance', label: 'Financeiro & Pix', icon: DollarSign },
            { id: 'studentApp', label: 'Visão App do Aluno', icon: Smartphone }
          ].map(tab => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
                  isActive
                    ? 'bg-[#86FE00] text-black font-black'
                    : 'bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-900 border border-zinc-800/70'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">Alunos Ativos</span>
                <div className="text-2xl font-black text-white">{safeStudents.length}</div>
                <span className="text-[11px] text-zinc-500">
                  {activeStudent ? `Selecionado: ${activeStudent.name}` : 'Nenhum aluno pré-selecionado'}
                </span>
              </div>
              <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">Receita Recorrente (MRR)</span>
                <div className="text-2xl font-black text-[#86FE00]">R$ {mrrTotal.toLocaleString('pt-BR')}</div>
                <span className="text-[11px] text-zinc-500">Mensalidades ativas</span>
              </div>
              <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">Vencendo em ≤ 5 Dias</span>
                <div className="text-2xl font-black text-amber-300">{dueSoonCount}</div>
                <span className="text-[11px] text-zinc-500">Lembretes no WhatsApp</span>
              </div>
              <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">Em Atraso</span>
                <div className="text-2xl font-black text-red-400">{overdueCount}</div>
                <span className="text-[11px] text-zinc-500">Cobrança Pix disponível</span>
              </div>
            </div>

            <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-white">Carteira de Alunos (CRM)</h2>
                  <p className="text-xs text-zinc-400">Clique em um aluno para selecioná-lo ou abrir suas fichas e avaliações.</p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar aluno ou plano..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#86FE00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {filteredStudents.map(st => {
                  const fin = getFinancialStatus(st.dueDate);
                  const isSelected = activeStudent?.id === st.id;
                  return (
                    <div
                      key={st.id}
                      onClick={() => setSelectedStudentId(st.id)}
                      className={`cursor-pointer rounded-2xl p-4 border transition space-y-3 ${
                        isSelected
                          ? 'bg-zinc-900 border-[#86FE00]'
                          : 'bg-zinc-950/90 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={st.avatar}
                            alt={st.name}
                            className="w-11 h-11 rounded-full object-cover border border-zinc-700 shrink-0"
                          />
                          <div className="min-w-0">
                            <h3 className="text-xs font-black text-white truncate">{st.name}</h3>
                            <p className="text-[11px] text-zinc-400 truncate">{st.plan}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${fin.badgeClass}`}>
                          {fin.label}
                        </span>
                      </div>

                      <div className="text-[11px] text-zinc-400 flex items-center justify-between pt-2 border-t border-zinc-800/80">
                        <span>Peso: <strong className="text-zinc-200">{st.weight} kg</strong></span>
                        <span>BF: <strong className="text-[#86FE00]">{st.bodyFat}%</strong></span>
                        <span>R$ <strong className="text-white">{st.monthlyFee}</strong></span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedStudentId(st.id);
                            setActiveTab('workouts');
                          }}
                          className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold py-1.5 rounded-xl text-[11px]"
                        >
                          Treinos
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedStudentId(st.id);
                            setActiveTab('assessment');
                          }}
                          className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[#86FE00] font-bold py-1.5 rounded-xl text-[11px]"
                        >
                          Avaliação
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingStudent(st)}
                          className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300"
                          title="Editar"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'agenda' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">Agenda & Calendário Mensal</h2>
                <p className="text-xs text-zinc-400 capitalize">{adminMonthLabel} • Clique em um dia para detalhar os horários</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={agendaFilterStudentId}
                  onChange={(e) => setAgendaFilterStudentId(e.target.value)}
                  className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs font-bold text-white"
                >
                  <option value="all">Todos os Alunos</option>
                  {safeStudents.map(st => <option key={st.id} value={st.id}>{st.name}</option>)}
                </select>
                <select
                  value={agendaFilterStatus}
                  onChange={(e) => setAgendaFilterStatus(e.target.value)}
                  className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs font-bold text-white"
                >
                  <option value="all">Todos os Status</option>
                  <option value="Confirmado">Confirmado</option>
                  <option value="Pendente">Pendente</option>
                  <option value="Concluído">Concluído</option>
                </select>
                <button
                  type="button"
                  onClick={() => setCalendarMonthDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarMonthDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {agendaToast && (
              <div className="bg-[#86FE00]/15 border border-[#86FE00]/40 text-[#86FE00] px-4 py-2.5 rounded-xl text-xs font-bold">
                {agendaToast}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-3">
                <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-black text-zinc-400">
                  {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
                    <div key={d} className="py-1">{d}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {adminMonthCells.map((cell, idx) => {
                    if (!cell) return <div key={`empty-${idx}`} className="h-24 rounded-xl bg-zinc-950/40" />;
                    const dayItems = adminFilteredAppointments.filter(a => a.date === cell.iso);
                    const isSelected = selectedAgendaDate === cell.iso;
                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        onClick={() => setSelectedAgendaDate(cell.iso)}
                        className={`h-24 rounded-xl p-2 border text-left flex flex-col justify-between transition ${
                          isSelected
                            ? 'bg-[#86FE00]/10 border-[#86FE00]'
                            : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-black ${isSelected ? 'text-[#86FE00]' : 'text-white'}`}>
                            {cell.day}
                          </span>
                          {dayItems.length > 0 && (
                            <span className="text-[10px] font-black bg-[#86FE00] text-black px-1.5 py-0.5 rounded-full">
                              {dayItems.length}
                            </span>
                          )}
                        </div>
                        <div className="space-y-1 overflow-hidden">
                          {dayItems.slice(0, 2).map(it => {
                            const st = safeStudents.find(s => s.id === it.studentId);
                            return (
                              <div key={it.id} className="text-[10px] truncate bg-zinc-900 text-zinc-200 px-1.5 py-0.5 rounded">
                                <strong className="text-[#86FE00] mr-1">{it.time}</strong>
                                {st?.name.split(' ')[0] || 'Aluno'}
                              </div>
                            );
                          })}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-3">
                  <h3 className="text-sm font-black text-white">
                    Detalhamento do Dia: {new Date(`${selectedAgendaDate}T00:00:00`).toLocaleDateString('pt-BR')}
                  </h3>

                  {selectedDayAppointments.length === 0 ? (
                    <p className="text-xs text-zinc-500 py-4 text-center">Nenhum horário agendado para este dia.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {selectedDayAppointments.map(appt => {
                        const st = safeStudents.find(s => s.id === appt.studentId);
                        return (
                          <div key={appt.id} className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-black text-[#86FE00]">{appt.time} • {st?.name || 'Aluno'}</span>
                              <button
                                type="button"
                                onClick={() => handleToggleAppointmentStatus(appt.id)}
                                className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-200 hover:text-[#86FE00]"
                              >
                                {appt.status}
                              </button>
                            </div>
                            <div className="font-bold text-white">{appt.type}</div>
                            <div className="text-[11px] text-zinc-400">{appt.location}</div>
                            {appt.notes && <p className="text-[11px] text-zinc-400">{appt.notes}</p>}
                            <div className="flex items-center justify-between pt-1">
                              {st && (
                                <a
                                  href={buildAppointmentWhatsAppLink(appt, st)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:underline"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" /> Confirmar no Whats
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteAppointment(appt.id)}
                                className="text-zinc-500 hover:text-red-400"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <form onSubmit={handleCreateAppointment} className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-3 text-xs">
                  <h3 className="text-sm font-black text-white">Novo Agendamento</h3>
                  <div>
                    <label className="text-zinc-400 block mb-1">Aluno</label>
                    <select name="agStudentId" defaultValue={selectedStudent.id} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white">
                      {safeStudents.map(st => <option key={st.id} value={st.id}>{st.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-zinc-400 block mb-1">Data</label>
                      <input name="agDate" type="date" required defaultValue={selectedAgendaDate} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                    </div>
                    <div>
                      <label className="text-zinc-400 block mb-1">Horário</label>
                      <input name="agTime" type="time" required defaultValue="09:00" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                    </div>
                  </div>
                  <div>
                    <label className="text-zinc-400 block mb-1">Tipo de Atendimento</label>
                    <select name="agType" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white">
                      <option>Avaliação Física Presencial</option>
                      <option>Treino Presencial (Personal)</option>
                      <option>Check-in & Ajuste de Periodização</option>
                      <option>Reavaliação Online</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-zinc-400 block mb-1">Local</label>
                    <input name="agLocation" defaultValue="Studio HAF / Academia Central" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                  </div>
                  <div>
                    <label className="text-zinc-400 block mb-1">Observações</label>
                    <input name="agNotes" placeholder="Ex: trazer tênis, avaliação de dobras..." className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                  </div>
                  <button type="submit" className="w-full bg-[#86FE00] text-black font-black py-2.5 rounded-xl">
                    Agendar Horário
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'workouts' && (
          !activeStudent ? (
            renderNoStudentSelectedCard('as Fichas de Treino')
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-white">Fichas de Treino — {selectedStudent.name}</h2>
                  <p className="text-xs text-zinc-400">Objetivo: {selectedStudent.goal}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewDivisionInput(prev => !prev)}
                    className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#86FE00]" /> Nova Divisão
                  </button>
                  {currentStudentWorkouts.length > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleCopyWorkoutText(currentStudentWorkouts, 'all')}
                        className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5"
                      >
                        {copiedWorkoutId === 'all' ? <Check className="w-3.5 h-3.5 text-[#86FE00]" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedWorkoutId === 'all' ? 'Copiado!' : 'Copiar Ficha'}
                      </button>
                      <a
                        href={buildWorkoutWhatsAppLink(currentStudentWorkouts)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#86FE00] hover:bg-[#77e300] text-black font-black px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> Enviar no WhatsApp
                      </a>
                    </>
                  )}
                </div>
              </div>

              {workoutToast && (
                <div className="bg-[#86FE00]/15 border border-[#86FE00]/40 text-[#86FE00] px-4 py-2.5 rounded-xl text-xs font-bold">
                  {workoutToast}
                </div>
              )}

              {showNewDivisionInput && (
                <form onSubmit={handleCreateDivision} className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <input
                    type="text"
                    required
                    value={newDivisionTitle}
                    onChange={(e) => setNewDivisionTitle(e.target.value)}
                    placeholder="Ex: Treino C — Pernas & Glúteos"
                    className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                  <input
                    type="text"
                    value={newDivisionFocus}
                    onChange={(e) => setNewDivisionFocus(e.target.value)}
                    placeholder="Foco (Ex: Hipertrofia)"
                    className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                  <button type="submit" className="bg-[#86FE00] text-black font-black rounded-xl py-2">
                    Criar Divisão
                  </button>
                </form>
              )}

              <form onSubmit={handleQuickAddExercise} className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="text-zinc-400 block mb-1">Exercício da Biblioteca</label>
                  <select
                    value={quickExerciseId}
                    onChange={(e) => setQuickExerciseId(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold"
                  >
                    {exerciseLibrary.map(ex => (
                      <option key={ex.id} value={ex.id}>{ex.name} ({ex.muscle})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Divisão de Destino</label>
                  <select
                    value={quickDivisionId || currentStudentWorkouts[0]?.id || ''}
                    onChange={(e) => setQuickDivisionId(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold"
                  >
                    {currentStudentWorkouts.map(d => <option key={d.id} value={d.id}>{d.title}</option>)}
                  </select>
                </div>
                <div className="flex items-end">
                  <button type="submit" className="w-full bg-[#86FE00] text-black font-black py-2 px-4 rounded-xl">
                    + Adicionar à Ficha
                  </button>
                </div>
              </form>

              <div className="space-y-4">
                {currentStudentWorkouts.map(div => (
                  <div key={div.id} className="bg-[#121215] border border-zinc-800 rounded-2xl overflow-hidden">
                    <div className="bg-zinc-900/90 px-4 py-3 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#86FE00]">{div.focus}</span>
                        <h3 className="text-sm font-black text-white">{div.title}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setCloneModal({
                              mode: 'cycle',
                              division: div,
                              targetStudentId: selectedStudent.id,
                              newTitle: `${div.title} — Ciclo 2`,
                              loadStep: '2.5'
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 text-[11px] font-bold text-zinc-200 flex items-center gap-1"
                        >
                          <CopyPlus className="w-3.5 h-3.5 text-[#86FE00]" /> Novo Ciclo
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setCloneModal({
                              mode: 'student',
                              division: div,
                              targetStudentId: safeStudents[0].id,
                              newTitle: div.title,
                              loadStep: ''
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 text-[11px] font-bold text-zinc-200"
                        >
                          Copiar p/ Aluno
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteDivision(div.id)}
                          className="p-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-500 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="divide-y divide-zinc-800/70 text-xs">
                      {(div.exercises || []).map(ex => (
                        <div key={ex.id} className="p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                          <div className="sm:col-span-4 font-bold text-white flex items-center gap-2">
                            <span>{ex.name}</span>
                            {ex.videoUrl && (
                              <button
                                type="button"
                                onClick={() => setVideoModal(ex)}
                                className="text-[#86FE00] hover:underline inline-flex items-center gap-0.5 text-[11px]"
                              >
                                <Play className="w-3 h-3" /> Vídeo
                              </button>
                            )}
                          </div>
                          <input
                            value={ex.sets}
                            onChange={(e) => handleUpdatePrescribedExercise(div.id, ex.id, 'sets', e.target.value)}
                            className="sm:col-span-1 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-white text-center"
                            title="Séries"
                          />
                          <input
                            value={ex.reps}
                            onChange={(e) => handleUpdatePrescribedExercise(div.id, ex.id, 'reps', e.target.value)}
                            className="sm:col-span-2 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-white text-center"
                            title="Repetições"
                          />
                          <input
                            value={ex.load}
                            onChange={(e) => handleUpdatePrescribedExercise(div.id, ex.id, 'load', e.target.value)}
                            className="sm:col-span-2 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-[#86FE00] font-bold text-center"
                            title="Carga"
                          />
                          <input
                            value={ex.method}
                            onChange={(e) => handleUpdatePrescribedExercise(div.id, ex.id, 'method', e.target.value)}
                            className="sm:col-span-2 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-zinc-300"
                            title="Método"
                          />
                          <div className="sm:col-span-1 text-right">
                            <button
                              type="button"
                              onClick={() => handleRemovePrescribedExercise(div.id, ex.id)}
                              className="p-1.5 text-zinc-500 hover:text-red-400"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}

        {activeTab === 'library' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">Biblioteca de Exercícios & Vídeos</h2>
                <p className="text-xs text-zinc-400">Cadastre vídeos demonstrativos e prescreva diretamente nas fichas.</p>
              </div>
              <button
                type="button"
                onClick={() => setExerciseEditorModal({ name: '', muscle: 'Peitoral', duration: '18s', videoUrl: '', tip: '' })}
                className="bg-[#86FE00] text-black font-black px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Novo Exercício
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {['Todos', 'Peitoral', 'Costas', 'Quadríceps', 'Glúteos', 'Ombros', 'Bíceps', 'Tríceps'].map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMuscleFilter(m)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${
                      muscleFilter === m ? 'bg-[#86FE00] text-black font-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={librarySearch}
                onChange={(e) => setLibrarySearch(e.target.value)}
                placeholder="Buscar exercício ou dica..."
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white w-full sm:w-60"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredLibrary.map(ex => (
                <div key={ex.id} className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-[#86FE00]">{ex.muscle}</span>
                      <span className="text-[10px] text-zinc-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {ex.duration}
                      </span>
                    </div>
                    <h3 className="text-sm font-black text-white">{ex.name}</h3>
                    <p className="text-xs text-zinc-400">{ex.tip}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80">
                    {ex.videoUrl && (
                      <button
                        type="button"
                        onClick={() => setVideoModal(ex)}
                        className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-[#86FE00] flex items-center gap-1"
                      >
                        <Play className="w-3.5 h-3.5" /> Vídeo
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setPrescribeModal(ex)}
                      className="flex-1 px-3 py-1.5 rounded-xl bg-[#86FE00] hover:bg-[#77e300] text-black font-black text-xs"
                    >
                      Prescrever
                    </button>
                    <button
                      type="button"
                      onClick={() => setExerciseEditorModal(ex)}
                      className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'assessment' && (
          !activeStudent ? (
            renderNoStudentSelectedCard('a Avaliação Física PRO')
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-white">Avaliação Física PRO — {selectedStudent.name}</h2>
                  <p className="text-xs text-zinc-400">Anamnese completa, bioimpedância, dobras, perimetria, testes e postura</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveAssessmentSnapshot}
                    className="bg-[#86FE00] hover:bg-[#77e300] text-black font-black px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Salvar Avaliação no Histórico
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPdfDocType('assessment');
                      setShowReportModal(true);
                    }}
                    className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5"
                  >
                    <FileText className="w-4 h-4 text-[#86FE00]" /> Gerar Laudo PDF A4
                  </button>
                </div>
              </div>

              {assessmentSavedToast && (
                <div className="bg-[#86FE00]/15 border border-[#86FE00]/40 text-[#86FE00] px-4 py-2.5 rounded-xl text-xs font-bold">
                  {assessmentSavedToast}
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { step: 1, label: '1. Anamnese & Bio' },
                  { step: 2, label: '2. Dobras Cutâneas' },
                  { step: 3, label: '3. Circunferências' },
                  { step: 4, label: '4. Testes & Postura' }
                ].map(s => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setAssessmentStep(s.step)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-black transition ${
                      assessmentStep === s.step
                        ? 'bg-[#86FE00] text-black'
                        : 'bg-[#121215] text-zinc-400 border border-zinc-800 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-[#121215] border border-zinc-800 rounded-2xl p-5 space-y-4">
                  {assessmentStep === 1 && (
                    <div className="space-y-4 text-xs">
                      <h3 className="text-sm font-black text-white">Dados Antropométricos, Sinais Vitais & Anamnese</h3>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div>
                          <label className="text-zinc-400 block mb-1">Sexo Biológico</label>
                          <select
                            value={assessmentData.gender}
                            onChange={(e) => setAssessmentData(prev => ({ ...prev, gender: e.target.value }))}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold"
                          >
                            <option value="M">Masculino</option>
                            <option value="F">Feminino</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-zinc-400 block mb-1">Data de Nascimento</label>
                          <input
                            type="date"
                            value={assessmentData.birthDate || ''}
                            onChange={(e) => {
                              const bd = e.target.value;
                              const calcAge = calculateAgeFromBirthDate(bd);
                              setAssessmentData(prev => ({
                                ...prev,
                                birthDate: bd,
                                age: calcAge !== null ? calcAge : prev.age
                              }));
                            }}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-zinc-400 block mb-1">Idade (anos)</label>
                          <input
                            type="number"
                            value={assessmentData.age}
                            onChange={(e) => setAssessmentData(prev => ({ ...prev, age: Number(e.target.value) }))}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-zinc-400 block mb-1">Protocolo</label>
                          <select
                            value={assessmentData.protocol}
                            onChange={(e) => setAssessmentData(prev => ({ ...prev, protocol: e.target.value }))}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          >
                            <option value="pollock7">Pollock 7 Dobras</option>
                            <option value="faulkner">Faulkner 4 Dobras</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div>
                          <label className="text-zinc-400 block mb-1">Peso Atual (kg)</label>
                          <input
                            type="number"
                            step="0.1"
                            value={assessmentData.weight}
                            onChange={(e) => setAssessmentData(prev => ({ ...prev, weight: Number(e.target.value) }))}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-[#86FE00] font-black"
                          />
                        </div>
                        <div>
                          <label className="text-zinc-400 block mb-1">Altura (cm)</label>
                          <input
                            type="number"
                            value={assessmentData.height}
                            onChange={(e) => setAssessmentData(prev => ({ ...prev, height: Number(e.target.value) }))}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-zinc-400 block mb-1">PA (mmHg)</label>
                          <input
                            value={assessmentData.vitals.bloodPressure}
                            onChange={(e) =>
                              setAssessmentData(prev => ({
                                ...prev,
                                vitals: { ...prev.vitals, bloodPressure: e.target.value }
                              }))
                            }
                            placeholder="120/80"
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-zinc-400 block mb-1">FE / FC Repouso (bpm)</label>
                          <input
                            type="number"
                            value={assessmentData.vitals.restingHeartRate}
                            onChange={(e) =>
                              setAssessmentData(prev => ({
                                ...prev,
                                vitals: { ...prev.vitals, restingHeartRate: Number(e.target.value) }
                              }))
                            }
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <div className="sm:col-span-2">
                          <label className="text-zinc-400 block mb-1">Profissão / Ocupação</label>
                          <input
                            value={assessmentData.anamnesis.profession}
                            onChange={(e) =>
                              setAssessmentData(prev => ({
                                ...prev,
                                anamnesis: { ...prev.anamnesis, profession: e.target.value }
                              }))
                            }
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-zinc-400 block mb-1">Horas Trabalhadas/Dia</label>
                          <input
                            value={assessmentData.anamnesis.workHoursPerDay}
                            onChange={(e) =>
                              setAssessmentData(prev => ({
                                ...prev,
                                anamnesis: { ...prev.anamnesis, workHoursPerDay: e.target.value }
                              }))
                            }
                            placeholder="Ex: 8h"
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-zinc-400 block mb-1">Horas de Sono/Dia</label>
                          <input
                            value={assessmentData.anamnesis.sleepHours}
                            onChange={(e) =>
                              setAssessmentData(prev => ({
                                ...prev,
                                anamnesis: { ...prev.anamnesis, sleepHours: e.target.value }
                              }))
                            }
                            placeholder="Ex: 7h30"
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-zinc-400 block mb-1">As horas de sono são suficientes?</label>
                        <select
                          value={assessmentData.anamnesis.sleepSufficient}
                          onChange={(e) =>
                            setAssessmentData(prev => ({
                              ...prev,
                              anamnesis: { ...prev.anamnesis, sleepSufficient: e.target.value }
                            }))
                          }
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                        >
                          <option>Sim, acorda disposto(a)</option>
                          <option>Parcialmente suficientes</option>
                          <option>Não, cansaço frequente</option>
                        </select>
                      </div>

                      <div className="pt-3 border-t border-zinc-800 space-y-2.5">
                        <label className="text-zinc-300 font-bold block">Histórico de Saúde / Doenças Comuns</label>
                        <div className="flex flex-wrap gap-1.5">
                          {commonHealthConditions.map(cond => {
                            const active = (assessmentData.anamnesis.healthConditions || []).includes(cond);
                            return (
                              <button
                                key={cond}
                                type="button"
                                onClick={() => handleToggleHealthCondition(cond)}
                                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                                  active
                                    ? 'bg-[#86FE00] text-black border-[#86FE00]'
                                    : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-600'
                                }`}
                              >
                                {cond}
                              </button>
                            );
                          })}
                        </div>

                        <div>
                          <label className="text-zinc-400 block mb-1">
                            Outras doenças ou medicamentos em uso contínuo
                          </label>
                          <input
                            type="text"
                            placeholder="Descreva outras condições clínicas ou medicações..."
                            value={assessmentData.anamnesis.otherHealthConditions || ''}
                            onChange={(e) =>
                              setAssessmentData(prev => ({
                                ...prev,
                                anamnesis: { ...prev.anamnesis, otherHealthConditions: e.target.value }
                              }))
                            }
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                          <div>
                            <label className="text-zinc-400 block mb-1">Já realizou cirurgia?</label>
                            <select
                              value={assessmentData.anamnesis.hasSurgery || 'Não'}
                              onChange={(e) =>
                                setAssessmentData(prev => ({
                                  ...prev,
                                  anamnesis: { ...prev.anamnesis, hasSurgery: e.target.value }
                                }))
                              }
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                            >
                              <option value="Não">Não</option>
                              <option value="Sim">Sim</option>
                              <option value="Em recuperação">Em recuperação / reabilitação</option>
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label className="text-zinc-400 block mb-1">Quais cirurgias realizou? (tipo / ano / observações)</label>
                            <input
                              type="text"
                              placeholder="Ex: Apendicectomia (2019), Artroscopia de joelho (2022)..."
                              value={assessmentData.anamnesis.surgeriesDetails || ''}
                              onChange={(e) =>
                                setAssessmentData(prev => ({
                                  ...prev,
                                  anamnesis: { ...prev.anamnesis, surgeriesDetails: e.target.value }
                                }))
                              }
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="text-zinc-400 block mb-1">Histórico de Lesões / Restrições Articulares</label>
                        <textarea
                          rows={2}
                          value={assessmentData.anamnesis.injuries}
                          onChange={(e) => setAssessmentData(prev => ({ ...prev, anamnesis: { ...prev.anamnesis, injuries: e.target.value } }))}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                        />
                      </div>

                      <div className="pt-4 border-t border-zinc-800 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Scale className="w-4 h-4 text-[#86FE00]" />
                            <h4 className="text-xs font-black uppercase tracking-wider text-white">
                              Bioimpedância (Pareamento Bluetooth ou Manual)
                            </h4>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handlePairBluetoothScale}
                              disabled={isConnectingScale}
                              className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 font-bold text-[11px] flex items-center gap-1.5 transition"
                            >
                              <Bluetooth className="w-3.5 h-3.5" />
                              {isConnectingScale ? 'Buscando Balança...' : 'Parear Balança BLE'}
                            </button>
                            <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-zinc-300 cursor-pointer bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 rounded-xl">
                              <input
                                type="checkbox"
                                checked={Boolean(assessmentData.bioimpedance?.enabled)}
                                onChange={(e) =>
                                  setAssessmentData(prev => ({
                                    ...prev,
                                    bioimpedance: { ...prev.bioimpedance, enabled: e.target.checked }
                                  }))
                                }
                                className="accent-[#86FE00]"
                              />
                              Incluir no Laudo
                            </label>
                          </div>
                        </div>

                        {bioScaleStatus && (
                          <div className="bg-sky-500/10 border border-sky-500/30 text-sky-300 px-3 py-2 rounded-xl text-[11px]">
                            {bioScaleStatus}
                          </div>
                        )}

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="text-zinc-400 block mb-1">% Gordura (Bioimpedância)</label>
                            <input
                              type="number"
                              step="0.1"
                              value={assessmentData.bioimpedance.bodyFatPct}
                              onChange={(e) =>
                                setAssessmentData(prev => ({
                                  ...prev,
                                  bioimpedance: { ...prev.bioimpedance, enabled: true, bodyFatPct: Number(e.target.value) }
                                }))
                              }
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-[#86FE00] font-bold"
                            />
                          </div>
                          <div>
                            <label className="text-zinc-400 block mb-1">Massa Muscular (kg)</label>
                            <input
                              type="number"
                              step="0.1"
                              value={assessmentData.bioimpedance.muscleMassKg}
                              onChange={(e) =>
                                setAssessmentData(prev => ({
                                  ...prev,
                                  bioimpedance: { ...prev.bioimpedance, enabled: true, muscleMassKg: Number(e.target.value) }
                                }))
                              }
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold"
                            />
                          </div>
                          <div>
                            <label className="text-zinc-400 block mb-1">Gordura Visceral (Nível)</label>
                            <input
                              type="number"
                              value={assessmentData.bioimpedance.visceralFat}
                              onChange={(e) =>
                                setAssessmentData(prev => ({
                                  ...prev,
                                  bioimpedance: { ...prev.bioimpedance, enabled: true, visceralFat: Number(e.target.value) }
                                }))
                              }
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold"
                            />
                          </div>
                          <div>
                            <label className="text-zinc-400 block mb-1">Água Corporal (%)</label>
                            <input
                              type="number"
                              step="0.1"
                              value={assessmentData.bioimpedance.bodyWaterPct}
                              onChange={(e) =>
                                setAssessmentData(prev => ({
                                  ...prev,
                                  bioimpedance: { ...prev.bioimpedance, enabled: true, bodyWaterPct: Number(e.target.value) }
                                }))
                              }
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-zinc-400 block mb-1">Taxa Metabólica Basal (kcal)</label>
                            <input
                              type="number"
                              value={assessmentData.bioimpedance.bmrKcal}
                              onChange={(e) =>
                                setAssessmentData(prev => ({
                                  ...prev,
                                  bioimpedance: { ...prev.bioimpedance, enabled: true, bmrKcal: Number(e.target.value) }
                                }))
                              }
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-zinc-400 block mb-1">Idade Metabólica (anos)</label>
                            <input
                              type="number"
                              value={assessmentData.bioimpedance.metabolicAge}
                              onChange={(e) =>
                                setAssessmentData(prev => ({
                                  ...prev,
                                  bioimpedance: { ...prev.bioimpedance, enabled: true, metabolicAge: Number(e.target.value) }
                                }))
                              }
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {assessmentStep === 2 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <h3 className="text-sm font-black text-white">Dobras Cutâneas (mm) — Guia Anatômico de Pegada</h3>
                          <p className="text-[11px] text-zinc-400">Cada card indica o ponto anatômico exato e o ângulo da pinça do adipômetro.</p>
                        </div>
                        <span className="text-xs font-bold text-[#86FE00]">Somatório 7 Dobras: {bodyComp.sum7} mm</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {[
                          { key: 'chest', label: 'Peitoral' },
                          { key: 'midaxillary', label: 'Axilar Média' },
                          { key: 'triceps', label: 'Tríceps' },
                          { key: 'subscapular', label: 'Subescapular' },
                          { key: 'abdomen', label: 'Abdominal' },
                          { key: 'suprailiac', label: 'Suprailíaca' },
                          { key: 'thigh', label: 'Coxa Medial' }
                        ].map(item => (
                          <div key={item.key} className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-3 space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <label className="text-xs font-black text-white">{item.label} (mm)</label>
                              <input
                                type="number"
                                step="0.5"
                                value={assessmentData.skinfolds[item.key]}
                                onChange={(e) =>
                                  setAssessmentData(prev => ({
                                    ...prev,
                                    skinfolds: { ...prev.skinfolds, [item.key]: Number(e.target.value) }
                                  }))
                                }
                                className="w-24 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-right text-[#86FE00] font-black focus:outline-none focus:border-[#86FE00]"
                              />
                            </div>
                            <SkinfoldGuideIllustration type={item.key} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {assessmentStep === 3 && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-black text-white">Perimetria & Circunferências (cm) — Guia da Fita Métrica</h3>
                        <p className="text-[11px] text-zinc-400">Referência visual do posicionamento horizontal da fita métrica em cada segmento.</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {[
                          { key: 'scapular', label: 'Escapular' },
                          { key: 'chest', label: 'Tórax' },
                          { key: 'waist', label: 'Cintura' },
                          { key: 'abdomen', label: 'Abdômen' },
                          { key: 'hip', label: 'Quadril' },
                          { key: 'armRight', label: 'Braço Direito' },
                          { key: 'armLeft', label: 'Braço Esquerdo' },
                          { key: 'forearmRight', label: 'Antebraço Direito' },
                          { key: 'forearmLeft', label: 'Antebraço Esquerdo' },
                          { key: 'thighRight', label: 'Coxa Direita' },
                          { key: 'thighLeft', label: 'Coxa Esquerda' },
                          { key: 'calfRight', label: 'Panturrilha Direita' },
                          { key: 'calfLeft', label: 'Panturrilha Esquerda' }
                        ].map(item => (
                          <div key={item.key} className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-3 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <label className="text-xs font-black text-white">{item.label} (cm)</label>
                              <input
                                type="number"
                                step="0.1"
                                value={assessmentData.circumferences[item.key]}
                                onChange={(e) =>
                                  setAssessmentData(prev => ({
                                    ...prev,
                                    circumferences: { ...prev.circumferences, [item.key]: Number(e.target.value) }
                                  }))
                                }
                                className="w-20 bg-zinc-900 border border-zinc-700 rounded-xl px-2.5 py-1.5 text-xs text-right text-[#86FE00] font-black"
                              />
                            </div>
                            <CircumferenceGuideIllustration type={item.key} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {assessmentStep === 4 && (
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <h3 className="text-sm font-black text-white">Testes Físicos, Mobilidade (Banco de Wells) & OHS</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="text-[11px] text-zinc-400 block mb-1">Banco de Wells (cm)</label>
                            <input
                              type="number"
                              step="0.5"
                              value={assessmentData.tests.wellsCm}
                              onChange={(e) => setAssessmentData(prev => ({ ...prev, tests: { ...prev.tests, wellsCm: Number(e.target.value) } }))}
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-[#86FE00] font-bold"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="text-[11px] text-zinc-400 block mb-1">OHS — Overhead Squat (Agachamento com Braços Elevados)</label>
                            <select
                              value={assessmentData.tests.ohsScore}
                              onChange={(e) => setAssessmentData(prev => ({ ...prev, tests: { ...prev.tests, ohsScore: e.target.value } }))}
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white font-bold"
                            >
                              <option>Grau 3 — Execução limpa sem compensações</option>
                              <option>Grau 2 — Compensação leve (tronco inclinado)</option>
                              <option>Grau 1 — Compensação moderada (valgo / braços caem / calcanhar sobe)</option>
                              <option>Grau 0 — Dor ou incapacidade de executar</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-[11px] text-zinc-400 block mb-1">Supino 1RM (kg)</label>
                            <input
                              type="number"
                              value={assessmentData.tests.bench1RM}
                              onChange={(e) => setAssessmentData(prev => ({ ...prev, tests: { ...prev.tests, bench1RM: Number(e.target.value) } }))}
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] text-zinc-400 block mb-1">Agachamento 1RM (kg)</label>
                            <input
                              type="number"
                              value={assessmentData.tests.squat1RM}
                              onChange={(e) => setAssessmentData(prev => ({ ...prev, tests: { ...prev.tests, squat1RM: Number(e.target.value) } }))}
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] text-zinc-400 block mb-1">Prancha Core (seg)</label>
                            <input
                              type="number"
                              value={assessmentData.tests.plankSeconds}
                              onChange={(e) => setAssessmentData(prev => ({ ...prev, tests: { ...prev.tests, plankSeconds: Number(e.target.value) } }))}
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-zinc-800 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-black uppercase tracking-wider text-[#86FE00]">
                            Análise Postural por Segmento — Marcar Desvios Identificados
                          </h4>
                          <span className="text-[11px] text-zinc-400">
                            {assessmentData.posturalDeviations?.length || 0} marcado(s)
                          </span>
                        </div>

                        <div className="space-y-3">
                          {posturalDeviationCategories.map(group => (
                            <div key={group.region} className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-3 space-y-2">
                              <span className="text-[11px] font-black uppercase tracking-wider text-zinc-300 block">
                                {group.region}
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {group.items.map(dev => {
                                  const isMarked = (assessmentData.posturalDeviations || []).includes(dev);
                                  return (
                                    <div
                                      key={dev}
                                      className={`rounded-xl p-2 border transition ${
                                        isMarked
                                          ? 'bg-[#86FE00]/10 border-[#86FE00]'
                                          : 'bg-zinc-900/70 border-zinc-800'
                                      }`}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => handleTogglePosturalDeviation(dev)}
                                        className={`w-full px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition flex items-center justify-between gap-1.5 text-left ${
                                          isMarked
                                            ? 'bg-[#86FE00] text-black border-[#86FE00]'
                                            : 'bg-zinc-950 text-zinc-200 border-zinc-800 hover:border-zinc-600'
                                        }`}
                                      >
                                        <span>{dev}</span>
                                        {isMarked && <Check className="w-3.5 h-3.5 shrink-0" />}
                                      </button>
                                      <PosturalDeviationIllustration deviation={dev} />
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div>
                          <label className="text-[11px] text-zinc-400 block mb-1">Descrição Detalhada dos Desvios & Observações</label>
                          <textarea
                            rows={2}
                            value={assessmentData.postureNotes}
                            onChange={(e) => setAssessmentData(prev => ({ ...prev, postureNotes: e.target.value }))}
                            placeholder="Descreva assimetrias, compensações no OHS, mobilidade de tornozelo/ombro..."
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-zinc-800 space-y-3">
                        <h4 className="text-xs font-black uppercase tracking-wider text-[#86FE00]">
                          Registro Fotográfico Postural (4 Ângulos)
                        </h4>
                        {photoUploadError && (
                          <div className="bg-red-500/15 border border-red-500/30 text-red-400 px-3 py-2 rounded-xl text-xs">
                            {photoUploadError}
                          </div>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {[
                            { key: 'frontal', label: '1. Frontal' },
                            { key: 'rightSide', label: '2. Lado Direito' },
                            { key: 'posterior', label: '3. Posterior' },
                            { key: 'leftSide', label: '4. Lado Esquerdo' }
                          ].map(slot => {
                            const photoVal = assessmentData.photos?.[slot.key] || '';
                            return (
                              <div key={slot.key} className="bg-zinc-950 border border-zinc-800 rounded-xl p-2 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-white">{slot.label}</span>
                                  {photoVal && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setAssessmentData(prev => ({
                                          ...prev,
                                          photos: { ...(prev.photos || {}), [slot.key]: '' }
                                        }))
                                      }
                                      className="text-[10px] text-red-400 hover:underline"
                                    >
                                      Limpar
                                    </button>
                                  )}
                                </div>

                                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-zinc-900 border border-dashed border-zinc-700 flex items-center justify-center relative">
                                  {photoVal ? (
                                    <img src={photoVal} alt={slot.label} className="w-full h-full object-cover" />
                                  ) : (
                                    <div className="text-center p-2 space-y-1">
                                      <Camera className="w-5 h-5 text-zinc-600 mx-auto" />
                                      <span className="text-[10px] text-zinc-500 block">Sem foto</span>
                                    </div>
                                  )}
                                </div>

                                <label className="w-full cursor-pointer flex items-center justify-center gap-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[#86FE00] py-1.5 rounded-lg text-[10px] font-bold transition">
                                  <Upload className="w-3 h-3" /> Enviar Foto
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handlePhotoFileUpload(slot.key, e)}
                                    className="hidden"
                                  />
                                </label>
                              </div>
                            );
                          })}
                        </div>

                        <div className="pt-4 border-t border-zinc-800 space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h4 className="text-xs font-black uppercase tracking-wider text-[#86FE00]">
                              Comparativo Visual: {goalStats.baselineLabel} vs. Atual
                            </h4>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {currentStudentHistory.length > 0 && (
                                <select
                                  value={selectedCompareRecordId}
                                  onChange={(e) => setSelectedCompareRecordId(e.target.value)}
                                  className="bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-1 text-[11px] text-white"
                                >
                                  <option value="">1ª Avaliação ({currentStudentHistory[0].fullDate})</option>
                                  {currentStudentHistory.map(rec => (
                                    <option key={rec.id} value={rec.id}>
                                      Avaliação de {rec.fullDate} ({rec.bodyFat}% BF)
                                    </option>
                                  ))}
                                </select>
                              )}
                              <button
                                type="button"
                                onClick={() => setPhotoCompareMode('sideBySide')}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${photoCompareMode === 'sideBySide' ? 'bg-[#86FE00] text-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'}`}
                              >
                                Lado a Lado
                              </button>
                              <button
                                type="button"
                                onClick={() => setPhotoCompareMode('slider')}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${photoCompareMode === 'slider' ? 'bg-[#86FE00] text-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'}`}
                              >
                                Cortina
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {[
                              { key: 'frontal', label: 'Frontal' },
                              { key: 'rightSide', label: 'Lado Direito' },
                              { key: 'posterior', label: 'Posterior' },
                              { key: 'leftSide', label: 'Lado Esquerdo' }
                            ].map(ang => (
                              <button
                                key={ang.key}
                                type="button"
                                onClick={() => setPhotoCompareAngle(ang.key)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                                  photoCompareAngle === ang.key
                                    ? 'bg-zinc-800 text-[#86FE00] border border-[#86FE00]/40'
                                    : 'bg-zinc-950 text-zinc-400 border border-zinc-800'
                                }`}
                              >
                                {ang.label}
                              </button>
                            ))}
                          </div>

                          {photoCompareMode === 'sideBySide' ? (
                            <div className="grid grid-cols-2 gap-2.5 bg-zinc-950/80 p-3 rounded-2xl border border-zinc-800">
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-bold text-zinc-400">{goalStats.baselineLabel}</span>
                                  <span className="text-[10px] text-zinc-500">BF {goalStats.initialBf}%</span>
                                </div>
                                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800">
                                  <img
                                    src={goalStats.baselinePhoto}
                                    alt="Avaliação Anterior"
                                    className="w-full h-full object-cover opacity-90"
                                  />
                                </div>
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-bold text-[#86FE00]">Avaliação Atual</span>
                                  <span className="text-[10px] text-[#86FE00] font-bold">BF {goalStats.currentBf}%</span>
                                </div>
                                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-zinc-900 border border-[#86FE00]/40">
                                  <img
                                    src={assessmentData.photos?.[photoCompareAngle] || selectedStudent.avatar}
                                    alt="Avaliação Atual"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="bg-zinc-950/80 p-3 rounded-2xl border border-zinc-800 space-y-2.5">
                              <div className="relative aspect-[3/4] max-h-96 mx-auto w-full max-w-xs rounded-xl overflow-hidden border border-zinc-700">
                                <img
                                  src={assessmentData.photos?.[photoCompareAngle] || selectedStudent.avatar}
                                  alt="Avaliação Atual"
                                  className="w-full h-full object-cover"
                                />
                                <div
                                  className="absolute inset-0 overflow-hidden"
                                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                                >
                                  <img
                                    src={goalStats.baselinePhoto}
                                    alt="Avaliação Anterior"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div
                                  className="absolute top-0 bottom-0 w-0.5 bg-[#86FE00] pointer-events-none"
                                  style={{ left: `${sliderPosition}%` }}
                                />
                              </div>
                              <input
                                type="range"
                                min={0}
                                max={100}
                                value={sliderPosition}
                                onChange={(e) => setSliderPosition(Number(e.target.value))}
                                className="w-full accent-[#86FE00]"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5 space-y-4 h-fit">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-white">Resultado Instantâneo</h3>
                    {goalStats.hasGoalHit && (
                      <span className="text-[10px] font-black bg-[#86FE00] text-black px-2.5 py-0.5 rounded-full">
                        META BATIDA!
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3">
                      <span className="text-[10px] text-zinc-400 block">Gordura Corporal</span>
                      <span className="text-xl font-black text-[#86FE00]">{bodyComp.bf}%</span>
                      <span className="text-[10px] text-zinc-500 block">
                        {goalStats.deltaBf <= 0 ? `${goalStats.deltaBf}% vs inicial` : `+${goalStats.deltaBf}% vs inicial`}
                      </span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3">
                      <span className="text-[10px] text-zinc-400 block">Massa Magra</span>
                      <span className="text-xl font-black text-white">{bodyComp.leanMass} kg</span>
                      <span className="text-[10px] text-emerald-400 block">
                        {goalStats.deltaLeanMass >= 0 ? `+${goalStats.deltaLeanMass} kg` : `${goalStats.deltaLeanMass} kg`}
                      </span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3">
                      <span className="text-[10px] text-zinc-400 block">Banco de Wells</span>
                      <span className="text-base font-bold text-[#86FE00]">{assessmentData.tests.wellsCm} cm</span>
                    </div>
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3">
                      <span className="text-[10px] text-zinc-400 block">IMC / RCQ</span>
                      <span className="text-base font-bold text-zinc-200">{bodyComp.imc} • {bodyComp.rcq}</span>
                    </div>
                  </div>

                  <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-3 text-[11px] space-y-1">
                    <div>
                      <span className="text-zinc-400">OHS: </span>
                      <span className="font-bold text-zinc-200">{assessmentData.tests.ohsScore}</span>
                    </div>
                    {assessmentData.bioimpedance?.enabled && (
                      <div className="pt-1 border-t border-zinc-800/80 text-sky-300">
                        Bioimpedância: <strong>{assessmentData.bioimpedance.bodyFatPct}% BF</strong> • <strong>{assessmentData.bioimpedance.muscleMassKg} kg MM</strong> • Visceral: <strong>{assessmentData.bioimpedance.visceralFat}</strong>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 pt-2">
                    <a
                      href={buildAssessmentSummaryWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-[#86FE00] hover:bg-[#77e300] text-black font-black py-2.5 px-4 rounded-xl text-xs transition"
                    >
                      <MessageCircle className="w-4 h-4" /> Enviar Resumo da Avaliação (Whats)
                    </a>
                    <a
                      href={buildGoalCongratsWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 font-bold py-2.5 px-4 rounded-xl text-xs transition"
                    >
                      <Award className="w-4 h-4" /> Parabenizar Meta Batida (Whats)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )
        )}

        {activeTab === 'evolution' && (
          !activeStudent ? (
            renderNoStudentSelectedCard('a Evolução & Gráficos')
          ) : (() => {
            const chartHistoryData = currentStudentHistory.length > 0
              ? currentStudentHistory.map(rec => ({
                  month: rec.label,
                  weight: rec.weight,
                  bodyFat: rec.bodyFat,
                  leanMass: rec.leanMass,
                  benchPress: rec.benchPress,
                  squat: rec.squat
                }))
              : evolutionHistoryMock;

            return (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-white">Evolução Corporal & Progressão de Carga</h2>
                    <p className="text-xs text-zinc-400">
                      {currentStudentHistory.length > 0
                        ? `Exibindo ${currentStudentHistory.length} avaliação(ões) real(is) registrada(s) de ${selectedStudent.name}`
                        : `Histórico demonstrativo de ${selectedStudent.name}`}
                    </p>
                  </div>
                  <a
                    href={buildGoalCongratsWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black px-4 py-2.5 rounded-xl text-xs transition"
                  >
                    <Award className="w-4 h-4" />
                    Enviar Parabéns por Metas no WhatsApp
                  </a>
                </div>

                {currentStudentHistory.length > 0 && (
                  <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-3">
                    <h3 className="text-xs font-black uppercase tracking-wider text-[#86FE00]">
                      Linha do Tempo de Avaliações Salvas ({currentStudentHistory.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {currentStudentHistory.map((rec, idx) => (
                        <div key={rec.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold text-[#86FE00] block">#{idx + 1} • {rec.fullDate}</span>
                            <span className="text-xs font-bold text-white">
                              {rec.weight}kg • {rec.bodyFat}% BF • {rec.leanMass}kg MM
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteAssessmentSnapshot(rec.id)}
                            className="p-1.5 text-zinc-500 hover:text-red-400 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5">
                    <h3 className="text-sm font-bold text-white mb-4">Redução de Gordura (%) vs. Massa Magra (kg)</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartHistoryData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                          <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                          <YAxis stroke="#71717a" fontSize={12} />
                          <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', borderRadius: '12px' }} />
                          <Area type="monotone" dataKey="leanMass" name="Massa Magra (kg)" stroke="#86FE00" fill="#86FE00" fillOpacity={0.18} />
                          <Area type="monotone" dataKey="bodyFat" name="Gordura (%)" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.15} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5">
                    <h3 className="text-sm font-bold text-white mb-4">Score Postural & Simetria Funcional</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={postureRadarData}>
                          <PolarGrid stroke="#27272a" />
                          <PolarAngleAxis dataKey="metric" stroke="#a1a1aa" fontSize={10} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#52525b" fontSize={10} />
                          <Radar name="Score" dataKey="score" stroke="#86FE00" fill="#86FE00" fillOpacity={0.35} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()
        )}

        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">Gestão Financeira, Semáforo & Pix</h2>
                <p className="text-xs text-zinc-400">Chave Pix Ativa: <strong className="text-[#86FE00]">{trainerConfig.pixKey}</strong></p>
              </div>
              <button
                type="button"
                onClick={() => setShowTrainerSettings(true)}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-white px-4 py-2.5 rounded-xl"
              >
                Alterar Chave Pix & Mensagem
              </button>
            </div>

            <div className="bg-[#121215] border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-zinc-800">
                <h3 className="text-sm font-black text-white">Controle de Vencimentos por Aluno</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800 text-[10px] uppercase tracking-wider text-zinc-400">
                      <th className="py-3 px-4">Aluno</th>
                      <th className="py-3 px-4">Plano</th>
                      <th className="py-3 px-4">Vencimento</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Valor</th>
                      <th className="py-3 px-4 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/70 text-xs">
                    {safeStudents.map(st => {
                      const status = getFinancialStatus(st.dueDate);
                      return (
                        <tr key={st.id} className="hover:bg-zinc-900/50">
                          <td className="py-3 px-4 font-bold text-white">{st.name}</td>
                          <td className="py-3 px-4 text-zinc-400">{st.plan}</td>
                          <td className="py-3 px-4 text-zinc-300">{new Date(`${st.dueDate}T00:00:00`).toLocaleDateString('pt-BR')}</td>
                          <td className="py-3 px-4">
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${status.badgeClass}`}>
                              {status.label}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-bold text-white">R$ {st.monthlyFee}</td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <a
                                href={buildBillingWhatsAppLink(st)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 font-bold text-[11px] inline-flex items-center gap-1"
                              >
                                <MessageCircle className="w-3.5 h-3.5" /> Cobrar
                              </a>
                              <button
                                type="button"
                                onClick={() => setPixModalStudent(st)}
                                className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold text-[11px] inline-flex items-center gap-1"
                              >
                                <QrCode className="w-3.5 h-3.5 text-[#86FE00]" /> Pix
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMarkAsPaid(st)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#86FE00] hover:bg-[#77e300] text-black font-black text-[11px]"
                              >
                                Dar Baixa
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-black text-white">Histórico de Recebimentos Confirmados</h3>
              <div className="divide-y divide-zinc-800/80 text-xs">
                {ledger.map(tx => (
                  <div key={tx.id} className="py-2.5 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white">{tx.student}</span>
                      <span className="text-zinc-400 ml-2">• {tx.desc}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-500">{tx.date}</span>
                      <span className="font-black text-[#86FE00]">+ R$ {tx.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'studentApp' && (
          !activeStudent ? (
            renderNoStudentSelectedCard('a Visão App do Aluno')
          ) : (
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#86FE00]">Pré-visualização Exclusiva do Aluno</span>
                  <h2 className="text-xl font-black text-white">App do Aluno — {selectedStudent.name}</h2>
                </div>
                <p className="text-[11px] text-zinc-400">
                  Barra lateral separando Treinos, Calendário/Agenda e Avaliação.
                </p>
              </div>
              {renderStudentPortalContent()}
            </div>
          )
        )}
      </main>

      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex flex-col">
          <div className="bg-zinc-950 border-b border-zinc-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPdfDocType('assessment')}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition ${
                  pdfDocType === 'assessment' ? 'bg-[#86FE00] text-black' : 'bg-zinc-900 text-zinc-300 border border-zinc-700'
                }`}
              >
                PDF 1: Laudo de Avaliação
              </button>
              <button
                type="button"
                onClick={() => setPdfDocType('workout')}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition ${
                  pdfDocType === 'workout' ? 'bg-[#86FE00] text-black' : 'bg-zinc-900 text-zinc-300 border border-zinc-700'
                }`}
              >
                PDF 2: Planilha de Treino
              </button>
              <div className="hidden sm:flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-xl p-1 ml-2">
                {[80, 100].map(z => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setPdfZoom(z)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold ${pdfZoom === z ? 'bg-zinc-700 text-white' : 'text-zinc-400'}`}
                  >
                    {z}%
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {pdfToast && <span className="text-xs font-bold text-[#86FE00]">{pdfToast}</span>}
              {pdfDocType === 'assessment' ? (
                <a
                  href={buildAssessmentSummaryWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-2 rounded-xl text-xs font-bold"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Resumo WhatsApp
                </a>
              ) : (
                currentStudentWorkouts.length > 0 && (
                  <a
                    href={buildWorkoutWhatsAppLink(currentStudentWorkouts)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-2 rounded-xl text-xs font-bold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Treino WhatsApp
                  </a>
                )
              )}
              <button
                type="button"
                onClick={handleOneClickPdfDownload}
                className="flex items-center gap-2 bg-[#86FE00] hover:bg-[#77e300] text-black font-black px-4 py-2 rounded-xl text-xs transition"
              >
                <Download className="w-4 h-4" /> Salvar / Baixar PDF A4
              </button>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="p-2 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center">
            <div
              id="a4-printable-sheet"
              style={{ transform: `scale(${pdfZoom / 100})`, transformOrigin: 'top center' }}
              className="w-full max-w-[210mm] min-h-[297mm] bg-white text-zinc-900 p-8 sm:p-10 rounded-xl shadow-2xl space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-zinc-900">
                <div className="flex items-start sm:items-center gap-3.5">
                  {trainerConfig.logoUrl ? (
                    <img src={trainerConfig.logoUrl} alt="Logo" className="w-14 h-14 rounded-xl object-cover border border-zinc-300" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 text-[#86FE00] flex items-center justify-center font-black text-lg">
                      FC
                    </div>
                  )}
                  <div>
                    <h1 className="text-lg font-black uppercase tracking-tight text-zinc-900">{trainerConfig.brandName}</h1>
                    <p className="text-xs font-semibold text-zinc-600">
                      {trainerConfig.trainerName} • {trainerConfig.cref}
                    </p>
                    <p className="text-[11px] text-zinc-500">{trainerConfig.instagram} • {trainerConfig.city}</p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="inline-block bg-zinc-900 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded">
                    {pdfDocType === 'assessment' ? 'Laudo Completo de Avaliação Física' : 'Planilha de Treinamento Prescrita'}
                  </span>
                  <p className="text-xs font-bold text-zinc-800 mt-1">Avaliado(a): {selectedStudent.name}</p>
                  <p className="text-[11px] text-zinc-500">Data de Emissão: {new Date().toLocaleDateString('pt-BR')}</p>
                </div>
              </div>

              {pdfDocType === 'assessment' ? (
                <div className="space-y-6 text-xs text-zinc-900">
                  <div className="border border-zinc-300 rounded-xl overflow-hidden bg-white">
                    <div className="bg-zinc-900 text-white px-4 py-2 font-black uppercase text-[11px] tracking-wider">
                      1. Identificação, Sinais Vitais & Anamnese Clínica
                    </div>
                    <div className="divide-y divide-zinc-200 text-xs">
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Nome Completo</span>
                        <strong className="text-zinc-900 text-right">{selectedStudent.name}</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Data de Nascimento / Idade / Sexo</span>
                        <strong className="text-zinc-900 text-right">
                          {assessmentData.birthDate ? new Date(`${assessmentData.birthDate}T00:00:00`).toLocaleDateString('pt-BR') : '—'} ({assessmentData.age} anos) • {assessmentData.gender === 'M' ? 'Masculino' : 'Feminino'}
                        </strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Objetivo Principal</span>
                        <strong className="text-zinc-900 text-right">{selectedStudent.goal}</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Profissão / Carga Horária Diária</span>
                        <strong className="text-zinc-900 text-right">
                          {assessmentData.anamnesis.profession || '—'} ({assessmentData.anamnesis.workHoursPerDay || '—'}/dia)
                        </strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Qualidade & Duração do Sono</span>
                        <strong className="text-zinc-900 text-right">
                          {assessmentData.anamnesis.sleepHours || '—'} por noite ({assessmentData.anamnesis.sleepSufficient || '—'})
                        </strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Pressão Arterial (PA) & Frequência de Repouso (FE/FC)</span>
                        <strong className="text-zinc-900 text-right">
                          PA: {assessmentData.vitals?.bloodPressure || '—'} mmHg • FE/FC: {assessmentData.vitals?.restingHeartRate || '—'} bpm
                        </strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Histórico de Saúde / Condições Clínicas</span>
                        <strong className="text-zinc-900 text-right max-w-[65%]">
                          {[...(assessmentData.anamnesis.healthConditions || []), assessmentData.anamnesis.otherHealthConditions]
                            .filter(Boolean)
                            .join(', ') || 'Nenhuma condição relatada'}
                        </strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Histórico Cirúrgico</span>
                        <strong className="text-zinc-900 text-right max-w-[65%]">
                          {assessmentData.anamnesis.hasSurgery || 'Não'}
                          {assessmentData.anamnesis.surgeriesDetails ? ` — ${assessmentData.anamnesis.surgeriesDetails}` : ''}
                        </strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Lesões / Restrições Articulares</span>
                        <strong className="text-zinc-900 text-right max-w-[65%]">
                          {assessmentData.anamnesis.injuries || 'Nenhuma restrição relatada'}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="border border-zinc-300 rounded-xl overflow-hidden bg-white">
                    <div className="bg-zinc-900 text-white px-4 py-2 font-black uppercase text-[11px] tracking-wider">
                      2. Antropometria & Composição Corporal ({assessmentData.protocol === 'faulkner' ? 'Protocolo Faulkner 4 Dobras' : 'Protocolo Jackson & Pollock 7 Dobras'})
                    </div>
                    <div className="divide-y divide-zinc-200 text-xs">
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Peso Corporal Total</span>
                        <strong className="text-zinc-900 text-right">{assessmentData.weight} kg</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Estatura</span>
                        <strong className="text-zinc-900 text-right">{assessmentData.height} cm</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Índice de Massa Corporal (IMC)</span>
                        <strong className="text-zinc-900 text-right">{bodyComp.imc} kg/m²</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4 bg-zinc-50">
                        <span className="text-zinc-700 font-bold">Percentual de Gordura Corporal (%BF)</span>
                        <strong className="text-zinc-900 text-right">{bodyComp.bf}%</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Massa Magra Estimada</span>
                        <strong className="text-zinc-900 text-right">{bodyComp.leanMass} kg</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Massa Gorda Estimada</span>
                        <strong className="text-zinc-900 text-right">{bodyComp.fatMass} kg</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Relação Cintura-Quadril (RCQ)</span>
                        <strong className="text-zinc-900 text-right">{bodyComp.rcq}</strong>
                      </div>
                    </div>
                  </div>

                  {assessmentData.bioimpedance?.enabled && (
                    <div className="border border-zinc-300 rounded-xl overflow-hidden bg-white">
                      <div className="bg-zinc-900 text-white px-4 py-2 font-black uppercase text-[11px] tracking-wider">
                        3. Análise por Bioimpedância {assessmentData.bioimpedance.deviceName ? `(${assessmentData.bioimpedance.deviceName})` : ''}
                      </div>
                      <div className="divide-y divide-zinc-200 text-xs">
                        <div className="px-4 py-2 flex justify-between gap-4">
                          <span className="text-zinc-500">% Gordura (Bioimpedância)</span>
                          <strong className="text-zinc-900 text-right">{assessmentData.bioimpedance.bodyFatPct}%</strong>
                        </div>
                        <div className="px-4 py-2 flex justify-between gap-4">
                          <span className="text-zinc-500">Massa Muscular Esquelética</span>
                          <strong className="text-zinc-900 text-right">{assessmentData.bioimpedance.muscleMassKg} kg</strong>
                        </div>
                        <div className="px-4 py-2 flex justify-between gap-4">
                          <span className="text-zinc-500">Gordura Visceral (Nível)</span>
                          <strong className="text-zinc-900 text-right">{assessmentData.bioimpedance.visceralFat}</strong>
                        </div>
                        <div className="px-4 py-2 flex justify-between gap-4">
                          <span className="text-zinc-500">Água Corporal Total</span>
                          <strong className="text-zinc-900 text-right">{assessmentData.bioimpedance.bodyWaterPct}%</strong>
                        </div>
                        <div className="px-4 py-2 flex justify-between gap-4">
                          <span className="text-zinc-500">Taxa Metabólica Basal (TMB)</span>
                          <strong className="text-zinc-900 text-right">{assessmentData.bioimpedance.bmrKcal} kcal/dia</strong>
                        </div>
                        <div className="px-4 py-2 flex justify-between gap-4">
                          <span className="text-zinc-500">Idade Metabólica</span>
                          <strong className="text-zinc-900 text-right">{assessmentData.bioimpedance.metabolicAge} anos</strong>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="border border-zinc-300 rounded-xl overflow-hidden bg-white">
                    <div className="bg-zinc-900 text-white px-4 py-2 font-black uppercase text-[11px] tracking-wider">
                      {assessmentData.bioimpedance?.enabled ? '4.' : '3.'} Dobras Cutâneas (mm)
                    </div>
                    <div className="divide-y divide-zinc-200 text-xs">
                      {skinfoldReportRows.map(row => (
                        <div
                          key={row.label}
                          className={`px-4 py-2 flex justify-between gap-4 ${row.isSummary ? 'bg-zinc-50' : ''}`}
                        >
                          <span className={row.isSummary ? 'text-zinc-700 font-bold' : 'text-zinc-500'}>
                            {row.label}
                          </span>
                          <strong className="text-zinc-900 text-right">{row.value}</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-zinc-300 rounded-xl overflow-hidden bg-white">
                    <div className="bg-zinc-900 text-white px-4 py-2 font-black uppercase text-[11px] tracking-wider">
                      {assessmentData.bioimpedance?.enabled ? '5.' : '4.'} Perimetria & Simetria Corporal (cm)
                    </div>
                    <div className="divide-y divide-zinc-200 text-xs">
                      {circumferenceReportRows.map(row => (
                        <div key={row.label} className="px-4 py-2 flex justify-between gap-4">
                          <span className="text-zinc-500">{row.label}</span>
                          <strong className="text-zinc-900 text-right">{row.value}</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-zinc-300 rounded-xl overflow-hidden bg-white">
                    <div className="bg-zinc-900 text-white px-4 py-2 font-black uppercase text-[11px] tracking-wider">
                      {assessmentData.bioimpedance?.enabled ? '6.' : '5.'} Testes Funcionais, Mobilidade & Análise Postural
                    </div>
                    <div className="divide-y divide-zinc-200 text-xs">
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Teste de Flexibilidade (Banco de Wells)</span>
                        <strong className="text-zinc-900 text-right">{assessmentData.tests.wellsCm} cm</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">OHS (Overhead Squat)</span>
                        <strong className="text-zinc-900 text-right">{assessmentData.tests.ohsScore}</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Supino Reto (1RM Estimado)</span>
                        <strong className="text-zinc-900 text-right">{assessmentData.tests.bench1RM} kg</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Agachamento Livre (1RM Estimado)</span>
                        <strong className="text-zinc-900 text-right">{assessmentData.tests.squat1RM} kg</strong>
                      </div>
                      <div className="px-4 py-2 flex justify-between gap-4">
                        <span className="text-zinc-500">Resistência de Core (Prancha Isométrica)</span>
                        <strong className="text-zinc-900 text-right">{assessmentData.tests.plankSeconds} segundos</strong>
                      </div>
                      <div className="px-4 py-2.5 space-y-1">
                        <span className="text-zinc-500 block">Desvios Posturais Identificados</span>
                        {assessmentData.posturalDeviations?.length > 0 ? (
                          <ul className="list-disc list-inside text-zinc-900 font-bold space-y-0.5">
                            {assessmentData.posturalDeviations.map(dev => (
                              <li key={dev}>{dev}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-zinc-900 font-bold">Nenhum desvio postural marcado.</p>
                        )}
                      </div>
                      <div className="px-4 py-2.5 space-y-1 bg-zinc-50">
                        <span className="text-zinc-500 block">Parecer Técnico & Observações Posturais</span>
                        <p className="text-zinc-900 font-medium leading-relaxed">{assessmentData.postureNotes || '—'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-5 text-xs">
                  {currentStudentWorkouts.map(div => (
                    <div key={div.id} className="border border-zinc-300 rounded-lg overflow-hidden">
                      <div className="bg-zinc-900 text-white px-4 py-2 font-black flex justify-between">
                        <span>{div.title}</span>
                        <span className="text-[#86FE00]">{div.focus}</span>
                      </div>
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-zinc-100 border-b border-zinc-300 text-[10px] uppercase">
                            <th className="py-2 px-3">Exercício</th>
                            <th className="py-2 px-2">Séries</th>
                            <th className="py-2 px-2">Reps</th>
                            <th className="py-2 px-2">Carga</th>
                            <th className="py-2 px-2">Pausa</th>
                            <th className="py-2 px-3">Método / Observação</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200">
                          {div.exercises.map(ex => (
                            <tr key={ex.id}>
                              <td className="py-2 px-3 font-bold">{ex.name}</td>
                              <td className="py-2 px-2">{ex.sets}</td>
                              <td className="py-2 px-2">{ex.reps}</td>
                              <td className="py-2 px-2 font-bold">{ex.load}</td>
                              <td className="py-2 px-2">{ex.rest}</td>
                              <td className="py-2 px-3 text-zinc-600">{ex.method}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-8 mt-8 border-t border-zinc-300 flex items-center justify-between text-[11px] text-zinc-600">
                <div>
                  <p className="font-bold text-zinc-900">{trainerConfig.trainerName}</p>
                  <p>Profissional de Educação Física • {trainerConfig.cref}</p>
                </div>
                <div className="text-right">
                  <div className="w-48 border-b border-zinc-400 mb-1" />
                  <span>Assinatura / Carimbo Profissional</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {videoModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121215] border border-zinc-800 rounded-2xl max-w-sm w-full p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white truncate pr-2">{videoModal.name}</h3>
              <button type="button" onClick={() => setVideoModal(null)} className="p-1.5 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[9/16] max-h-[65vh] mx-auto w-full rounded-xl overflow-hidden bg-black border border-zinc-800">
              <iframe
                src={getYouTubeEmbedUrl(videoModal.videoUrl)}
                title={videoModal.name}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
            <a
              href={videoModal.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-[#86FE00] py-2 rounded-xl"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Abrir diretamente no YouTube
            </a>
          </div>
        </div>
      )}

      {exerciseEditorModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSaveLibraryExercise} className="bg-[#121215] border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">
                {exerciseEditorModal.id ? 'Editar Exercício / Trocar Vídeo' : 'Novo Exercício na Biblioteca'}
              </h3>
              <button type="button" onClick={() => setExerciseEditorModal(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-zinc-400 block mb-1">Nome do Exercício</label>
                <input name="exName" required defaultValue={exerciseEditorModal.name} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-400 block mb-1">Grupo Muscular</label>
                  <select name="exMuscle" defaultValue={exerciseEditorModal.muscle} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white">
                    {['Peitoral', 'Costas', 'Quadríceps', 'Glúteos', 'Ombros', 'Bíceps', 'Tríceps'].map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Duração do Vídeo</label>
                  <input name="exDuration" defaultValue={exerciseEditorModal.duration} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>
              <div>
                <label className="text-zinc-400 block mb-1">Link do Vídeo (YouTube Shorts ou Vídeo)</label>
                <input name="exVideoUrl" required defaultValue={exerciseEditorModal.videoUrl} placeholder="https://www.youtube.com/shorts/..." className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>
              <div>
                <label className="text-zinc-400 block mb-1">Dica Biomecânica Objetiva</label>
                <textarea name="exTip" rows={2} defaultValue={exerciseEditorModal.tip} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>
            </div>
            <button type="submit" className="w-full bg-[#86FE00] text-black font-black py-2.5 rounded-xl text-xs">
              Salvar na Biblioteca
            </button>
          </form>
        </div>
      )}

      {prescribeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleConfirmPrescribeModal} className="bg-[#121215] border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">Prescrever: {prescribeModal.name}</h3>
              <button type="button" onClick={() => setPrescribeModal(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-zinc-400 block mb-1">Aluno</label>
                <select name="targetStudentId" defaultValue={selectedStudent.id} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white">
                  {safeStudents.map(st => <option key={st.id} value={st.id}>{st.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-zinc-400 block mb-1">Divisão de Treino</label>
                <select name="targetDivisionId" defaultValue={currentStudentWorkouts[0]?.id || ''} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white">
                  {currentStudentWorkouts.map(d => <option key={d.id} value={d.id}>{d.title}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-zinc-400 block mb-1">Séries</label>
                  <input name="sets" defaultValue="4" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Repetições</label>
                  <input name="reps" defaultValue="10-12" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Carga Alvo</label>
                  <input name="load" defaultValue="20 kg" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-zinc-400 block mb-1">Pausa</label>
                  <input name="rest" defaultValue="60s" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Método Avançado</label>
                  <input name="method" defaultValue="Convencional" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>
            </div>
            <button type="submit" className="w-full bg-[#86FE00] text-black font-black py-2.5 rounded-xl text-xs">
              Confirmar Prescrição
            </button>
          </form>
        </div>
      )}

      {cloneModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleConfirmCloneDivision} className="bg-[#121215] border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">
                {cloneModal.mode === 'cycle' ? 'Gerar Novo Ciclo / Mesociclo' : 'Copiar Ficha para Outro Aluno'}
              </h3>
              <button type="button" onClick={() => setCloneModal(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              {cloneModal.mode === 'student' && (
                <div>
                  <label className="text-zinc-400 block mb-1">Aluno de Destino</label>
                  <select
                    value={cloneModal.targetStudentId}
                    onChange={(e) => setCloneModal(prev => ({ ...prev, targetStudentId: e.target.value }))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  >
                    {safeStudents.map(st => <option key={st.id} value={st.id}>{st.name}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className="text-zinc-400 block mb-1">Título da Nova Ficha</label>
                <input
                  type="text"
                  required
                  value={cloneModal.newTitle}
                  onChange={(e) => setCloneModal(prev => ({ ...prev, newTitle: e.target.value }))}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="text-zinc-400 block mb-1">Progressão Automática de Carga</label>
                <select
                  value={cloneModal.loadStep}
                  onChange={(e) => setCloneModal(prev => ({ ...prev, loadStep: e.target.value }))}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                >
                  <option value="">Manter cargas atuais</option>
                  <option value="2.5">+2,5 kg em todos os exercícios</option>
                  <option value="5">+5 kg em todos os exercícios</option>
                  <option value="5pct">+5% de sobrecarga progressiva</option>
                </select>
              </div>
            </div>
            <button type="submit" className="w-full bg-[#86FE00] text-black font-black py-2.5 rounded-xl text-xs">
              Confirmar Duplicação
            </button>
          </form>
        </div>
      )}

      {pixModalStudent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121215] border border-zinc-800 rounded-2xl max-w-sm w-full p-5 text-center space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">Cobrança Pix Rápida</h3>
              <button type="button" onClick={() => setPixModalStudent(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-4 rounded-2xl inline-block">
              <QrCode className="w-36 h-36 text-zinc-900" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-black text-white">{pixModalStudent.name}</p>
              <p className="text-lg font-black text-[#86FE00]">R$ {pixModalStudent.monthlyFee},00</p>
              <p className="text-xs text-zinc-400">Chave Pix: {trainerConfig.pixKey}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(trainerConfig.pixKey);
                setCopiedPix(true);
                setTimeout(() => setCopiedPix(false), 2500);
              }}
              className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-white py-2.5 rounded-xl"
            >
              {copiedPix ? <Check className="w-4 h-4 text-[#86FE00]" /> : <Copy className="w-4 h-4" />}
              {copiedPix ? 'Chave Pix Copiada!' : 'Copiar Chave Pix'}
            </button>
          </div>
        </div>
      )}

      {showAddStudent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAddStudent} className="bg-[#121215] border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">Cadastrar Novo Aluno</h3>
              <button type="button" onClick={() => setShowAddStudent(false)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-zinc-400 block mb-1">Nome Completo</label>
                <input name="studentName" required placeholder="Ex: Lucas Almeida" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-400 block mb-1">WhatsApp (com DDD)</label>
                  <input name="studentPhone" placeholder="5531999998888" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Plano</label>
                  <select name="studentPlan" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white">
                    <option>Consultoria Mensal VIP</option>
                    <option>Consultoria Trimestral PRO</option>
                    <option>Consultoria Semestral</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-400 block mb-1">Mensalidade (R$)</label>
                  <input name="studentFee" type="number" defaultValue="290" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Próximo Vencimento</label>
                  <input name="studentDueDate" type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-400 block mb-1">Peso Inicial (kg)</label>
                  <input name="studentWeight" type="number" step="0.1" defaultValue="78.0" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Altura (cm)</label>
                  <input name="studentHeight" type="number" defaultValue="175" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>
              <div>
                <label className="text-zinc-400 block mb-1">Objetivo Principal</label>
                <input name="studentGoal" defaultValue="Hipertrofia & Condicionamento" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>
              <div>
                <label className="text-zinc-400 block mb-1">URL da Foto de Perfil (opcional)</label>
                <input name="studentAvatar" placeholder="https://..." className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>
            </div>
            <button type="submit" className="w-full bg-[#86FE00] text-black font-black py-2.5 rounded-xl text-xs">
              Salvar Aluno & Gerar Link de Cobrança
            </button>
          </form>
        </div>
      )}

      {newlyCreatedStudent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121215] border border-[#86FE00]/40 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#86FE00]" />
                <h3 className="text-sm font-black text-white">Aluno Cadastrado com Sucesso!</h3>
              </div>
              <button type="button" onClick={() => setNewlyCreatedStudent(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-1.5 text-xs">
              <p className="font-bold text-white">{newlyCreatedStudent.name}</p>
              <p className="text-zinc-400">
                {newlyCreatedStudent.plan} • <strong className="text-[#86FE00]">R$ {newlyCreatedStudent.monthlyFee},00</strong>
              </p>
              <p className="text-[11px] text-zinc-500">
                Vencimento: {new Date(`${newlyCreatedStudent.dueDate}T00:00:00`).toLocaleDateString('pt-BR')} • Chave Pix: {trainerConfig.pixKey}
              </p>
            </div>

            <div className="space-y-2">
              <a
                href={buildBillingWhatsAppLink(newlyCreatedStudent)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#86FE00] hover:bg-[#77e300] text-black font-black py-2.5 rounded-xl text-xs transition"
              >
                <MessageCircle className="w-4 h-4" /> Enviar Cobrança Pix Direto no WhatsApp
              </a>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(buildDirectChargeSummaryText(newlyCreatedStudent));
                  setCopiedInviteLink(true);
                  setTimeout(() => setCopiedInviteLink(false), 2500);
                }}
                className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
              >
                {copiedInviteLink ? <Check className="w-4 h-4 text-[#86FE00]" /> : <Copy className="w-4 h-4 text-[#86FE00]" />}
                {copiedInviteLink ? 'Resumo & Chave Pix Copiados!' : 'Copiar Resumo + Chave Pix'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const st = newlyCreatedStudent;
                  setNewlyCreatedStudent(null);
                  setPixModalStudent(st);
                }}
                className="w-full flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold py-2 rounded-xl text-xs transition"
              >
                <QrCode className="w-3.5 h-3.5 text-[#86FE00]" /> Exibir QR Code Pix na Tela
              </button>
            </div>
          </div>
        </div>
      )}

      {editingStudent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleUpdateStudent} className="bg-[#121215] border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">Editar Cadastro do Aluno</h3>
              <button type="button" onClick={() => setEditingStudent(null)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-zinc-400 block mb-1">Nome Completo</label>
                <input name="studentName" required defaultValue={editingStudent.name} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-400 block mb-1">WhatsApp (com DDD)</label>
                  <input name="studentPhone" defaultValue={editingStudent.phone} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Plano</label>
                  <select name="studentPlan" defaultValue={editingStudent.plan} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white">
                    <option>Consultoria Mensal VIP</option>
                    <option>Consultoria Trimestral PRO</option>
                    <option>Consultoria Semestral</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-400 block mb-1">Mensalidade (R$)</label>
                  <input name="studentFee" type="number" defaultValue={editingStudent.monthlyFee} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Próximo Vencimento</label>
                  <input name="studentDueDate" type="date" defaultValue={editingStudent.dueDate} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-zinc-400 block mb-1">Peso (kg)</label>
                  <input name="studentWeight" type="number" step="0.1" defaultValue={editingStudent.weight} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Altura (cm)</label>
                  <input name="studentHeight" type="number" defaultValue={editingStudent.height} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">% Gordura</label>
                  <input name="studentBodyFat" type="number" step="0.1" defaultValue={editingStudent.bodyFat} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">Objetivo Principal</label>
                <input name="studentGoal" defaultValue={editingStudent.goal} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">URL da Foto de Perfil</label>
                <input name="studentAvatar" defaultValue={editingStudent.avatar} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white" />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button type="submit" className="w-full bg-[#86FE00] text-black font-black py-2.5 rounded-xl text-xs">
                Salvar Alterações do Aluno
              </button>

              {safeStudents.length > 1 && (
                confirmDeleteStudentId === editingStudent.id ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleDeleteStudent(editingStudent.id)}
                      className="flex-1 bg-red-600 hover:bg-red-500 text-white font-black py-2 rounded-xl text-xs"
                    >
                      Confirmar Exclusão Definitiva
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteStudentId(null)}
                      className="px-3 bg-zinc-900 border border-zinc-700 text-zinc-300 font-bold rounded-xl text-xs"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteStudentId(editingStudent.id)}
                    className="w-full flex items-center justify-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-bold py-2 rounded-xl text-xs transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remover Aluno da Carteira
                  </button>
                )
              )}
            </div>
          </form>
        </div>
      )}

      {showTrainerSettings && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#121215] border border-zinc-800 rounded-2xl max-w-lg w-full p-5 space-y-4 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">Editar Logo, Nome, CREF & Backup</h3>
              <button type="button" onClick={() => setShowTrainerSettings(false)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 flex items-center gap-3">
                {trainerConfig.logoUrl ? (
                  <img
                    src={trainerConfig.logoUrl}
                    alt="Logo da Consultoria"
                    className="w-14 h-14 rounded-xl object-cover border border-zinc-700 shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-xl bg-[#86FE00] text-black flex items-center justify-center font-black text-lg shrink-0">
                    {trainerConfig.brandName?.slice(0, 2).toUpperCase() || 'FC'}
                  </div>
                )}
                <div className="flex-1 space-y-1.5">
                  <label className="text-zinc-400 block font-bold">Logo da Consultoria</label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[#86FE00] font-bold flex items-center gap-1"
                    >
                      <Upload className="w-3 h-3" /> Enviar Imagem
                    </button>
                    {trainerConfig.logoUrl && (
                      <button
                        type="button"
                        onClick={() => setTrainerConfig(prev => ({ ...prev, logoUrl: '' }))}
                        className="px-2 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-red-400 font-bold"
                      >
                        Remover
                      </button>
                    )}
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          setTrainerConfig(prev => ({ ...prev, logoUrl: reader.result }));
                        };
                        reader.readAsDataURL(file);
                        e.target.value = '';
                      }}
                      className="hidden"
                    />
                  </div>
                  <input
                    value={trainerConfig.logoUrl.startsWith('data:') ? '' : trainerConfig.logoUrl}
                    onChange={(e) => setTrainerConfig(prev => ({ ...prev, logoUrl: e.target.value }))}
                    placeholder="Ou cole a URL da sua logo..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-400 block mb-1">Nome da Marca / Consultoria</label>
                  <input
                    value={trainerConfig.brandName}
                    onChange={(e) => setTrainerConfig(prev => ({ ...prev, brandName: e.target.value }))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Seu Nome Profissional</label>
                  <input
                    value={trainerConfig.trainerName}
                    onChange={(e) => setTrainerConfig(prev => ({ ...prev, trainerName: e.target.value }))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-400 block mb-1">Registro CREF</label>
                  <input
                    value={trainerConfig.cref}
                    onChange={(e) => setTrainerConfig(prev => ({ ...prev, cref: e.target.value }))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">Chave Pix</label>
                  <input
                    value={trainerConfig.pixKey}
                    onChange={(e) => setTrainerConfig(prev => ({ ...prev, pixKey: e.target.value }))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-800 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportBackup}
                  className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-[#86FE00]" /> Exportar Backup (.json)
                </button>
                <button
                  type="button"
                  onClick={() => backupInputRef.current?.click()}
                  className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5 text-[#86FE00]" /> Restaurar Backup
                </button>
                <input ref={backupInputRef} type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
              </div>

              <button
                type="button"
                onClick={handleResetDemoData}
                className="w-full text-[11px] text-red-400 hover:underline pt-1"
              >
                Restaurar dados padrão de demonstração
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowTrainerSettings(false)}
              className="w-full bg-[#86FE00] text-black font-black py-2.5 rounded-xl text-xs"
            >
              Concluir Configurações
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
