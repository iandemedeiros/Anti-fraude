import { useState } from 'react';
import { Link } from 'react-router';
import {
  BookOpen,
  Award,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle2,
  Play,
  Bookmark,
  Target,
  ChevronRight,
  Flame,
  Star,
  Download,
  Eye,
  Calendar,
  Trophy,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [metaSemanal] = useState({ atual: 8, meta: 10 });

  const usuario = {
    nome: 'Maria',
    nivel: 'Intermediário',
    pontos: 2840,
    streak: 12,
  };

  const progressoGeral = {
    cursosIniciados: 5,
    cursosCompletos: 2,
    horasEstudadas: 24.5,
    certificados: 2,
    golpesEstudados: 18,
    quizzes: 12,
  };

  const cursosEmAndamento = [
    {
      id: 1,
      titulo: 'Fundamentos de Segurança Digital',
      progresso: 65,
      proximaAula: 'Módulo 4: Phishing - Como Identificar',
      tempoRestante: '1h 30min',
      thumbnail: 'bg-blue-500',
      ultimoAcesso: '2h atrás',
    },
    {
      id: 2,
      titulo: 'Proteção Financeira: Golpes Bancários',
      progresso: 40,
      proximaAula: 'Módulo 3: Fraudes em Cartão de Crédito',
      tempoRestante: '2h 15min',
      thumbnail: 'bg-green-500',
      ultimoAcesso: '1 dia atrás',
    },
    {
      id: 3,
      titulo: 'Engenharia Social Avançada',
      progresso: 15,
      proximaAula: 'Módulo 2: Técnicas de Manipulação',
      tempoRestante: '4h 20min',
      thumbnail: 'bg-purple-500',
      ultimoAcesso: '3 dias atrás',
    },
  ];

  const simuladosPendentes = [
    {
      titulo: 'Simulador: Identificar Phishing Real',
      tipo: 'Simulação',
      prazo: '3 dias',
      dificuldade: 'Intermediário',
      pontos: 150,
    },
    {
      titulo: 'Quiz: É Golpe ou Não?',
      tipo: 'Quiz',
      prazo: '5 dias',
      dificuldade: 'Iniciante',
      pontos: 100,
    },
    {
      titulo: 'Avaliação Final: Segurança Digital',
      tipo: 'Avaliação',
      prazo: '1 semana',
      dificuldade: 'Avançado',
      pontos: 300,
    },
  ];

  const certificados = [
    { titulo: 'Segurança em E-commerce', data: '15/03/2026', nota: 95, horas: 8 },
    { titulo: 'Proteção de Dados Pessoais', data: '28/02/2026', nota: 88, horas: 6 },
  ];

  const conteudosSalvos = [
    { titulo: 'Clonagem de WhatsApp', tipo: 'Golpe', categoria: 'WhatsApp', salvos: '2 dias atrás' },
    { titulo: 'Golpe do Falso Comprovante', tipo: 'Golpe', categoria: 'Pix', salvos: '5 dias atrás' },
    { titulo: 'Como Criar Senhas Fortes', tipo: 'Aula', categoria: 'Segurança', salvos: '1 semana atrás' },
    { titulo: 'Checklist de Proteção Pix', tipo: 'Material', categoria: 'Recurso', salvos: '1 semana atrás' },
  ];

  const alertasNovos = [
    {
      titulo: 'Novo golpe usando IA detectado no Brasil',
      severidade: 'Crítico',
      tempo: '2h atrás',
      link: '/golpes',
    },
    {
      titulo: 'Aumento de 85% em clonagem de WhatsApp',
      severidade: 'Alerta',
      tempo: '1 dia atrás',
      link: '/golpes/whatsapp-clonagem',
    },
    {
      titulo: 'Novo conteúdo: Falsa Central Bancária',
      severidade: 'Info',
      tempo: '2 dias atrás',
      link: '/golpes/falsa-central',
    },
  ];

  const recomendacoes = [
    {
      titulo: 'Proteção em Redes Sociais',
      tipo: 'Curso',
      duracao: '3h 15min',
      motivo: 'Baseado no seu perfil',
      nivel: 'Intermediário',
      rating: 4.8,
    },
    {
      titulo: 'Golpes em Investimentos',
      tipo: 'Curso',
      duracao: '4h 00min',
      motivo: 'Popular entre alunos similares',
      nivel: 'Avançado',
      rating: 4.9,
    },
    {
      titulo: 'Resposta a Incidentes de Fraude',
      tipo: 'Curso',
      duracao: '2h 30min',
      motivo: 'Complementa cursos concluídos',
      nivel: 'Intermediário',
      rating: 4.7,
    },
  ];

  const progressoSemanal = [
    { dia: 'Seg', horas: 2.5 },
    { dia: 'Ter', horas: 1.5 },
    { dia: 'Qua', horas: 3 },
    { dia: 'Qui', horas: 0 },
    { dia: 'Sex', horas: 1 },
    { dia: 'Sáb', horas: 0 },
    { dia: 'Dom', horas: 0 },
  ];

  const getSeveridadeColor = (severidade: string) => {
    switch (severidade) {
      case 'Crítico':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Alerta':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Info':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const horaAtual = new Date().getHours();
  const saudacao = horaAtual < 12 ? 'Bom dia' : horaAtual < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header com Saudação */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {saudacao}, {usuario.nome}! 👋
              </h1>
              <p className="text-blue-100 text-lg">Você está no nível {usuario.nivel} com {usuario.pontos} pontos</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Card className="bg-white/10 border-white/20 text-white backdrop-blur flex-1 min-w-[120px]">
                <CardContent className="p-4 text-center">
                  <Flame className="w-6 h-6 mx-auto mb-2 text-orange-300" />
                  <div className="text-2xl font-bold">{usuario.streak}</div>
                  <div className="text-xs text-blue-100">dias seguidos</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 text-white backdrop-blur flex-1 min-w-[120px]">
                <CardContent className="p-4 text-center">
                  <Trophy className="w-6 h-6 mx-auto mb-2 text-yellow-300" />
                  <div className="text-2xl font-bold">{certificados.length}</div>
                  <div className="text-xs text-blue-100">certificados</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 text-white backdrop-blur flex-1 min-w-[120px]">
                <CardContent className="p-4 text-center">
                  <Zap className="w-6 h-6 mx-auto mb-2 text-cyan-300" />
                  <div className="text-2xl font-bold">{progressoGeral.quizzes}</div>
                  <div className="text-xs text-blue-100">quizzes feitos</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Coluna Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Meta Semanal */}
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold text-lg">Meta Semanal</h3>
                  </div>
                  <Badge className="bg-green-100 text-green-700">
                    {metaSemanal.atual}h / {metaSemanal.meta}h
                  </Badge>
                </div>
                <Progress value={(metaSemanal.atual / metaSemanal.meta) * 100} className="h-3 mb-2" />
                <p className="text-sm text-slate-600">
                  Faltam apenas {metaSemanal.meta - metaSemanal.atual}h para bater sua meta! 💪
                </p>
              </CardContent>
            </Card>

            {/* Progresso Geral */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Visão Geral do Progresso
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <BookOpen className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-slate-900">{progressoGeral.cursosIniciados}</div>
                    <div className="text-sm text-slate-600">Cursos iniciados</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-slate-900">{progressoGeral.cursosCompletos}</div>
                    <div className="text-sm text-slate-600">Cursos completos</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <Clock className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-slate-900">{progressoGeral.horasEstudadas}h</div>
                    <div className="text-sm text-slate-600">Horas estudadas</div>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-medium text-slate-900 mb-3">Atividade da Semana</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={progressoSemanal}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="dia" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="horas" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Cursos em Andamento */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Play className="w-5 h-5 text-blue-600" />
                    Cursos em Andamento
                  </CardTitle>
                  <Link to="/cursos">
                    <Button variant="ghost" size="sm">
                      Ver todos
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cursosEmAndamento.map((curso) => (
                    <Link key={curso.id} to={`/cursos/${curso.id}`}>
                      <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <div className={`w-16 h-16 rounded-lg ${curso.thumbnail} flex items-center justify-center flex-shrink-0`}>
                              <BookOpen className="w-8 h-8 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-slate-900 mb-1 truncate">{curso.titulo}</h4>
                              <p className="text-sm text-slate-600 mb-2">{curso.proximaAula}</p>
                              <div className="flex items-center gap-4 text-xs text-slate-600">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {curso.tempoRestante}
                                </span>
                                <span>Há {curso.ultimoAcesso}</span>
                              </div>
                              <div className="mt-3">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs text-slate-600">{curso.progresso}% concluído</span>
                                </div>
                                <Progress value={curso.progresso} className="h-2" />
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Simulados Pendentes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-600" />
                  Simulados e Quizzes Pendentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {simuladosPendentes.map((simulado, index) => (
                    <Link key={index} to="/simulador">
                      <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-colors cursor-pointer">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-slate-900">{simulado.titulo}</h4>
                            <Badge variant="outline" className="text-xs">
                              {simulado.tipo}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-slate-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Prazo: {simulado.prazo}
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="w-3 h-3" />
                              +{simulado.pontos} pts
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recomendações Personalizadas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-600" />
                  Recomendado para Você
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recomendacoes.map((rec, index) => (
                    <Link key={index} to="/cursos">
                      <div className="p-4 rounded-lg border border-slate-200 hover:border-purple-300 hover:bg-purple-50 transition-colors cursor-pointer">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-medium text-slate-900 mb-1">{rec.titulo}</h4>
                            <p className="text-sm text-slate-600 mb-2">{rec.motivo}</p>
                            <div className="flex items-center gap-3 text-xs text-slate-600">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {rec.duracao}
                              </span>
                              <Badge variant="secondary" className="text-xs">
                                {rec.nivel}
                              </Badge>
                              <span className="flex items-center gap-1">
                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                {rec.rating}
                              </span>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-400 flex-shrink-0 ml-2" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Alertas de Novos Golpes */}
            <Card className="border-l-4 border-l-red-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Alertas Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alertasNovos.map((alerta, index) => (
                    <Link key={index} to={alerta.link}>
                      <div className={`p-3 rounded-lg border cursor-pointer ${getSeveridadeColor(alerta.severidade)}`}>
                        <div className="flex items-start justify-between mb-1">
                          <Badge className={`${getSeveridadeColor(alerta.severidade)} text-xs`}>
                            {alerta.severidade}
                          </Badge>
                          <span className="text-xs text-slate-600">{alerta.tempo}</span>
                        </div>
                        <p className="text-sm font-medium text-slate-900 mt-2">{alerta.titulo}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link to="/golpes">
                  <Button variant="outline" className="w-full mt-4" size="sm">
                    Ver todos os alertas
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Certificados */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Award className="w-5 h-5 text-yellow-600" />
                  Meus Certificados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {certificados.map((cert, index) => (
                    <div key={index} className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-slate-900 text-sm">{cert.titulo}</h4>
                        <Badge className="bg-yellow-100 text-yellow-700 text-xs">{cert.nota}%</Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-600">
                        <span>{cert.data}</span>
                        <span>{cert.horas}h</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Baixar certificados
                </Button>
              </CardContent>
            </Card>

            {/* Conteúdos Salvos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Bookmark className="w-5 h-5 text-blue-600" />
                  Salvos para Depois
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {conteudosSalvos.map((conteudo, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-slate-900 text-sm truncate">{conteudo.titulo}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {conteudo.tipo}
                            </Badge>
                            <span className="text-xs text-slate-600">{conteudo.salvos}</span>
                          </div>
                        </div>
                        <Eye className="w-4 h-4 text-slate-400 flex-shrink-0 ml-2" />
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/golpes">
                  <Button variant="outline" className="w-full mt-4" size="sm">
                    Ver todos salvos
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* CTA Diagnóstico */}
            <Card className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white border-0">
              <CardContent className="p-6">
                <Shield className="w-10 h-10 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Refaça seu Diagnóstico</h3>
                <p className="text-sm text-cyan-50 mb-4">Veja como sua proteção evoluiu desde a última vez</p>
                <Link to="/diagnostico">
                  <Button className="w-full bg-white text-cyan-600 hover:bg-cyan-50">
                    Fazer diagnóstico
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
