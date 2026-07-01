import { useState } from 'react';
import {
  Building2,
  Users,
  Shield,
  TrendingUp,
  CheckCircle2,
  BarChart3,
  Award,
  Headphones,
  ChevronRight,
  DollarSign,
  Target,
  Briefcase,
  UserCheck,
  Lock,
  Zap,
  Play,
  Calendar,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export default function AreaEmpresas() {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: '',
    tamanho: '',
    mensagem: '',
  });

  const doresEmpresariais = [
    {
      icon: DollarSign,
      titulo: 'Prejuízos Financeiros',
      descricao: 'Média de R$ 45 mil em perdas por golpe em PMEs brasileiras',
      stat: 'R$ 45k',
    },
    {
      icon: Users,
      titulo: 'Colaboradores Despreparados',
      descricao: '73% dos funcionários não sabem identificar phishing',
      stat: '73%',
    },
    {
      icon: Lock,
      titulo: 'Dados Sensíveis em Risco',
      descricao: 'Vazamento de dados pode custar até 4% do faturamento anual',
      stat: '4%',
    },
    {
      icon: TrendingUp,
      titulo: 'Fraudes Aumentando',
      descricao: 'Crescimento de 156% em golpes corporativos em 2025',
      stat: '+156%',
    },
  ];

  const trilhasEquipe = [
    {
      equipe: 'Financeiro',
      icon: DollarSign,
      cor: 'green',
      focos: ['Pix empresarial', 'Falsos comprovantes', 'Conta laranja', 'Fraude de fornecedor'],
      duracao: '12h',
      modulos: 8,
    },
    {
      equipe: 'Atendimento',
      icon: Headphones,
      cor: 'blue',
      focos: ['Engenharia social', 'Validação de clientes', 'Golpes em SAC', 'Proteção de dados'],
      duracao: '10h',
      modulos: 6,
    },
    {
      equipe: 'RH',
      icon: UserCheck,
      cor: 'purple',
      focos: ['Fraudes trabalhistas', 'Validação de documentos', 'Onboarding seguro', 'LGPD'],
      duracao: '8h',
      modulos: 5,
    },
    {
      equipe: 'Comercial',
      icon: Briefcase,
      cor: 'orange',
      focos: ['Clientes falsos', 'Nota fiscal falsa', 'Golpe em vendas', 'Due diligence'],
      duracao: '10h',
      modulos: 6,
    },
    {
      equipe: 'Liderança',
      icon: Target,
      cor: 'red',
      focos: ['Visão estratégica', 'Gestão de crise', 'Compliance', 'Cultura de segurança'],
      duracao: '6h',
      modulos: 4,
    },
  ];

  const formatos = [
    {
      nome: 'Assíncrono',
      descricao: 'Plataforma completa para equipes estudarem no próprio ritmo',
      icon: Play,
      recursos: [
        'Acesso ilimitado à plataforma',
        'Dashboard de gestão',
        'Trilhas personalizadas',
        'Certificados digitais',
        'Suporte via chat',
      ],
    },
    {
      nome: 'Workshop ao Vivo',
      descricao: 'Treinamento presencial ou remoto com especialista',
      icon: Users,
      recursos: [
        'Instrutores especializados',
        '4h de conteúdo prático',
        'Casos reais da sua empresa',
        'Simulações práticas',
        'Material complementar',
      ],
    },
    {
      nome: 'Onboarding',
      descricao: 'Programa estruturado para novos colaboradores',
      icon: CheckCircle2,
      recursos: [
        'Módulo de boas-vindas',
        'Trilha obrigatória de segurança',
        'Quiz de validação',
        'Certificado de conclusão',
        'Integração com RH',
      ],
    },
  ];

  const indicadores = [
    { metrica: 'Taxa de Conclusão', valor: '94%', icone: CheckCircle2 },
    { metrica: 'Redução de Incidentes', valor: '67%', icone: Shield },
    { metrica: 'Satisfação', valor: '4.8/5', icone: Award },
    { metrica: 'ROI Médio', valor: '8.5x', icone: TrendingUp },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Proposta solicitada:', formData);
    // Aqui viria a integração com backend
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl">
            <Badge className="bg-blue-500 text-white mb-6 text-sm">SOLUÇÕES CORPORATIVAS</Badge>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Proteja sua empresa contra fraudes e forme equipes preparadas
            </h1>
            <p className="text-2xl text-blue-100 mb-8 leading-relaxed">
              Plataforma completa de treinamento antifraude para empresas de todos os tamanhos. Reduza riscos, evite prejuízos e crie uma cultura de segurança.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg">
                Solicitar Demonstração
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg">
                Ver Trilhas de Equipe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Dores Empresariais */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              As fraudes estão custando caro para empresas brasileiras
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Todos os dias, empresas perdem dinheiro e reputação por falta de preparo de suas equipes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {doresEmpresariais.map((dor, index) => {
              const Icon = dor.icon;
              return (
                <Card key={index} className="border-t-4 border-t-red-500">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-red-600" />
                    </div>
                    <div className="text-3xl font-bold text-red-600 mb-2">{dor.stat}</div>
                    <h3 className="font-semibold text-slate-900 mb-2">{dor.titulo}</h3>
                    <p className="text-sm text-slate-600">{dor.descricao}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Trilhas por Equipe */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Trilhas Especializadas por Equipe</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Conteúdo direcionado para os riscos específicos de cada área da sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trilhasEquipe.map((trilha, index) => {
              const Icon = trilha.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl bg-${trilha.cor}-100 flex items-center justify-center mb-4`}>
                      <Icon className={`w-7 h-7 text-${trilha.cor}-600`} />
                    </div>
                    <CardTitle className="text-xl">{trilha.equipe}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-slate-600 mt-2">
                      <span className="flex items-center gap-1">
                        <Play className="w-4 h-4" />
                        {trilha.modulos} módulos
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {trilha.duracao}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-sm text-slate-900 mb-3">Focos principais:</h4>
                    <ul className="space-y-2">
                      {trilha.focos.map((foco, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{foco}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Formatos de Treinamento */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Escolha o Formato Ideal</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Oferecemos diferentes modalidades para atender a necessidade da sua empresa
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {formatos.map((formato, index) => {
              const Icon = formato.icon;
              return (
                <Card key={index} className="border-2 hover:border-blue-500 transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl mb-2">{formato.nome}</CardTitle>
                    <p className="text-sm text-slate-600">{formato.descricao}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {formato.recursos.map((recurso, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{recurso}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Indicadores de Resultado */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Acompanhamento por Indicadores</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Dashboard executivo com métricas reais de impacto e retorno sobre investimento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {indicadores.map((ind, index) => {
              const Icon = ind.icone;
              return (
                <Card key={index} className="text-center border-t-4 border-t-blue-500">
                  <CardContent className="p-6">
                    <Icon className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                    <div className="text-4xl font-bold text-slate-900 mb-2">{ind.valor}</div>
                    <div className="text-sm text-slate-600">{ind.metrica}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-1">
                  <BarChart3 className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    Dashboard Completo de Gestão
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      Progresso individual e por equipe
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      Tempo médio de conclusão
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      Áreas de maior vulnerabilidade
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      Incidentes reportados e prevenidos
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      Relatórios executivos em PDF
                    </li>
                  </ul>
                </div>
                <div className="lg:w-1/2 bg-white rounded-lg shadow-lg p-6 border">
                  <div className="space-y-4">
                    <div className="h-40 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-16 h-16 text-blue-600 opacity-50" />
                    </div>
                    <p className="text-center text-sm text-slate-600 italic">
                      Preview do dashboard de acompanhamento
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Formulário de Contato */}
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Solicite uma Proposta Personalizada</h2>
            <p className="text-xl text-blue-100">
              Nossa equipe entrará em contato para entender suas necessidades e montar uma solução sob medida
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="nome" className="text-slate-900">
                      Nome completo *
                    </Label>
                    <Input
                      id="nome"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="empresa" className="text-slate-900">
                      Empresa *
                    </Label>
                    <Input
                      id="empresa"
                      value={formData.empresa}
                      onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email" className="text-slate-900">
                      E-mail corporativo *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="telefone" className="text-slate-900">
                      Telefone *
                    </Label>
                    <Input
                      id="telefone"
                      value={formData.telefone}
                      onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="tamanho" className="text-slate-900">
                    Tamanho da equipe *
                  </Label>
                  <Select value={formData.tamanho} onValueChange={(value) => setFormData({ ...formData, tamanho: value })}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 colaboradores</SelectItem>
                      <SelectItem value="11-50">11-50 colaboradores</SelectItem>
                      <SelectItem value="51-200">51-200 colaboradores</SelectItem>
                      <SelectItem value="201-500">201-500 colaboradores</SelectItem>
                      <SelectItem value="500+">Mais de 500 colaboradores</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="mensagem" className="text-slate-900">
                    Conte-nos sobre suas necessidades
                  </Label>
                  <Textarea
                    id="mensagem"
                    rows={4}
                    value={formData.mensagem}
                    onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                    placeholder="Quais são os principais desafios de segurança da sua empresa?"
                    className="mt-2"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-lg">
                  Solicitar Proposta
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>

                <p className="text-center text-sm text-slate-600">
                  Resposta em até 24 horas úteis • Sem compromisso
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Final */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Zap className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Precisa de uma solução rápida?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Agende uma demonstração de 30 minutos e veja a plataforma em ação
          </p>
          <Button size="lg" className="bg-green-600 hover:bg-green-700 text-lg">
            Agendar Demonstração Agora
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
