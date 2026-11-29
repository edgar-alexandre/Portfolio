export interface Projects {
    id: string;
    title: string;
    tagline: string;
    description: string;
    tech: string[];
    image: string;
    link?: string;
}

export const projects: Projects[] = [
  {
    id: '01',
    title: 'Fezadas',
    tagline: 'Ecommerce',
    description: 'Marketplace que liga Angola. Plataforma de ecommerce onde podes comprar, vender e prestar serviços em toda parte de Angola',
    tech: ['Next.js', 'Nest.js', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Redis', 'VPS'],
    image: 'https://admin.wac.co/uploads/What_is_E_commerce_and_What_are_its_Applications_2_d2eb0d4402.jpg',
    link: 'https://fezadas.ao'
  },
  {
    id: '02',
    title: 'Buke',
    tagline: 'Educação Digital com IA',
    description: 'Aplicativo inovador de educação digital potencializado por inteligência artificial para personalizar rotinas de aprendizagem. Desenvolvido durante minha atuação corporativa como Desenvolvedor Web.',
    tech: ['Next.js', 'Node.js', 'AI Integration', 'Tailwind CSS', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1000',
    link: 'https://buke.ao'
  },
  {
    id: '03',
    title: 'SmartSMS',
    tagline: 'Plataforma de SMS & Comunicação',
    description: 'Plataforma empresarial para envio massivo de SMS, gestão de campanhas de marketing e integração direta de SMS gateways com APIs de clientes terceiros.',
    tech: ['Next.js', 'Node.js', 'Express.js', 'APIs / Gateway', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000',
    link: 'https://smartsms.ao'
  },
  {
    id: '04',
    title: 'MindCare',
    tagline: 'Healthcare Ecosystem',
    description: 'Solução de saúde digital focada em telepsicologia. Arquitetura altamente escalável para gestão de agendamentos e sessões de atendimento em tempo real.',
    tech: ['React Native', 'Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Docker'],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000',
  },
  {
    id: '05',
    title: 'Encontra Angola',
    tagline: 'Turismo & Cultura',
    description: 'Plataforma interativa para exploração de pontos históricos e turísticos baseada em geolocalização e recomendação cultural.',
    tech: ['React Native', 'Asp.NET', 'Geolocation API', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1000',
  }
];