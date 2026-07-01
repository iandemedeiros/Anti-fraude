import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import {
  Target,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Trophy,
  ChevronRight,
  RotateCcw,
  Share2,
  Award,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
// @ts-ignore
import confetti from 'canvas-confetti';

type Resposta = 'golpe' | 'seguro' | null;

export default function Simulador() {
  const [simuladorIniciado, setSimuladorIniciado] = useState(false);
  const [cenarioAtual, setCenarioAtual] = useState(0);
  const [respostas, setRespostas] = useState<{ [key: number]: Resposta }>({});
  const [respostaAtual, setRespostaAtual] = useState<Resposta>(null);
  const [mostrandoFeedback, setMostrandoFeedback] = useState(false);
  const [simuladorConcluido, setSimuladorConcluido] = useState(false);

  useEffect(() => {
    if (simuladorConcluido) {
      const resultado = calcularResultado();
      if (resultado.acertos >= 3) {
        confetti({
          particleCount: 150,
          spread: 85,
          origin: { y: 0.6 }
        });
      }
    }
  }, [simuladorConcluido]);

  const cenarios = [
    {
      id: 1,
      tipo: 'E-mail',
      titulo: 'E-mail do seu Banco',
      conteudo: {
        remetente: 'notificacoes@banco-security-br.com',
        assunto: 'URGENTE: Atualize seus dados em 24h',
        mensagem: `Prezado(a) cliente,

Detectamos uma atividade suspeita em sua conta. Para sua segurança, você tem 24 horas para atualizar seus dados através do link abaixo:

https://banco-security-br.com/atualizar

Caso não atualize, sua conta será bloqueada temporariamente.

Atenciosamente,
Central de Segurança`,
      },
      resposta: 'golpe' as const,
      explicacao:
        'Este é um GOLPE de phishing! Sinais: (1) E-mail suspeito "banco-security-br.com" em vez do domínio oficial, (2) Urgência para pressionar, (3) Link suspeito, (4) Ameaça de bloqueio. Bancos NUNCA pedem atualização de dados por e-mail.',
      sinaisAlerta: [
        'Domínio suspeito (não é o oficial do banco)',
        'Urgência e pressão (24h)',
        'Link suspeito na mensagem',
        'Ameaça de bloqueio da conta',
      ],
      pontosGanhos: 150,
    },
    {
      id: 2,
      tipo: 'WhatsApp',
      titulo: 'Mensagem de Contato Conhecido',
      conteudo: {
        contato: 'João Silva (seu primo)',
        mensagem: `Oi primo!! Tudo bom?

Olha, preciso MUITO de uma ajuda urgente...

Estou com um problema e preciso fazer um Pix de R$ 500 mas meu banco tá bloqueado

Você pode me ajudar? É SÓ HOJE, amanhã já te devolvo

Me passa um Pix urgente por favor?? 🙏🙏`,
      },
      resposta: 'golpe' as const,
      explicacao:
        'GOLPE de clonagem de WhatsApp! Sinais: (1) Pedido urgente de dinheiro, (2) Linguagem com muita urgência, (3) Promessa de devolução rápida. SEMPRE ligue para a pessoa para confirmar antes de transferir qualquer valor, mesmo sendo contato conhecido.',
      sinaisAlerta: [
        'Pedido urgente de dinheiro',
        'Muitos "urgente" e emojis de desespero',
        'Promessa de devolução imediata',
        'Pressão psicológica ("preciso MUITO")',
      ],
      pontosGanhos: 200,
    },
    {
      id: 3,
      tipo: 'Comprovante Pix',
      titulo: 'Comprovante de Pagamento',
      conteudo: {
        tipo: 'Imagem de comprovante',
        dados: `COMPROVANTE DE TRANSFERÊNCIA PIX
        
Valor: R$ 350,00
Data: 08/04/2026
Horário: 14:23

PAGADOR
Nome: Maria Santos
CPF: 123.456.789-00
Instituição: Banco Digital

RECEBEDOR
Nome: Sua Loja LTDA
Chave: seuloja@email.com`,
        observacao: 'Cliente enviou este print por WhatsApp e quer receber o produto hoje',
      },
      resposta: 'golpe' as const,
      explicacao:
        'Possível GOLPE de falso comprovante! Problemas: (1) Apenas print por WhatsApp, (2) Cliente com pressa, (3) Você deve SEMPRE verificar no app/site do banco. NUNCA aceite apenas print - sempre confira se o dinheiro está na conta antes de enviar o produto.',
      sinaisAlerta: [
        'Apenas print por WhatsApp',
        'Cliente com urgência para receber',
        'Não há confirmação no banco',
        'Qualidade da imagem pode ser editada',
      ],
      pontosGanhos: 200,
    },
    {
      id: 4,
      tipo: 'Ligação',
      titulo: 'Ligação da "Central do Banco"',
      conteudo: {
        situacao: 'Você recebe uma ligação',
        dialogo: `"Olá, aqui é da Central de Segurança do seu banco.

Detectamos uma compra de R$ 3.500 no seu cartão. O senhor(a) reconhece?

Não? Então vamos bloquear agora. Para confirmar que é você, preciso que o senhor(a) me informe:

1. Os 16 dígitos do cartão
2. Data de validade
3. Código CVV (atrás do cartão)

É rapidinho, só para sua segurança!"`,
      },
      resposta: 'golpe' as const,
      explicacao:
        'GOLPE da falsa central bancária! Sinais claros: (1) Banco NUNCA pede dados do cartão por telefone, (2) Solicitação de CVV é sinal claro de golpe, (3) Urgência para você informar os dados. O correto: DESLIGUE e ligue VOCÊ para o banco no número oficial.',
      sinaisAlerta: [
        'Pedido de dados do cartão por telefone',
        'Solicitação do CVV (NUNCA informe!)',
        'Urgência na situação',
        'Banco nunca liga pedindo esses dados',
      ],
      pontosGanhos: 250,
    },
    {
      id: 5,
      tipo: 'Notificação',
      titulo: 'Alerta do Aplicativo do Banco',
      conteudo: {
        tipo: 'Notificação no celular',
        mensagem: `🔒 Banco Digital

Transação realizada com sucesso

Pix enviado: R$ 150,00
Para: João da Silva
Data: 08/04/2026 15:47

Esta é uma notificação automática do app.`,
      },
      resposta: 'seguro' as const,
      explicacao:
        'Esta notificação parece SEGURA. É uma confirmação de transação que você mesmo fez, diretamente do app oficial do banco instalado no seu celular. É importante ter essas notificações ativas para monitorar movimentações. Se você NÃO fez essa transação, aí sim deve ligar imediatamente para o banco.',
      sinaisAlerta: [],
      pontosGanhos: 100,
    },
  ];

  const responderCenario = (resposta: Resposta) => {
    setRespostaAtual(resposta);
    setRespostas({ ...respostas, [cenarioAtual]: resposta });
    setMostrandoFeedback(true);
  };

  const proximoCenario = () => {
    if (cenarioAtual < cenarios.length - 1) {
      setCenarioAtual(cenarioAtual + 1);
      setRespostaAtual(null);
      setMostrandoFeedback(false);
    } else {
      setSimuladorConcluido(true);
    }
  };

  const calcularResultado = () => {
    let acertos = 0;
    let pontosTotais = 0;

    cenarios.forEach((cenario, index) => {
      if (respostas[index] === cenario.resposta) {
        acertos++;
        pontosTotais += cenario.pontosGanhos;
      }
    });

    return { acertos, total: cenarios.length, pontos: pontosTotais };
  };

  const reiniciarSimulador = () => {
    setSimuladorIniciado(false);
    setCenarioAtual(0);
    setRespostas({});
    setRespostaAtual(null);
    setMostrandoFeedback(false);
    setSimuladorConcluido(false);
  };

  // Tela Inicial
  if (!simuladorIniciado) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 mx-auto flex items-center justify-center mb-6">
              <Target className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-bold mb-4">É Golpe ou Não?</h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-8">
              Teste sua habilidade de identificar fraudes em situações reais. Cada cenário é baseado em golpes que acontecem todos os dias no Brasil.
            </p>

            <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur">
                <div className="text-3xl font-bold mb-2">{cenarios.length}</div>
                <div className="text-sm text-purple-100">Cenários Reais</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur">
                <div className="text-3xl font-bold mb-2">
                  {cenarios.reduce((sum, c) => sum + c.pontosGanhos, 0)}
                </div>
                <div className="text-sm text-purple-100">Pontos Possíveis</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur">
                <div className="text-3xl font-bold mb-2">~8min</div>
                <div className="text-sm text-purple-100">Duração</div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card>
            <CardHeader>
              <CardTitle>Como Funciona</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0 font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Analise o cenário</h4>
                    <p className="text-slate-600 text-sm">
                      Você verá e-mails, mensagens, comprovantes e ligações suspeitas
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0 font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Decida: É golpe ou seguro?</h4>
                    <p className="text-slate-600 text-sm">Use todo seu conhecimento para identificar</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0 font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Receba feedback imediato</h4>
                    <p className="text-slate-600 text-sm">
                      Veja a resposta correta e entenda os sinais de alerta
                    </p>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full mt-8 bg-purple-600 hover:bg-purple-700 text-lg"
                onClick={() => setSimuladorIniciado(true)}
              >
                Começar Simulador
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Tela de Conclusão
  if (simuladorConcluido) {
    const resultado = calcularResultado();
    const percentualAcerto = (resultado.acertos / resultado.total) * 100;
    const desempenho =
      percentualAcerto >= 80
        ? { nivel: 'Excelente', emoji: '🏆', cor: 'green', badge: 'Especialista', gradient: 'from-green-600 to-green-700' }
        : percentualAcerto >= 60
        ? { nivel: 'Bom', emoji: '🎯', cor: 'blue', badge: 'Avançado', gradient: 'from-blue-600 to-blue-700' }
        : percentualAcerto >= 40
        ? { nivel: 'Regular', emoji: '⚠️', cor: 'yellow', badge: 'Intermediário', gradient: 'from-yellow-500 to-yellow-600' }
        : { nivel: 'Precisa Melhorar', emoji: '📚', cor: 'orange', badge: 'Iniciante', gradient: 'from-orange-600 to-orange-700' };

    return (
      <div className="min-h-screen bg-slate-50">
        <div className={`bg-gradient-to-br ${desempenho.gradient} text-white`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="text-7xl mb-6">{desempenho.emoji}</div>
            <h1 className="text-4xl font-bold mb-3">Simulador Concluído!</h1>
            <p className="text-2xl mb-8">Desempenho: {desempenho.nivel}</p>

            <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur">
                <div className="text-5xl font-bold mb-2">{resultado.acertos}/{resultado.total}</div>
                <div className="text-sm">Respostas Corretas</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur">
                <div className="text-5xl font-bold mb-2">{Math.round(percentualAcerto)}%</div>
                <div className="text-sm">Taxa de Acerto</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur">
                <div className="text-5xl font-bold mb-2">{resultado.pontos}</div>
                <div className="text-sm">Pontos Ganhos</div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-600" />
                Badge Conquistado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center p-8 bg-yellow-50 rounded-lg">
                <div className="w-20 h-20 rounded-full bg-yellow-100 mx-auto flex items-center justify-center mb-4">
                  <Trophy className="w-10 h-10 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{desempenho.badge}</h3>
                <p className="text-slate-600">
                  Você identificou {resultado.acertos} de {resultado.total} golpes corretamente!
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Revisão dos Cenários</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cenarios.map((cenario, index) => {
                  const respostaUsuario = respostas[index];
                  const acertou = respostaUsuario === cenario.resposta;

                  return (
                    <div
                      key={cenario.id}
                      className={`p-4 rounded-lg border-2 ${
                        acertou ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          {acertou ? (
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          ) : (
                            <XCircle className="w-6 h-6 text-red-600" />
                          )}
                          <div>
                            <h4 className="font-semibold text-slate-900">{cenario.titulo}</h4>
                            <Badge variant="outline" className="mt-1">
                              {cenario.tipo}
                            </Badge>
                          </div>
                        </div>
                        <Badge
                          className={
                            cenario.resposta === 'golpe'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }
                        >
                          {cenario.resposta === 'golpe' ? '🚨 Golpe' : '✅ Seguro'}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 ml-9">{cenario.explicacao}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" className="flex-1" onClick={reiniciarSimulador}>
              <RotateCcw className="w-5 h-5 mr-2" />
              Fazer Novamente
            </Button>
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
              <Share2 className="w-5 h-5 mr-2" />
              Compartilhar Resultado
            </Button>
            <Link to="/cursos" className="flex-1">
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Ver Cursos Relacionados
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Tela do Cenário
  const cenario = cenarios[cenarioAtual];
  const progresso = ((cenarioAtual + 1) / cenarios.length) * 100;
  const acertou = respostaAtual === cenario.resposta;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold">É Golpe ou Não?</h1>
                <p className="text-sm text-purple-100">
                  Cenário {cenarioAtual + 1} de {cenarios.length}
                </p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white">
              +{cenario.pontosGanhos} pts
            </Badge>
          </div>

          <div>
            <Progress value={progresso} className="h-2 bg-purple-700" />
            <p className="text-sm text-purple-100 mt-2">{Math.round(progresso)}% completo</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge className="bg-purple-100 text-purple-700">{cenario.tipo}</Badge>
              <span className="text-sm text-slate-600">Analise com atenção</span>
            </div>
            <CardTitle className="text-2xl mt-3">{cenario.titulo}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-100 rounded-2xl p-4 md:p-6 border border-slate-200">
              {cenario.tipo === 'E-mail' && (
                <div className="w-full border border-slate-200 rounded-xl overflow-hidden bg-white shadow-lg">
                  {/* Browser top navigation bar mockup */}
                  <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-3 py-1 text-[11px] text-slate-400 truncate flex items-center gap-1 select-none font-mono">
                      🔒 https://mail.secure-inbox.com/inbox
                    </div>
                  </div>
                  {/* Email envelope headers */}
                  <div className="p-4 space-y-2 border-b border-slate-100 bg-slate-50/50">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-slate-500 w-16">De:</span>
                      <span className="text-slate-800 font-mono bg-slate-100 px-1.5 py-0.5 rounded text-[11px] truncate">{cenario.conteudo.remetente}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-slate-500 w-16">Assunto:</span>
                      <span className="text-slate-900 font-bold truncate text-[13px]">{cenario.conteudo.assunto}</span>
                    </div>
                  </div>
                  {/* Email body message content */}
                  <div className="p-6 text-sm text-slate-800 leading-relaxed bg-white font-sans whitespace-pre-line border-t border-slate-100 min-h-[160px]">
                    {cenario.conteudo.mensagem}
                  </div>
                </div>
              )}

              {cenario.tipo === 'WhatsApp' && (
                <div className="w-full max-w-sm mx-auto border-8 border-slate-800 rounded-[36px] overflow-hidden bg-slate-950 shadow-2xl relative">
                  {/* Phone notch bar */}
                  <div className="h-6 bg-slate-900 text-[10px] text-white flex items-center justify-between px-6 pt-1 font-sans">
                    <span>15:47</span>
                    <div className="flex gap-1.5 items-center">
                      <span>4G</span>
                      <div className="w-4 h-2 bg-white rounded-sm"></div>
                    </div>
                  </div>
                  {/* WhatsApp contact header bar */}
                  <div className="bg-[#075e54] text-white p-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-sm font-bold text-slate-700">
                      {cenario.conteudo.contato.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm truncate">{cenario.conteudo.contato}</h4>
                      <span className="text-[9px] text-green-200">online</span>
                    </div>
                  </div>
                  {/* WhatsApp body text and wallpaper */}
                  <div className="h-64 p-3 overflow-y-auto space-y-3 bg-[#ece5dd] bg-repeat bg-contain" style={{ backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')" }}>
                    <div className="max-w-[85%] bg-white text-slate-900 p-2.5 rounded-lg text-xs leading-relaxed shadow-sm whitespace-pre-line relative">
                      {cenario.conteudo.mensagem}
                      <span className="text-[8px] text-slate-400 block text-right mt-1.5">15:46</span>
                    </div>
                  </div>
                  {/* WhatsApp footer chat bar mockup */}
                  <div className="bg-[#f0f0f0] p-2 flex items-center gap-2 border-t">
                    <div className="flex-1 bg-white rounded-full px-4 py-1.5 text-xs text-slate-400">
                      Mensagem
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#128c7e] flex items-center justify-center text-white text-sm font-bold">
                      ➔
                    </div>
                  </div>
                </div>
              )}

              {cenario.tipo === 'Comprovante Pix' && (
                <div className="w-full max-w-sm mx-auto border-2 border-dashed border-slate-300 rounded-2xl bg-white p-6 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-b-md"></div>
                  <h4 className="font-bold text-slate-900 text-center text-xs uppercase tracking-widest mb-4">Comprovante de Transação</h4>
                  <div className="space-y-4 font-mono text-[10px] text-slate-700 leading-relaxed border-t border-b py-4 my-2 border-slate-100 whitespace-pre-line">
                    {cenario.conteudo.dados}
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mt-4">
                    <p className="text-xs text-amber-900 leading-normal font-sans">
                      ⚠️ <strong>Observação:</strong> {cenario.conteudo.observacao}
                    </p>
                  </div>
                </div>
              )}

              {cenario.tipo === 'Ligação' && (
                <div className="w-full max-w-sm mx-auto border-8 border-slate-800 rounded-[36px] overflow-hidden bg-slate-900 text-white shadow-2xl relative py-12 px-6 flex flex-col items-center justify-between min-h-[380px] font-sans">
                  {/* Status Bar */}
                  <div className="absolute top-0 left-0 w-full h-6 bg-slate-900 text-[10px] text-white flex items-center justify-between px-6 pt-1">
                    <span>15:47</span>
                    <span>100%</span>
                  </div>
                  {/* Caller Info */}
                  <div className="text-center mt-6">
                    <div className="w-20 h-20 rounded-full bg-slate-700 text-3xl flex items-center justify-center mx-auto mb-4 border-2 border-white/20">
                      📞
                    </div>
                    <h4 className="font-bold text-xl mb-1">Chamada Recebida</h4>
                    <span className="text-xs text-slate-400">Banco Central / Central de Segurança</span>
                  </div>
                  {/* Call dialog preview */}
                  <div className="w-full bg-slate-800/80 rounded-2xl p-4 my-4 border border-white/5 text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                    {cenario.conteudo.dialogo}
                  </div>
                  {/* Action buttons */}
                  <div className="flex gap-8 justify-center mt-4 w-full">
                    <div className="flex flex-col items-center gap-1.5 cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white hover:bg-red-700 transition-colors shadow-lg">
                        ✖
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">Recusar</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5 cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white hover:bg-green-700 transition-colors shadow-lg animate-pulse">
                        📞
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">Atender</span>
                    </div>
                  </div>
                </div>
              )}

              {cenario.tipo === 'Notificação' && (
                <div className="w-full max-w-sm mx-auto border-8 border-slate-800 rounded-[36px] overflow-hidden bg-slate-950 text-white shadow-2xl relative min-h-[380px] p-6 flex flex-col justify-start bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400')" }}>
                  {/* Notch */}
                  <div className="absolute top-0 left-0 w-full h-6 text-[10px] text-white flex items-center justify-between px-6 pt-1 font-sans bg-transparent">
                    <span>15:47</span>
                    <span>4G</span>
                  </div>
                  {/* Floating IOS notification banner */}
                  <div className="w-full bg-white/95 text-slate-900 rounded-2xl p-3.5 shadow-2xl border border-white/20 backdrop-blur-md animate-bounce mt-4">
                    <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-slate-200/50">
                      <div className="w-5 h-5 rounded-md bg-blue-600 text-white flex items-center justify-center text-[10px]">
                        🔒
                      </div>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Notificação Bancária</span>
                      <span className="text-[8px] text-slate-400 ml-auto">agora</span>
                    </div>
                    <div className="text-xs font-sans whitespace-pre-line text-slate-800 leading-normal font-semibold">
                      {cenario.conteudo.mensagem}
                    </div>
                  </div>
                  <div className="flex-1 flex items-end justify-center pb-4 text-[9px] text-white/60">
                    Deslize para cima para desbloquear
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {!mostrandoFeedback && (
          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-center text-slate-900 mb-6">
                O que você acha?
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-24 text-lg border-2 hover:border-red-500 hover:bg-red-50 hover:text-red-700"
                  onClick={() => responderCenario('golpe')}
                >
                  <div className="flex flex-col items-center gap-2">
                    <XCircle className="w-8 h-8" />
                    <span className="font-bold">É GOLPE</span>
                  </div>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-24 text-lg border-2 hover:border-green-500 hover:bg-green-50 hover:text-green-700"
                  onClick={() => responderCenario('seguro')}
                >
                  <div className="flex flex-col items-center gap-2">
                    <CheckCircle2 className="w-8 h-8" />
                    <span className="font-bold">É SEGURO</span>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {mostrandoFeedback && (
          <Card className={`border-2 ${acertou ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                {acertou ? (
                  <>
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-green-900">Correto!</h3>
                      <p className="text-green-700">+{cenario.pontosGanhos} pontos</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                      <XCircle className="w-10 h-10 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-red-900">Incorreto</h3>
                      <p className="text-red-700">Veja a explicação abaixo</p>
                    </div>
                  </>
                )}
              </div>

              <div className="bg-white rounded-lg p-6 mb-6">
                <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Explicação
                </h4>
                <p className="text-slate-700 leading-relaxed mb-4">{cenario.explicacao}</p>

                {cenario.sinaisAlerta.length > 0 && (
                  <>
                    <h5 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                      Sinais de Alerta
                    </h5>
                    <ul className="space-y-2">
                      {cenario.sinaisAlerta.map((sinal, index) => (
                        <li key={index} className="flex items-start gap-2 text-slate-700">
                          <span className="text-orange-600 mt-1">•</span>
                          <span>{sinal}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <Button
                size="lg"
                className="w-full bg-purple-600 hover:bg-purple-700"
                onClick={proximoCenario}
              >
                {cenarioAtual === cenarios.length - 1 ? 'Ver Resultado' : 'Próximo Cenário'}
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
