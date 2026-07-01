import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Target, CheckCircle2, AlertTriangle, Shield, ChevronRight, TrendingUp, User, Briefcase, Store, Building2, Users, Download, BookOpen, FileCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
// @ts-ignore
import confetti from 'canvas-confetti';

type Perfil = 'fisica' | 'autonomo' | 'mei' | 'pme' | 'colaborador' | null;

export default function DiagnosticoRisco() {
  const [etapaAtual, setEtapaAtual] = useState<'perfil' | 'perguntas' | 'resultado'>('perfil');
  const [perfilSelecionado, setPerfilSelecionado] = useState<Perfil>(null);
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [respostas, setRespostas] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    if (etapaAtual === 'resultado') {
      const risco = calcularRisco();
      const score = 100 - (risco / 24) * 100;
      if (score >= 60) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    }
  }, [etapaAtual]);

  const perfis = [
    {
      id: 'fisica' as const,
      nome: 'Pessoa Física',
      descricao: 'Uso pessoal, redes sociais e compras online',
      icon: User,
      cor: 'blue',
    },
    {
      id: 'autonomo' as const,
      nome: 'Autônomo',
      descricao: 'Prestador de serviços independente',
      icon: Briefcase,
      cor: 'purple',
    },
    {
      id: 'mei' as const,
      nome: 'MEI',
      descricao: 'Microempreendedor Individual',
      icon: Store,
      cor: 'green',
    },
    {
      id: 'pme' as const,
      nome: 'PME',
      descricao: 'Pequena ou Média Empresa',
      icon: Building2,
      cor: 'orange',
    },
    {
      id: 'colaborador' as const,
      nome: 'Colaborador',
      descricao: 'Funcionário de empresa',
      icon: Users,
      cor: 'cyan',
    },
  ];

  const perguntas = [
    {
      id: 1,
      categoria: 'Pix',
      pergunta: 'Como você verifica um Pix antes de aceitar/fazer?',
      opcoes: [
        { valor: 'nao-verifico', texto: 'Não verifico, apenas aceito ou envio', risco: 3 },
        { valor: 'basico', texto: 'Olho rapidamente o valor', risco: 2 },
        { valor: 'nome', texto: 'Verifico nome e valor', risco: 1 },
        { valor: 'completo', texto: 'Verifico nome completo, valor e confirmo no app do banco', risco: 0 },
      ],
    },
    {
      id: 2,
      categoria: 'Pix',
      pergunta: 'Você já recebeu Pix inesperado com pedido de devolução?',
      opcoes: [
        { valor: 'devolvi-diferente', texto: 'Sim, e devolvi para a chave pedida', risco: 3 },
        { valor: 'devolvi-mesma', texto: 'Sim, mas devolvi pela mesma chave', risco: 1 },
        { valor: 'nao-devolvi', texto: 'Sim, mas não devolvi', risco: 0 },
        { valor: 'nunca', texto: 'Nunca recebi', risco: 0 },
      ],
    },
    {
      id: 3,
      categoria: 'WhatsApp',
      pergunta: 'Você tem verificação em duas etapas (2FA) no WhatsApp?',
      opcoes: [
        { valor: 'nao', texto: 'Não, não sei como ativar', risco: 3 },
        { valor: 'nao-uso', texto: 'Não, mas sei como ativar', risco: 2 },
        { valor: 'sem-email', texto: 'Sim, mas sem e-mail de recuperação', risco: 1 },
        { valor: 'completo', texto: 'Sim, com PIN de 6 dígitos e e-mail', risco: 0 },
      ],
    },
    {
      id: 4,
      categoria: 'WhatsApp',
      pergunta: 'Você compartilharia código SMS se alguém pedisse?',
      opcoes: [
        { valor: 'sim-sempre', texto: 'Sim, se a pessoa explicar bem o motivo', risco: 3 },
        { valor: 'talvez', texto: 'Talvez, dependendo de quem pede', risco: 2 },
        { valor: 'raramente', texto: 'Só para pessoas muito próximas', risco: 1 },
        { valor: 'nunca', texto: 'NUNCA, sei que é golpe', risco: 0 },
      ],
    },
    {
      id: 5,
      categoria: '2FA',
      pergunta: 'Em quantos serviços você usa autenticação em dois fatores?',
      opcoes: [
        { valor: 'nenhum', texto: 'Nenhum', risco: 3 },
        { valor: 'banco', texto: 'Apenas banco', risco: 2 },
        { valor: 'principais', texto: 'Banco e e-mail principal', risco: 1 },
        { valor: 'todos', texto: 'Todos os serviços possíveis', risco: 0 },
      ],
    },
    {
      id: 6,
      categoria: 'Senhas',
      pergunta: 'Como você gerencia suas senhas?',
      opcoes: [
        { valor: 'mesma', texto: 'Uso a mesma senha em todos os lugares', risco: 3 },
        { valor: 'poucas', texto: 'Uso 2-3 senhas diferentes', risco: 2 },
        { valor: 'anoto', texto: 'Senhas diferentes, anoto em papel/celular', risco: 1 },
        { valor: 'gerenciador', texto: 'Uso gerenciador de senhas', risco: 0 },
      ],
    },
    {
      id: 7,
      categoria: 'Vendas Online',
      pergunta: 'Como você verifica um comprovante de pagamento? (se aplicável)',
      opcoes: [
        { valor: 'aceito-print', texto: 'Aceito print de WhatsApp', risco: 3 },
        { valor: 'olho-rapido', texto: 'Olho rapidamente o print', risco: 2 },
        { valor: 'confiro-app', texto: 'Sempre confiro no app do banco', risco: 0 },
        { valor: 'nao-aplica', texto: 'Não vendo online', risco: 0 },
      ],
    },
    {
      id: 8,
      categoria: 'Golpes Sofridos',
      pergunta: 'Você já foi vítima de algum golpe financeiro?',
      opcoes: [
        { valor: 'sim-varios', texto: 'Sim, mais de uma vez', risco: 2 },
        { valor: 'sim-uma', texto: 'Sim, uma vez', risco: 1 },
        { valor: 'quase', texto: 'Quase, mas percebi a tempo', risco: 1 },
        { valor: 'nunca', texto: 'Nunca', risco: 0 },
      ],
    },
  ];

  const calcularRisco = () => {
    let riscoTotal = 0;
    Object.values(respostas).forEach((resposta) => {
      perguntas.forEach((pergunta) => {
        const opcao = pergunta.opcoes.find((opt) => opt.valor === resposta);
        if (opcao) riscoTotal += opcao.risco;
      });
    });
    return riscoTotal;
  };

  const getNivelRisco = (risco: number) => {
    if (risco <= 4) return { nivel: 'Baixo', cor: 'green', descricao: 'Excelente! Você está bem protegido', emoji: '🛡️' };
    if (risco <= 10) return { nivel: 'Moderado', cor: 'yellow', descricao: 'Atenção! Há vulnerabilidades importantes', emoji: '⚠️' };
    if (risco <= 16) return { nivel: 'Alto', cor: 'orange', descricao: 'Cuidado! Você está em risco elevado', emoji: '🚨' };
    return { nivel: 'Crítico', cor: 'red', descricao: 'URGENTE! Ação imediata necessária', emoji: '🔴' };
  };

  const getTrilhaPerfil = () => {
    const trilhas: Record<string, any> = {
      fisica: {
        cursos: [
          'Fundamentos de Segurança Digital',
          'Proteção em Pix e Transferências',
          'Segurança em WhatsApp e Redes Sociais',
          'Como Identificar Phishing',
        ],
        checklists: [
          'Checklist: Proteger WhatsApp',
          'Checklist: Antes de Fazer um Pix',
          'Checklist: Identificar E-mail Falso',
        ],
      },
      autonomo: {
        cursos: [
          'Segurança para Autônomos',
          'Proteção em Recebimentos',
          'Nota Fiscal e Documentos Seguros',
          'Gestão de Senhas Profissionais',
        ],
        checklists: [
          'Checklist: Verificar Comprovante',
          'Checklist: Proteger Dados de Clientes',
          'Checklist: Backup de Informações',
        ],
      },
      mei: {
        cursos: [
          'Segurança para MEI',
          'Prevenção em Vendas Online',
          'Falsos Comprovantes e Como Evitar',
          'Proteção em Marketplaces',
        ],
        checklists: [
          'Checklist: Antes de Enviar Produto',
          'Checklist: Verificar Comprovante Pix',
          'Checklist: Segurança em Marketplace',
        ],
      },
      pme: {
        cursos: [
          'Segurança Corporativa para PMEs',
          'Proteção de Dados Empresariais',
          'Gestão de Acessos e Credenciais',
          'Resposta a Incidentes',
        ],
        checklists: [
          'Checklist: Segurança Financeira',
          'Checklist: Onboarding de Colaborador',
          'Checklist: Auditoria de Acessos',
        ],
      },
      colaborador: {
        cursos: [
          'Segurança para Colaboradores',
          'Phishing Corporativo',
          'Engenharia Social no Trabalho',
          'Proteção de E-mail Corporativo',
        ],
        checklists: [
          'Checklist: E-mail Suspeito',
          'Checklist: Senha Corporativa',
          'Checklist: Home Office Seguro',
        ],
      },
    };
    return trilhas[perfilSelecionado || 'fisica'];
  };

  // Tela de Seleção de Perfil
  if (etapaAtual === 'perfil') {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 mx-auto flex items-center justify-center mb-6">
              <Target className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Diagnóstico de Risco</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Descubra suas vulnerabilidades em poucos minutos e receba uma trilha personalizada de proteção
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Primeiro, escolha seu perfil</h2>
            <p className="text-slate-600">Isso nos ajuda a personalizar as perguntas e recomendações</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {perfis.map((perfil) => {
              const Icon = perfil.icon;
              const isSelected = perfilSelecionado === perfil.id;
              return (
                <Card
                  key={perfil.id}
                  className={`cursor-pointer transition-all duration-300 border-2 select-none flex flex-col justify-between ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/50 shadow-md scale-[1.02]'
                      : 'border-slate-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-1 bg-white'
                  }`}
                  onClick={() => setPerfilSelecionado(perfil.id)}
                >
                  <CardContent className="p-5 text-center flex flex-col items-center justify-center h-full">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 ${
                      isSelected ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 mb-1">{perfil.nome}</h3>
                    <p className="text-[11px] text-slate-500 leading-normal">{perfil.descricao}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8"
              disabled={!perfilSelecionado}
              onClick={() => setEtapaAtual('perguntas')}
            >
              Iniciar Diagnóstico
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Tela de Perguntas
  if (etapaAtual === 'perguntas') {
    const pergunta = perguntas[perguntaAtual];
    const progresso = ((perguntaAtual + 1) / perguntas.length) * 100;

    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Target className="w-8 h-8" />
                <div>
                  <h1 className="text-xl font-bold">Diagnóstico de Risco</h1>
                  <p className="text-sm text-blue-100">Perfil: {perfis.find((p) => p.id === perfilSelecionado)?.nome}</p>
                </div>
              </div>
              <Badge className="bg-white/20 text-white">
                {perguntaAtual + 1}/{perguntas.length}
              </Badge>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2 text-sm">
                <span>Progresso</span>
                <span>{Math.round(progresso)}%</span>
              </div>
              <Progress value={progresso} className="h-2 bg-blue-700" />
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card>
            <CardHeader>
              <Badge className="w-fit mb-3 bg-blue-100 text-blue-700">{pergunta.categoria}</Badge>
              <CardTitle className="text-2xl">{pergunta.pergunta}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={respostas[perguntaAtual] || ''}
                onValueChange={(valor) => setRespostas({ ...respostas, [perguntaAtual]: valor })}
              >
                <div className="space-y-3">
                  {pergunta.opcoes.map((opcao) => (
                    <div
                      key={opcao.valor}
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        respostas[perguntaAtual] === opcao.valor
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                      }`}
                    >
                      <RadioGroupItem value={opcao.valor} id={opcao.valor} />
                      <Label htmlFor={opcao.valor} className="flex-1 cursor-pointer text-slate-900">
                        {opcao.texto}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>

              <div className="flex gap-3 mt-8">
                <Button
                  variant="outline"
                  onClick={() => {
                    if (perguntaAtual > 0) setPerguntaAtual(perguntaAtual - 1);
                    else setEtapaAtual('perfil');
                  }}
                  className="flex-1"
                >
                  Anterior
                </Button>
                <Button
                  onClick={() => {
                    if (perguntaAtual < perguntas.length - 1) setPerguntaAtual(perguntaAtual + 1);
                    else setEtapaAtual('resultado');
                  }}
                  disabled={!respostas[perguntaAtual]}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  {perguntaAtual === perguntas.length - 1 ? 'Ver Resultado' : 'Próxima'}
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Tela de Resultado
  const riscoTotal = calcularRisco();
  const nivelRisco = getNivelRisco(riscoTotal);
  const riscoPercentual = (riscoTotal / 24) * 100;
  const protecaoPercentual = 100 - riscoPercentual;
  const trilha = getTrilhaPerfil();

  const getGradientClass = (cor: string) => {
    switch (cor) {
      case 'green': return 'from-green-600 to-green-700';
      case 'yellow': return 'from-yellow-500 to-yellow-600';
      case 'orange': return 'from-orange-600 to-orange-700';
      case 'red': return 'from-red-600 to-red-700';
      default: return 'from-slate-600 to-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className={`bg-gradient-to-br ${getGradientClass(nivelRisco.cor)} text-white`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center flex flex-col items-center">
          <div className="text-7xl mb-4">{nivelRisco.emoji}</div>
          <h1 className="text-4xl font-extrabold mb-2">Diagnóstico Concluído!</h1>
          <p className="text-xl mb-8 max-w-xl text-white/90">{nivelRisco.descricao}</p>

          <div className="w-full max-w-sm">
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur shadow-2xl relative overflow-hidden flex flex-col items-center border border-white/20">
              {/* Circular Gauge Meter */}
              <div className="relative w-44 h-26 flex items-end justify-center overflow-hidden mb-2">
                <svg className="absolute top-0 left-0 w-full h-full transform -rotate-180" viewBox="0 0 100 50">
                  {/* Background Arc */}
                  <path
                    d="M 10 50 A 40 40 0 0 1 90 50"
                    fill="none"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  {/* Colored Arc */}
                  <path
                    d="M 10 50 A 40 40 0 0 1 90 50"
                    fill="none"
                    stroke="white"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="126"
                    strokeDashoffset={126 - (126 * protecaoPercentual) / 100}
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                {/* Metric text */}
                <div className="text-center z-10">
                  <span className="text-4xl font-black">{Math.round(protecaoPercentual)}%</span>
                  <p className="text-[10px] text-white/80 font-bold uppercase tracking-wider">Índice de Proteção</p>
                </div>
              </div>

              <div className="text-lg font-bold mt-2">Nível {nivelRisco.nivel}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Score por Categoria */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Seu Score por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {Array.from(new Set(perguntas.map((p) => p.categoria))).map((categoria) => {
                const perguntasCategoria = perguntas.filter((p) => p.categoria === categoria);
                let riscoCategoria = 0;
                perguntasCategoria.forEach((p, index) => {
                  const resposta = respostas[perguntas.indexOf(p)];
                  const opcao = p.opcoes.find((opt) => opt.valor === resposta);
                  if (opcao) riscoCategoria += opcao.risco;
                });
                const maxRisco = perguntasCategoria.reduce((sum, p) => sum + Math.max(...p.opcoes.map((o) => o.risco)), 0);
                const scoreCategoria = 100 - (riscoCategoria / maxRisco) * 100;

                return (
                  <div key={categoria}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-slate-900">{categoria}</span>
                      <Badge variant={scoreCategoria >= 70 ? 'default' : scoreCategoria >= 40 ? 'secondary' : 'destructive'}>
                        {Math.round(scoreCategoria)}%
                      </Badge>
                    </div>
                    <Progress value={scoreCategoria} className="h-3" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Trilha Personalizada */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Cursos Recomendados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trilha.cursos.map((curso: string, index: number) => (
                  <Link key={index} to="/cursos">
                    <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <span className="font-medium text-slate-900 text-sm">{curso}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400" />
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-green-600" />
                Checklists Essenciais
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trilha.checklists.map((checklist: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-green-300 hover:bg-green-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-slate-900 text-sm">{checklist}</span>
                    </div>
                    <Download className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              setEtapaAtual('perfil');
              setPerfilSelecionado(null);
              setPerguntaAtual(0);
              setRespostas({});
            }}
          >
            Refazer Diagnóstico
          </Button>
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
            <Download className="w-5 h-5 mr-2" />
            Baixar Relatório PDF
          </Button>
          <Link to="/cursos" className="flex-1">
            <Button className="w-full bg-green-600 hover:bg-green-700">
              Ver Trilha Completa
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
