import { Link, useParams } from 'react-router';
import { Play, Clock, BarChart3, Award, CheckCircle2, FileText, Video, Download, Star, Users, ChevronRight, BookOpen, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Progress } from '../components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { SafeImage } from '../components/media/SafeImage';
import { cursosData } from '../data/cursos';

export default function CursoDetail() {
  const { id } = useParams();
  const cursoId = parseInt(id || '1', 10);
  const curso = cursosData.find(c => c.id === cursoId) || cursosData[0];

  const modulos = curso.modulos || [];
  const faqItems = curso.faq || [];

  const materiaisIncluidos = [
    { icone: Video, titulo: 'Vídeo aulas em HD', descricao: `${curso.duracao} de conteúdo` },
    { icone: FileText, titulo: 'Material de apoio', descricao: 'PDF com resumos' },
    { icone: Download, titulo: 'Recursos para download', descricao: 'Checklists e templates' },
    { icone: Award, titulo: 'Certificado', descricao: 'Ao concluir com 70%+' },
  ];

  const avaliacoes = [
    {
      nome: 'Maria Santos',
      rating: 5,
      data: '15 de março de 2026',
      comentario: 'Excelente curso! Muito didático e prático. Aprendi técnicas valiosas para proteger minha vida digital.',
    },
    {
      nome: 'João Silva',
      rating: 5,
      data: '10 de março de 2026',
      comentario: 'Professor muito competente. Conteúdo atualizado e relevante. Recomendo!',
    },
    {
      nome: 'Ana Costa',
      rating: 4,
      data: '5 de março de 2026',
      comentario: 'Muito bom! Alguns tópicos poderiam ser mais aprofundados, mas no geral é excelente.',
    },
  ];

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'video': return Video;
      case 'quiz': return CheckCircle2;
      case 'pratica': return BookOpen;
      default: return FileText;
    }
  };

  const totalAulas = modulos.reduce((acc, mod) => acc + mod.aulas.length, 0);
  const aulasCompletas = modulos.reduce((acc, mod) => acc + mod.aulas.filter(a => a.concluido).length, 0);
  const progressoPercent = (aulasCompletas / totalAulas) * 100;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-4">
            <Link to="/cursos" className="text-blue-100 hover:text-white text-sm flex items-center gap-1">
              ← Voltar para Cursos
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <Badge className="mb-4 bg-cyan-500/20 text-cyan-100 border-cyan-400/30">
                {curso.nivel}
              </Badge>
              <h1 className="text-3xl font-bold mb-3">{curso.titulo}</h1>
              <p className="text-xl text-blue-100 mb-6">{curso.subtitulo}</p>

              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {curso.duracao}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {curso.alunos} alunos
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  {curso.rating} ({curso.avaliacoes} avaliações)
                </div>
              </div>

              <div className="flex gap-3">
                <Link to={`/cursos/${curso.id}/player`} className="flex-1 sm:flex-initial">
                  <Button size="lg" className="w-full bg-cyan-500 hover:bg-cyan-600">
                    <Play className="w-5 h-5 mr-2" />
                    Começar agora
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  Prévia gratuita
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <SafeImage
                  src={curso.thumbnail}
                  alt={curso.titulo}
                  className="w-full h-[300px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-blue-600 ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Materiais Incluídos */}
            <Card>
              <CardHeader>
                <CardTitle>O que está incluído</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {materiaisIncluidos.map((material, index) => {
                    const Icon = material.icone;
                    return (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">{material.titulo}</h4>
                          <p className="text-sm text-slate-600">{material.descricao}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Módulos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Conteúdo do Curso</span>
                  <span className="text-sm text-slate-600 font-normal">
                    {aulasCompletas} de {totalAulas} aulas concluídas
                  </span>
                </CardTitle>
                {aulasCompletas > 0 && (
                  <Progress value={progressoPercent} className="mt-2" />
                )}
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {modulos.map((modulo) => (
                    <AccordionItem key={modulo.id} value={`modulo-${modulo.id}`}>
                      <AccordionTrigger>
                        <div className="flex items-center gap-3">
                          <span className="font-medium">{modulo.titulo}</span>
                          <Badge variant="secondary">{modulo.aulas.length} aulas</Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2">
                          {modulo.aulas.map((aula) => {
                            const Icon = getTipoIcon(aula.tipo);
                            return (
                              <div
                                key={aula.id}
                                className={`flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer ${
                                  aula.concluido ? 'bg-green-50' : ''
                                }`}
                              >
                                <Icon className={`w-4 h-4 ${aula.concluido ? 'text-green-600' : 'text-slate-400'}`} />
                                <span className={`flex-1 text-sm ${aula.concluido ? 'text-green-700' : 'text-slate-700'}`}>
                                  {aula.titulo}
                                </span>
                                <span className="text-xs text-slate-500">{aula.duracao}</span>
                                {aula.concluido && (
                                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            {/* Instrutor */}
            <Card>
              <CardHeader>
                <CardTitle>Sobre o Instrutor</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={curso.instrutor.avatar} />
                    <AvatarFallback className="bg-blue-100 text-blue-700 text-xl">
                      {curso.instrutor.nome.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{curso.instrutor.nome}</h3>
                    <p className="text-sm text-slate-600 mb-2">{curso.instrutor.titulo}</p>
                    <p className="text-sm text-slate-700">{curso.instrutor.bio}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Avaliações */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Avaliações dos Alunos</span>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-semibold">{curso.rating}</span>
                    <span className="text-sm text-slate-600">({curso.avaliacoes})</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {avaliacoes.map((avaliacao, index) => (
                    <div key={index}>
                      <div className="flex items-center gap-2 mb-2">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-slate-100 text-slate-700 text-sm">
                            {avaliacao.nome.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm text-slate-900">{avaliacao.nome}</h4>
                          <div className="flex items-center gap-2">
                            <div className="flex gap-0.5">
                              {Array.from({ length: avaliacao.rating }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 text-yellow-500 fill-current" />
                              ))}
                            </div>
                            <span className="text-xs text-slate-500">{avaliacao.data}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-slate-700 ml-10">{avaliacao.comentario}</p>
                      {index < avaliacoes.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle>Perguntas Frequentes</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqItems.map((item, index) => (
                    <AccordionItem key={index} value={`faq-${index}`}>
                      <AccordionTrigger className="text-left">{item.pergunta}</AccordionTrigger>
                      <AccordionContent className="text-slate-600">
                        {item.resposta}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* CTA Fixo */}
            <Card className="sticky top-20 border border-slate-200">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-slate-900 mb-1">Gratuito</div>
                  <p className="text-sm text-slate-600">Acesso vitalício</p>
                </div>
                <Link to={`/cursos/${curso.id}/player`} className="block w-full">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 mb-3" size="lg">
                    <Play className="w-5 h-5 mr-2" />
                    Começar agora
                  </Button>
                </Link>
                <Button variant="outline" className="w-full mb-4">
                  Salvar para depois
                </Button>
                <Separator className="my-4" />
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Acesso vitalício</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Certificado de conclusão</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Material para download</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Suporte do instrutor</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Udemy Recommendations */}
            <Card className="border-purple-200 bg-purple-50/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-purple-950 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-700" />
                  Aprofunde-se na Udemy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-purple-900">
                  Quer um certificado profissional emitido por uma plataforma global? Veja estes cursos parceiros e semelhantes na Udemy:
                </p>
                <div className="space-y-2">
                  {curso.udemyCursosRecomendados?.map((uCurso, idx) => (
                    <a
                      key={idx}
                      href={uCurso.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 bg-white rounded-lg border border-purple-100 hover:border-purple-300 hover:shadow-md transition-all group"
                    >
                      <div className="text-xs font-semibold text-purple-950 group-hover:text-purple-700 flex justify-between items-start gap-1">
                        <span className="line-clamp-2 leading-relaxed">{uCurso.titulo}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-purple-500 group-hover:text-purple-700 flex-shrink-0 mt-0.5" />
                      </div>
                      <span className="text-[10px] text-purple-600 font-medium mt-1 inline-block">Plataforma: {uCurso.plataforma}</span>
                    </a>
                  ))}
                </div>
                <a
                  href={curso.udemyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center w-full py-2.5 px-4 bg-purple-700 hover:bg-purple-800 text-white rounded-lg text-sm font-semibold transition-colors"
                >
                  Buscar similares na Udemy
                </a>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
