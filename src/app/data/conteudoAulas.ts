export interface ConteudoAula {
  titulo: string;
  resumo: string;
  conteudo: string;
  checkpoints: string[];
}

export const conteudoAulas: Record<string, ConteudoAula> = {
  // CURSO 1: Fundamentos de Segurança Digital
  "1-1": {
    titulo: "Boas-vindas e Apresentação",
    resumo: "Uma introdução ao curso de Fundamentos de Segurança Digital e ao que você aprenderá.",
    conteudo: `<h3>Boas-vindas ao Curso!</h3>
    <p>Olá! É um prazer ter você conosco na <strong>Academia Antifraude Brasil</strong>. Este curso foi desenhado especificamente para quem deseja entender as regras fundamentais de convivência e proteção no mundo digital, partindo do absoluto zero.</p>
    <p>Ao longo das próximas aulas, você aprenderá a reconhecer as artimanhas mais comuns de cibercriminosos, como proteger suas contas contra invasões e como navegar na internet com total tranquilidade.</p>
    <p><strong>Como aproveitar ao máximo:</strong></p>
    <ul>
      <li>Assista aos vídeos demonstrativos com atenção.</li>
      <li>Leia o material explicativo abaixo de cada aula.</li>
      <li>Ao final de cada módulo, resolva os quizzes práticos para fixar o conteúdo.</li>
    </ul>`,
    checkpoints: ["Entender a dinâmica da plataforma", "Conhecer a ementa do curso", "Saber onde baixar os materiais"]
  },
  "1-2": {
    titulo: "Por que a Segurança Digital é Importante",
    resumo: "Compreenda a escala e o impacto dos golpes digitais no cotidiano brasileiro.",
    conteudo: `<h3>A Nova Fronteira da Segurança</h3>
    <p>No Brasil, ocorrem milhares de tentativas de golpes digitais por hora. A internet trouxe facilidade para pagamentos, compras e comunicação, mas também abriu portas para que fraudadores atuem de qualquer lugar do mundo.</p>
    <p>Perder o controle de um e-mail ou ter o WhatsApp clonado não é apenas uma inconveniência: pode resultar em prejuízos financeiros severos, danos à reputação e vazamento de informações de familiares e amigos.</p>
    <blockquote>
      "A segurança digital não é um produto que se compra, mas sim um conjunto de hábitos diários que adotamos."
    </blockquote>
    <p>Entender que todos somos alvos potenciais é o primeiro passo para criar defesas sólidas.</p>`,
    checkpoints: ["Entender o cenário de cibercrime no Brasil", "Reconhecer que qualquer pessoa é um alvo em potencial", "Identificar a relação entre dados pessoais e segurança financeira"]
  },
  "1-3": {
    titulo: "Principais Ameaças Atuais",
    resumo: "Conheça os termos e os tipos de vírus e ataques mais comuns no seu dia a dia.",
    conteudo: `<h3>Conhecendo o Inimigo</h3>
    <p>Para nos protegermos, precisamos dar nome aos bois. As principais ameaças que circulam na internet incluem:</p>
    <ol>
      <li><strong>Phishing:</strong> Mensagens ou sites falsos que imitam empresas conhecidas para roubar suas senhas.</li>
      <li><strong>Malware (Vírus):</strong> Programas instalados sem o seu consentimento que roubam dados ou danificam o aparelho.</li>
      <li><strong>Ransomware:</strong> Vírus sequestradores que criptografam seus arquivos e exigem resgate em dinheiro.</li>
      <li><strong>Engenharia Social:</strong> A arte de enganar pessoas por telefone ou chat apelando para o medo ou ganância.</li>
    </ol>
    <p>A maioria absoluta desses ataques exige que você tome alguma ação, como clicar em um link ou baixar um arquivo suspeito. Se você aprender a pausar e analisar, a maioria dos ataques falhará.</p>`,
    checkpoints: ["Definir Phishing e Malware", "Diferenciar ataques técnicos de engenharia social", "Saber o que fazer ao notar comportamento suspeito no dispositivo"]
  },
  "1-4": {
    titulo: "Como Criar Senhas Fortes",
    resumo: "Aprenda a criar senhas invioláveis sem precisar decorá-las usando regras simples.",
    conteudo: `<h3>O Fim das Senhas Óbvias</h3>
    <p>Utilizar senhas como "123456", "data de nascimento" ou "nome do animal de estimação" é o equivalente a deixar a chave de casa na fechadura pelo lado de fora.</p>
    <p>Uma boa senha deve ser longa e complexa para computadores, mas fácil de ser lembrada por você. A melhor técnica atual é usar <strong>Frases-Senha (Passphrases)</strong>.</p>
    <p><strong>Exemplo de Frase-Senha forte:</strong></p>
    <p class="font-mono bg-slate-100 p-3 rounded text-center font-bold text-blue-600">Cavalo#Azul#Bateu#Porta#2026</p>
    <p>Esta frase combina palavras aleatórias com símbolos e números. É extremamente difícil para programas hackers adivinharem, mas desenha uma cena na sua mente fácil de memorizar.</p>`,
    checkpoints: ["Evitar repetição de senhas entre serviços", "Entender o conceito de Passphrase", "Abandonar o uso de dados pessoais nas credenciais"]
  },
  "1-5": {
    titulo: "Gerenciadores de Senha",
    resumo: "Saiba como funcionam os cofres digitais que guardam suas senhas em segurança.",
    conteudo: `<h3>Seu Cofre Pessoal de Credenciais</h3>
    <p>Com dezenas de contas na internet, é humanamente impossível lembrar senhas longas e únicas para cada uma delas. É aqui que entram os <strong>Gerenciadores de Senha</strong> (como Bitwarden, 1Password ou o próprio cofre do Google/Apple).</p>
    <p>Esses aplicativos guardam todas as suas senhas criptografadas. Você só precisa lembrar de uma única senha mestra (que deve ser extremamente forte).</p>
    <p><strong>Vantagens dos Gerenciadores:</strong></p>
    <ul>
      <li>Geram senhas aleatórias e complexas com um clique.</li>
      <li>Preenchem automaticamente os dados nos sites corretos (o que protege contra sites falsos de Phishing).</li>
      <li>Alertam se alguma senha sua foi exposta em vazamentos públicos de dados.</li>
    </ul>`,
    checkpoints: ["Entender a função de um cofre digital", "Saber configurar uma senha mestra segura", "Identificar os gerenciadores mais confiáveis do mercado"]
  },
  "1-6": {
    titulo: "Autenticação em Dois Fatores",
    resumo: "Adicione uma camada extra de proteção essencial em todas as suas contas digitais.",
    conteudo: `<h3>A Dupla Proteção Contra Invasões</h3>
    <p>A Autenticação de Dois Fatores (MFA ou 2FA) é a ferramenta de proteção mais eficiente existente hoje. Ela exige duas provas de identidade para liberar o acesso: <strong>algo que você sabe</strong> (sua senha) e <strong>algo que você tem</strong> (seu celular).</p>
    <p>Se um hacker descobrir sua senha, ele ainda assim não conseguirá acessar sua conta, pois não terá o código temporário gerado no seu celular.</p>
    <p><strong>Métodos de 2FA recomendados (do melhor para o pior):</strong></p>
    <ol>
      <li><strong>Aplicativos Autenticadores (Google Authenticator, Microsoft Authenticator):</strong> Geram códigos temporários a cada 30 segundos localmente no seu aparelho. Extremamente seguro.</li>
      <li><strong>SMS ou E-mail:</strong> O código é enviado por mensagem. É melhor do que nada, mas vulnerável a clonagem de chip (SIM Swap).</li>
    </ol>`,
    checkpoints: ["Ativar a verificação em duas etapas no e-mail principal", "Diferenciar aplicativos de autenticação de códigos SMS", "Salvar os códigos de backup em local seguro"]
  },
  "1-8": {
    titulo: "Identificando Sites Seguros",
    resumo: "Aprenda a ler a barra de endereços para não inserir dados em páginas piratas.",
    conteudo: `<h3>Análise Visual de Legitimidade</h3>
    <p>Criminosos são especialistas em clonar o visual de portais famosos (como e-commerces, bancos ou portais de governo). Porém, eles não conseguem clonar o endereço web (URL) exato do site original.</p>
    <p><strong>O que verificar na URL:</strong></p>
    <ul>
      <li><strong>O Domínio Principal:</strong> Olhe atentamente as letras. Um site falso pode usar <code>www.loja-promo-brasil.com</code> em vez de <code>www.lojaoficial.com.br</code>.</li>
      <li><strong>O Protocolo HTTPS:</strong> Deve haver um cadeado fechado antes do endereço, indicando tráfego criptografado.</li>
      <li><strong>Erros de Grafia Proposital:</strong> Golpistas usam truques visuais como trocar o 'l' (ele) pelo '1' (um) para enganar o olhar rápido (ex: <code>g00gle.com</code>).</li>
    </ul>`,
    checkpoints: ["Identificar a estrutura de um domínio web", "Diferenciar subdomínios de domínios principais", "Saber ler o certificado SSL no navegador"]
  },
  "1-9": {
    titulo: "Phishing: Como Identificar",
    resumo: "Conheça os gatilhos psicológicos e pistas que denunciam mensagens de Phishing.",
    conteudo: `<h3>Desvendando Mensagens Iscas</h3>
    <p>Phishing vem da palavra em inglês "fishing" (pescar). O golpista joga uma isca na internet e espera que alguém morda.</p>
    <p><strong>Sinais clássicos de uma mensagem de Phishing:</strong></p>
    <ol>
      <li><strong>Urgência Artificial:</strong> "Sua conta será bloqueada hoje", "Pague agora ou seu nome ficará sujo".</li>
      <li><strong>Prêmios Incomuns:</strong> "Você ganhou um cupom de R$ 500", "Parabéns! Você foi sorteado".</li>
      <li><strong>Erros Gramaticais:</strong> Erros de concordância e formatação estranha no texto.</li>
      <li><strong>Remetente estranho:</strong> E-mails vindos de endereços gratuitos (como Gmail ou Outlook) fingindo ser de grandes corporações.</li>
    </ol>`,
    checkpoints: ["Identificar gatilhos de urgência", "Verificar o cabeçalho completo do remetente", "Desconfiar de links encurtados em mensagens inesperadas"]
  },

  // CURSO 2: Proteção Financeira: Golpes Bancários
  "2-1": {
    titulo: "Como funcionam as transações modernas",
    resumo: "Entenda o fluxo por trás de pagamentos eletrônicos e liquidações bancárias.",
    conteudo: `<h3>Por trás do Dinheiro Digital</h3>
    <p>No passado, as transações bancárias levavam horas ou dias (como o DOC e a TED). Hoje, com o Pix e os cartões por aproximação, o dinheiro muda de mãos em frações de segundos de forma irreversível.</p>
    <p>Os bancos utilizam sistemas robustos de criptografia e análise de comportamento por inteligência artificial para detectar transações incomuns. No entanto, se você (o dono da conta) autorizar a transação digitando sua senha sob a influência de um engano, o banco processará o envio, e os golpistas sacarão os valores imediatamente.</p>`,
    checkpoints: ["Entender a irreversibilidade do Pix", "Conhecer as travas de segurança dos aplicativos de banco", "Identificar transações autorizadas vs não autorizadas"]
  },
  "2-3": {
    titulo: "Fraudes com Comprovantes de Pix e TED",
    resumo: "Aprenda a detectar comprovantes alterados por softwares de edição de imagem.",
    conteudo: `<h3>A Epidemia de Comprovantes Editados</h3>
    <p>Vendedores autônomos e comércios online sofrem constantemente com a fraude do comprovante falso. O golpista faz uma compra, edita uma imagem de comprovante em minutos no celular alterando o nome ou a data, e envia o print exigindo a entrega imediata.</p>
    <p><strong>Como se proteger contra comprovantes editados:</strong></p>
    <ul>
      <li><strong>NUNCA entregue o produto baseando-se apenas em fotos ou prints.</strong></li>
      <li>Abra o aplicativo da sua conta jurídica ou física e confirme no extrato se o saldo realmente aumentou.</li>
      <li>Verifique detalhes como fontes desalinhadas, sombras diferentes nos números e ausência de código de autenticação legível no print.</li>
    </ul>`,
    checkpoints: ["Sempre conciliar o extrato bancário em tempo real", "Identificar indícios de manipulação em imagens", "Estabelecer regras de liberação física de mercadorias"]
  },
  "2-4": {
    titulo: "O Golpe do Pix Agendado / Pix Errado",
    resumo: "Saiba como funciona a fraude de agendamentos fictícios e devoluções indevidas.",
    conteudo: `<h3>Golpe do Pix Agendado</h3>
    <p>Neste golpe, o criminoso faz um agendamento de Pix, edita o comprovante para parecer que foi uma transferência instantânea (ou envia o comprovante de agendamento que se assemelha muito ao definitivo) e depois cancela o agendamento antes do horário programado.</p>
    <h3>Golpe do Pix Recebido por Erro</h3>
    <p>O fraudador transfere um valor para sua conta (muitas vezes usando uma conta laranja ou dinheiro de outros golpes) e entra em contato desesperado dizendo que errou a chave Pix e precisa do dinheiro de volta. Ele pede que você devolva para uma chave Pix que pertence a outra conta. Ao fazer isso, o dinheiro legítimo seu é enviado e a transferência inicial pode ser contestada ou bloqueada, fazendo você perder o valor duas vezes.</p>`,
    checkpoints: ["Saber que Pix agendado não é garantia de pagamento", "Nunca devolver valores para chaves diferentes da original", "Acionar o Mecanismo Especial de Devolução (MED) se suspeitar de fraude"]
  },
  "2-6": {
    titulo: "Como criminosos mascaram números de telefone",
    resumo: "Entenda o conceito de spoofing telefônico e como golpistas simulam centrais oficiais.",
    conteudo: `<h3>Spoofing: A Clonagem de Identificador de Chamadas</h3>
    <p>Você olha para o visor do celular e vê o número exato da central de atendimento do seu banco (por exemplo, 4004-xxxx). Ao atender, uma gravação perfeitamente idêntica à do banco pede dados ou avisa sobre uma transação suspeita.</p>
    <p><strong>A verdade por trás da tecnologia:</strong></p>
    <p>Usando sistemas de telefonia via internet (VoIP), criminosos conseguem alterar o número que aparece na tela do seu telefone para qualquer um que eles desejarem. Isso é chamado de <strong>Spoofing</strong>.</p>
    <p><strong>Regra de Ouro:</strong> Bancos nunca pedem senhas, códigos de validação de transação ou que você transfira dinheiro para uma "conta de segurança" ou "conta de teste" durante ligações.</p>`,
    checkpoints: ["Entender a fragilidade do identificador de chamadas", "Saber que bancos nunca ligam pedindo senhas", "Desligar e ligar ativamente do próprio telefone se receber alertas suspeitos"]
  },

  // CURSO 3: Engenharia Social: Como se Proteger
  "3-1": {
    titulo: "O que é Engenharia Social?",
    resumo: "Uma introdução à manipulação psicológica que ignora sistemas de TI e foca em enganar humanos.",
    conteudo: `<h3>O Hackear de Pessoas</h3>
    <p>Enquanto a segurança digital tradicional foca em firewalls, senhas e antivírus, a <strong>Engenharia Social</strong> foca no elo mais fraco da corrente: o ser humano.</p>
    <p>Cibercriminosos utilizam táticas psicológicas avançadas para fazer com que as pessoas voluntariamente quebrem procedimentos de segurança, entreguem senhas ou façam transferências financeiras.</p>
    <p>É o famoso "conto do vigário" adaptado para a era digital. O engenheiro social raramente tenta invadir o sistema do banco usando códigos complexos; ele simplesmente convence o usuário a entregar o código voluntariamente.</p>`,
    checkpoints: ["Definir engenharia social", "Entender por que as pessoas caem em contos digitais", "Aprender a desenvolver ceticismo saudável na internet"]
  },
  "3-2": {
    titulo: "Gatilhos Mentais: Autoridade e Urgência",
    resumo: "Compreenda como o medo do bloqueio imediato e o respeito a cargos nos tornam vulneráveis.",
    conteudo: `<h3>Armas de Persuasão</h3>
    <p>Os golpistas exploram atalhos mentais que o cérebro humano usa para tomar decisões rápidas. Dois dos gatilhos mais perigosos são:</p>
    <ul>
      <li><strong>Urgência:</strong> Ao criar um cenário onde você deve agir imediatamente (ex: "Sua conta será bloqueada em 5 minutos"), os golpistas desativam a sua capacidade de raciocínio lógico e ativam o modo de pânico, forçando uma reação precipitada.</li>
      <li><strong>Autoridade:</strong> Criminosos se passam por delegados, gerentes de banco, auditores da receita federal ou diretores da empresa. Fomos ensinados a obedecer à autoridade, e os golpistas usam esse condicionamento social para nos fazer desobedecer regras básicas de segurança.</li>
    </ul>`,
    checkpoints: ["Reconhecer sentimentos de pânico induzido por ligações", "Saber validar a identidade de quem se diz autoridade", "Aprender a parar e respirar antes de tomar decisões sob pressão"]
  },

  // CURSO 4: Segurança em E-commerce
  "4-1": {
    titulo: "Verificando SSL e Domínio",
    resumo: "Aprenda a inspecionar links de lojas antes de digitar os dados de seu cartão de crédito.",
    conteudo: `<h3>Evitando Lojas Fantasmas</h3>
    <p>Lojas falsas com preços extremamente abaixo do mercado são criadas diariamente por golpistas para coletar dados bancários e nunca entregar o produto.</p>
    <p>Antes de fazer qualquer compra:</p>
    <ol>
      <li><strong>Olhe o domínio completo:</strong> Golpistas compram domínios parecidos com o oficial, por exemplo: <code>www.magazine-luiza-promocoes.com</code> em vez de <code>www.magazineluiza.com.br</code>.</li>
      <li><strong>Verifique o tempo de existência do domínio:</strong> Sites de golpes costumam ter poucos dias ou semanas de vida. Você pode verificar isso gratuitamente em sites como o <code>registro.br</code> (para domínios .br) ou <code>whois.com</code>.</li>
    </ol>`,
    checkpoints: ["Saber consultar registros de domínios", "Ignorar links de ofertas milagrosas recebidas em grupos", "Verificar se o site possui o cadeado verde HTTPS"]
  },

  // CURSO 5: Proteção de Dados Pessoais (LGPD)
  "5-1": {
    titulo: "O que são Dados Pessoais e Sensíveis?",
    resumo: "Conceituação legal e prática sobre a posse e a segurança das suas informações privadas.",
    conteudo: `<h3>Seus Dados, Suas Regras</h3>
    <p>A Lei Geral de Proteção de Dados (LGPD) garante a você o controle sobre quem coleta, armazena e utiliza suas informações corporais e digitais.</p>
    <p><strong>Diferenças essenciais:</strong></p>
    <ul>
      <li><strong>Dados Pessoais:</strong> CPF, RG, E-mail, Telefone, Endereço IP. Qualquer dado que possa te identificar direta ou indiretamente.</li>
      <li><strong>Dados Sensíveis:</strong> Origem racial, convicção religiosa, dados de saúde, biometria e opiniões políticas. Estes possuem regras de proteção ainda mais rígidas devido ao potencial de discriminação.</li>
    </ul>`,
    checkpoints: ["Conhecer a finalidade da LGPD", "Saber recusar o fornecimento abusivo de CPF em farmácias", "Identificar canais de reclamação contra vazamento de dados"]
  },

  // CURSO 6: Golpes em Investimentos
  "6-1": {
    titulo: "O esquema Ponzi vs. Marketing de Rede",
    resumo: "Aprenda a matemática básica que prova a insustentabilidade das pirâmides financeiras.",
    conteudo: `<h3>A Ilusão do Enriquecimento Rápido</h3>
    <p>O <strong>Esquema Ponzi</strong> (conhecido popularmente como Pirâmide Financeira) é uma fraude antiga que se renova no mundo digital por meio de falsas corretoras de criptomoedas, jogos NFT milagrosos e promessas de robôs de investimento automático.</p>
    <p><strong>A regra matemática de ouro:</strong></p>
    <p>Nas pirâmides, não há geração real de receita por meio de vendas de produtos ou investimentos reais. Os retornos prometidos aos investidores antigos são pagos utilizando o dinheiro aportado pelos novos investidores que entram na base.</p>
    <p>Eventualmente, a entrada de novos membros desacelera, a base quebra, os criadores do esquema bloqueiam saques e desaparecem com todo o dinheiro acumulado.</p>`,
    checkpoints: ["Identificar promessas de lucros fixos garantidos acima de taxas oficiais", "Saber que rentabilidade passada não garante rentabilidade futura", "Desconfiar de comissões por indicação de novos membros"]
  }
};
