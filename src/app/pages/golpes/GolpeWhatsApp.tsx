import { useState } from 'react';
import { Link } from 'react-router';
import {
  AlertTriangle,
  Clock,
  TrendingUp,
  Shield,
  CheckCircle2,
  XCircle,
  AlertCircle,
  BookOpen,
  ChevronRight,
  Share2,
  Download,
  Zap,
  Users,
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import { Checkbox } from '../../components/ui/checkbox';
import { Breadcrumb } from '../../components/Breadcrumb';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { Label } from '../../components/ui/label';

export default function GolpeWhatsApp() {
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, text: 'Ativei verificação em duas etapas no WhatsApp', checked: false },
    { id: 2, text: 'Avisei meus contatos sobre o golpe', checked: false },
    { id: 3, text: 'Configurei senha de 6 dígitos no 2FA', checked: false },
    { id: 4, text: 'Desativei confirmação de leitura', checked: false },
    { id: 5, text: 'Revisei quem pode ver minha foto e status', checked: false },
  ]);

  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});

  const golpe = {
    nome: 'Clonagem de WhatsApp',
    categoria: 'Golpes em WhatsApp',
    nivel: 'Crítico',
    atualizado: '1 dia atrás',
    vitimas: '18.2k',
    leituras: '45.3k',
    tags: ['WhatsApp', 'Clonagem', 'Código SMS', 'Engenharia Social', 'Urgência'],
  };

  const em30Segundos = [
    'Golpista solicita código SMS que você recebe',
    'Com o código, ele ativa seu WhatsApp em outro celular',
    'Sua conta fica inacessível e golpista pede dinheiro aos seus contatos',
    'Prevenção: NUNCA compartilhe código SMS com ninguém',
  ];

  const comoFunciona = [
    {
      etapa: 1,
      titulo: 'Contato Inicial',
      descricao:
        'Criminoso entra em contato fingindo ser de empresa conhecida (banco, operadora, loja) ou até mesmo um conhecido.',
      icone: Users,
    },
    {
      etapa: 2,
      titulo: 'Solicitação do Código',
      descricao:
        'Pede que você informe um "código de verificação" que chegará por SMS, alegando ser para cadastro, promoção ou confirmação.',
      icone: AlertCircle,
    },
    {
      etapa: 3,
      titulo: 'Captura da Conta',
      descricao:
        'Com o código de 6 dígitos, o golpista instala seu WhatsApp em outro aparelho, tomando controle total da conta.',
      icone: AlertTriangle,
    },
    {
      etapa: 4,
      titulo: 'Aplicação do Golpe',
      descricao:
        'Usando sua identidade, pede dinheiro aos seus contatos criando histórias urgentes e convincentes.',
      icone: TrendingUp,
    },
  ];

  const sinaisAlerta = [
    'Mensagens ou ligações pedindo "código que vai chegar no seu celular"',
    'Pressão e urgência para agir rápido ("é só um segundo")',
    'Promessas de prêmios, descontos ou benefícios condicionados ao código',
    'Tentativa de contato por múltiplos canais (SMS, ligação, WhatsApp)',
    'Você recebe código SMS do WhatsApp sem ter solicitado',
    'Seu WhatsApp para de funcionar repentinamente',
  ];

  const comoPrevenir = [
    'NUNCA compartilhe código SMS com ninguém, por nenhum motivo',
    'Ative verificação em duas etapas (2FA) no WhatsApp com senha de 6 dígitos',
    'Configure e-mail de recuperação no 2FA',
    'Ajuste privacidade: quem pode ver sua foto, última vez online e status',
    'Desconfie de qualquer solicitação de código, mesmo de pessoas conhecidas',
    'Configure confirmação biométrica nas configurações de conta',
    'Oriente familiares e amigos sobre o golpe',
  ];

  const oQueFazer = [
    {
      titulo: 'Imediatamente (primeiros minutos)',
      acoes: [
        'Tente acessar seu WhatsApp - se não conseguir, sua conta foi clonada',
        'Envie e-mail urgente para support@whatsapp.com com assunto "Lost/Stolen: Please deactivate my account" + seu número com DDI',
        'Avise TODOS seus contatos por outros meios (SMS, ligação, outras redes)',
        'Peça para ninguém transferir dinheiro ou compartilhar informações',
      ],
    },
    {
      titulo: 'Nas primeiras horas',
      acoes: [
        'Registre Boletim de Ocorrência (pode ser online)',
        'Documente tudo: prints das mensagens, número que te contatou',
        'Entre em contato com sua operadora telefônica',
        'Monitore se há solicitações de empréstimo ou compras no seu nome',
      ],
    },
    {
      titulo: 'Recuperação da conta',
      acoes: [
        'Reinstale WhatsApp e registre seu número novamente',
        'Digite código SMS que você mesmo solicitou',
        'Ative imediatamente verificação em duas etapas',
        'Mude todas as senhas relacionadas ao e-mail vinculado',
        'Explique a situação aos contatos que foram contatados',
      ],
    },
  ];

  const quizPerguntas = [
    {
      id: 1,
      pergunta: 'Uma empresa te liga pedindo um código que chegará no seu celular. O que fazer?',
      opcoes: [
        'Informar o código rapidamente',
        'NUNCA passar o código para ninguém',
        'Perguntar qual empresa e depois passar',
      ],
      correta: 1,
      explicacao:
        'NUNCA passe códigos SMS para ninguém! Empresas legítimas JAMAIS pedem isso. O código é exclusivo para você ativar o WhatsApp.',
    },
    {
      id: 2,
      pergunta: 'Você recebe um código do WhatsApp sem ter solicitado. Deve:',
      opcoes: [
        'Ignorar a mensagem',
        'Ficar em alerta - alguém pode estar tentando clonar',
        'Passar o código pra quem pediu',
      ],
      correta: 1,
      explicacao:
        'Se receber código sem solicitar, alguém está tentando clonar sua conta! Não compartilhe e ative 2FA imediatamente.',
    },
    {
      id: 3,
      pergunta: 'Melhor forma de proteger seu WhatsApp contra clonagem:',
      opcoes: [
        'Não usar muito o aplicativo',
        'Ativar verificação em duas etapas (2FA)',
        'Mudar de número frequentemente',
      ],
      correta: 1,
      explicacao:
        'Verificação em duas etapas (2FA) com senha de 6 dígitos é a melhor proteção. Mesmo com código SMS, golpista não consegue ativar sem sua senha.',
    },
  ];

  const fraudesSimilares = [
    {
      nome: 'Golpe do Código SMS em Outros Apps',
      descricao: 'Mesma técnica aplicada em Telegram, Instagram e outros',
      link: '/golpes/codigo-sms-apps',
    },
    {
      nome: 'Sequestro de Conta Instagram',
      descricao: 'Solicitação de código para tomar controle da conta',
      link: '/golpes/instagram-sequestro',
    },
    {
      nome: 'Golpe do Falso Suporte',
      descricao: 'Criminoso finge ser suporte técnico para obter códigos',
      link: '/golpes/falso-suporte',
    },
  ];

  const toggleChecklist = (id: number) => {
    setChecklistItems((items) =>
      items.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const getNivelColor = (nivel: string) => {
    return nivel === 'Crítico' ? 'bg-red-100 text-red-700 border-red-200' : '';
  };

  const checklistCompleto = checklistItems.every((item) => item.checked);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-600 to-orange-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumb
            items={[
              { label: 'Biblioteca de Golpes', href: '/golpes' },
              { label: golpe.nome },
            ]}
          />

          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-3 leading-tight">{golpe.nome}</h1>
              <p className="text-xl text-red-50 mb-4">
                Criminosos tomam controle da sua conta e aplicam golpes em seus contatos
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {golpe.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="bg-white/10 border-white/30 text-white"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <Badge className={`${getNivelColor(golpe.nivel)} border`}>{golpe.nivel}</Badge>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              {golpe.vitimas} casos reportados
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Atualizado {golpe.atualizado}
            </span>
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              {golpe.leituras} leituras
            </span>
            <Button
              variant="outline"
              size="sm"
              className="ml-auto bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Compartilhar
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Em 30 Segundos */}
            <Card className="border-l-4 border-l-cyan-500 bg-cyan-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-cyan-600" />
                  <h3 className="font-bold text-lg text-slate-900">Em 30 Segundos</h3>
                </div>
                <ul className="space-y-2">
                  {em30Segundos.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-700">
                      <span className="w-6 h-6 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                        {index + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Resumo Executivo */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                  Resumo Executivo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 leading-relaxed">
                  A clonagem de WhatsApp é um dos golpes mais prevalentes no Brasil, com mais de 18
                  mil casos reportados. O criminoso utiliza engenharia social para convencer a
                  vítima a compartilhar o código de verificação de 6 dígitos enviado por SMS. Com
                  esse código, ele consegue ativar o WhatsApp da vítima em outro aparelho, assumindo
                  total controle da conta. A partir daí, solicita dinheiro aos contatos da vítima
                  usando histórias urgentes e convincentes, explorando a confiança estabelecida.
                </p>
              </CardContent>
            </Card>

            {/* Como Funciona */}
            <Card>
              <CardHeader>
                <CardTitle>Como o Golpe Funciona</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {comoFunciona.map((etapa) => {
                    const Icon = etapa.icone;
                    return (
                      <div key={etapa.etapa} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-red-700" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              Etapa {etapa.etapa}
                            </Badge>
                            <h4 className="font-semibold text-slate-900">{etapa.titulo}</h4>
                          </div>
                          <p className="text-slate-600">{etapa.descricao}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Sinais de Alerta */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  Sinais de Alerta
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sinaisAlerta.map((sinal, index) => (
                    <div key={index} className="flex gap-3 p-3 bg-orange-50 rounded-lg">
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="text-slate-700">{sinal}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Como Prevenir */}
            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  Como se Proteger
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {comoPrevenir.map((prevencao, index) => (
                    <div key={index} className="flex gap-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-slate-700">{prevencao}</p>
                    </div>
                  ))}
                </div>

                <Card className="mt-6 bg-blue-50 border-blue-200">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Como ativar verificação em duas etapas:
                    </h4>
                    <ol className="text-sm text-blue-800 space-y-1 ml-6 list-decimal">
                      <li>Abra WhatsApp {'>'} Configurações {'>'} Conta</li>
                      <li>Toque em "Confirmação em duas etapas"</li>
                      <li>Toque em "Ativar"</li>
                      <li>Crie um PIN de 6 dígitos</li>
                      <li>Confirme o PIN</li>
                      <li>Adicione um e-mail de recuperação</li>
                    </ol>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            {/* O Que Fazer */}
            <Card>
              <CardHeader>
                <CardTitle>O Que Fazer Se Você Foi Vítima</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {oQueFazer.map((fase, index) => (
                    <div key={index}>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-red-100 text-red-700 text-sm font-bold flex items-center justify-center">
                          {index + 1}
                        </div>
                        <h4 className="font-semibold text-slate-900">{fase.titulo}</h4>
                      </div>
                      <ul className="space-y-2 ml-10">
                        {fase.acoes.map((acao, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-700 text-sm">
                            <span className="text-red-600 mt-1">•</span>
                            <span>{acao}</span>
                          </li>
                        ))}
                      </ul>
                      {index < oQueFazer.length - 1 && <Separator className="mt-6" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quiz */}
            <Card>
              <CardHeader>
                <CardTitle>Quiz Rápido - Teste Seu Conhecimento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {quizPerguntas.map((pergunta) => (
                    <div key={pergunta.id}>
                      <p className="font-medium text-slate-900 mb-3">{pergunta.pergunta}</p>
                      <RadioGroup
                        value={quizAnswers[pergunta.id]?.toString() || ''}
                        onValueChange={(value) =>
                          setQuizAnswers({ ...quizAnswers, [pergunta.id]: parseInt(value) })
                        }
                      >
                        <div className="space-y-2">
                          {pergunta.opcoes.map((opcao, index) => {
                            const isSelected = quizAnswers[pergunta.id] === index;
                            const showResult = isSelected;
                            const isCorrect = index === pergunta.correta;

                            return (
                              <div
                                key={index}
                                className={`flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                                  showResult && isCorrect
                                    ? 'border-green-500 bg-green-50'
                                    : showResult && !isCorrect
                                    ? 'border-red-500 bg-red-50'
                                    : isSelected
                                    ? 'border-blue-500 bg-blue-50'
                                    : 'border-slate-200 hover:border-slate-300'
                                }`}
                              >
                                <RadioGroupItem value={index.toString()} id={`q${pergunta.id}-${index}`} />
                                <Label
                                  htmlFor={`q${pergunta.id}-${index}`}
                                  className="flex-1 cursor-pointer text-slate-700"
                                >
                                  {opcao}
                                </Label>
                                {showResult && isCorrect && (
                                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                                )}
                                {showResult && !isCorrect && (
                                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </RadioGroup>
                      {quizAnswers[pergunta.id] !== undefined && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <p className="text-sm text-blue-900">
                            <strong>Explicação:</strong> {pergunta.explicacao}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Fraudes Similares */}
            <Card>
              <CardHeader>
                <CardTitle>Fraudes Parecidas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {fraudesSimilares.map((fraude, index) => (
                    <Link key={index} to={fraude.link}>
                      <div className="p-4 rounded-lg border border-slate-200 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer group">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-slate-900 mb-1">{fraude.nome}</h4>
                            <p className="text-sm text-slate-600">{fraude.descricao}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-red-600 transition-colors" />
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
            {/* Checklist */}
            <Card className={checklistCompleto ? 'bg-green-50 border-green-200' : ''}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Checklist de Proteção
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  {checklistItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-white rounded-lg">
                      <Checkbox
                        id={`check-${item.id}`}
                        checked={item.checked}
                        onCheckedChange={() => toggleChecklist(item.id)}
                      />
                      <label
                        htmlFor={`check-${item.id}`}
                        className={`flex-1 cursor-pointer text-sm ${
                          item.checked ? 'line-through text-slate-500' : 'text-slate-900'
                        }`}
                      >
                        {item.text}
                      </label>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Baixar Checklist PDF
                </Button>
                {checklistCompleto && (
                  <div className="mt-3 p-3 bg-green-100 rounded-lg text-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-sm font-medium text-green-800">
                      Parabéns! Você completou todos os itens!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Curso Relacionado */}
            <Card className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white border-0">
              <CardContent className="p-6">
                <BookOpen className="w-10 h-10 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Aprofunde seu conhecimento</h3>
                <p className="text-blue-50 text-sm mb-4">
                  Faça o curso completo "Proteção em Mensageria e Redes Sociais" e aprenda todas
                  as técnicas de proteção.
                </p>
                <Link to="/cursos/1">
                  <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">
                    Ver curso completo
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* CTA Final */}
            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-lg mb-2">Compartilhe esta informação</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Ajude seus contatos a se protegerem compartilhando este guia
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartilhar
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}