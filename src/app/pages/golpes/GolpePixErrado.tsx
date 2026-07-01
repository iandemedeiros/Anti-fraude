import { useState } from 'react';
import { Link } from 'react-router';
import { AlertTriangle, TrendingUp, Shield, CheckCircle2, XCircle, BookOpen, ChevronRight, Download, DollarSign } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Checkbox } from '../../components/ui/checkbox';
import { Breadcrumb } from '../../components/Breadcrumb';

export default function GolpePixErrado() {
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, text: 'Verifico SEMPRE nome do destinatário antes de devolver', checked: false },
    { id: 2, text: 'Desconfio de pedidos urgentes de devolução', checked: false },
    { id: 3, text: 'Ligo no banco antes de devolver valores altos', checked: false },
    { id: 4, text: 'Nunca devolvo para chave diferente sem confirmar', checked: false },
  ]);

  const golpe = {
    nome: 'Golpe do Pix Errado',
    categoria: 'Golpes com Pix',
    nivel: 'Alto',
    tags: ['Pix', 'Devolução', 'Engenharia Social', 'Urgência'],
  };

  const em30Segundos = [
    'Golpista faz Pix verdadeiro para sua conta',
    'Liga/mensagem pedindo devolução URGENTE para chave diferente',
    'Você devolve achando que ajudou alguém',
    'O Pix original é contestado/revertido - você perde o dobro',
  ];

  const sinaisAlerta = [
    'Recebeu Pix inesperado de desconhecido',
    'Pessoa liga RAPIDAMENTE pedindo devolução',
    'Pede para devolver em chave DIFERENTE da que enviou',
    'Cria urgência e desespero ("é para remédio", "emergência")',
    'Valor é "redondo" (R$ 100, R$ 200) facilitando o golpe',
  ];

  const comoPrevenir = [
    'NUNCA devolva Pix usando função "devolver" sem verificar',
    'Se precisar devolver, use SEMPRE a mesma chave que recebeu',
    'Desconfie de pedidos urgentes logo após receber',
    'Entre em contato com seu banco antes de devolver valores altos',
    'Aguarde alguns dias se não tiver certeza',
    'Registre tudo: nome do remetente, chave, horário',
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-red-600 to-orange-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumb items={[{ label: 'Biblioteca de Golpes', href: '/golpes' }, { label: golpe.nome }]} />
          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
              <DollarSign className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-3">{golpe.nome}</h1>
              <p className="text-xl text-red-50 mb-4">Golpista transfere dinheiro e pede devolução para conta diferente</p>
              <div className="flex flex-wrap gap-2">{golpe.tags.map(tag => <Badge key={tag} className="bg-white/10 border-white/30 text-white">{tag}</Badge>)}</div>
            </div>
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
              <CardHeader><CardTitle>Como Funciona o Golpe</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-l-red-500">
                    <h4 className="font-semibold mb-2">Etapa 1: A Transferência</h4>
                    <p className="text-sm text-slate-700">Golpista faz Pix REAL para sua conta usando dinheiro de outra vítima ou conta laranja.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-l-red-500">
                    <h4 className="font-semibold mb-2">Etapa 2: O Contato Urgente</h4>
                    <p className="text-sm text-slate-700">Minutos depois, liga/mensagem dizendo que "errou" e precisa do dinheiro de volta URGENTEMENTE.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-l-red-500">
                    <h4 className="font-semibold mb-2">Etapa 3: A Chave Diferente</h4>
                    <p className="text-sm text-slate-700">Pede para devolver em CPF/chave DIFERENTE da original (conta do golpista).</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-l-red-500">
                    <h4 className="font-semibold mb-2">Etapa 4: A Reversão</h4>
                    <p className="text-sm text-slate-700">Após você devolver, o Pix original é contestado e revertido. Você perde o dobro do valor.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-orange-600" />Sinais de Alerta</CardTitle></CardHeader>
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
              </CardContent>
            </Card>

            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  IMPORTANTE: O que fazer se receber Pix inesperado
                </h3>
                <ul className="space-y-2 text-sm text-red-800">
                  <li className="flex gap-2"><span className="font-bold">1.</span> NÃO devolva imediatamente</li>
                  <li className="flex gap-2"><span className="font-bold">2.</span> Anote nome completo, CPF/chave e horário</li>
                  <li className="flex gap-2"><span className="font-bold">3.</span> Se for devolver, use APENAS função "devolver" do app</li>
                  <li className="flex gap-2"><span className="font-bold">4.</span> NUNCA faça novo Pix para chave diferente</li>
                  <li className="flex gap-2"><span className="font-bold">5.</span> Em caso de dúvida, aguarde 24-48h</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Checklist</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  {checklistItems.map(item => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                      <Checkbox id={`c-${item.id}`} checked={item.checked} onCheckedChange={() => setChecklistItems(items => items.map(i => i.id === item.id ? {...i, checked: !i.checked} : i))} />
                      <label htmlFor={`c-${item.id}`} className={`flex-1 cursor-pointer text-sm ${item.checked ? 'line-through text-slate-500' : ''}`}>{item.text}</label>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full" size="sm"><Download className="w-4 h-4 mr-2" />Baixar PDF</Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white border-0">
              <CardContent className="p-6">
                <BookOpen className="w-10 h-10 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Curso Relacionado</h3>
                <p className="text-blue-50 text-sm mb-4">Aprenda tudo sobre segurança em Pix</p>
                <Link to="/cursos/1"><Button className="w-full bg-white text-blue-600">Ver curso<ChevronRight className="w-4 h-4 ml-2" /></Button></Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
