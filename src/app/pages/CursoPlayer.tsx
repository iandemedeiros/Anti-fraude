import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { BookOpen, Play, CheckCircle2, ChevronRight, ChevronLeft, ArrowLeft, Award, FileText, CheckCircle, Video } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { cursosData } from '../data/cursos';
import { conteudoAulas } from '../data/conteudoAulas';
// @ts-ignore
import confetti from 'canvas-confetti';

export default function CursoPlayer() {
  const { id } = useParams();
  const cursoId = parseInt(id || '1', 10);
  const curso = cursosData.find(c => c.id === cursoId) || cursosData[0];

  // List of all lectures in sequential order for easier navigation
  const todasAulas = curso.modulos.flatMap(mod => 
    mod.aulas.map(aula => ({
      ...aula,
      moduloId: mod.id,
      moduloTitulo: mod.titulo
    }))
  );

  // States
  const [activeAulaId, setActiveAulaId] = useState<number>(todasAulas[0]?.id || 1);
  const [aulasConcluidas, setAulasConcluidas] = useState<number[]>([]);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  // Load completed lectures from localStorage if available
  useEffect(() => {
    const saved = localStorage.getItem(`curso_${cursoId}_concluidas`);
    if (saved) {
      try {
        setAulasConcluidas(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, [cursoId]);

  // Find active lecture object
  const activeAula = todasAulas.find(a => a.id === activeAulaId) || todasAulas[0];

  // Get dynamic written content
  const key = `${cursoId}-${activeAulaId}`;
  const aulaTexto = conteudoAulas[key] || {
    titulo: activeAula.titulo,
    resumo: "Leia atentamente as orientações de segurança para esta aula.",
    conteudo: `<h3>Estudo dirigido: ${activeAula.titulo}</h3>
               <p>Nesta aula, abordamos a prevenção e detecção de riscos no âmbito de <strong>${curso.titulo}</strong>.</p>
               <p>Analise o vídeo incorporado acima para entender a parte técnica e utilize as checklists de segurança para validar suas configurações pessoais.</p>
               <p>Garantir que os procedimentos corretos de segurança sejam seguidos reduz em até 95% a probabilidade de sucesso de fraudes digitais.</p>`,
    checkpoints: ["Revisar orientações gerais", "Identificar canais de contato oficiais", "Confirmar integridade cadastral"]
  };

  // Checkbox completion handler
  const toggleConclusao = (aulaId: number) => {
    let novasConcluidas: number[];
    if (aulasConcluidas.includes(aulaId)) {
      novasConcluidas = aulasConcluidas.filter(id => id !== aulaId);
    } else {
      novasConcluidas = [...aulasConcluidas, aulaId];
      
      // Fire small confetti on individual lecture completion
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }

    setAulasConcluidas(novasConcluidas);
    localStorage.setItem(`curso_${cursoId}_concluidas`, JSON.stringify(novasConcluidas));

    // If all lectures are completed, trigger big confetti and show certificate banner
    if (novasConcluidas.length === todasAulas.length) {
      setTimeout(() => {
        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.5 }
        });
        setShowCertificateModal(true);
      }, 500);
    }
  };

  // Navigations
  const activeIndex = todasAulas.findIndex(a => a.id === activeAulaId);
  const temAnterior = activeIndex > 0;
  const temProxima = activeIndex < todasAulas.length - 1;

  const irParaAnterior = () => {
    if (temAnterior) {
      setActiveAulaId(todasAulas[activeIndex - 1].id);
    }
  };

  const irParaProxima = () => {
    if (temProxima) {
      setActiveAulaId(todasAulas[activeIndex + 1].id);
    }
  };

  const progressoPercent = (aulasConcluidas.length / todasAulas.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Upper Navigation Header */}
      <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <Link to={`/cursos/${cursoId}`} className="text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">LMS Player</span>
            <h2 className="text-sm font-bold truncate max-w-[250px] md:max-w-md">{curso.titulo}</h2>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block w-32">
            <Progress value={progressoPercent} className="h-1.5 bg-slate-800" />
          </div>
          <span className="text-xs text-slate-300 font-medium">
            {aulasConcluidas.length} de {todasAulas.length} concluídas
          </span>
          <Badge className="bg-cyan-500/20 text-cyan-200 border-cyan-400/30">
            {Math.round(progressoPercent)}%
          </Badge>
        </div>
      </div>

      {/* Main Dual-Column Player Section */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Column: Video + Text */}
        <div className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto max-w-5xl mx-auto w-full">
          {/* YouTube Video Embed Card */}
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl bg-black border border-slate-200 relative">
            <iframe
              src="https://www.youtube.com/embed/U_PZ_hC1860"
              title="Cibersegurança e Proteção de Dados"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          {/* Navigation and Completion Controller Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={irParaAnterior}
                disabled={!temAnterior}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Anterior
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={irParaProxima}
                disabled={!temProxima}
              >
                Próxima
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <Button
              className={aulasConcluidas.includes(activeAulaId) ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"}
              onClick={() => toggleConclusao(activeAulaId)}
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              {aulasConcluidas.includes(activeAulaId) ? "Concluída ✓" : "Marcar como Concluída"}
            </Button>
          </div>

          {/* Lesson Rich Article */}
          <Card className="border border-slate-200 shadow-sm">
            <CardContent className="p-6 md:p-8">
              <div className="mb-6">
                <Badge variant="secondary" className="mb-2 bg-blue-50 text-blue-700 font-semibold text-xs border border-blue-100">
                  {activeAula.moduloTitulo}
                </Badge>
                <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                  {aulaTexto.titulo}
                </h1>
                <p className="text-slate-500 mt-2 text-sm md:text-base leading-relaxed">
                  {aulaTexto.resumo}
                </p>
              </div>

              <Separator className="my-6" />

              {/* Dynamic rich HTML text block */}
              <div 
                className="prose prose-slate max-w-none prose-h3:text-lg prose-h3:font-bold prose-h3:text-slate-900 prose-h3:mt-6 prose-h3:mb-3 prose-p:text-slate-700 prose-p:leading-relaxed prose-p:mb-4 prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-4 prose-li:mb-1.5 prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:my-4 text-slate-700"
                dangerouslySetInnerHTML={{ __html: aulaTexto.conteudo }}
              />

              {/* Key Checkpoints Checklist */}
              {aulaTexto.checkpoints && aulaTexto.checkpoints.length > 0 && (
                <div className="mt-8 p-5 bg-slate-50 rounded-xl border border-slate-200/60">
                  <h4 className="font-bold text-slate-950 text-sm mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-blue-600" />
                    O que você deve saber ao final desta aula:
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-700 font-medium">
                    {aulaTexto.checkpoints.map((cp, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-600">•</span>
                        <span>{cp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: LMS Navigation Sidebar */}
        <div className="w-full lg:w-80 bg-white border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col h-auto lg:h-[calc(100vh-65px)]">
          <div className="p-4 border-b border-slate-200 bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <BookOpen className="w-4.5 h-4.5 text-blue-600" />
              Conteúdo do Curso
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto">
            <Accordion type="multiple" defaultValue={curso.modulos.map(m => `modulo-${m.id}`)} className="w-full">
              {curso.modulos.map((modulo) => (
                <AccordionItem key={modulo.id} value={`modulo-${modulo.id}`} className="border-b border-slate-200/80">
                  <AccordionTrigger className="px-4 py-3 hover:bg-slate-50 text-left font-bold text-xs text-slate-800">
                    <div className="flex flex-col gap-0.5">
                      <span>{modulo.titulo}</span>
                      <span className="text-[10px] text-slate-500 font-normal">
                        {modulo.aulas.filter(a => aulasConcluidas.includes(a.id)).length} de {modulo.aulas.length} concluídas
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="p-0 bg-slate-50/30">
                    <div className="divide-y divide-slate-100">
                      {modulo.aulas.map((aula) => {
                        const isConcluida = aulasConcluidas.includes(aula.id);
                        const isActive = aula.id === activeAulaId;
                        return (
                          <div
                            key={aula.id}
                            onClick={() => setActiveAulaId(aula.id)}
                            className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
                              isActive ? 'bg-blue-50/80 border-r-4 border-blue-600' : 'hover:bg-slate-100/50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isConcluida}
                              onChange={() => toggleConclusao(aula.id)}
                              onClick={(e) => e.stopPropagation()}
                              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4 cursor-pointer"
                            />
                            <div className="flex-1 min-w-0">
                              <p className={`text-xs truncate font-semibold ${
                                isActive ? 'text-blue-700' : isConcluida ? 'text-slate-500 line-through' : 'text-slate-700'
                              }`}>
                                {aula.titulo}
                              </p>
                              <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5 font-medium">
                                <Video className="w-3 h-3 text-slate-400" />
                                <span>{aula.duracao}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      {/* Complete Course / Certificate Modal Overlay */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-md w-full bg-white text-slate-900 border-2 border-yellow-400 shadow-2xl p-6 text-center animate-in scale-in duration-300">
            <div className="w-16 h-16 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mx-auto mb-4 border-2 border-yellow-300 shadow-md">
              <Award className="w-9 h-9" />
            </div>
            <CardTitle className="text-2xl font-black text-slate-900">Curso Concluído!</CardTitle>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Parabéns! Você concluiu com sucesso todas as aulas do curso <strong>"{curso.titulo}"</strong> e demonstrou domínio nos princípios de proteção digital.
            </p>
            <div className="bg-yellow-50/70 border border-yellow-200 rounded-xl p-4 my-6 flex items-center gap-3 justify-center text-xs font-semibold text-yellow-800">
              🎓 Seu certificado digital já está disponível em sua conta.
            </div>
            <div className="flex flex-col gap-2">
              <Button className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold" onClick={() => setShowCertificateModal(false)}>
                Visualizar Certificado
              </Button>
              <Link to="/cursos" onClick={() => setShowCertificateModal(false)}>
                <Button variant="ghost" className="w-full">
                  Voltar ao Catálogo
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
