import { useState } from 'react';
import { Link } from 'react-router';
import { AlertTriangle, Shield, CheckCircle2, XCircle, BookOpen, ChevronRight, Download, Phone } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Checkbox } from '../../components/ui/checkbox';
import { Breadcrumb } from '../../components/Breadcrumb';

export default function FalsaCentralBancaria() {
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, text: 'Salvei número oficial do banco nos contatos', checked: false },
    { id: 2, text: 'Nunca passo dados por telefone', checked: false },
    { id: 3, text: 'Desligo e ligo de volta no número oficial', checked: false },
    { id: 4, text: 'Sei que banco não pede senha por telefone', checked: false },
  ]);

  const golpe = {
    nome: 'Falsa Central Bancária',
    categoria: 'Falsa Central',
    nivel: 'Crítico',
    tags: ['Telefone', 'Banco', 'Dados Bancários', 'Senha', 'Golpe de Voz'],
  };

  const em30Segundos = [
    'Criminoso liga fingindo ser do banco',
    'Alega movimentação suspeita ou problema na conta',
    'Pede dados, senhas ou pede para você "confirmar" transação',
    'Prevenção: Bancos NUNCA pedem senha por telefone',
  ];

  const sinaisAlerta = [
    'Ligação não solicitada dizendo ser do banco',
    'Urgência para "resolver problema" ou "evitar bloqueio"',
    'Pede senha, código do token ou dados do cartão',
    'Solicita instalação de app ou acesso remoto',
    'Pressiona para confirmar transação "suspeita"',
    'Número parecido mas não é o oficial do banco',
  ];

  const comoPrevenir = [
    'Salve número oficial do banco e só atenda esse',
    'NUNCA informe senha, código de token ou CVV por telefone',
    'Em caso de dúvida, DESLIGUE e ligue você mesmo para o banco',
    'Banco não liga pedindo dados - você quem deve ligar',
    'Não instale apps ou permita acesso remoto',
    'Ative alerta de transações no celular',
    'Configure biometria e senhas fortes',
  ];

  const oQueFazer = [
    {
      titulo: 'Durante a ligação suspeita',
      acoes: [
        'DESLIGUE imediatamente',
        'NÃO forneça nenhuma informação',
        'Anote o número que ligou',
        'Ligue VOCÊ para o banco no número oficial',
        'Relate a tentativa de golpe',
      ],
    },
    {
      titulo: 'Se você forneceu dados',
      acoes: [
        'Ligue URGENTE para o banco e bloqueie conta/cartões',
        'Troque TODAS as senhas',
        'Monitore extratos por movimentações',
        'Registre Boletim de Ocorrência',
        'Ative alertas de transação',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-red-600 to-orange-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Breadcrumb items={[{ label: 'Biblioteca de Golpes', href: '/golpes' }, { label: golpe.nome }]} />
          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
              <Phone className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-3">{golpe.nome}</h1>
              <p className="text-xl text-red-50 mb-4">Criminosos ligam fingindo ser do banco para roubar dados e dinheiro</p>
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
              <CardHeader><CardTitle>Técnicas Usadas pelo Golpista</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-4 bg-red-50 rounded-lg border-l-4 border-l-red-500">
                    <h4 className="font-semibold text-red-900 mb-2">Spoofing de Número</h4>
                    <p className="text-sm text-red-800">Fazem o número do banco aparecer no identificador usando tecnologia de falsificação.</p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg border-l-4 border-l-red-500">
                    <h4 className="font-semibold text-red-900 mb-2">Conhecimento de Dados</h4>
                    <p className="text-sm text-red-800">Já sabem seu nome, banco e às vezes até últimos dígitos da conta (vazamentos).</p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg border-l-4 border-l-red-500">
                    <h4 className="font-semibold text-red-900 mb-2">Criação de Urgência</h4>
                    <p className="text-sm text-red-800">Alegam compra suspeita, bloqueio iminente ou fraude detectada para você agir rápido.</p>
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
                
                <Card className="mt-6 bg-blue-50 border-blue-200">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">Regra de Ouro:</h4>
                    <p className="text-sm text-blue-800 font-medium">Se QUALQUER pessoa ligar dizendo ser do banco, desligue e ligue VOCÊ de volta no número oficial do banco. Não importa quão urgente pareça!</p>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>O Que Fazer</CardTitle></CardHeader>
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
                    </div>
                  ))}
                </div>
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

            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="p-5">
                <h4 className="font-semibold text-amber-900 mb-2">Números Oficiais</h4>
                <p className="text-sm text-amber-800 mb-3">Sempre tenha salvos:</p>
                <ul className="text-xs text-amber-800 space-y-1">
                  <li>• SAC do seu banco</li>
                  <li>• Central de bloqueio</li>
                  <li>• 0800 oficial</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white border-0">
              <CardContent className="p-6">
                <BookOpen className="w-10 h-10 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Curso Relacionado</h3>
                <p className="text-blue-50 text-sm mb-4">Proteção contra golpes bancários</p>
                <Link to="/cursos/1"><Button className="w-full bg-white text-blue-600">Ver curso<ChevronRight className="w-4 h-4 ml-2" /></Button></Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
