import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Shield, Mail, Lock, User, Phone, Building2, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Checkbox } from '../components/ui/checkbox';
import { Separator } from '../components/ui/separator';

export default function LoginCadastro() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [tipoUsuario, setTipoUsuario] = useState<'pessoa' | 'empresa'>('pessoa');
  const [searchParams] = useSearchParams();
  const defaultTab = searchParams.get('tab') === 'cadastro' ? 'cadastro' : 'login';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Brand */}
        <div className="text-white hidden lg:block">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                <Shield className="w-9 h-9 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Academia Antifraude</h1>
                <p className="text-cyan-100">Brasil</p>
              </div>
            </div>
            
            <h2 className="text-4xl font-bold mb-4 leading-tight">
              Proteja-se contra fraudes com conhecimento
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Junte-se a mais de 50 mil brasileiros que já aprenderam a se proteger
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Cursos Especializados</h3>
                  <p className="text-blue-100 text-sm">Aprenda com especialistas em segurança</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Biblioteca de Golpes</h3>
                  <p className="text-blue-100 text-sm">Catálogo atualizado com as fraudes mais recentes</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Certificados Reconhecidos</h3>
                  <p className="text-blue-100 text-sm">Comprove suas competências</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Forms */}
        <Card className="w-full shadow-2xl">
          <CardContent className="p-8">
            <Tabs defaultValue={defaultTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Entrar</TabsTrigger>
                <TabsTrigger value="cadastro">Criar Conta</TabsTrigger>
              </TabsList>

              {/* Login */}
              <TabsContent value="login">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl">Bem-vindo de volta!</CardTitle>
                  <p className="text-slate-600">Entre com sua conta para continuar</p>
                </CardHeader>

                <form className="space-y-4">
                  <div>
                    <Label htmlFor="login-email">E-mail</Label>
                    <div className="relative mt-2">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="seu@email.com"
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="login-senha">Senha</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="login-senha"
                        type={mostrarSenha ? 'text' : 'password'}
                        placeholder="••••••••"
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setMostrarSenha(!mostrarSenha)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {mostrarSenha ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Checkbox id="lembrar" />
                      <Label htmlFor="lembrar" className="text-sm cursor-pointer">
                        Lembrar de mim
                      </Label>
                    </div>
                    <Link to="/recuperar-senha" className="text-sm text-blue-600 hover:underline">
                      Esqueceu a senha?
                    </Link>
                  </div>

                  <Link to="/dashboard">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                      Entrar
                    </Button>
                  </Link>

                  <div className="relative my-6">
                    <Separator />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-xs text-slate-500">
                      OU CONTINUE COM
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" type="button">
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Google
                    </Button>
                    <Button variant="outline" type="button">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                      </svg>
                      Facebook
                    </Button>
                  </div>
                </form>
              </TabsContent>

              {/* Cadastro */}
              <TabsContent value="cadastro">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl">Criar sua conta</CardTitle>
                  <p className="text-slate-600">Comece sua jornada de proteção hoje</p>
                </CardHeader>

                {/* Tipo de Usuário */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => setTipoUsuario('pessoa')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      tipoUsuario === 'pessoa'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <User className={`w-6 h-6 mx-auto mb-2 ${tipoUsuario === 'pessoa' ? 'text-blue-600' : 'text-slate-400'}`} />
                    <div className="text-sm font-medium">Pessoa Física</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTipoUsuario('empresa')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      tipoUsuario === 'empresa'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Building2 className={`w-6 h-6 mx-auto mb-2 ${tipoUsuario === 'empresa' ? 'text-blue-600' : 'text-slate-400'}`} />
                    <div className="text-sm font-medium">Empresa</div>
                  </button>
                </div>

                <form className="space-y-4">
                  <div>
                    <Label htmlFor="cadastro-nome">{tipoUsuario === 'pessoa' ? 'Nome completo' : 'Nome da empresa'}</Label>
                    <div className="relative mt-2">
                      {tipoUsuario === 'pessoa' ? (
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      ) : (
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      )}
                      <Input
                        id="cadastro-nome"
                        placeholder={tipoUsuario === 'pessoa' ? 'Seu nome' : 'Nome da empresa'}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="cadastro-email">E-mail</Label>
                    <div className="relative mt-2">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="cadastro-email"
                        type="email"
                        placeholder={tipoUsuario === 'pessoa' ? 'seu@email.com' : 'contato@empresa.com'}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="cadastro-telefone">Telefone</Label>
                    <div className="relative mt-2">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="cadastro-telefone"
                        placeholder="(11) 99999-9999"
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="cadastro-senha">Senha</Label>
                    <div className="relative mt-2">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        id="cadastro-senha"
                        type={mostrarSenha ? 'text' : 'password'}
                        placeholder="Mínimo 8 caracteres"
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setMostrarSenha(!mostrarSenha)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {mostrarSenha ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Use letras, números e símbolos para maior segurança
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox id="termos" className="mt-1" />
                    <Label htmlFor="termos" className="text-sm cursor-pointer leading-relaxed">
                      Aceito os <Link to="/termos" className="text-blue-600 hover:underline">Termos de Uso</Link> e a <Link to="/privacidade" className="text-blue-600 hover:underline">Política de Privacidade</Link>
                    </Label>
                  </div>

                  <Link to="/dashboard">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                      Criar Conta Gratuita
                    </Button>
                  </Link>

                  <p className="text-xs text-center text-slate-600">
                    Ao criar uma conta, você concorda em receber atualizações sobre segurança
                  </p>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Mobile Brand */}
        <div className="lg:hidden text-center text-white">
          <p className="text-sm text-blue-100">
            © 2026 Academia Antifraude Brasil
          </p>
        </div>
      </div>
    </div>
  );
}
