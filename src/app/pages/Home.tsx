import { Link } from 'react-router';
import {
  TrendingUp,
  User,
  Briefcase,
  Building2,
  Users,
  Shield,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Target,
  Award,
  ChevronRight,
  Star,
  Play,
  Zap,
  Clock,
  ArrowRight,
  Sparkles,
  BarChart3,
  FileCheck,
  Quote,
  CheckCircle,
  ExternalLink,
  Flame,
  Eye,
  TrendingDown,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

export default function Home() {

  const golpesEmAlta = [
    {
      id: 'whatsapp-clonagem',
      nome: 'Clonagem de WhatsApp',
      categoria: 'WhatsApp',
      nivel: 'Crítico',
      crescimento: '+85%',
      vitimas: '18.2k',
      icone: '📱',
      resumo: 'Golpistas obtêm código SMS e tomam controle da conta',
    },
    {
      id: 'falso-comprovante',
      nome: 'Falso Comprovante',
      categoria: 'Pix',
      nivel: 'Alto',
      crescimento: '+72%',
      vitimas: '15.8k',
      icone: '💳',
      resumo: 'Comprovantes editados enganam vendedores online',
    },
    {
      id: 'pix-errado',
      nome: 'Pix Errado',
      categoria: 'Pix',
      nivel: 'Alto',
      crescimento: '+68%',
      vitimas: '12.5k',
      icone: '💸',
      resumo: 'Devolução para chave diferente resulta em perda dupla',
    },
    {
      id: 'falsa-central',
      nome: 'Falsa Central Bancária',
      categoria: 'Telefone',
      nivel: 'Crítico',
      crescimento: '+54%',
      vitimas: '14.3k',
      icone: '☎️',
      resumo: 'Criminosos ligam fingindo ser do banco',
    },
  ];

  const trilhasPerfil = [
    {
      perfil: 'Pessoa Física',
      icon: User,
      color: 'blue',
      gradient: 'from-blue-600 to-cyan-600',
      cursos: 8,
      descricao: 'Proteção completa para você e sua família no dia a dia digital',
      topicos: ['Pix Seguro', 'WhatsApp', 'Redes Sociais', 'Senhas'],
      tempo: '12h',
    },
    {
      perfil: 'Autônomo / MEI',
      icon: Briefcase,
      color: 'purple',
      gradient: 'from-purple-600 to-pink-600',
      cursos: 12,
      descricao: 'Segurança financeira e operacional para seu negócio',
      topicos: ['Vendas Online', 'Recebimentos', 'Notas Fiscais', 'Clientes'],
      tempo: '18h',
    },
    {
      perfil: 'PME',
      icon: Building2,
      color: 'green',
      gradient: 'from-green-600 to-emerald-600',
      cursos: 15,
      descricao: 'Proteção empresarial com gestão de equipes e processos',
      topicos: ['Financeiro', 'Colaboradores', 'Fornecedores', 'Compliance'],
      tempo: '24h',
    },
    {
      perfil: 'Times Corporativos',
      icon: Users,
      color: 'orange',
      gradient: 'from-orange-600 to-red-600',
      cursos: 20,
      descricao: 'Capacitação em escala com dashboard de gestão',
      topicos: ['Onboarding', 'Trilhas por Área', 'Indicadores', 'Certificação'],
      tempo: '40h+',
    },
  ];

  const cursosDestaque = [
    {
      id: 1,
      titulo: 'Fundamentos de Segurança Digital',
      instrutor: 'Dr. Carlos Silva',
      bio: 'Especialista em Segurança da Informação',
      duracao: '4h 30min',
      modulos: 8,
      nivel: 'Iniciante',
      alunos: '2.847',
      rating: 4.9,
      avaliacoes: 892,
      atualizacao: '2 semanas atrás',
      destaque: 'Mais popular',
      thumbnail: 'bg-gradient-to-br from-blue-500 to-cyan-500',
      topicos: ['Senhas Seguras', 'Phishing', '2FA', 'Navegação Segura'],
    },
    {
      id: 2,
      titulo: 'Proteção Financeira: Golpes Bancários',
      instrutor: 'Ana Paula Costa',
      bio: 'Ex-gerente de fraudes bancárias',
      duracao: '3h 15min',
      modulos: 6,
      nivel: 'Intermediário',
      alunos: '1.923',
      rating: 4.8,
      avaliacoes: 645,
      atualizacao: '1 semana atrás',
      destaque: 'Melhor avaliado',
      thumbnail: 'bg-gradient-to-br from-green-500 to-emerald-500',
      topicos: ['Pix Seguro', 'Cartão Clonado', 'Falsa Central', 'Comprovantes'],
    },
    {
      id: 3,
      titulo: 'Engenharia Social: Como se Proteger',
      instrutor: 'Ricardo Mendes',
      bio: 'Consultor em Segurança Corporativa',
      duracao: '5h 20min',
      modulos: 10,
      nivel: 'Avançado',
      alunos: '1.564',
      rating: 5.0,
      avaliacoes: 421,
      atualizacao: '3 dias atrás',
      destaque: 'Nota máxima',
      thumbnail: 'bg-gradient-to-br from-purple-500 to-pink-500',
      topicos: ['Manipulação', 'Pretexting', 'Defesa Corporativa', 'Casos Reais'],
    },
  ];

  const stats = [
    { numero: '50k+', label: 'Alunos protegidos', icone: Users, cor: 'blue' },
    { numero: '200+', label: 'Golpes catalogados', icone: AlertTriangle, cor: 'red' },
    { numero: '4.9/5', label: 'Avaliação média', icone: Star, cor: 'yellow' },
    { numero: '98%', label: 'Taxa de satisfação', icone: CheckCircle, cor: 'green' },
  ];

  const depoimentos = [
    {
      nome: 'Maria Santos',
      cargo: 'Vendedora Online',
      foto: '👩‍💼',
      depoimento:
        'Depois do curso, consegui identificar 3 tentativas de golpe com comprovante falso. Salvei mais de R$ 2.000!',
      rating: 5,
      curso: 'Proteção para Vendedores',
    },
    {
      nome: 'João Silva',
      cargo: 'Gerente Financeiro',
      foto: '👨‍💼',
      depoimento:
        'A trilha de segurança para PMEs transformou nossa rotina. Nossa equipe está muito mais preparada.',
      rating: 5,
      curso: 'Segurança Empresarial',
    },
    {
      nome: 'Ana Costa',
      cargo: 'Aposentada',
      foto: '👵',
      depoimento:
        'Aprendi a me proteger no WhatsApp e evitei cair no golpe do código SMS. Plataforma muito didática!',
      rating: 5,
      curso: 'Fundamentos de Segurança',
    },
  ];

  const beneficios = [
    {
      icone: Target,
      titulo: 'Diagnóstico Personalizado',
      descricao: 'Descubra suas vulnerabilidades em 8 perguntas e receba uma trilha sob medida',
    },
    {
      icone: BookOpen,
      titulo: 'Biblioteca Completa',
      descricao: '200+ golpes catalogados com guias detalhados e atualizados diariamente',
    },
    {
      icone: Zap,
      titulo: 'Simuladores Práticos',
      descricao: 'Teste seus conhecimentos com cenários reais de fraudes do dia a dia',
    },
    {
      icone: Award,
      titulo: 'Certificados Reconhecidos',
      descricao: 'Valide seu conhecimento com certificados digitais ao concluir os cursos',
    },
    {
      icone: BarChart3,
      titulo: 'Dashboard de Progresso',
      descricao: 'Acompanhe sua evolução com métricas e metas semanais gamificadas',
    },
    {
      icone: Shield,
      titulo: 'Resposta Rápida',
      descricao: 'Protocolos de ação imediata para quando você for vítima de golpe',
    },
  ];

  const faqItems = [
    {
      pergunta: 'A plataforma é gratuita?',
      resposta:
        'Oferecemos vários conteúdos gratuitos incluindo a biblioteca de golpes e diagnóstico de risco. Os cursos completos estão disponíveis em planos acessíveis com certificação.',
    },
    {
      pergunta: 'Os cursos emitem certificado?',
      resposta:
        'Sim! Todos os cursos concluídos com aprovação nos quizzes emitem certificado digital reconhecido, que pode ser compartilhado no LinkedIn e currículos.',
    },
    {
      pergunta: 'Como funciona o diagnóstico de risco?',
      resposta:
        'Você responde 8 perguntas sobre seus hábitos digitais e financeiros. Nossa IA analisa suas respostas e gera um relatório com seu nível de risco e uma trilha personalizada de proteção.',
    },
    {
      pergunta: 'Os golpes são atualizados?',
      resposta:
        'Sim! Nossa equipe atualiza a biblioteca diariamente com novos golpes reportados. Você recebe alertas sobre tendências e fraudes emergentes.',
    },
    {
      pergunta: 'Posso treinar minha equipe?',
      resposta:
        'Sim! Temos soluções corporativas com dashboard de gestão, trilhas por departamento, relatórios executivos e suporte dedicado. Entre em contato para uma proposta.',
    },
  ];

  const ultimasAtualizacoes = [
    { titulo: 'Novo golpe usando IA detectado', categoria: 'Alerta', tempo: '2h atrás', cor: 'red' },
    { titulo: 'Curso de Deepfakes adicionado', categoria: 'Novo Curso', tempo: '1 dia atrás', cor: 'green' },
    { titulo: 'Atualização: Golpe do Pix Errado', categoria: 'Atualização', tempo: '2 dias atrás', cor: 'blue' },
  ];

  const getNivelColor = (nivel: string) => {
    switch (nivel) {
      case 'Crítico':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Alto':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Médio':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIuMDUiLz48L2c+PC9zdmc+')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-blue-500/20 text-blue-100 border-blue-400/30 mb-6">
                <Sparkles className="w-3 h-3 mr-1" />
                Plataforma #1 de Educação Antifraude no Brasil
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Aprenda a se proteger contra{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  golpes e fraudes
                </span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Cursos práticos, biblioteca com 200+ golpes atualizados diariamente e simuladores reais para você, sua família e sua empresa ficarem protegidos.
              </p>



              <div className="flex flex-wrap gap-4">
                <Link to="/diagnostico">
                  <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-lg">
                    <Target className="w-5 h-5 mr-2" />
                    Fazer Diagnóstico Grátis
                  </Button>
                </Link>
                <Link to="/golpes">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 text-lg"
                  >
                    Ver Biblioteca de Golpes
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">50k+</div>
                  <div className="text-sm text-blue-200">Alunos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">200+</div>
                  <div className="text-sm text-blue-200">Golpes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">4.9/5</div>
                  <div className="text-sm text-blue-200">Avaliação</div>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-3xl"></div>
                <Card className="relative bg-white/10 backdrop-blur border-white/20">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur">
                        <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                          <AlertTriangle className="w-6 h-6 text-red-300" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-blue-100 mb-1">Alerta Crítico</div>
                          <div className="font-semibold">Novo golpe detectado</div>
                        </div>
                        <Badge className="bg-red-500/20 text-red-200 border-red-300/30">
                          +85%
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur">
                        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                          <CheckCircle2 className="w-6 h-6 text-green-300" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-blue-100 mb-1">Você está protegido</div>
                          <div className="font-semibold">5 golpes identificados</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur">
                        <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-blue-300" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-blue-100 mb-1">Seu progresso</div>
                          <div className="font-semibold">3 cursos em andamento</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Golpes em Alta - Destaque com Cards Grandes */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Golpes em Alta no Brasil</h2>
              </div>
              <p className="text-lg text-slate-600">
                Fraudes mais reportadas nas últimas 24 horas
              </p>
            </div>
            <Link to="/golpes">
              <Button variant="outline" className="hidden md:flex">
                Ver todos
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {golpesEmAlta.map((golpe) => (
              <Link key={golpe.id} to={`/golpes/${golpe.id}`}>
                <Card className="h-full hover:shadow-xl transition-all hover:-translate-y-2 border-2 hover:border-red-500 group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-4xl">{golpe.icone}</div>
                      <Badge className="bg-red-100 text-red-700 border-red-200">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {golpe.crescimento}
                      </Badge>
                    </div>

                    <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
                      {golpe.nome}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">{golpe.resumo}</p>

                    <div className="flex items-center justify-between text-xs text-slate-600 mb-4">
                      <Badge variant="outline" className="text-xs">
                        {golpe.categoria}
                      </Badge>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {golpe.vitimas}
                      </span>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-between group-hover:bg-red-50 group-hover:text-red-700"
                    >
                      <span>Entender golpe</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Números que fazem a diferença</h2>
            <p className="text-xl text-slate-300">
              Ajudando brasileiros a se protegerem todos os dias
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icone;
              return (
                <div
                  key={index}
                  className="text-center p-8 rounded-xl bg-white/5 backdrop-blur border border-white/10"
                >
                  <div
                    className={`w-16 h-16 rounded-full bg-${stat.cor}-500/20 mx-auto flex items-center justify-center mb-4`}
                  >
                    <Icon className={`w-8 h-8 text-${stat.cor}-400`} />
                  </div>
                  <div className="text-4xl font-bold mb-2">{stat.numero}</div>
                  <div className="text-slate-300">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Trilhas por Perfil - Cards Expandidos */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Trilhas Especializadas por Perfil
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Conteúdo direcionado para suas necessidades específicas de proteção
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {trilhasPerfil.map((trilha, index) => {
              const Icon = trilha.icon;
              return (
                <Link key={index} to="/cursos" className="block group">
                  <Card className="overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300 hover:-translate-y-1.5 border-2 border-slate-100 bg-white h-full">
                    <div className={`h-2 bg-gradient-to-r ${trilha.gradient}`}></div>
                    <CardContent className="p-8">
                      <div className="flex items-start gap-6">
                        <div
                          className={`w-16 h-16 rounded-xl bg-gradient-to-br ${trilha.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-350 shadow-md`}
                        >
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {trilha.perfil}
                          </h3>
                          <p className="text-slate-600 mb-4 text-sm leading-relaxed">{trilha.descricao}</p>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {trilha.topicos.map((topico, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {topico}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center gap-6 text-xs text-slate-500 mb-4">
                            <span className="flex items-center gap-1.5 font-medium">
                              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                              {trilha.cursos} cursos
                            </span>
                            <span className="flex items-center gap-1.5 font-medium">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              {trilha.tempo} de conteúdo
                            </span>
                          </div>

                          <div className="pt-2 flex items-center text-sm font-bold text-blue-600 group-hover:text-blue-700 transition-colors">
                            Explorar trilha
                            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cursos em Destaque - Cards Premium */}
      <div className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Cursos em Destaque</h2>
            <p className="text-lg text-slate-600">
              Aprenda com especialistas que atuam diariamente contra fraudes
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {cursosDestaque.map((curso) => (
              <Link key={curso.id} to={`/cursos/${curso.id}`}>
                <Card className="h-full overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 group border-2">
                  {/* Thumbnail */}
                  <div className={`h-48 ${curso.thumbnail} relative`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                    <Badge className="absolute top-4 right-4 bg-white/90 text-slate-900">
                      {curso.destaque}
                    </Badge>
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="bg-white/90 text-slate-900">{curso.nivel}</Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h3 className="font-bold text-xl text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {curso.titulo}
                    </h3>

                    <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                        {curso.instrutor.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900 text-sm">
                          {curso.instrutor}
                        </div>
                        <div className="text-xs text-slate-600">{curso.bio}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {curso.topicos.slice(0, 3).map((topico, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {topico}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Clock className="w-4 h-4" />
                        <span>{curso.duracao}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <BookOpen className="w-4 h-4" />
                        <span>{curso.modulos} módulos</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Users className="w-4 h-4" />
                        <span>{curso.alunos} alunos</span>
                      </div>
                      <div className="flex items-center gap-2 text-amber-600">
                        <Star className="w-4 h-4 fill-amber-400" />
                        <span className="font-semibold">
                          {curso.rating} ({curso.avaliacoes})
                        </span>
                      </div>
                    </div>

                    <Button className="w-full bg-blue-600 hover:bg-blue-700 group-hover:shadow-lg">
                      <Play className="w-4 h-4 mr-2" />
                      Começar curso
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/cursos">
              <Button size="lg" variant="outline">
                Ver todos os cursos
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Depoimentos */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">O que nossos alunos dizem</h2>
            <p className="text-lg text-slate-600">
              Histórias reais de proteção e aprendizado
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {depoimentos.map((depoimento, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-6">
                  <Quote className="w-10 h-10 text-blue-200 mb-4" />
                  <p className="text-slate-700 mb-6 leading-relaxed">{depoimento.depoimento}</p>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(depoimento.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t">
                    <div className="text-3xl">{depoimento.foto}</div>
                    <div>
                      <div className="font-semibold text-slate-900">{depoimento.nome}</div>
                      <div className="text-sm text-slate-600">{depoimento.cargo}</div>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {depoimento.curso}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Benefícios */}
      <div className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Por que escolher a Academia Antifraude?</h2>
            <p className="text-xl text-slate-300">
              Plataforma completa para sua proteção digital
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beneficios.map((beneficio, index) => {
              const Icon = beneficio.icone;
              return (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{beneficio.titulo}</h3>
                  <p className="text-slate-300">{beneficio.descricao}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Diagnóstico */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="overflow-hidden border-2 border-cyan-500">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-12 text-center text-white">
              <Target className="w-16 h-16 mx-auto mb-6" />
              <h2 className="text-4xl font-bold mb-4">Descubra Suas Vulnerabilidades Agora</h2>
              <p className="text-xl text-cyan-50 mb-8 max-w-2xl mx-auto">
                Faça nosso diagnóstico gratuito em 5 minutos e receba uma trilha personalizada de proteção
              </p>
              <Link to="/diagnostico">
                <Button size="lg" className="bg-white text-cyan-600 hover:bg-cyan-50 text-lg">
                  Começar Diagnóstico Grátis
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>

      {/* FAQ */}
      <div className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Perguntas Frequentes</h2>
            <p className="text-lg text-slate-600">Tire suas dúvidas sobre a plataforma</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border-2 rounded-lg px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-slate-900 hover:text-blue-600">
                  {item.pergunta}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed">
                  {item.resposta}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      {/* CTA Final */}
      <div className="py-16 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">Comece sua jornada de proteção hoje</h2>
          <p className="text-xl text-blue-100 mb-8">
            Junte-se a mais de 50 mil brasileiros que já estão protegidos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login?tab=cadastro">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-lg">
                Criar Conta Grátis
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/empresas">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 text-lg"
              >
                Soluções para Empresas
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
