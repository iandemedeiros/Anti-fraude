import { useState } from 'react';
import { Link } from 'react-router';
import { AlertTriangle, Clock, TrendingUp, Shield, CheckCircle2, XCircle, AlertCircle, BookOpen, ChevronRight, Share2, Download, FileText, Users } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import { Checkbox } from '../../components/ui/checkbox';
import { Breadcrumb } from '../../components/Breadcrumb';

export default function GolpeFalsoComprovante() {
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, text: 'Sempre confiro pagamentos no app/site do banco', checked: false },
    { id: 2, text: 'Verifico o nome completo do pagador', checked: false },
    { id: 3, text: 'Aguardo confirmação antes de enviar produto', checked: false },
    { id: 4, text: 'Desconfio de comprovantes recebidos por foto', checked: false },
    { id: 5, text: 'Sei identificar sinais de edição em imagens', checked: false },
  ]);

  const golpe = {
    nome: 'Golpe do Falso Comprovante',
    categoria: 'Falso Comprovante',
    nivel: 'Alto',
    atualizado: '1 dia atrás',
    vitimas: '15.8k',
    leituras: '42.1k',
    tags: ['Comprovante', 'Pix', 'TED', 'Venda Online', 'Photoshop'],
  };

  const em30Segundos = [
    'Golpista edita comprovante de pagamento usando apps ou Photoshop',
    'Envia comprovante falso ao vendedor',
    'Vendedor entrega produto sem verificar no sistema do banco',
    'Prevenção: SEMPRE conferir no app/site do banco, nunca confiar em print',
  ];

  const sinaisAlerta = [
    'Comprovante recebido por WhatsApp (foto/print) em vez de PDF',
    'Qualidade da imagem baixa ou pixelizada',
    'Fontes ou formatação diferentes do padrão do banco',
    'Valor ou data que não batem exatamente',
    'Pressa para você enviar o produto rapidamente',
    'Comprador alega "sistema está lento" mas já enviou comprovante',
  ];

  const comoPrevenir = [
    'NUNCA aceite apenas print de comprovante',
    'Sempre verifique no app/internet banking do seu banco',
    'Compare nome completo do pagador com dados do comprador',
    'Aguarde a compensação total antes de enviar produto',
    'Para valores altos, ligue no banco para confirmar',
    'Use plataformas com proteção ao vendedor',
    'Configure alertas de recebimento no celular',
  ];

  const oQueFazer = [
    {
      titulo: 'Se identificou antes de entregar',
      acoes: [
        'NÃO entregue o produto',
        'Salve todas as evidências (prints, mensagens)',
        'Bloqueie o golpista',
        'Registre Boletim de Ocorrência',
        'Denuncie na plataforma de venda',
      ],
    },
    {
      titulo: 'Se já entregou o produto',
      acoes: [
        'Registre BO imediatamente',
        'Documente tudo: comprovante falso, conversas, dados do comprador',
        'Tente contato para recuperação',
        'Denuncie em marketplaces e redes sociais',
        'Procure orientação jurídica',
      ],
    },
  ];

  const toggleChecklist = (id: number) => {
    setChecklistItems(items =>
      items.map(item => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-red-600 to-orange-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumb items={[{ label: 'Biblioteca de Golpes', href: '/golpes' }, { label: golpe.nome }]} />
          
          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <FileText className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-3">{golpe.nome}</h1>
              <p className="text-xl text-red-50 mb-4">Comprovantes de pagamento editados ou completamente falsificados</p>
              <div className="flex flex-wrap gap-2">
                {golpe.tags.map(tag => (
                  <Badge key={tag} className="bg-white/10 border-white/30 text-white">{tag}</Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 text-sm">
            <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4" />{golpe.vitimas} casos</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" />{golpe.atualizado}</span>
            <span className="flex items-center gap-2"><Users className="w-4 h-4" />{golpe.leituras} leituras</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-l-4 border-l-cyan-500 bg-cyan-50">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Em 30 Segundos</h3>
                <ul className="space-y-2">
                  {em30Segundos.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="w-6 h-6 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center text-sm font-bold flex-shrink-0">{i + 1}</span>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Sinais de Alerta</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sinaisAlerta.map((sinal, i) => (
                    <div key={i} className="flex gap-3 p-3 bg-orange-50 rounded-lg">
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="text-slate-700">{sinal}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardHeader><CardTitle className="flex items-center gap-2"><Shield className="w-5 h-5 text-green-600" />Como se Proteger</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {comoPrevenir.map((item, i) => (
                    <div key={i} className="flex gap-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
                
                <Card className="mt-6 bg-blue-50 border-blue-200">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">Como identificar comprovante falso:</h4>
                    <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
                      <li>Abra o app/site do banco e verifique se consta o recebimento</li>
                      <li>Compare o nome completo - tem que bater exatamente</li>
                      <li>Verifique data, hora e valor com precisão</li>
                      <li>Desconfie de qualidade de imagem ruim</li>
                      <li>Peça o comprovante em PDF (mais difícil de falsificar)</li>
                    </ul>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>O Que Fazer Se Foi Vítima</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {oQueFazer.map((fase, i) => (
                    <div key={i}>
                      <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-red-100 text-red-700 text-sm font-bold flex items-center justify-center">{i + 1}</div>
                        {fase.titulo}
                      </h4>
                      <ul className="space-y-2 ml-10">
                        {fase.acoes.map((acao, j) => (
                          <li key={j} className="flex gap-2 text-sm text-slate-700"><span className="text-red-600">•</span>{acao}</li>
                        ))}
                      </ul>
                      {i < oQueFazer.length - 1 && <Separator className="mt-6" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Checklist de Proteção</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  {checklistItems.map(item => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                      <Checkbox id={`c-${item.id}`} checked={item.checked} onCheckedChange={() => toggleChecklist(item.id)} />
                      <label htmlFor={`c-${item.id}`} className={`flex-1 cursor-pointer text-sm ${item.checked ? 'line-through text-slate-500' : ''}`}>{item.text}</label>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full" size="sm"><Download className="w-4 h-4 mr-2" />Baixar Checklist PDF</Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white border-0">
              <CardContent className="p-6">
                <BookOpen className="w-10 h-10 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Curso Relacionado</h3>
                <p className="text-blue-50 text-sm mb-4">Aprenda mais sobre vendas online seguras</p>
                <Link to="/cursos/1"><Button className="w-full bg-white text-blue-600 hover:bg-blue-50">Ver curso<ChevronRight className="w-4 h-4 ml-2" /></Button></Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
