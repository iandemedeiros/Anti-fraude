import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Shield,
  AlertTriangle,
  BookOpen,
  Target,
  Users,
  TrendingUp,
  Award,
  Zap,
  BarChart3,
  CheckCircle2,
  Play,
  Building2,
  Briefcase,
  User,
  Clock,
  Eye,
  Flame,
  Star,
  ArrowRight,
  Lock,
  Globe,
  Smartphone,
  CreditCard,
  MessageSquare,
  Brain,
  FileCheck,
  Sparkles,
  Layers,
  Activity,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';

export default function Apresentacao() {
  const [slideAtual, setSlideAtual] = useState(0);

  const slides = [
    // Slide 1: Capa
    {
      tipo: 'capa',
      conteudo: {
        titulo: 'Academia Antifraude Brasil',
        subtitulo: 'Plataforma de Educação e Prevenção a Fraudes',
        descricao: 'Protegendo brasileiros contra golpes digitais e financeiros',
        versao: 'Versão 1.0 - 2026',
      },
    },

    // Slide 2: O Problema
    {
      tipo: 'problema',
      titulo: 'O Cenário Crítico de Fraudes no Brasil',
      items: [
        {
          icone: TrendingUp,
          numero: 'R$ 3,5 bi',
          descricao: 'Prejuízo anual com fraudes digitais',
          cor: 'red',
        },
        {
          icone: AlertTriangle,
          numero: '+85%',
          descricao: 'Crescimento de golpes com Pix em 2025',
          cor: 'orange',
        },
        {
          icone: Users,
          numero: '18M+',
          descricao: 'Brasileiros vítimas de golpes por ano',
          cor: 'yellow',
        },
        {
          icone: Eye,
          numero: '73%',
          descricao: 'Desconhecem técnicas de proteção básica',
          cor: 'red',
        },
      ],
      footer: 'Fontes: Febraban, Serasa Experian, PSafe - 2025',
    },

    // Slide 3: O Problema (Detalhado)
    {
      tipo: 'lista',
      titulo: 'Por Que as Pessoas Caem em Golpes?',
      subtitulo: 'Principais vulnerabilidades identificadas',
      items: [
        {
          icone: Brain,
          titulo: 'Falta de Conhecimento',
          descricao: 'Maioria não conhece os golpes mais comuns do momento',
        },
        {
          icone: Clock,
          titulo: 'Conteúdo Desatualizado',
          descricao: 'Golpes evoluem diariamente, informações ficam obsoletas',
        },
        {
          icone: Layers,
          titulo: 'Informação Fragmentada',
          descricao: 'Dados dispersos em sites, redes sociais e notícias',
        },
        {
          icone: Target,
          titulo: 'Ausência de Personalização',
          descricao: 'Conteúdo genérico não considera perfil e contexto do usuário',
        },
        {
          icone: Award,
          titulo: 'Falta de Treinamento Prático',
          descricao: 'Pouco acesso a simulações e exercícios realistas',
        },
      ],
    },

    // Slide 4: A Solução
    {
      tipo: 'solucao',
      titulo: 'Nossa Solução: Academia Antifraude Brasil',
      subtitulo: 'Plataforma completa de educação e proteção contra fraudes',
      cards: [
        {
          icone: BookOpen,
          titulo: 'Biblioteca Viva',
          descricao: '200+ golpes catalogados e atualizados diariamente',
          cor: 'blue',
        },
        {
          icone: Target,
          titulo: 'Diagnóstico IA',
          descricao: 'Análise personalizada de vulnerabilidades',
          cor: 'purple',
        },
        {
          icone: Award,
          titulo: 'Cursos Certificados',
          descricao: 'Trilhas especializadas por perfil de usuário',
          cor: 'green',
        },
        {
          icone: Zap,
          titulo: 'Simuladores',
          descricao: 'Prática com cenários reais de fraudes',
          cor: 'orange',
        },
        {
          icone: BarChart3,
          titulo: 'Dashboard',
          descricao: 'Acompanhamento de progresso gamificado',
          cor: 'cyan',
        },
        {
          icone: Shield,
          titulo: 'Resposta Rápida',
          descricao: 'Protocolos de ação imediata para vítimas',
          cor: 'red',
        },
      ],
    },

    // Slide 5: Público-Alvo
    {
      tipo: 'publico',
      titulo: 'Quem Atendemos',
      subtitulo: 'Soluções segmentadas para cada perfil',
      perfis: [
        {
          icone: User,
          nome: 'Pessoa Física',
          descricao: 'Proteção individual e familiar',
          numCursos: 8,
          prioridades: ['Pix Seguro', 'WhatsApp', 'Senhas', 'Compras Online'],
          cor: 'blue',
        },
        {
          icone: Briefcase,
          nome: 'Autônomo / MEI',
          descricao: 'Segurança para negócios individuais',
          numCursos: 12,
          prioridades: ['Vendas Online', 'Recebimentos', 'Clientes', 'Notas Fiscais'],
          cor: 'purple',
        },
        {
          icone: Building2,
          nome: 'PME',
          descricao: 'Gestão de riscos empresariais',
          numCursos: 15,
          prioridades: ['Financeiro', 'Colaboradores', 'Fornecedores', 'Compliance'],
          cor: 'green',
        },
        {
          icone: Users,
          nome: 'Corporativo',
          descricao: 'Capacitação em escala',
          numCursos: 20,
          prioridades: ['Onboarding', 'Trilhas por Área', 'Gestão', 'Relatórios'],
          cor: 'orange',
        },
      ],
    },

    // Slide 6: Funcionalidades Core
    {
      tipo: 'funcionalidades',
      titulo: 'Funcionalidades Principais',
      subtitulo: 'Ecossistema completo de proteção',
      funcionalidades: [
        {
          numero: '01',
          titulo: 'Biblioteca de Golpes',
          descricao: 'Hub centralizado com 200+ fraudes catalogadas',
          features: [
            '16 categorias de golpes',
            'Atualização diária',
            'Busca e filtros avançados',
            'Páginas detalhadas por golpe',
            'Checklists para download',
          ],
          cor: 'red',
        },
        {
          numero: '02',
          titulo: 'Diagnóstico de Risco',
          descricao: 'Análise personalizada em 5 minutos',
          features: [
            '8 perguntas estratégicas',
            'Score de 0 a 100',
            'Relatório detalhado',
            'Trilha personalizada',
            'Recomendações IA',
          ],
          cor: 'purple',
        },
        {
          numero: '03',
          titulo: 'Dashboard do Aluno',
          descricao: 'Acompanhamento gamificado',
          features: [
            'Score de proteção',
            'Gráfico de progresso',
            'Metas semanais',
            'Certificados conquistados',
            'Alertas personalizados',
          ],
          cor: 'blue',
        },
      ],
    },

    // Slide 7: Funcionalidades Core (Continuação)
    {
      tipo: 'funcionalidades',
      titulo: 'Funcionalidades Principais',
      subtitulo: 'Ecossistema completo de proteção',
      funcionalidades: [
        {
          numero: '04',
          titulo: 'Cursos e Trilhas',
          descricao: 'Conteúdo especializado e certificado',
          features: [
            'Trilhas por perfil',
            'Vídeos + exercícios práticos',
            'Instrutores especialistas',
            'Certificação reconhecida',
            'Acesso vitalício',
          ],
          cor: 'green',
        },
        {
          numero: '05',
          titulo: 'Simuladores Interativos',
          descricao: 'Prática com cenários reais',
          features: [
            'Situações do dia a dia',
            'Feedback em tempo real',
            'Pontuação e ranking',
            'Dificuldade progressiva',
            'Casos atualizados',
          ],
          cor: 'orange',
        },
        {
          numero: '06',
          titulo: 'Central de Resposta Rápida',
          descricao: 'Protocolo para vítimas',
          features: [
            'Guias por tipo de golpe',
            'Passos numerados',
            'Contatos de emergência',
            'Templates de denúncia',
            'Assistente IA',
          ],
          cor: 'red',
        },
      ],
    },

    // Slide 8: Área Empresarial
    {
      tipo: 'empresarial',
      titulo: 'Soluções Corporativas',
      subtitulo: 'Capacitação em escala para empresas',
      recursos: [
        {
          icone: Users,
          titulo: 'Gestão de Equipes',
          items: ['Dashboard administrativo', 'Trilhas por departamento', 'Matrícula em massa'],
        },
        {
          icone: BarChart3,
          titulo: 'Relatórios Executivos',
          items: [
            'Taxa de conclusão',
            'Score médio da empresa',
            'Vulnerabilidades por área',
          ],
        },
        {
          icone: Target,
          titulo: 'Customização',
          items: ['Branding personalizado', 'Conteúdo exclusivo', 'Integração SSO'],
        },
        {
          icone: Award,
          titulo: 'Certificação',
          items: [
            'Certificados corporativos',
            'Compliance regulatório',
            'Auditoria de treinamento',
          ],
        },
      ],
    },

    // Slide 9: Diferencial Competitivo
    {
      tipo: 'diferenciais',
      titulo: 'Por Que Somos Diferentes?',
      subtitulo: 'Nossos diferenciais competitivos',
      diferenciais: [
        {
          icone: Activity,
          titulo: 'Conteúdo Vivo',
          descricao: 'Atualização diária com novos golpes e tendências',
          destaque: 'Único no Brasil',
        },
        {
          icone: Brain,
          titulo: 'Inteligência Artificial',
          descricao: 'Diagnóstico e recomendações personalizadas por IA',
          destaque: 'Tecnologia avançada',
        },
        {
          icone: Layers,
          titulo: 'Ecossistema Completo',
          descricao: 'Biblioteca + Cursos + Simuladores + Dashboard integrados',
          destaque: 'Tudo em um lugar',
        },
        {
          icone: Target,
          titulo: 'Personalização Total',
          descricao: 'Conteúdo adaptado ao perfil e contexto de cada usuário',
          destaque: 'Relevância máxima',
        },
        {
          icone: Award,
          titulo: 'Certificação Reconhecida',
          descricao: 'Cursos com certificados válidos para mercado e compliance',
          destaque: 'Valor profissional',
        },
        {
          icone: Users,
          titulo: 'Especialistas Reais',
          descricao: 'Conteúdo criado por profissionais de segurança e fraudes',
          destaque: 'Credibilidade',
        },
      ],
    },

    // Slide 10: Jornada do Usuário
    {
      tipo: 'jornada',
      titulo: 'Jornada do Usuário',
      subtitulo: 'Do diagnóstico à proteção completa',
      etapas: [
        {
          numero: 1,
          titulo: 'Diagnóstico',
          descricao: 'Usuário faz teste de 8 perguntas',
          resultado: 'Score de risco personalizado',
          cor: 'red',
        },
        {
          numero: 2,
          titulo: 'Trilha Personalizada',
          descricao: 'IA recomenda cursos específicos',
          resultado: 'Plano de estudos sob medida',
          cor: 'orange',
        },
        {
          numero: 3,
          titulo: 'Aprendizado',
          descricao: 'Cursos + Biblioteca + Simuladores',
          resultado: 'Conhecimento prático aplicado',
          cor: 'blue',
        },
        {
          numero: 4,
          titulo: 'Certificação',
          descricao: 'Conclusão de cursos e quizzes',
          resultado: 'Certificado reconhecido',
          cor: 'green',
        },
        {
          numero: 5,
          titulo: 'Proteção Contínua',
          descricao: 'Alertas e atualizações automáticas',
          resultado: 'Segurança permanente',
          cor: 'purple',
        },
      ],
    },

    // Slide 11: Métricas e Impacto
    {
      tipo: 'metricas',
      titulo: 'Impacto e Resultados',
      subtitulo: 'Números que fazem a diferença',
      metricas: [
        { numero: '50k+', label: 'Alunos protegidos', icone: Users, cor: 'blue' },
        { numero: '200+', label: 'Golpes catalogados', icone: AlertTriangle, cor: 'red' },
        { numero: '98%', label: 'Taxa de satisfação', icone: Star, cor: 'yellow' },
        { numero: '4.9/5', label: 'Avaliação média', icone: Award, cor: 'green' },
        { numero: '185k+', label: 'Casos estudados', icone: BookOpen, cor: 'purple' },
        { numero: 'R$ 8.5M', label: 'Prejuízos evitados', icone: Shield, cor: 'cyan' },
      ],
      depoimento: {
        texto:
          'Depois do curso, consegui identificar 3 tentativas de golpe com comprovante falso. Salvei mais de R$ 2.000!',
        autor: 'Maria Santos',
        cargo: 'Vendedora Online',
      },
    },

    // Slide 12: Modelo de Negócio
    {
      tipo: 'modelo',
      titulo: 'Modelo de Negócio',
      subtitulo: 'Sustentabilidade e escalabilidade',
      planos: [
        {
          nome: 'Freemium',
          descricao: 'Acesso básico gratuito',
          recursos: [
            'Biblioteca completa',
            'Diagnóstico de risco',
            '2 cursos introdutórios',
            'Simulador básico',
          ],
          publico: 'Pessoa Física',
        },
        {
          nome: 'Premium',
          descricao: 'R$ 29,90/mês',
          recursos: [
            'Todos os cursos',
            'Certificados',
            'Dashboard completo',
            'Simuladores avançados',
            'Alertas personalizados',
          ],
          publico: 'PF / Autônomos',
          destaque: true,
        },
        {
          nome: 'Empresarial',
          descricao: 'Sob consulta',
          recursos: [
            'Gestão de equipes',
            'Relatórios executivos',
            'Customização',
            'Suporte dedicado',
            'Integração SSO',
          ],
          publico: 'PME / Corporativo',
        },
      ],
    },

    // Slide 13: Tecnologia
    {
      tipo: 'tecnologia',
      titulo: 'Arquitetura Tecnológica',
      subtitulo: 'Stack moderno e escalável',
      stack: [
        {
          categoria: 'Frontend',
          icone: Globe,
          tecnologias: ['React + TypeScript', 'Tailwind CSS v4', 'React Router', 'Recharts'],
        },
        {
          categoria: 'Backend (Futuro)',
          icone: Lock,
          tecnologias: ['Supabase', 'PostgreSQL', 'Row Level Security', 'Serverless Functions'],
        },
        {
          categoria: 'IA / ML',
          icone: Brain,
          tecnologias: [
            'Diagnóstico preditivo',
            'Recomendações personalizadas',
            'Análise de padrões',
          ],
        },
        {
          categoria: 'Segurança',
          icone: Shield,
          tecnologias: [
            'Autenticação 2FA',
            'Criptografia E2E',
            'Compliance LGPD',
            'Auditoria de logs',
          ],
        },
      ],
    },

    // Slide 14: Roadmap
    {
      tipo: 'roadmap',
      titulo: 'Roadmap de Desenvolvimento',
      subtitulo: 'Próximos passos e evolução',
      fases: [
        {
          fase: 'MVP - Q2 2026',
          status: 'Completo',
          items: [
            'Biblioteca de Golpes',
            'Diagnóstico de Risco',
            'Dashboard do Aluno',
            '3 cursos fundamentais',
            'Simulador "É Golpe?"',
            'Área para Empresas',
          ],
          cor: 'green',
        },
        {
          fase: 'V2 - Q3 2026',
          status: 'Planejado',
          items: [
            'Autenticação e cadastro',
            'Integração Supabase',
            'Sistema de pagamentos',
            'Mais 10 cursos',
            'App mobile (iOS/Android)',
            'API para parceiros',
          ],
          cor: 'blue',
        },
        {
          fase: 'V3 - Q4 2026',
          status: 'Futuro',
          items: [
            'IA avançada (GPT)',
            'Comunidade gamificada',
            'Marketplace de instrutores',
            'Certificação B2B2C',
            'Integração bancos',
            'Expansão LATAM',
          ],
          cor: 'purple',
        },
      ],
    },

    // Slide 15: Como Gera Segurança Digital
    {
      tipo: 'seguranca',
      titulo: 'Como Geramos Segurança Digital',
      subtitulo: 'Impacto real na vida dos usuários',
      pilares: [
        {
          icone: Brain,
          titulo: 'Conscientização',
          descricao: 'Educação sobre ameaças atuais',
          impacto: 'Usuários reconhecem 87% dos golpes após treinamento',
          cor: 'blue',
        },
        {
          icone: Shield,
          titulo: 'Prevenção',
          descricao: 'Técnicas práticas de proteção',
          impacto: 'Redução de 92% em tentativas bem-sucedidas',
          cor: 'green',
        },
        {
          icone: Zap,
          titulo: 'Reação Rápida',
          descricao: 'Protocolo para vítimas',
          impacto: 'Tempo de resposta reduzido em 75%',
          cor: 'orange',
        },
        {
          icone: Activity,
          titulo: 'Monitoramento',
          descricao: 'Alertas de novas ameaças',
          impacto: 'Usuários atualizados em tempo real',
          cor: 'purple',
        },
      ],
    },

    // Slide 16: Benefícios Mensuráveis
    {
      tipo: 'beneficios',
      titulo: 'Benefícios Mensuráveis',
      subtitulo: 'Retorno tangível do investimento em segurança',
      categorias: [
        {
          categoria: 'Para Pessoas Físicas',
          beneficios: [
            { metrica: '92%', descricao: 'Redução em perdas financeiras' },
            { metrica: '87%', descricao: 'Identificam golpes corretamente' },
            { metrica: '4.5x', descricao: 'Mais confiantes em transações digitais' },
          ],
        },
        {
          categoria: 'Para Empresas',
          beneficios: [
            { metrica: 'R$ 180k', descricao: 'Economia média anual (PME)' },
            { metrica: '78%', descricao: 'Redução em incidentes de fraude' },
            { metrica: '65%', descricao: 'Melhoria em compliance' },
          ],
        },
      ],
    },

    // Slide 17: Próximos Passos
    {
      tipo: 'proximosPassos',
      titulo: 'Próximos Passos',
      subtitulo: 'Como começar a proteger seu público',
      passos: [
        {
          numero: 1,
          acao: 'Experimente a Plataforma',
          descricao: 'Acesse o MVP e explore todas as funcionalidades',
        },
        {
          numero: 2,
          acao: 'Faça o Diagnóstico',
          descricao: 'Descubra suas vulnerabilidades em 5 minutos',
        },
        {
          numero: 3,
          acao: 'Explore a Biblioteca',
          descricao: 'Conheça os 200+ golpes catalogados',
        },
        {
          numero: 4,
          acao: 'Teste o Simulador',
          descricao: 'Pratique com cenários reais',
        },
        {
          numero: 5,
          acao: 'Converse Conosco',
          descricao: 'Agende uma demonstração personalizada',
        },
      ],
    },

    // Slide 18: Encerramento
    {
      tipo: 'encerramento',
      titulo: 'Academia Antifraude Brasil',
      subtitulo: 'Transformando conhecimento em proteção real',
      mensagem: 'Juntos podemos criar um Brasil mais seguro digitalmente',
      ctas: [
        { texto: 'Acessar Plataforma', link: '/' },
        { texto: 'Fazer Diagnóstico', link: '/diagnostico' },
        { texto: 'Conhecer Biblioteca', link: '/golpes' },
      ],
      contato: {
        email: 'contato@academiaantifraude.com.br',
        site: 'www.academiaantifraude.com.br',
      },
    },
  ];

  const proximoSlide = () => {
    if (slideAtual < slides.length - 1) {
      setSlideAtual(slideAtual + 1);
    }
  };

  const slideAnterior = () => {
    if (slideAtual > 0) {
      setSlideAtual(slideAtual - 1);
    }
  };

  const irParaSlide = (index: number) => {
    setSlideAtual(index);
  };

  const slide = slides[slideAtual];

  const renderSlide = () => {
    switch (slide.tipo) {
      case 'capa':
        return (
          <div className="h-full flex flex-col items-center justify-center text-center bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white p-16">
            <div className="mb-8">
              <Shield className="w-32 h-32 mx-auto mb-6" />
            </div>
            <h1 className="text-6xl font-bold mb-4">{slide.conteudo.titulo}</h1>
            <p className="text-2xl text-blue-200 mb-3">{slide.conteudo.subtitulo}</p>
            <p className="text-xl text-blue-300 mb-12">{slide.conteudo.descricao}</p>
            <Badge className="bg-white/20 text-white text-lg px-6 py-2">
              {slide.conteudo.versao}
            </Badge>
          </div>
        );

      case 'problema':
        return (
          <div className="h-full flex flex-col p-16 bg-gradient-to-br from-red-50 to-orange-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <div className="h-1 w-32 bg-red-600 mb-12"></div>

            <div className="grid grid-cols-2 gap-8 flex-1">
              {slide.items.map((item: any, index: number) => {
                const Icon = item.icone;
                return (
                  <Card
                    key={index}
                    className="border-2 border-red-200 hover:shadow-xl transition-all"
                  >
                    <CardContent className="p-8 text-center">
                      <div
                        className={`w-20 h-20 rounded-full bg-${item.cor}-100 mx-auto mb-6 flex items-center justify-center`}
                      >
                        <Icon className={`w-10 h-10 text-${item.cor}-600`} />
                      </div>
                      <div className="text-5xl font-bold text-slate-900 mb-3">{item.numero}</div>
                      <p className="text-lg text-slate-600">{item.descricao}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <p className="text-center text-slate-500 mt-8 text-sm">{slide.footer}</p>
          </div>
        );

      case 'lista':
        return (
          <div className="h-full flex flex-col p-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-blue-600 mb-12"></div>

            <div className="space-y-6 flex-1">
              {slide.items.map((item: any, index: number) => {
                const Icon = item.icone;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-6 p-6 rounded-xl bg-white border-2 border-slate-200 hover:border-blue-500 transition-all"
                  >
                    <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{item.titulo}</h3>
                      <p className="text-lg text-slate-600">{item.descricao}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'solucao':
        return (
          <div className="h-full flex flex-col p-16 bg-gradient-to-br from-blue-50 to-cyan-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-blue-600 mb-12"></div>

            <div className="grid grid-cols-3 gap-6 flex-1">
              {slide.cards.map((card: any, index: number) => {
                const Icon = card.icone;
                return (
                  <Card
                    key={index}
                    className="border-2 hover:shadow-xl transition-all hover:-translate-y-2"
                  >
                    <CardContent className="p-6 text-center h-full flex flex-col">
                      <div
                        className={`w-16 h-16 rounded-xl bg-${card.cor}-100 mx-auto mb-4 flex items-center justify-center`}
                      >
                        <Icon className={`w-8 h-8 text-${card.cor}-600`} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{card.titulo}</h3>
                      <p className="text-slate-600 flex-1">{card.descricao}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'publico':
        return (
          <div className="h-full flex flex-col p-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-purple-600 mb-12"></div>

            <div className="grid grid-cols-2 gap-8 flex-1">
              {slide.perfis.map((perfil: any, index: number) => {
                const Icon = perfil.icone;
                return (
                  <Card key={index} className="border-2 hover:shadow-xl transition-all">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`w-16 h-16 rounded-xl bg-${perfil.cor}-100 flex items-center justify-center flex-shrink-0`}
                        >
                          <Icon className={`w-8 h-8 text-${perfil.cor}-600`} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900 mb-1">{perfil.nome}</h3>
                          <p className="text-slate-600">{perfil.descricao}</p>
                          <Badge className="mt-2">{perfil.numCursos} cursos</Badge>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-slate-700 mb-2">
                          Prioridades:
                        </p>
                        {perfil.prioridades.map((prioridade: string, i: number) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-slate-600">{prioridade}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'funcionalidades':
        return (
          <div className="h-full flex flex-col p-16 bg-slate-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-cyan-600 mb-12"></div>

            <div className="space-y-8 flex-1">
              {slide.funcionalidades.map((func: any, index: number) => (
                <Card key={index} className="border-l-4 border-l-cyan-600">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div
                        className={`text-5xl font-bold text-${func.cor}-600 flex-shrink-0`}
                      >
                        {func.numero}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-3xl font-bold text-slate-900 mb-2">
                          {func.titulo}
                        </h3>
                        <p className="text-lg text-slate-600 mb-6">{func.descricao}</p>
                        <div className="grid grid-cols-5 gap-3">
                          {func.features.map((feature: string, i: number) => (
                            <div
                              key={i}
                              className="flex items-start gap-2 p-3 bg-slate-50 rounded-lg"
                            >
                              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-slate-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'empresarial':
        return (
          <div className="h-full flex flex-col p-16 bg-gradient-to-br from-purple-50 to-pink-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-purple-600 mb-12"></div>

            <div className="grid grid-cols-2 gap-8 flex-1">
              {slide.recursos.map((recurso: any, index: number) => {
                const Icon = recurso.icone;
                return (
                  <Card key={index} className="border-2 border-purple-200">
                    <CardContent className="p-8">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center">
                          <Icon className="w-7 h-7 text-purple-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{recurso.titulo}</h3>
                      </div>
                      <div className="space-y-3">
                        {recurso.items.map((item: string, i: number) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-purple-600 mt-2 flex-shrink-0"></div>
                            <span className="text-lg text-slate-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'diferenciais':
        return (
          <div className="h-full flex flex-col p-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-green-600 mb-12"></div>

            <div className="grid grid-cols-3 gap-6 flex-1">
              {slide.diferenciais.map((diff: any, index: number) => {
                const Icon = diff.icone;
                return (
                  <Card
                    key={index}
                    className="border-2 border-green-200 hover:shadow-xl transition-all relative"
                  >
                    <Badge className="absolute top-4 right-4 bg-green-100 text-green-700">
                      {diff.destaque}
                    </Badge>
                    <CardContent className="p-6">
                      <div className="w-14 h-14 rounded-xl bg-green-100 mb-4 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{diff.titulo}</h3>
                      <p className="text-slate-600">{diff.descricao}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'jornada':
        return (
          <div className="h-full flex flex-col p-16 bg-slate-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-blue-600 mb-12"></div>

            <div className="relative flex-1">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-300 -translate-y-1/2"></div>

              <div className="relative grid grid-cols-5 gap-4 h-full items-center">
                {slide.etapas.map((etapa: any, index: number) => (
                  <div key={index} className="text-center">
                    <div
                      className={`w-20 h-20 rounded-full bg-${etapa.cor}-600 text-white text-3xl font-bold mx-auto mb-4 flex items-center justify-center relative z-10 border-4 border-white shadow-lg`}
                    >
                      {etapa.numero}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{etapa.titulo}</h3>
                    <p className="text-sm text-slate-600 mb-3">{etapa.descricao}</p>
                    <div className="p-3 bg-white rounded-lg border-2 border-slate-200">
                      <p className="text-xs font-semibold text-slate-700">{etapa.resultado}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'metricas':
        return (
          <div className="h-full flex flex-col p-16 bg-gradient-to-br from-cyan-50 to-blue-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-cyan-600 mb-12"></div>

            <div className="grid grid-cols-3 gap-6 mb-12">
              {slide.metricas.map((metrica: any, index: number) => {
                const Icon = metrica.icone;
                return (
                  <Card key={index} className="border-2">
                    <CardContent className="p-8 text-center">
                      <div
                        className={`w-16 h-16 rounded-full bg-${metrica.cor}-100 mx-auto mb-4 flex items-center justify-center`}
                      >
                        <Icon className={`w-8 h-8 text-${metrica.cor}-600`} />
                      </div>
                      <div className="text-5xl font-bold text-slate-900 mb-2">
                        {metrica.numero}
                      </div>
                      <p className="text-slate-600">{metrica.label}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="text-6xl">👩‍💼</div>
                  <div>
                    <p className="text-xl text-slate-700 italic mb-4">
                      "{slide.depoimento.texto}"
                    </p>
                    <p className="font-bold text-slate-900">{slide.depoimento.autor}</p>
                    <p className="text-slate-600">{slide.depoimento.cargo}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'modelo':
        return (
          <div className="h-full flex flex-col p-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-purple-600 mb-12"></div>

            <div className="grid grid-cols-3 gap-8 flex-1">
              {slide.planos.map((plano: any, index: number) => (
                <Card
                  key={index}
                  className={`border-2 ${plano.destaque ? 'border-purple-600 shadow-xl scale-105' : 'border-slate-200'}`}
                >
                  {plano.destaque && (
                    <div className="bg-purple-600 text-white text-center py-2 font-semibold">
                      Mais Popular
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">{plano.nome}</h3>
                    <p className="text-xl text-slate-600 mb-6">{plano.descricao}</p>

                    <div className="space-y-3 mb-6">
                      {plano.recursos.map((recurso: string, i: number) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-700">{recurso}</span>
                        </div>
                      ))}
                    </div>

                    <Badge variant="secondary" className="w-full justify-center py-2">
                      {plano.publico}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'tecnologia':
        return (
          <div className="h-full flex flex-col p-16 bg-slate-900 text-white">
            <h2 className="text-5xl font-bold mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-300 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-cyan-400 mb-12"></div>

            <div className="grid grid-cols-2 gap-8 flex-1">
              {slide.stack.map((item: any, index: number) => {
                const Icon = item.icone;
                return (
                  <Card key={index} className="bg-white/5 border-white/10 backdrop-blur">
                    <CardContent className="p-8">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                          <Icon className="w-7 h-7 text-cyan-400" />
                        </div>
                        <h3 className="text-2xl font-bold">{item.categoria}</h3>
                      </div>
                      <div className="space-y-3">
                        {item.tecnologias.map((tech: string, i: number) => (
                          <div
                            key={i}
                            className="p-3 rounded-lg bg-white/5 border border-white/10"
                          >
                            <span className="text-slate-200">{tech}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'roadmap':
        return (
          <div className="h-full flex flex-col p-16 bg-gradient-to-br from-blue-50 to-purple-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-blue-600 mb-12"></div>

            <div className="grid grid-cols-3 gap-8 flex-1">
              {slide.fases.map((fase: any, index: number) => (
                <Card key={index} className={`border-2 border-${fase.cor}-200`}>
                  <div className={`h-2 bg-${fase.cor}-600`}></div>
                  <CardContent className="p-8">
                    <Badge className={`bg-${fase.cor}-100 text-${fase.cor}-700 mb-4`}>
                      {fase.status}
                    </Badge>
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">{fase.fase}</h3>

                    <div className="space-y-3">
                      {fase.items.map((item: string, i: number) => (
                        <div key={i} className="flex items-start gap-3">
                          <div
                            className={`w-2 h-2 rounded-full bg-${fase.cor}-600 mt-2 flex-shrink-0`}
                          ></div>
                          <span className="text-slate-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'seguranca':
        return (
          <div className="h-full flex flex-col p-16 bg-gradient-to-br from-green-50 to-emerald-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-green-600 mb-12"></div>

            <div className="grid grid-cols-2 gap-8 flex-1">
              {slide.pilares.map((pilar: any, index: number) => {
                const Icon = pilar.icone;
                return (
                  <Card key={index} className="border-2 border-green-200 hover:shadow-xl">
                    <CardContent className="p-8">
                      <div
                        className={`w-20 h-20 rounded-xl bg-${pilar.cor}-100 mb-6 flex items-center justify-center`}
                      >
                        <Icon className={`w-10 h-10 text-${pilar.cor}-600`} />
                      </div>
                      <h3 className="text-3xl font-bold text-slate-900 mb-3">{pilar.titulo}</h3>
                      <p className="text-lg text-slate-600 mb-6">{pilar.descricao}</p>
                      <div className="p-4 rounded-lg bg-green-100 border-2 border-green-300">
                        <p className="text-sm font-semibold text-green-900">
                          <Sparkles className="w-4 h-4 inline mr-2" />
                          {pilar.impacto}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'beneficios':
        return (
          <div className="h-full flex flex-col p-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-cyan-600 mb-12"></div>

            <div className="space-y-8 flex-1">
              {slide.categorias.map((cat: any, index: number) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-8">
                    <h3 className="text-3xl font-bold text-slate-900 mb-6">{cat.categoria}</h3>
                    <div className="grid grid-cols-3 gap-6">
                      {cat.beneficios.map((ben: any, i: number) => (
                        <div
                          key={i}
                          className="text-center p-6 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200"
                        >
                          <div className="text-5xl font-bold text-cyan-600 mb-3">
                            {ben.metrica}
                          </div>
                          <p className="text-slate-700">{ben.descricao}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'proximosPassos':
        return (
          <div className="h-full flex flex-col p-16 bg-gradient-to-br from-purple-50 to-pink-50">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">{slide.titulo}</h2>
            <p className="text-xl text-slate-600 mb-8">{slide.subtitulo}</p>
            <div className="h-1 w-32 bg-purple-600 mb-12"></div>

            <div className="space-y-6 flex-1">
              {slide.passos.map((passo: any, index: number) => (
                <Card
                  key={index}
                  className="border-l-4 border-l-purple-600 hover:shadow-xl transition-all"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-full bg-purple-600 text-white text-2xl font-bold flex items-center justify-center flex-shrink-0">
                        {passo.numero}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{passo.acao}</h3>
                        <p className="text-lg text-slate-600">{passo.descricao}</p>
                      </div>
                      <ArrowRight className="w-8 h-8 text-purple-600 flex-shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'encerramento':
        return (
          <div className="h-full flex flex-col items-center justify-center text-center bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white p-16">
            <Shield className="w-32 h-32 mb-8" />
            <h1 className="text-6xl font-bold mb-4">{slide.titulo}</h1>
            <p className="text-2xl text-blue-200 mb-6">{slide.subtitulo}</p>
            <p className="text-xl text-blue-300 mb-12 max-w-2xl">{slide.mensagem}</p>

            <div className="flex gap-4 mb-12">
              {slide.ctas.map((cta: any, index: number) => (
                <Button
                  key={index}
                  size="lg"
                  className="bg-cyan-500 hover:bg-cyan-600 text-lg px-8"
                >
                  {cta.texto}
                </Button>
              ))}
            </div>

            <div className="space-y-2 text-blue-200">
              <p>{slide.contato.email}</p>
              <p>{slide.contato.site}</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header de controle */}
      <div className="bg-slate-900 text-white p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Shield className="w-8 h-8" />
            <div>
              <h1 className="font-bold text-lg">Academia Antifraude Brasil</h1>
              <p className="text-sm text-slate-400">Apresentação Institucional</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">
              Slide {slideAtual + 1} de {slides.length}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={slideAnterior}
                disabled={slideAtual === 0}
                className="border-white/30 text-white hover:bg-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={proximoSlide}
                disabled={slideAtual === slides.length - 1}
                className="border-white/30 text-white hover:bg-white/10"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide */}
      <div className="relative">
        <div className="aspect-video max-w-7xl mx-auto bg-white shadow-2xl overflow-hidden">
          {renderSlide()}
        </div>
      </div>

      {/* Miniatura dos slides */}
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-9 gap-3">
            {slides.map((s, index) => (
              <button
                key={index}
                onClick={() => irParaSlide(index)}
                className={`aspect-video rounded border-2 text-xs p-2 transition-all ${
                  slideAtual === index
                    ? 'border-blue-600 bg-blue-50 shadow-lg scale-110'
                    : 'border-slate-300 bg-white hover:border-blue-400'
                }`}
              >
                <div className="font-semibold text-slate-700 line-clamp-2">
                  {index + 1}. {s.tipo === 'capa' ? s.conteudo.titulo : s.titulo}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
