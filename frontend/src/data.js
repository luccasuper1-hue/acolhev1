export const categories = [
  { id: "conversar", label: "Quero apenas conversar", icon: "◐", color: "mint" },
  { id: "nao-sei", label: "Não sei por onde começar", icon: "…", color: "lilac" },
  { id: "ansiedade", label: "Ansiedade", icon: "~", color: "lilac" },
  { id: "estresse", label: "Estresse", icon: "↗", color: "mint" },
  { id: "pressao", label: "Pressão escolar", icon: "◎", color: "peach" },
  { id: "relacoes", label: "Relacionamentos", icon: "⌁", color: "blue" },
  { id: "familia", label: "Família", icon: "⌂", color: "lilac" },
  { id: "autoestima", label: "Autoestima", icon: "✦", color: "mint" },
  { id: "solidao", label: "Solidão", icon: "○", color: "peach" },
  { id: "estudos", label: "Estudos", icon: "□", color: "blue" },
  { id: "futuro", label: "Futuro", icon: "→", color: "lilac" },
  { id: "outros", label: "Outros", icon: "＋", color: "mint" },
];

export const professionals = [
  { id: "1", name: "Marina Alves", initials: "MA", color: "#8d75c7", areas: ["Ansiedade", "Estudos", "Autoestima"], description: "Perfil demonstrativo com foco em estudos, rotina e primeiros passos.", approach: "Abordagem demonstrativa e acolhedora", experience: "Experiência demonstrativa com adolescentes", availability: "Hoje · 18:30", duration: "20 ou 30 min", durations: ["20", "30"], price: "R$ 15–22", crp: "00/00000 — demonstrativo" },
  { id: "2", name: "Rafael Martins", initials: "RM", color: "#71b8a8", areas: ["Pressão escolar", "Futuro", "Estresse"], description: "Perfil demonstrativo para momentos de escolha, rotina e pressão acadêmica.", approach: "Escuta demonstrativa focada em objetivos", experience: "Experiência demonstrativa com transições", availability: "Amanhã · 10:30", duration: "15 ou 20 min", durations: ["15", "20"], price: "R$ 12–15", crp: "00/00000 — demonstrativo" },
  { id: "3", name: "Camila Rocha", initials: "CR", color: "#df9b82", areas: ["Relacionamentos", "Família", "Autoestima"], description: "Perfil demonstrativo para relações, identidade e momentos de mudança.", approach: "Abordagem demonstrativa centrada na pessoa", experience: "Experiência demonstrativa com relações", availability: "Quinta · 14:00", duration: "30 min", durations: ["30"], price: "R$ 22", crp: "00/00000 — demonstrativo" },
  { id: "4", name: "Lucas Mendes", initials: "LM", color: "#9b8bd0", areas: ["Estudos", "Estresse", "Organização"], description: "Perfil demonstrativo para estudos, organização e sensação de sobrecarga.", approach: "Organização demonstrativa de temas", experience: "Experiência demonstrativa em rotina", availability: "Sexta · 09:00", duration: "15, 20 ou 30 min", durations: ["15", "20", "30"], price: "R$ 12–22", crp: "00/00000 — demonstrativo" },
  { id: "5", name: "Beatriz Costa", initials: "BC", color: "#73a9c8", areas: ["Solidão", "Relacionamentos", "Mudanças"], description: "Perfil demonstrativo para solidão, vínculos e fases de mudança.", approach: "Escuta demonstrativa e cuidadosa", experience: "Experiência demonstrativa com mudanças", availability: "Sábado · 16:00", duration: "20 ou 30 min", durations: ["20", "30"], price: "R$ 15–22", crp: "00/00000 — demonstrativo" },
];

export const demoTimes = ["09:00", "10:30", "14:00", "16:00", "18:30"];
export const demoDays = ["Hoje", "Amanhã", "Quinta", "Sexta", "Sábado"];
export const demoDurations = [{ label: "15 minutos", price: "R$ 12", note: "Formato experimental — sujeito à validação profissional." }, { label: "20 minutos", price: "R$ 15" }, { label: "30 minutos", price: "R$ 22" }];