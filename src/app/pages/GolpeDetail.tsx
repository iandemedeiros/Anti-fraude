import { Link } from 'react-router';
import { AlertTriangle, Clock, TrendingUp, Shield, CheckCircle2, XCircle, AlertCircle, BookOpen, ChevronRight, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Checkbox } from '../components/ui/checkbox';
import { useState } from 'react';

export default function GolpeDetail() {
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, text: 'Revisei minhas configurações de privacidade', checked: false },
    { id: 2, text: 'Ativei verificação em duas etapas', checked: false },
    { id: 3, text: 'Orientei minha família sobre o golpe', checked: false },
    { id: 4, text: 'Salvei os números de emergência', checked: false },
  ]);

  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: string }>({});

  const golpe = {
    nome: 'Golpe do Pix',
    categoria: 'Digital',
    nivel: 'Crítico',
    atualizado: '2 dias atrás',
    vitimas: '15.2k',
    tags: ['Pix', 'QR Code', 'Engenharia Social', 'Transferência', 'WhatsApp'],
  };

  const sinaisAlerta = [
    'Mensagens urgentes pedindo transferência Pix imediata',
    'QR codes recebidos por e-mail ou WhatsApp de fontes desconhecidas',
    'Pedidos de dinheiro de contatos usando linguagem incomum',
    'Promessas de prêmios ou benefícios condicionados a Pix',
    'Links encurtados ou suspeitos para fazer transferências',
    'Erro ou mudança repentina de dados bancários',
  ];

  const comoFunciona = [
    {
      etapa: 1,
      titulo: 'Contato Inicial',
      descricao: 'Criminoso entra em contato fingindo ser alguém conhecido, uma empresa ou autoridade.',
    },
    {
      etapa: 2,
      titulo: 'Criação de Urgência',
      descricao: 'Alegam emergência, problema urgente ou oportunidade que expira rapidamente.',
    },
    {
      etapa: 3,
      titulo: 'Solicitação do Pix',
      descricao: 'Pedem transferência Pix enviando chave, QR code ou dados bancários falsos.',
    },
    {
      etapa: 4,
      titulo: 'Desaparecimento',
      descricao: 'Após receber o dinheiro, o golpista bloqueia contato e desaparece.',
    },
  ];

  const comoPrevenir = [
    'Sempre confirme a identidade por outro canal antes de transferir',
    'Desconfie de pedidos urgentes, mesmo de contatos conhecidos',
    'Não clique em links de QR codes recebidos por mensagem',
    'Ative verificação em duas etapas no WhatsApp',
    'Configure limite de valor para Pix em horário noturno',
    'Verifique cuidadosamente o nome do destinatário antes de confirmar',
  ];

  const oQueFazer = [
    {
      titulo: 'Imediatamente',
      acoes: [
        'Contate seu banco e solicite bloqueio/devolução se possível',
        'Registre Boletim de Ocorrência (online ou presencial)',
        'Documente todas as evidências (prints, mensagens, dados)',
      ],
    },
    {
      titulo: 'Nas primeiras 24h',
      acoes: [
        'Entre em contato com o Banco Central via canal oficial',
        'Notifique a plataforma por onde ocorreu o golpe',
        'Alerte seus contatos caso sua conta tenha sido invadida',
      ],
    },
    {
      titulo: 'Acompanhamento',
      acoes: [
        'Guarde o protocolo do BO e das reclamações',
        'Monitore suas contas e extratos regularmente',
        'Considere trocar senhas e dados de acesso',
      ],
    },
  ];

  const quizPerguntas = [
    {
      id: 1,
      pergunta: 'Um amigo próximo te envia mensagem pedindo Pix urgente. O que fazer?',
      opcoes: [
        'Transferir imediatamente para ajudar',
        'Confirmar por ligação telefônica antes',
        'Ignorar a mensagem',
      ],
      correta: 1,
    },
    {
      id: 2,
      pergunta: 'Você recebe QR code por e-mail de uma loja. Deve:',
      opcoes: [
        'Escanear e pagar',
        'Verificar o destinatário antes de pagar',
        'Deletar o e-mail',
      ],
      correta: 1,
    },
  ];

  const toggleChecklist = (id: number) => {
    setChecklistItems(items =>
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const getNivelColor = (nivel: string) => {
    switch (nivel) {
      case 'Crítico': return 'bg-red-100 text-red-700 border-red-200';
      case 'Alto': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Médio': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-600 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-4">
            <Link to="/golpes" className="text-red-100 hover:text-white text-sm flex items-center gap-1 mb-4">
              ← Voltar para Biblioteca
            </Link>
          </div>

          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-3">{golpe.nome}</h1>
              <div className="flex flex-wrap gap-2 mb-4">
                {golpe.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="bg-white/10 border-white/30 text-white">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <Badge className={`${getNivelColor(golpe.nivel)} border`}>
              {golpe.nivel}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-red-100">
            <span className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              {golpe.vitimas} casos reportados
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Atualizado {golpe.atualizado}
            </span>
            <Button variant="outline" size="sm" className="ml-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Share2 className="w-4 h-4 mr-2" />
              Compartilhar
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Resumo Executivo */}
        <Card className="mb-6 border-l-4 border-l-red-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              Resumo Executivo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed">
              O Golpe do Pix é uma das fraudes mais comuns no Brasil, explorando a facilidade e rapidez das transferências via Pix. 
              Criminosos utilizam engenharia social para criar senso de urgência e induzir vítimas a realizar transferências para 
              contas fraudulentas. A técnica envolve falsificação de identidade, clonagem de contas e manipulação psicológica.
            </p>
          </CardContent>
        </Card>

        {/* Como Funciona */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Como Funciona o Golpe</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {comoFunciona.map((etapa, index) => (
                <div key={etapa.etapa} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold">
                      {etapa.etapa}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 mb-1">{etapa.titulo}</h4>
                    <p className="text-slate-600">{etapa.descricao}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sinais de Alerta */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Sinais de Alerta
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sinaisAlerta.map((sinal, index) => (
                <div key={index} className="flex gap-3">
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700">{sinal}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Como Prevenir */}
        <Card className="mb-6 border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              Como se Proteger
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {comoPrevenir.map((prevencao, index) => (
                <div key={index} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700">{prevencao}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* O Que Fazer */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>O Que Fazer Se Você Foi Vítima</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {oQueFazer.map((fase, index) => (
                <div key={index}>
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-blue-100 text-blue-700 text-sm flex items-center justify-center">
                      {index + 1}
                    </div>
                    {fase.titulo}
                  </h4>
                  <ul className="space-y-2 ml-8">
                    {fase.acoes.map((acao, i) => (
                      <li key={i} className="flex gap-2 text-slate-700">
                        <span className="text-blue-600">•</span>
                        {acao}
                      </li>
                    ))}
                  </ul>
                  {index < oQueFazer.length - 1 && <Separator className="mt-6" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Checklist */}
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              Checklist de Proteção
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {checklistItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-white rounded-lg">
                  <Checkbox
                    id={`check-${item.id}`}
                    checked={item.checked}
                    onCheckedChange={() => toggleChecklist(item.id)}
                  />
                  <label
                    htmlFor={`check-${item.id}`}
                    className={`flex-1 cursor-pointer ${item.checked ? 'line-through text-slate-500' : 'text-slate-900'}`}
                  >
                    {item.text}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quiz Rápido */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Quiz Rápido - Teste Seu Conhecimento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {quizPerguntas.map((pergunta) => (
                <div key={pergunta.id}>
                  <p className="font-medium text-slate-900 mb-3">{pergunta.pergunta}</p>
                  <div className="space-y-2">
                    {pergunta.opcoes.map((opcao, index) => (
                      <label
                        key={index}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          quizAnswers[pergunta.id] === index.toString()
                            ? index === pergunta.correta
                              ? 'border-green-500 bg-green-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-slate-200 hover:border-blue-300 hover:bg-blue-50'
                        }`}
                        onClick={() => setQuizAnswers({ ...quizAnswers, [pergunta.id]: index.toString() })}
                      >
                        <input
                          type="radio"
                          name={`quiz-${pergunta.id}`}
                          className="w-4 h-4"
                          checked={quizAnswers[pergunta.id] === index.toString()}
                          readOnly
                        />
                        <span className="text-slate-700">{opcao}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Curso Relacionado */}
        <Card className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">Aprofunde seu conhecimento</h3>
                <p className="text-blue-50 mb-4">
                  Faça o curso completo "Proteção Contra Golpes Digitais" e aprenda técnicas avançadas de identificação e prevenção.
                </p>
                <Link to="/cursos/1">
                  <Button className="bg-white text-blue-600 hover:bg-blue-50">
                    Ver curso completo
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
