import { useState } from 'react';
import { Link } from 'react-router';
import {
  AlertTriangle,
  PhoneCall,
  CreditCard,
  MessageSquare,
  Mail,
  Shield,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  ChevronRight,
  Smartphone,
  Building,
  User,
  Camera,
  Copy,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

type TipoIncidente =
  | 'whatsapp-clonado'
  | 'pix-errado'
  | 'comprovante-falso'
  | 'cartao-clonado'
  | 'conta-invadida'
  | 'phishing'
  | null;

export default function CentralResposta() {
  const [incidenteSelecionado, setIncidenteSelecionado] = useState<TipoIncidente>(null);

  const tiposIncidente = [
    {
      id: 'whatsapp-clonado' as const,
      nome: 'WhatsApp Clonado',
      descricao: 'Minha conta do WhatsApp foi clonada',
      icon: MessageSquare,
      cor: 'red',
      urgencia: 'Crítica',
    },
    {
      id: 'pix-errado' as const,
      nome: 'Pix Suspeito',
      descricao: 'Recebi Pix e pedem devolução',
      icon: Smartphone,
      cor: 'orange',
      urgencia: 'Alta',
    },
    {
      id: 'comprovante-falso' as const,
      nome: 'Comprovante Falso',
      descricao: 'Aceitei comprovante que pode ser falso',
      icon: FileText,
      cor: 'yellow',
      urgencia: 'Alta',
    },
    {
      id: 'cartao-clonado' as const,
      nome: 'Cartão Clonado',
      descricao: 'Compras não reconhecidas no cartão',
      icon: CreditCard,
      cor: 'red',
      urgencia: 'Crítica',
    },
    {
      id: 'conta-invadida' as const,
      nome: 'Conta Bancária Invadida',
      descricao: 'Movimentações não autorizadas',
      icon: Building,
      cor: 'red',
      urgencia: 'Crítica',
    },
    {
      id: 'phishing' as const,
      nome: 'Caí em Phishing',
      descricao: 'Forneci dados em site/e-mail falso',
      icon: Mail,
      cor: 'orange',
      urgencia: 'Alta',
    },
  ];

  const protocolos: Record<string, any> = {
    'whatsapp-clonado': {
      titulo: 'WhatsApp Clonado',
      urgencia: 'CRÍTICA',
      tempoAcao: 'IMEDIATO (primeiros minutos)',
      passos: [
        {
          titulo: 'Tentativa de Recuperação Imediata (0-5 min)',
          urgencia: 'crítica',
          acoes: [
            'Tente abrir seu WhatsApp - se não conseguir, sua conta foi de fato clonada',
            'Envie e-mail URGENTE para: support@whatsapp.com',
            'Assunto: "Lost/Stolen: Please deactivate my account"',
            'Corpo: Seu número com código do país (+55 11 99999-9999)',
          ],
        },
        {
          titulo: 'Avisos Urgentes (5-15 min)',
          urgencia: 'crítica',
          acoes: [
            'Avise TODOS seus contatos por SMS, ligação ou outras redes sociais',
            'Mensagem sugerida: "ATENÇÃO! Meu WhatsApp foi clonado. NÃO transfiram dinheiro ou compartilhem dados. Qualquer pedido não sou eu!"',
            'Priorize contatos de família e pessoas que confiam em você',
          ],
        },
        {
          titulo: 'Registro e Documentação (15-60 min)',
          urgencia: 'alta',
          acoes: [
            'Registre Boletim de Ocorrência (pode ser online na maioria dos estados)',
            'Tire prints de qualquer mensagem recebida sobre o golpe',
            'Anote o número que entrou em contato pedindo o código',
            'Entre em contato com sua operadora de telefonia',
          ],
        },
        {
          titulo: 'Recuperação da Conta (após desativação)',
          urgencia: 'normal',
          acoes: [
            'Reinstale o WhatsApp no seu celular',
            'Registre seu número novamente',
            'Digite o código SMS que VOCÊ solicitou',
            'Ative IMEDIATAMENTE a verificação em duas etapas',
            'Configure um PIN de 6 dígitos',
            'Adicione e-mail de recuperação',
          ],
        },
      ],
      evidenciasGuardar: [
        'Prints de mensagens recebidas sobre o golpe',
        'Número que solicitou o código SMS',
        'Horário em que perdeu acesso',
        'Lista de contatos que foram contatados',
        'Protocolo do e-mail enviado ao WhatsApp',
        'Número do Boletim de Ocorrência',
      ],
      contatosImportantes: [
        { nome: 'WhatsApp Suporte', contato: 'support@whatsapp.com', quando: 'Imediatamente' },
        { nome: 'Polícia (BO)', contato: '197 ou delegacia online', quando: 'Primeiras horas' },
        { nome: 'Operadora', contato: 'SAC da operadora', quando: 'Primeiras horas' },
      ],
    },
    'pix-errado': {
      titulo: 'Pix Suspeito / Devolução',
      urgencia: 'ALTA',
      tempoAcao: 'NÃO DEVOLVA até seguir os passos',
      passos: [
        {
          titulo: 'Verificação Inicial (NÃO DEVOLVA ainda)',
          urgencia: 'crítica',
          acoes: [
            'NÃO devolva o valor imediatamente',
            'Verifique no app do banco se o Pix realmente caiu na sua conta',
            'Anote: nome completo do pagador, CPF/chave, horário exato e valor',
            'Print do comprovante oficial do banco',
          ],
        },
        {
          titulo: 'Análise da Solicitação',
          urgencia: 'alta',
          acoes: [
            'A pessoa está pedindo para devolver em chave DIFERENTE da que enviou? ALERTA DE GOLPE!',
            'Há urgência excessiva? ALERTA DE GOLPE!',
            'Histórias dramáticas (remédio, emergência)? ALERTA DE GOLPE!',
            'Se qualquer alerta acima: NÃO DEVOLVA',
          ],
        },
        {
          titulo: 'Se Precisar Devolver (COM SEGURANÇA)',
          urgencia: 'normal',
          acoes: [
            'Devolva APENAS pela função "Devolver" do app do banco',
            'NUNCA faça um novo Pix para chave diferente',
            'Aguarde 24-48h se tiver dúvidas',
            'Para valores altos (acima de R$ 500), ligue no banco antes',
          ],
        },
        {
          titulo: 'Se o Pix Foi Revertido',
          urgencia: 'crítica',
          acoes: [
            'Registre BO imediatamente',
            'Documente tudo: conversas, dados do golpista, comprovantes',
            'Entre em contato com seu banco e explique a situação',
            'Reúna evidências da comunicação',
          ],
        },
      ],
      evidenciasGuardar: [
        'Print do Pix recebido (do app do banco)',
        'Nome completo e CPF/chave de quem enviou',
        'Prints de TODAS as conversas',
        'Número de telefone ou perfil que entrou em contato',
        'Comprovante se você devolveu',
      ],
      contatosImportantes: [
        { nome: 'Banco', contato: 'SAC do seu banco', quando: 'Antes de devolver valores altos' },
        { nome: 'Polícia (BO)', contato: '197 ou delegacia online', quando: 'Se foi golpe confirmado' },
        { nome: 'Banco Central', contato: 'bcb.gov.br/mecanismos', quando: 'Para contestar transação' },
      ],
    },
    'comprovante-falso': {
      titulo: 'Comprovante Falso Recebido',
      urgencia: 'ALTA',
      tempoAcao: 'Verificar ANTES de enviar produto',
      passos: [
        {
          titulo: 'Verificação no Banco (ANTES de enviar)',
          urgencia: 'crítica',
          acoes: [
            'Abra o app ou site do SEU banco',
            'Verifique se o dinheiro REALMENTE está na conta',
            'Compare nome COMPLETO do pagador com dados do comprador',
            'Verifique data, hora e valor com precisão absoluta',
            'Não confie apenas no print - SEMPRE verifique no banco',
          ],
        },
        {
          titulo: 'Se Identificou ANTES de Enviar',
          urgencia: 'alta',
          acoes: [
            'NÃO envie o produto',
            'Salve todas as evidências (prints, conversas)',
            'Bloqueie o golpista',
            'Registre Boletim de Ocorrência',
            'Denuncie no marketplace/plataforma',
          ],
        },
        {
          titulo: 'Se JÁ Enviou o Produto',
          urgencia: 'crítica',
          acoes: [
            'Registre BO IMEDIATAMENTE',
            'Documente tudo: comprovante falso, conversas, dados do comprador',
            'Tente contato para negociar devolução',
            'Se enviou por Correios: tente interceptar (Central 3003-0100)',
            'Denuncie no marketplace',
            'Procure orientação jurídica',
          ],
        },
      ],
      evidenciasGuardar: [
        'Comprovante falso recebido',
        'Prints de todas as conversas',
        'Dados do comprador (nome, telefone, endereço)',
        'Código de rastreio (se enviou)',
        'Print do seu extrato mostrando que NÃO caiu',
      ],
      contatosImportantes: [
        { nome: 'Banco', contato: 'SAC do seu banco', quando: 'Para confirmar não recebimento' },
        { nome: 'Polícia (BO)', contato: '197 ou delegacia online', quando: 'Imediatamente' },
        { nome: 'Marketplace', contato: 'Suporte da plataforma', quando: 'Denunciar vendedor' },
        { nome: 'Correios', contato: '3003-0100', quando: 'Se enviou e quer interceptar' },
      ],
    },
    'cartao-clonado': {
      titulo: 'Cartão Clonado',
      urgencia: 'CRÍTICA',
      tempoAcao: 'IMEDIATO',
      passos: [
        {
          titulo: 'Bloqueio Imediato (0-5 min)',
          urgencia: 'crítica',
          acoes: [
            'Ligue AGORA para a central do banco e bloqueie o cartão',
            'Bloqueie também pelo app do banco',
            'Solicite novo cartão',
            'Peça lista de todas as transações não reconhecidas',
          ],
        },
        {
          titulo: 'Verificação e Contestação (5-30 min)',
          urgencia: 'crítica',
          acoes: [
            'Verifique TODAS as transações recentes',
            'Anote data, hora, valor e estabelecimento de cada compra falsa',
            'Conteste formalmente no banco',
            'Peça protocolo de cada contestação',
          ],
        },
        {
          titulo: 'Registro Oficial (30-60 min)',
          urgencia: 'alta',
          acoes: [
            'Registre Boletim de Ocorrência',
            'Anexe relatório de transações não reconhecidas',
            'Guarde número do BO',
          ],
        },
        {
          titulo: 'Monitoramento',
          urgencia: 'normal',
          acoes: [
            'Monitore extratos diariamente por 60 dias',
            'Ative alertas de transação',
            'Troque senhas de apps financeiros',
            'Verifique se há outros cartões comprometidos',
          ],
        },
      ],
      evidenciasGuardar: [
        'Lista de todas as transações não reconhecidas',
        'Protocolos de contestação do banco',
        'Número do Boletim de Ocorrência',
        'Prints dos extratos',
        'Comunicações com o banco',
      ],
      contatosImportantes: [
        { nome: 'Banco - Bloqueio', contato: '0800 do banco', quando: 'IMEDIATAMENTE' },
        { nome: 'Polícia (BO)', contato: '197 ou delegacia online', quando: 'Primeiras horas' },
        { nome: 'Procon', contato: 'procon.sp.gov.br', quando: 'Se banco não resolver' },
      ],
    },
    'conta-invadida': {
      titulo: 'Conta Bancária Invadida',
      urgencia: 'CRÍTICA',
      tempoAcao: 'IMEDIATO',
      passos: [
        {
          titulo: 'Ação Imediata (0-5 min)',
          urgencia: 'crítica',
          acoes: [
            'Ligue URGENTE para o banco e bloqueie TUDO',
            'Bloqueie: conta, cartões, Pix, TED, DOC',
            'Informe que sua conta foi invadida',
            'Peça lista de transações não autorizadas',
          ],
        },
        {
          titulo: 'Troca de Credenciais (5-15 min)',
          urgencia: 'crítica',
          acoes: [
            'Troque TODAS as senhas do banco',
            'Troque senha do e-mail vinculado',
            'Desative token antigo',
            'Solicite novo token/dispositivo',
          ],
        },
        {
          titulo: 'Registro e Contestação (15-60 min)',
          urgencia: 'crítica',
          acoes: [
            'Registre Boletim de Ocorrência URGENTE',
            'Conteste TODAS as transações não autorizadas',
            'Solicite relatório completo de acessos',
            'Peça bloqueio de novas tentativas',
          ],
        },
        {
          titulo: 'Investigação',
          urgencia: 'alta',
          acoes: [
            'Verifique como conseguiram acesso (phishing? malware?)',
            'Scaneie todos dispositivos com antivírus',
            'Troque senhas de TODOS os serviços',
            'Considere formatar computador/celular',
          ],
        },
      ],
      evidenciasGuardar: [
        'Lista completa de transações não autorizadas',
        'Relatório de acessos do banco',
        'Prints de tela de movimentações',
        'Protocolos de contestação',
        'Número do BO',
      ],
      contatosImportantes: [
        { nome: 'Banco - Urgência', contato: '0800 do banco', quando: 'IMEDIATAMENTE' },
        { nome: 'Polícia (BO)', contato: '197 ou delegacia online', quando: 'Primeiras horas' },
        { nome: 'Banco Central', contato: 'bcb.gov.br', quando: 'Se banco não resolver' },
      ],
    },
    'phishing': {
      titulo: 'Caiu em Phishing',
      urgencia: 'ALTA',
      tempoAcao: 'Primeiras horas são críticas',
      passos: [
        {
          titulo: 'Contenção Imediata (0-10 min)',
          urgencia: 'crítica',
          acoes: [
            'Identifique QUAIS dados você forneceu',
            'Se forneceu dados bancários: ligue NO BANCO imediatamente',
            'Se forneceu senhas: troque TODAS agora',
            'Se instalou algo: desconecte da internet',
          ],
        },
        {
          titulo: 'Proteção de Contas (10-30 min)',
          urgencia: 'crítica',
          acoes: [
            'Troque senha de TODOS os serviços que usam o mesmo e-mail',
            'Ative autenticação de dois fatores onde possível',
            'Verifique se há acessos não reconhecidos',
            'Revogue sessões ativas em outros dispositivos',
          ],
        },
        {
          titulo: 'Monitoramento Financeiro (30-60 min)',
          urgencia: 'alta',
          acoes: [
            'Verifique extratos bancários e cartões',
            'Configure alertas de transação',
            'Monitore movimentações por 30 dias',
            'Considere congelar CPF no Serasa/Boa Vista',
          ],
        },
        {
          titulo: 'Limpeza de Dispositivo',
          urgencia: 'normal',
          acoes: [
            'Scaneie com antivírus atualizado',
            'Remova qualquer programa instalado recentemente',
            'Limpe cache e cookies do navegador',
            'Considere formatar se necessário',
          ],
        },
      ],
      evidenciasGuardar: [
        'Print do e-mail/site falso',
        'URL do site de phishing',
        'Quais dados foram fornecidos',
        'Horário da ação',
        'E-mails recebidos após o incidente',
      ],
      contatosImportantes: [
        { nome: 'Banco', contato: 'SAC do banco', quando: 'Se forneceu dados bancários' },
        { nome: 'E-mail/Rede Social', contato: 'Suporte da plataforma', quando: 'Se forneceu senha' },
        { nome: 'Polícia (BO)', contato: '197 ou delegacia online', quando: 'Registrar ocorrência' },
      ],
    },
  };

  // Tela de Seleção
  if (!incidenteSelecionado) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-gradient-to-br from-red-600 via-red-700 to-orange-600 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 mx-auto flex items-center justify-center mb-6">
              <AlertTriangle className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Central de Resposta Rápida</h1>
            <p className="text-xl text-red-100 max-w-2xl mx-auto">
              Protocolos de ação imediata para quando você foi vítima de golpe ou suspeita de fraude
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="mb-8 bg-yellow-50 border-yellow-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-yellow-900 mb-2">
                    ⚠️ Esta é uma central de orientação. NÃO substitui denúncia oficial.
                  </h3>
                  <p className="text-sm text-yellow-800">
                    Sempre registre Boletim de Ocorrência e entre em contato com instituições oficiais (banco, polícia, etc.)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Selecione o tipo de incidente</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tiposIncidente.map((tipo) => {
                const Icon = tipo.icon;
                return (
                  <Card
                    key={tipo.id}
                    className="cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1 border-2 hover:border-red-500"
                    onClick={() => setIncidenteSelecionado(tipo.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-lg bg-${tipo.cor}-100 flex items-center justify-center`}>
                          <Icon className={`w-6 h-6 text-${tipo.cor}-600`} />
                        </div>
                        <Badge
                          className={
                            tipo.urgencia === 'Crítica'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-orange-100 text-orange-700'
                          }
                        >
                          {tipo.urgencia}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg text-slate-900 mb-2">{tipo.nome}</h3>
                      <p className="text-sm text-slate-600 mb-4">{tipo.descricao}</p>
                      <div className="flex items-center text-sm text-blue-600 font-medium">
                        Ver protocolo
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <PhoneCall className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-900 mb-2">Precisa de Ajuda Agora?</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Em emergências, ligue para as autoridades
                </p>
                <Button variant="outline" className="w-full">
                  Ver Contatos de Emergência
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="w-10 h-10 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-900 mb-2">Prevenção</h3>
                <p className="text-sm text-slate-600 mb-4">Aprenda a evitar esses golpes</p>
                <Link to="/golpes">
                  <Button variant="outline" className="w-full">
                    Ver Biblioteca de Golpes
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Download className="w-10 h-10 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-900 mb-2">Checklists</h3>
                <p className="text-sm text-slate-600 mb-4">Baixe guias de proteção</p>
                <Button variant="outline" className="w-full">
                  Baixar Materiais
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Tela de Protocolo
  const protocolo = protocolos[incidenteSelecionado];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-red-600 to-orange-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button
            variant="ghost"
            className="text-white hover:bg-white/10 mb-4"
            onClick={() => setIncidenteSelecionado(null)}
          >
            ← Voltar para seleção
          </Button>

          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{protocolo.titulo}</h1>
              <div className="flex flex-wrap items-center gap-4">
                <Badge className="bg-red-900 text-white text-sm">
                  Urgência: {protocolo.urgencia}
                </Badge>
                <span className="flex items-center gap-2 text-red-100">
                  <Clock className="w-4 h-4" />
                  {protocolo.tempoAcao}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Passos do Protocolo */}
        <div className="space-y-6 mb-8">
          {protocolo.passos.map((passo: any, index: number) => {
            const getUrgenciaColor = (urg: string) => {
              switch (urg) {
                case 'crítica':
                  return 'border-red-500 bg-red-50';
                case 'alta':
                  return 'border-orange-500 bg-orange-50';
                default:
                  return 'border-blue-500 bg-blue-50';
              }
            };

            return (
              <Card key={index} className={`border-l-4 ${getUrgenciaColor(passo.urgencia)}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{passo.titulo}</CardTitle>
                      <Badge
                        variant="outline"
                        className={
                          passo.urgencia === 'crítica'
                            ? 'bg-red-100 text-red-700 border-red-300'
                            : passo.urgencia === 'alta'
                            ? 'bg-orange-100 text-orange-700 border-orange-300'
                            : 'bg-blue-100 text-blue-700 border-blue-300'
                        }
                      >
                        {passo.urgencia.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {passo.acoes.map((acao: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{acao}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Evidências e Contatos */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Evidências */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-blue-600" />
                Evidências para Guardar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {protocolo.evidenciasGuardar.map((evidencia: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{evidencia}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Contatos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-green-600" />
                Quem Acionar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {protocolo.contatosImportantes.map((contato: any, index: number) => (
                  <div key={index} className="p-3 bg-slate-50 rounded-lg border">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-slate-900">{contato.nome}</h4>
                      <Badge variant="outline" className="text-xs">
                        {contato.quando}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="text-sm bg-white px-2 py-1 rounded border text-slate-900">
                        {contato.contato}
                      </code>
                      <Button size="sm" variant="ghost" className="h-7">
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700" size="lg">
            <Download className="w-5 h-5 mr-2" />
            Baixar Checklist em PDF
          </Button>
          <Link to={`/golpes/${incidenteSelecionado}`} className="flex-1">
            <Button variant="outline" className="w-full" size="lg">
              Ver Guia Completo do Golpe
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
