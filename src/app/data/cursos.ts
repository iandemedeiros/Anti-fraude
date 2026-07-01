export interface Curso {
  id: number;
  titulo: string;
  subtitulo: string;
  descricao: string;
  instrutor: {
    nome: string;
    titulo: string;
    avatar: string;
    bio: string;
  };
  duracao: string;
  nivel: string;
  formato: string;
  alunos: string;
  rating: number;
  avaliacoes: number;
  thumbnail: string;
  categoria: string;
  udemyLink: string;
  udemyCursosRecomendados: Array<{
    titulo: string;
    link: string;
    plataforma: string;
  }>;
  modulos: Array<{
    id: number;
    titulo: string;
    aulas: Array<{
      id: number;
      titulo: string;
      duracao: string;
      tipo: string;
      concluido: boolean;
    }>;
  }>;
  faq: Array<{
    pergunta: string;
    resposta: string;
  }>;
}

export const cursosData: Curso[] = [
  {
    id: 1,
    titulo: 'Fundamentos de Segurança Digital',
    subtitulo: 'Aprenda os conceitos essenciais para navegar com segurança no mundo digital',
    descricao: 'Aprenda os conceitos básicos para navegar com segurança, proteger suas contas pessoais e reconhecer as principais armadilhas da internet.',
    instrutor: {
      nome: 'Dr. Carlos Silva',
      titulo: 'Especialista em Cibersegurança',
      avatar: '',
      bio: '15 anos de experiência em segurança da informação. PhD em Ciência da Computação.',
    },
    duracao: '4h 30min',
    nivel: 'Iniciante',
    formato: 'Vídeo + Material',
    alunos: '2.847',
    rating: 4.9,
    avaliacoes: 342,
    thumbnail: 'https://images.unsplash.com/photo-1728756666032-d0b5552b6384?w=800',
    categoria: 'Digital',
    udemyLink: 'https://www.udemy.com/courses/search/?q=seguranca+da+informacao+iniciante',
    udemyCursosRecomendados: [
      {
        titulo: 'Segurança da Informação para Iniciantes',
        link: 'https://www.udemy.com/courses/search/?q=seguranca+da+informacao+iniciante',
        plataforma: 'Udemy'
      },
      {
        titulo: 'Cibersegurança e Privacidade no Dia a Dia',
        link: 'https://www.udemy.com/courses/search/?q=ciberseguranca+dia+a+dia',
        plataforma: 'Udemy'
      }
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Introdução à Segurança Digital',
        aulas: [
          { id: 1, titulo: 'Boas-vindas e Apresentação', duracao: '5:30', tipo: 'video', concluido: true },
          { id: 2, titulo: 'Por que a Segurança Digital é Importante', duracao: '12:45', tipo: 'video', concluido: true },
          { id: 3, titulo: 'Principais Ameaças Atuais', duracao: '18:20', tipo: 'video', concluido: false },
        ],
      },
      {
        id: 2,
        titulo: 'Proteção de Senhas',
        aulas: [
          { id: 4, titulo: 'Como Criar Senhas Fortes', duracao: '15:30', tipo: 'video', concluido: false },
          { id: 5, titulo: 'Gerenciadores de Senha', duracao: '10:15', tipo: 'video', concluido: false },
          { id: 6, titulo: 'Autenticação em Dois Fatores', duracao: '12:00', tipo: 'video', concluido: false },
          { id: 7, titulo: 'Quiz: Proteção de Senhas', duracao: '10:00', tipo: 'quiz', concluido: false },
        ],
      },
      {
        id: 3,
        titulo: 'Navegação Segura',
        aulas: [
          { id: 8, titulo: 'Identificando Sites Seguros', duracao: '14:20', tipo: 'video', concluido: false },
          { id: 9, titulo: 'Phishing: Como Identificar', duracao: '16:45', tipo: 'video', concluido: false },
          { id: 10, titulo: 'Privacidade em Redes Sociais', duracao: '13:30', tipo: 'video', concluido: false },
        ],
      },
      {
        id: 4,
        titulo: 'Casos Práticos',
        aulas: [
          { id: 11, titulo: 'Análise de Casos Reais', duracao: '20:00', tipo: 'video', concluido: false },
          { id: 12, titulo: 'Simulação de Ataque', duracao: '25:00', tipo: 'pratica', concluido: false },
          { id: 13, titulo: 'Avaliação Final', duracao: '30:00', tipo: 'quiz', concluido: false },
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Preciso de conhecimento prévio?',
        resposta: 'Não! Este curso foi desenvolvido para iniciantes. Começamos do básico e avançamos gradualmente.',
      },
      {
        pergunta: 'Por quanto tempo tenho acesso?',
        resposta: 'O acesso ao curso é vitalício. Você pode assistir quantas vezes quiser, no seu ritmo.',
      },
      {
        pergunta: 'O certificado é reconhecido?',
        resposta: 'Sim! Nosso certificado é digital e pode ser compartilhado no LinkedIn e anexado ao currículo.',
      },
    ]
  },
  {
    id: 2,
    titulo: 'Proteção Financeira: Golpes Bancários',
    subtitulo: 'Identifique e previna fraudes em transações bancárias, Pix e cartões',
    descricao: 'Aprenda a reconhecer golpes com comprovantes falsos, transferências indevidas, cartões clonados e contatos falsificados em nome do banco.',
    instrutor: {
      nome: 'Ana Paula Costa',
      titulo: 'Ex-gerente de Prevenção a Fraudes',
      avatar: '',
      bio: 'Mais de 10 anos atuando no setor de segurança e auditoria bancária de grandes bancos nacionais.',
    },
    duracao: '3h 15min',
    nivel: 'Intermediário',
    formato: 'Vídeo + Quiz',
    alunos: '1.923',
    rating: 4.8,
    avaliacoes: 218,
    thumbnail: 'https://images.unsplash.com/photo-1775531501706-ad733d12d0e7?w=800',
    categoria: 'Financeiro',
    udemyLink: 'https://www.udemy.com/courses/search/?q=prevencao+de+fraudes+financeiras',
    udemyCursosRecomendados: [
      {
        titulo: 'Prevenção de Fraudes Financeiras e Bancárias',
        link: 'https://www.udemy.com/courses/search/?q=prevencao+de+fraudes+financeiras',
        plataforma: 'Udemy'
      },
      {
        titulo: 'Finanças Pessoais e Segurança Financeira',
        link: 'https://www.udemy.com/courses/search/?q=financas+pessoais+seguranca',
        plataforma: 'Udemy'
      }
    ],
    modulos: [
      {
        id: 1,
        titulo: 'O ecossistema de pagamentos',
        aulas: [
          { id: 1, titulo: 'Como funcionam as transações modernas', duracao: '8:30', tipo: 'video', concluido: true },
          { id: 2, titulo: 'Vulnerabilidades no Pix e Cartões', duracao: '15:20', tipo: 'video', concluido: false },
        ],
      },
      {
        id: 2,
        titulo: 'Golpes do Pix e Comprovantes',
        aulas: [
          { id: 3, titulo: 'Fraudes com Comprovantes de Pix e TED', duracao: '18:10', tipo: 'video', concluido: false },
          { id: 4, titulo: 'O Golpe do Pix Agendado / Pix Errado', duracao: '12:45', tipo: 'video', concluido: false },
          { id: 5, titulo: 'Quiz: Validando Comprovantes', duracao: '10:00', tipo: 'quiz', concluido: false },
        ],
      },
      {
        id: 3,
        titulo: 'Falsas Centrais e Telefones',
        aulas: [
          { id: 6, titulo: 'Como criminosos mascaram números de telefone', duracao: '14:20', tipo: 'video', concluido: false },
          { id: 7, titulo: 'Scripts de persuasão bancária', duracao: '16:00', tipo: 'video', concluido: false },
        ],
      },
    ],
    faq: [
      {
        pergunta: 'O curso ensina a reaver valores perdidos?',
        resposta: 'Sim, o curso inclui protocolos de emergência (MED) do Banco Central para tentar recuperar valores transferidos sob fraude.',
      },
      {
        pergunta: 'É aplicável a empresas ou somente pessoas físicas?',
        resposta: 'Ambos. Abordamos tanto a prevenção para cidadãos comuns quanto procedimentos de conciliação para pequenos negócios.',
      },
    ]
  },
  {
    id: 3,
    titulo: 'Engenharia Social: Como se Proteger',
    subtitulo: 'Entenda as técnicas de manipulação psicológica e proteja suas informações',
    descricao: 'Descubra como os criminosos utilizam a empatia, o medo, a autoridade e a ganância humana para extrair informações confidenciais e aplicar golpes.',
    instrutor: {
      nome: 'Ricardo Mendes',
      titulo: 'Especialista em Engenharia Social',
      avatar: '',
      bio: 'Consultor de segurança corporativa internacional e auditor de segurança física e digital.',
    },
    duracao: '5h 20min',
    nivel: 'Avançado',
    formato: 'Vídeo + Simulação',
    alunos: '1.564',
    rating: 5.0,
    avaliacoes: 189,
    thumbnail: 'https://images.unsplash.com/photo-1758612214917-81d7956c09de?w=800',
    categoria: 'Social',
    udemyLink: 'https://www.udemy.com/courses/search/?q=engenharia+social',
    udemyCursosRecomendados: [
      {
        titulo: 'Introdução à Engenharia Social e Phishing',
        link: 'https://www.udemy.com/courses/search/?q=engenharia+social+phishing',
        plataforma: 'Udemy'
      },
      {
        titulo: 'Segurança da Informação e Fator Humano',
        link: 'https://www.udemy.com/courses/search/?q=ciberseguranca+fator+humano',
        plataforma: 'Udemy'
      }
    ],
    modulos: [
      {
        id: 1,
        titulo: 'A Psicologia do Golpe',
        aulas: [
          { id: 1, titulo: 'O que é Engenharia Social?', duracao: '10:15', tipo: 'video', concluido: true },
          { id: 2, titulo: 'Gatilhos Mentais: Autoridade e Urgência', duracao: '14:30', tipo: 'video', concluido: false },
          { id: 3, titulo: 'Gatilhos Mentais: Escassez e Reciprocidade', duracao: '12:00', tipo: 'video', concluido: false },
        ],
      },
      {
        id: 2,
        titulo: 'Técnicas Comuns de Ataque',
        aulas: [
          { id: 4, titulo: 'Pretexting: Criando Histórias Convincentes', duracao: '16:45', tipo: 'video', concluido: false },
          { id: 5, titulo: 'Phishing, Vishing e Smishing', duracao: '19:10', tipo: 'video', concluido: false },
          { id: 6, titulo: 'Baiting e Quid Pro Quo', duracao: '11:20', tipo: 'video', concluido: false },
        ],
      },
      {
        id: 3,
        titulo: 'Protocolos de Defesa',
        aulas: [
          { id: 7, titulo: 'Como Desarmar um Engenheiro Social', duracao: '15:40', tipo: 'video', concluido: false },
          { id: 8, titulo: 'Políticas de Confirmação Oblíqua', duracao: '13:10', tipo: 'video', concluido: false },
          { id: 9, titulo: 'Simulado Prático de Manipulação', duracao: '20:00', tipo: 'pratica', concluido: false },
        ],
      },
    ],
    faq: [
      {
        pergunta: 'O curso é voltado para profissionais de TI?',
        resposta: 'Não exclusivamente. Embora seja avançado por tratar da psicologia humana, qualquer pessoa pode aprender para melhorar suas defesas pessoais e profissionais.',
      },
    ]
  },
  {
    id: 4,
    titulo: 'Segurança em E-commerce',
    subtitulo: 'Compre online com segurança e evite fraudes em sites de venda',
    descricao: 'Guia definitivo para compras online: saiba validar sites de e-commerce, identificar anúncios falsos nas redes sociais e proteger seus dados de cartões.',
    instrutor: {
      nome: 'Mariana Santos',
      titulo: 'Consultora de Segurança Web',
      avatar: '',
      bio: 'Especialista em segurança de plataformas web e analista de comércio digital seguro.',
    },
    duracao: '2h 45min',
    nivel: 'Iniciante',
    formato: 'Vídeo + Checklist',
    alunos: '2.134',
    rating: 4.7,
    avaliacoes: 145,
    thumbnail: 'https://images.unsplash.com/photo-1758612214917-81d7956c09de?w=800',
    categoria: 'Digital',
    udemyLink: 'https://www.udemy.com/courses/search/?q=seguranca+compras+online',
    udemyCursosRecomendados: [
      {
        titulo: 'Como Comprar Online com Segurança e Evitar Fraudes',
        link: 'https://www.udemy.com/courses/search/?q=seguranca+e-commerce+compras',
        plataforma: 'Udemy'
      },
      {
        titulo: 'Segurança de Transações Online e LGPD',
        link: 'https://www.udemy.com/courses/search/?q=seguranca+dados+loja',
        plataforma: 'Udemy'
      }
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Checando a Legitimidade do Site',
        aulas: [
          { id: 1, titulo: 'Verificando SSL e Domínio', duracao: '12:00', tipo: 'video', concluido: true },
          { id: 2, titulo: 'Pesquisa de Reputação (Reclame Aqui, Consumidor.gov)', duracao: '10:30', tipo: 'video', concluido: false },
        ],
      },
      {
        id: 2,
        titulo: 'Meios de Pagamento Seguros',
        aulas: [
          { id: 3, titulo: 'Cartão Virtual de Única Compra', duracao: '9:45', tipo: 'video', concluido: false },
          { id: 4, titulo: 'Intermediários de Pagamento confiáveis', duracao: '11:15', tipo: 'video', concluido: false },
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Cartão virtual realmente protege contra fraudes?',
        resposta: 'Sim. Ao usar um cartão de uso único ou temporário, mesmo que os dados sejam expostos, o golpista não conseguirá cobrar novamente.',
      },
    ]
  },
  {
    id: 5,
    titulo: 'Proteção de Dados Pessoais (LGPD)',
    subtitulo: 'Conheça seus direitos legais e proteja suas informações na web',
    descricao: 'Conheça a Lei Geral de Proteção de Dados (LGPD) e aprenda técnicas práticas para gerenciar sua privacidade e impedir o vazamento de seus dados.',
    instrutor: {
      nome: 'Dr. Paulo Ferreira',
      titulo: 'Advogado Especialista em Direito Digital',
      avatar: '',
      bio: 'Consultor jurídico para conformidade em LGPD e proteção de dados com ampla experiência em litígios de vazamentos de dados.',
    },
    duracao: '4h 00min',
    nivel: 'Intermediário',
    formato: 'Vídeo + Material',
    alunos: '1.678',
    rating: 4.9,
    avaliacoes: 131,
    thumbnail: 'https://images.unsplash.com/photo-1728756666032-d0b5552b6384?w=800',
    categoria: 'Digital',
    udemyLink: 'https://www.udemy.com/courses/search/?q=lgpd',
    udemyCursosRecomendados: [
      {
        titulo: 'LGPD na Prática: Conceitos e Implementação',
        link: 'https://www.udemy.com/courses/search/?q=lgpd+pratica',
        plataforma: 'Udemy'
      },
      {
        titulo: 'Privacidade de Dados e Direito Digital',
        link: 'https://www.udemy.com/courses/search/?q=privacidade+dados+direito+digital',
        plataforma: 'Udemy'
      }
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Direitos fundamentais da LGPD',
        aulas: [
          { id: 1, titulo: 'O que são Dados Pessoais e Sensíveis?', duracao: '15:00', tipo: 'video', concluido: true },
          { id: 2, titulo: 'Princípios da Lei Geral de Proteção de Dados', duracao: '18:30', tipo: 'video', concluido: false },
        ],
      },
      {
        id: 2,
        titulo: 'Protegendo seus dados no cotidiano',
        aulas: [
          { id: 3, titulo: 'Termos de Consentimento e Cookies', duracao: '12:15', tipo: 'video', concluido: false },
          { id: 4, titulo: 'Como revogar consentimentos e exigir exclusão', duracao: '14:40', tipo: 'video', concluido: false },
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Como sei se meus dados já foram vazados?',
        resposta: 'No curso ensinamos a usar serviços de monitoramento gratuitos e oficiais (como o do Banco Central) para verificar sua situação cadastral.',
      },
    ]
  },
  {
    id: 6,
    titulo: 'Golpes em Investimentos',
    subtitulo: 'Identifique pirâmides, falsas corretoras e golpes com criptoativos',
    descricao: 'Não caia em promessas de retornos surreais. Entenda a matemática das fraudes financeiras e aprenda a checar o registro de corretoras.',
    instrutor: {
      nome: 'Roberto Lima',
      titulo: 'Analista Financeiro e de Riscos',
      avatar: '',
      bio: 'Investidor profissional com certificação e especialista em desvendar estruturas piramidais e de marketing multinível fraudulento.',
    },
    duracao: '3h 30min',
    nivel: 'Intermediário',
    formato: 'Vídeo + Casos Reais',
    alunos: '1.456',
    rating: 4.8,
    avaliacoes: 98,
    thumbnail: 'https://images.unsplash.com/photo-1775531501706-ad733d12d0e7?w=800',
    categoria: 'Financeiro',
    udemyLink: 'https://www.udemy.com/courses/search/?q=educacao+financeira',
    udemyCursosRecomendados: [
      {
        titulo: 'Como Identificar Pirâmides e Golpes de Investimento',
        link: 'https://www.udemy.com/courses/search/?q=fraudes+investimentos',
        plataforma: 'Udemy'
      },
      {
        titulo: 'Inteligência Financeira e Investimento Seguro',
        link: 'https://www.udemy.com/courses/search/?q=investimentos+iniciantes',
        plataforma: 'Udemy'
      }
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Anatomia da Pirâmide Financeira',
        aulas: [
          { id: 1, titulo: 'O esquema Ponzi vs. Marketing de Rede', duracao: '15:30', tipo: 'video', concluido: true },
          { id: 2, titulo: 'Como identificar promessas insustentáveis', duracao: '12:45', tipo: 'video', concluido: false },
        ],
      },
      {
        id: 2,
        titulo: 'Investigações básicas e CVM',
        aulas: [
          { id: 3, titulo: 'Consultando corretoras na base da CVM', duracao: '16:00', tipo: 'video', concluido: false },
          { id: 4, titulo: 'Golpes com falsas criptomoedas', duracao: '18:20', tipo: 'video', concluido: false },
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Como checar se uma empresa de investimentos é autorizada?',
        resposta: 'Demonstramos o passo a passo de como fazer buscas rápidas no site oficial da CVM (Comissão de Valores Mobiliários) e do Banco Central.',
      },
    ]
  }
];
