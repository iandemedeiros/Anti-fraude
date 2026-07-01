import { useState } from 'react';
import { Link } from 'react-router';
import { BookOpen, Clock, BarChart3, Play, Search, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { SafeImage } from '../components/media/SafeImage';
import { cursosData } from '../data/cursos';

export default function CatalogoCursos() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNivel, setSelectedNivel] = useState('todos');
  const [selectedDuracao, setSelectedDuracao] = useState('todas');

  const trilhas = [
    {
      nome: 'Proteção Pessoal',
      descricao: 'Fundamentos de segurança para você e sua família',
      cursos: 8,
      cor: 'blue',
      icone: '🛡️',
    },
    {
      nome: 'Segurança Financeira',
      descricao: 'Proteja seu dinheiro e investimentos',
      cursos: 12,
      cor: 'green',
      icone: '💰',
    },
    {
      nome: 'Mundo Digital',
      descricao: 'Navegue com segurança na internet',
      cursos: 10,
      cor: 'cyan',
      icone: '🌐',
    },
    {
      nome: 'Empresas e Negócios',
      descricao: 'Proteção corporativa completa',
      cursos: 15,
      cor: 'indigo',
      icone: '🏢',
    },
  ];

  const getNivelColor = (nivel: string) => {
    switch (nivel) {
      case 'Iniciante': return 'bg-green-100 text-green-700 border-green-200';
      case 'Intermediário': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Avançado': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const parseDuracaoHoras = (duracaoStr: string): number => {
    // Ex: "4h 30min" -> 4.5
    const match = duracaoStr.match(/(\d+)h/);
    return match ? parseInt(match[1], 10) : 0;
  };

  const filteredCursos = cursosData.filter((curso) => {
    const matchesSearch = 
      curso.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      curso.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      curso.categoria.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesNivel = 
      selectedNivel === 'todos' || 
      curso.nivel.toLowerCase() === selectedNivel.toLowerCase();

    let matchesDuracao = true;
    if (selectedDuracao !== 'todas') {
      const horas = parseDuracaoHoras(curso.duracao);
      if (selectedDuracao === 'curta') {
        matchesDuracao = horas < 3;
      } else if (selectedDuracao === 'media') {
        matchesDuracao = horas >= 3 && horas <= 5;
      } else if (selectedDuracao === 'longa') {
        matchesDuracao = horas > 5;
      }
    }

    return matchesSearch && matchesNivel && matchesDuracao;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-10 h-10 text-cyan-400" />
            <div>
              <h1 className="text-3xl font-bold">Catálogo de Cursos</h1>
              <p className="text-blue-100">Aprenda com especialistas e proteja-se contra fraudes e golpes</p>
            </div>
          </div>

          {/* Search */}
          <div className="bg-white rounded-lg p-2 shadow-xl mt-6">
            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search className="w-5 h-5 text-slate-400" />
                <Input
                  placeholder="Buscar cursos por título, conteúdo ou categoria..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-0 focus-visible:ring-0 text-slate-900 w-full"
                />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Buscar
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="todos" className="w-full">
          <div className="flex flex-col lg:flex-row gap-4 mb-6 items-center justify-between">
            <TabsList className="w-full lg:w-auto">
              <TabsTrigger value="todos">Todos os Cursos ({filteredCursos.length})</TabsTrigger>
              <TabsTrigger value="trilhas">Por Trilha</TabsTrigger>
            </TabsList>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 w-full lg:w-auto justify-end">
              <Select value={selectedNivel} onValueChange={setSelectedNivel}>
                <SelectTrigger className="w-40 bg-white">
                  <SelectValue placeholder="Nível" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os níveis</SelectItem>
                  <SelectItem value="iniciante">Iniciante</SelectItem>
                  <SelectItem value="intermediário">Intermediário</SelectItem>
                  <SelectItem value="avançado">Avançado</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedDuracao} onValueChange={setSelectedDuracao}>
                <SelectTrigger className="w-40 bg-white">
                  <SelectValue placeholder="Duração" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas durações</SelectItem>
                  <SelectItem value="curta">Até 3 horas</SelectItem>
                  <SelectItem value="media">3 a 5 horas</SelectItem>
                  <SelectItem value="longa">Mais de 5 horas</SelectItem>
                </SelectContent>
              </Select>

              {(searchTerm || selectedNivel !== 'todos' || selectedDuracao !== 'todas') && (
                <Button 
                  variant="ghost" 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedNivel('todos');
                    setSelectedDuracao('todas');
                  }}
                  className="text-slate-600 hover:text-slate-900"
                >
                  Limpar Filtros
                </Button>
              )}
            </div>
          </div>

          <TabsContent value="trilhas" className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {trilhas.map((trilha) => (
                <Card key={trilha.nome} className="hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-3">{trilha.icone}</div>
                    <h3 className="font-semibold text-slate-900 mb-2">{trilha.nome}</h3>
                    <p className="text-sm text-slate-600 mb-3">{trilha.descricao}</p>
                    <Badge variant="secondary">{trilha.cursos} cursos</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="todos">
            {filteredCursos.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-slate-200 shadow-sm">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-slate-900">Nenhum curso encontrado</h3>
                <p className="text-slate-500 mt-1">Tente ajustar seus termos de busca ou filtros.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCursos.map((curso) => (
                  <Link key={curso.id} to={`/cursos/${curso.id}`} className="block h-full">
                    <Card className="hover:shadow-xl transition-all cursor-pointer h-full group flex flex-col justify-between border border-slate-200">
                      <div>
                        <div className="relative overflow-hidden">
                          <SafeImage
                            src={curso.thumbnail}
                            alt={curso.titulo}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                              <Play className="w-6 h-6 text-blue-600 ml-1" />
                            </div>
                          </div>
                        </div>
                        <CardContent className="p-5 pb-0">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className={getNivelColor(curso.nivel)}>{curso.nivel}</Badge>
                            <Badge variant="outline">{curso.formato}</Badge>
                          </div>
                          <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 text-base group-hover:text-blue-600 transition-colors">
                            {curso.titulo}
                          </h3>
                          <p className="text-sm text-slate-600 mb-3 line-clamp-2">{curso.descricao}</p>
                          <p className="text-xs text-slate-500 mb-4">Instrutor: <span className="font-medium text-slate-700">{curso.instrutor.nome}</span></p>
                        </CardContent>
                      </div>
                      
                      <div className="p-5 pt-0">
                        <div className="flex items-center justify-between text-xs text-slate-600 mb-4">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-slate-400" />
                            {curso.duracao}
                          </div>
                          <div className="flex items-center gap-1">
                            <BarChart3 className="w-4 h-4 text-slate-400" />
                            {curso.alunos} alunos
                          </div>
                        </div>

                        {/* Udemy integration inside the card */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xs text-blue-600 font-semibold group-hover:underline">
                            Ver detalhes do curso
                          </span>
                          <a
                            href={curso.udemyLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs text-purple-700 bg-purple-50 hover:bg-purple-100 px-2.5 py-1 rounded-md font-semibold transition-colors border border-purple-200"
                          >
                            Similar na Udemy
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

