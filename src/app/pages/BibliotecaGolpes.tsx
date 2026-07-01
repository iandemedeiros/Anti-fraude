import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter, AlertTriangle, TrendingUp, Clock, ChevronRight, ArrowUpDown, Flame, Star, CheckCircle2, Download, Eye, Grid3x3, List, X, Bookmark, Share2, Calendar, Users as UsersIcon } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { GolpeCard } from '../components/GolpeCard';

export default function BibliotecaGolpes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState('todos');
  const [selectedPerfil, setSelectedPerfil] = useState('todos');
  const [selectedNivel, setSelectedNivel] = useState('todos');
  const [selectedFormato, setSelectedFormato] = useState('todos');
  const [ordenacao, setOrdenacao] = useState('mais-lidos');
  const [visualizacao, setVisualizacao] = useState<'grid' | 'lista'>('grid');
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);

  const categorias = [
    'Todos',
    'Golpes com Pix',
    'Golpes em WhatsApp',
    'Phishing',
    'Engenharia Social',
    'Golpes Bancários',
    'Marketplace',
    'Falso Comprovante',
    'Falsa Central',
    'QR Code',
    'Conta Laranja',
    'Clonagem de Conta',
    'Credential Stuffing',
    'Redes Sociais',
    'Segurança de Conta',
    'MFA / 2FA',
    'Resposta a Incidentes',
  ];

  const perfis = [
    'Todos',
    'Pessoa Física',
    'Vendedor Online',
    'MEI',
    'PME',
    'Financeiro',
    'Atendimento',
    'RH',
    'Comercial',
    'Liderança',
  ];

  const niveis = ['Todos', 'Crítico', 'Alto', 'Médio', 'Baixo'];
  const formatos = ['Todos', 'Guia Completo', 'Checklist', 'Vídeo', 'Infográfico', 'Caso Real'];

  const golpes = [
    {
      id: 'whatsapp-clonagem',
      nome: 'Clonagem de WhatsApp',
      descricao: 'Criminosos obtêm acesso à conta e pedem dinheiro para contatos da vítima',
      categoria: 'Golpes em WhatsApp',
      nivel: 'Crítico' as const,
      perfil: ['Pessoa Física', 'Todos'],
      vitimas: '18.2k',
      leituras: '45.3k',
      atualizado: '1 dia atrás',
      formato: 'Guia Completo',
      essencial: true,
    },
    {
      id: 'pix-errado',
      nome: 'Golpe do Pix Errado',
      descricao: 'Golpista transfere valor e pede devolução para conta diferente',
      categoria: 'Golpes com Pix',
      nivel: 'Alto' as const,
      perfil: ['Pessoa Física', 'Vendedor Online', 'MEI'],
      vitimas: '12.5k',
      leituras: '38.7k',
      atualizado: '2 dias atrás',
      formato: 'Guia Completo',
      essencial: true,
    },
    {
      id: 'falso-comprovante',
      nome: 'Golpe do Falso Comprovante',
      descricao: 'Uso de comprovantes de pagamento editados ou falsos',
      categoria: 'Falso Comprovante',
      nivel: 'Alto' as const,
      perfil: ['Vendedor Online', 'MEI', 'PME'],
      vitimas: '15.8k',
      leituras: '42.1k',
      atualizado: '1 dia atrás',
      formato: 'Guia Completo',
      essencial: true,
    },
    {
      id: 'falsa-central',
      nome: 'Falsa Central Bancária',
      descricao: 'Criminosos ligam fingindo ser do banco para obter dados ou confirmar transações',
      categoria: 'Falsa Central',
      nivel: 'Crítico' as const,
      perfil: ['Pessoa Física', 'Todos'],
      vitimas: '14.3k',
      leituras: '51.2k',
      atualizado: '3 dias atrás',
      formato: 'Guia Completo',
      essencial: true,
    },
    {
      id: 'phishing-bancario',
      nome: 'Phishing Bancário',
      descricao: 'E-mails e SMS falsos imitando bancos para roubar credenciais',
      categoria: 'Phishing',
      nivel: 'Alto' as const,
      perfil: ['Pessoa Física', 'Todos'],
      vitimas: '16.7k',
      leituras: '39.8k',
      atualizado: '2 dias atrás',
      formato: 'Guia Completo',
      essencial: true,
    },
    {
      id: 'qr-code-falso',
      nome: 'QR Code Falso',
      descricao: 'Substituição de QR codes legítimos por versões fraudulentas',
      categoria: 'QR Code',
      nivel: 'Alto' as const,
      perfil: ['Vendedor Online', 'MEI', 'PME'],
      vitimas: '9.4k',
      leituras: '28.3k',
      atualizado: '4 dias atrás',
      formato: 'Checklist',
      essencial: false,
    },
    {
      id: 'engenharia-social',
      nome: 'Engenharia Social Avançada',
      descricao: 'Manipulação psicológica para obter informações confidenciais',
      categoria: 'Engenharia Social',
      nivel: 'Alto' as const,
      perfil: ['Financeiro', 'RH', 'Liderança'],
      vitimas: '7.2k',
      leituras: '33.5k',
      atualizado: '1 semana atrás',
      formato: 'Guia Completo',
      essencial: true,
    },
    {
      id: 'conta-laranja',
      nome: 'Conta Laranja',
      descricao: 'Uso de contas de terceiros para movimentações fraudulentas',
      categoria: 'Conta Laranja',
      nivel: 'Médio' as const,
      perfil: ['PME', 'Financeiro'],
      vitimas: '5.1k',
      leituras: '19.2k',
      atualizado: '1 semana atrás',
      formato: 'Guia Completo',
      essencial: false,
    },
    {
      id: 'credential-stuffing',
      nome: 'Credential Stuffing',
      descricao: 'Uso de credenciais vazadas para acessar múltiplas contas',
      categoria: 'Credential Stuffing',
      nivel: 'Alto' as const,
      perfil: ['PME', 'Financeiro', 'Liderança'],
      vitimas: '8.9k',
      leituras: '25.7k',
      atualizado: '5 dias atrás',
      formato: 'Guia Completo',
      essencial: false,
    },
    {
      id: 'marketplace-fraude',
      nome: 'Fraude em Marketplace',
      descricao: 'Golpes em plataformas de venda online - produtos inexistentes',
      categoria: 'Marketplace',
      nivel: 'Médio' as const,
      perfil: ['Pessoa Física', 'Vendedor Online'],
      vitimas: '11.3k',
      leituras: '31.4k',
      atualizado: '3 dias atrás',
      formato: 'Checklist',
      essencial: false,
    },
    {
      id: 'clonagem-instagram',
      nome: 'Clonagem de Conta Instagram',
      descricao: 'Perfis falsos usando identidade roubada para aplicar golpes',
      categoria: 'Redes Sociais',
      nivel: 'Médio' as const,
      perfil: ['Pessoa Física', 'Comercial'],
      vitimas: '13.6k',
      leituras: '36.9k',
      atualizado: '2 dias atrás',
      formato: 'Guia Completo',
      essencial: false,
    },
    {
      id: 'mfa-bypass',
      nome: 'Bypass de MFA/2FA',
      descricao: 'Técnicas para contornar autenticação de dois fatores',
      categoria: 'MFA / 2FA',
      nivel: 'Alto' as const,
      perfil: ['PME', 'Financeiro', 'Liderança'],
      vitimas: '4.2k',
      leituras: '22.8k',
      atualizado: '1 semana atrás',
      formato: 'Guia Completo',
      essencial: true,
    },
  ];

  const golpesEmAlta = [
    { nome: 'Clonagem de WhatsApp', crescimento: '+85%', categoria: 'WhatsApp' },
    { nome: 'Falsa Central Bancária', crescimento: '+72%', categoria: 'Falsa Central' },
    { nome: 'Golpe do Pix Errado', crescimento: '+68%', categoria: 'Pix' },
    { nome: 'Phishing Bancário', crescimento: '+54%', categoria: 'Phishing' },
  ];

  const checklists = [
    { titulo: 'Checklist: Antes de Fazer um Pix', downloads: '12.5k' },
    { titulo: 'Checklist: Verificar Comprovante', downloads: '9.8k' },
    { titulo: 'Checklist: Proteger WhatsApp', downloads: '15.2k' },
    { titulo: 'Checklist: Identificar Phishing', downloads: '11.3k' },
  ];

  const cursosRelacionados = [
    { titulo: 'Fundamentos de Segurança Digital', duracao: '4h 30min', alunos: '2.8k' },
    { titulo: 'Proteção Contra Golpes de Pix', duracao: '2h 15min', alunos: '3.5k' },
    { titulo: 'Como Identificar Phishing', duracao: '1h 45min', alunos: '4.2k' },
  ];

  const getNivelColor = (nivel: string) => {
    switch (nivel) {
      case 'Crítico':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Alto':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Médio':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Baixo':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const filteredGolpes = golpes
    .filter((golpe) => {
      const matchSearch =
        golpe.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        golpe.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
        golpe.categoria.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategoria =
        selectedCategoria === 'todos' || golpe.categoria === selectedCategoria;
      const matchPerfil =
        selectedPerfil === 'todos' ||
        golpe.perfil.includes(selectedPerfil) ||
        golpe.perfil.includes('Todos');
      const matchNivel = selectedNivel === 'todos' || golpe.nivel === selectedNivel;
      const matchFormato = selectedFormato === 'todos' || golpe.formato === selectedFormato;

      return matchSearch && matchCategoria && matchPerfil && matchNivel && matchFormato;
    })
    .sort((a, b) => {
      switch (ordenacao) {
        case 'mais-lidos':
          return parseFloat(b.leituras) - parseFloat(a.leituras);
        case 'mais-recentes':
          return a.atualizado.localeCompare(b.atualizado);
        case 'essenciais':
          return (b.essencial ? 1 : 0) - (a.essencial ? 1 : 0);
        default:
          return 0;
      }
    });

  const filtrosAtivos = [
    selectedCategoria !== 'todos' && { tipo: 'categoria', valor: selectedCategoria },
    selectedPerfil !== 'todos' && { tipo: 'perfil', valor: selectedPerfil },
    selectedNivel !== 'todos' && { tipo: 'nivel', valor: selectedNivel },
    selectedFormato !== 'todos' && { tipo: 'formato', valor: selectedFormato },
  ].filter(Boolean);

  const limparFiltro = (tipo: string) => {
    switch (tipo) {
      case 'categoria':
        setSelectedCategoria('todos');
        break;
      case 'perfil':
        setSelectedPerfil('todos');
        break;
      case 'nivel':
        setSelectedNivel('todos');
        break;
      case 'formato':
        setSelectedFormato('todos');
        break;
    }
  };

  const limparTodosFiltros = () => {
    setSelectedCategoria('todos');
    setSelectedPerfil('todos');
    setSelectedNivel('todos');
    setSelectedFormato('todos');
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-600 via-red-700 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Biblioteca de Golpes</h1>
              <p className="text-red-100">Hub completo sobre fraudes aplicadas no Brasil</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <div className="text-2xl font-bold mb-1">{golpes.length}</div>
              <div className="text-sm text-red-100">Golpes catalogados</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <div className="text-2xl font-bold mb-1">185k+</div>
              <div className="text-sm text-red-100">Casos reportados</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <div className="text-2xl font-bold mb-1">Daily</div>
              <div className="text-sm text-red-100">Atualizações</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <div className="text-2xl font-bold mb-1">16</div>
              <div className="text-sm text-red-100">Categorias</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-lg p-2 shadow-xl">
            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search className="w-5 h-5 text-slate-400" />
                <Input
                  placeholder="Buscar por golpe, categoria ou palavra-chave..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-0 focus-visible:ring-0 text-slate-900"
                />
              </div>
              <Button className="bg-red-600 hover:bg-red-700">Buscar</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filters */}
            <Card className="mb-6">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-slate-600" />
                    <h3 className="font-semibold text-slate-900">Filtros</h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedCategoria('todos');
                      setSelectedPerfil('todos');
                      setSelectedNivel('todos');
                      setSelectedFormato('todos');
                    }}
                  >
                    Limpar filtros
                  </Button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm text-slate-600 mb-2 block">Categoria</label>
                    <Select value={selectedCategoria} onValueChange={setSelectedCategoria}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categorias.map((cat) => (
                          <SelectItem key={cat} value={cat.toLowerCase()}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm text-slate-600 mb-2 block">Perfil</label>
                    <Select value={selectedPerfil} onValueChange={setSelectedPerfil}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {perfis.map((perfil) => (
                          <SelectItem key={perfil} value={perfil.toLowerCase()}>
                            {perfil}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm text-slate-600 mb-2 block">Nível de Risco</label>
                    <Select value={selectedNivel} onValueChange={setSelectedNivel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {niveis.map((nivel) => (
                          <SelectItem key={nivel} value={nivel.toLowerCase()}>
                            {nivel}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm text-slate-600 mb-2 block">Formato</label>
                    <Select value={selectedFormato} onValueChange={setSelectedFormato}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {formatos.map((formato) => (
                          <SelectItem key={formato} value={formato.toLowerCase()}>
                            {formato}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Ordenação e Resultados */}
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-slate-600">
                <strong>{filteredGolpes.length}</strong> golpe(s) encontrado(s)
              </div>
              <Select value={ordenacao} onValueChange={setOrdenacao}>
                <SelectTrigger className="w-48">
                  <ArrowUpDown className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mais-lidos">Mais Lidos</SelectItem>
                  <SelectItem value="mais-recentes">Mais Recentes</SelectItem>
                  <SelectItem value="essenciais">Essenciais</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Grid de Cards */}
            <div className="grid md:grid-cols-2 gap-4">
              {filteredGolpes.map((golpe) => (
                <Link key={golpe.id} to={`/golpes/${golpe.id}`}>
                  <Card className="h-full hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-red-500 hover:-translate-y-1">
                    <CardContent className="p-5">
                      {/* Header do Card */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {golpe.essencial && (
                              <Badge className="bg-amber-100 text-amber-700 border-amber-200">
                                <Star className="w-3 h-3 mr-1" />
                                Essencial
                              </Badge>
                            )}
                            <Badge className={`${getNivelColor(golpe.nivel)} border text-xs`}>
                              {golpe.nivel}
                            </Badge>
                          </div>
                          <h3 className="font-semibold text-lg text-slate-900 mb-2 line-clamp-2">
                            {golpe.nome}
                          </h3>
                        </div>
                      </div>

                      {/* Descrição */}
                      <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                        {golpe.descricao}
                      </p>

                      {/* Categoria e Formato */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className="text-xs">
                          {golpe.categoria}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {golpe.formato}
                        </Badge>
                      </div>

                      {/* Métricas */}
                      <div className="flex items-center gap-4 text-xs text-slate-600 mb-3">
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {golpe.vitimas}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {golpe.atualizado}
                        </span>
                      </div>

                      {/* CTA */}
                      <Button variant="ghost" size="sm" className="w-full justify-between group">
                        <span>Entender golpe</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Golpes em Alta */}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  Golpes em Alta
                </h3>
                <div className="space-y-3">
                  {golpesEmAlta.map((golpe, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg bg-orange-50 border border-orange-200 hover:bg-orange-100 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-1">
                        <p className="text-sm font-medium text-slate-900 flex-1">{golpe.nome}</p>
                        <Badge className="bg-orange-100 text-orange-700 text-xs">
                          {golpe.crescimento}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-600">{golpe.categoria}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Checklists */}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Checklists
                </h3>
                <div className="space-y-3">
                  {checklists.map((checklist, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg border border-slate-200 hover:border-green-300 hover:bg-green-50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-900 mb-1">
                            {checklist.titulo}
                          </p>
                          <p className="text-xs text-slate-600">{checklist.downloads} downloads</p>
                        </div>
                        <Download className="w-4 h-4 text-slate-400 flex-shrink-0 ml-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cursos Relacionados */}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold text-slate-900 mb-4">Cursos Relacionados</h3>
                <div className="space-y-3">
                  {cursosRelacionados.map((curso, index) => (
                    <Link key={index} to="/cursos">
                      <div className="p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer">
                        <p className="text-sm font-medium text-slate-900 mb-2">
                          {curso.titulo}
                        </p>
                        <div className="flex items-center justify-between text-xs text-slate-600">
                          <span>{curso.duracao}</span>
                          <span>{curso.alunos} alunos</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link to="/cursos">
                  <Button variant="outline" className="w-full mt-4">
                    Ver todos os cursos
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white border-0">
              <CardContent className="p-5">
                <h3 className="font-semibold mb-2">Faça seu Diagnóstico</h3>
                <p className="text-sm text-blue-50 mb-4">
                  Descubra quais golpes representam maior risco para você
                </p>
                <Link to="/diagnostico">
                  <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">
                    Começar agora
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