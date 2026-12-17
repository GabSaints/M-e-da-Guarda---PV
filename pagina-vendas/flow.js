(() => {
  'use strict';
  const situations = {
  "normal": {
    "label": "Ele só diz “está tudo bem” e não conta mais nada.",
    "detail": "Você pergunta, recebe uma resposta curta e não consegue saber como ele realmente está.",
    "tag": "A barreira invisível",
    "scene": "“Está tudo bem. Foi normal. Não tenho nada para contar.”",
    "heading": "Cuidado: encerrar o assunto pode deixar a distância intacta.",
    "lead": "Vocês dividem a mesma casa, mas você sente que já não participa do que acontece por dentro. Na tentativa de se aproximar, é fácil oscilar entre cobrar e desistir.",
    "responses": {
      "resolver": "“Se está tudo bem, então não vou mais perguntar.”",
      "entender": "“Por que você não me conta nada? Você não confia em mim?”",
      "minimizar": "“Isso é coisa da idade. Depois passa.”",
      "adiar": "“Quando quiser falar, você me procura. Não vou insistir mais.”"
    },
    "intentions": {
      "resolver": "Você tenta respeitar o espaço dele, mesmo sentindo a distância.",
      "entender": "Você quer recuperar uma proximidade que está fazendo falta.",
      "minimizar": "Você tenta se tranquilizar para não pressionar seu filho.",
      "adiar": "Você quer respeitar o espaço dele e evitar outra tentativa frustrada."
    },
    "adjustments": {
      "resolver": "Ao ouvir “não vou mais perguntar”, ele pode entender que o assunto foi encerrado. Respeitar o silêncio é diferente de retirar a sua disponibilidade. Deixe claro que você continua por perto.",
      "entender": "A cobrança pode fazer a conversa começar pela obrigação de se explicar. Você quer proximidade; ele pode ouvir uma acusação. Nomeie o que percebeu sem exigir uma confidência como prova de confiança.",
      "minimizar": "Atribuir tudo à idade pode encerrar a sua atenção antes de entender o contexto. Aceite a pausa e mantenha um convite concreto para conversar.",
      "adiar": "Dar espaço pode ser cuidadoso; retirar toda iniciativa pode deixar a aproximação apenas por conta dele. Ofereça companhia e retome o convite sem cobrança."
    },
    "prompts": {
      "pequenos": "“Percebi você quietinho. Posso ficar aqui com você? Se algo estiver difícil, quero te escutar.”",
      "escolares": "“Tenho sentido falta das nossas conversas. Não quero te pressionar. Podemos ficar um pouco juntos e você me conta o que conseguir.”",
      "maiores": "“Tenho sentido uma distância entre nós e quero cuidar disso. Posso ter respondido de um jeito que dificultou algumas conversas. Quero te ouvir, sem exigir que conte tudo agora.”"
    },
    "why": "A reformulação reconhece a distância sem transformar a criança em responsável por resolver os sentimentos do adulto. Você oferece uma aproximação concreta, em vez de exigir abertura imediata.",
    "today": "Escolha um momento sem telas e sem pressa. Convide para uma atividade simples a dois. Se ele falar, deixe terminar antes de corrigir, comparar ou trazer uma experiência sua.",
    "continuation": "“Tudo bem. Não precisa organizar tudo agora. Vou continuar por perto e podemos retomar depois.” Cumpra esse convite com presença; não repita a pergunta como uma cobrança.",
    "bridge": "Uma frase abre uma possibilidade. A barreira também aparece no que você faz depois: quando discorda, quando ele evita o assunto e quando conta algo que você preferia não ouvir.",
    "offerTitle": "Quando ele se fechar, tenha um caminho para se aproximar.",
    "cta": "Quero saber como me aproximar do meu filho",
    "benefit": "Prepare a abertura, a escuta e a retomada das conversas que hoje parecem terminar antes de começar.",
    "care": "Silêncio e necessidade de privacidade não confirmam um problema. Mudanças persistentes acompanhadas de sofrimento merecem atenção e podem precisar de orientação profissional."
  },
  "telefone": {
    "label": "Ele não sai do telefone e eu não sei o que acontece.",
    "detail": "A tela ocupa o tempo de vocês. Você não sabe como se aproximar sem começar uma briga.",
    "tag": "Telas e distância",
    "scene": "“Não é nada. Só estou no celular. Você não precisa saber de tudo.”",
    "heading": "Alerta: disputar o telefone pode deixar a conversa de fora.",
    "lead": "Você quer saber com quem ele fala, o que está consumindo e como está se sentindo. Só que cada tentativa parece virar uma discussão sobre o aparelho.",
    "responses": {
      "resolver": "“Me dá esse celular agora. Eu vou olhar tudo.”",
      "entender": "“Se não está escondendo nada, por que não me mostra?”",
      "minimizar": "“É só uma fase. Todo mundo vive no celular hoje.”",
      "adiar": "“Fica aí no seu mundo, então. Não vou mais perguntar.”"
    },
    "intentions": {
      "resolver": "Você quer proteger e recuperar o controle de uma situação que não conhece.",
      "entender": "Você quer esclarecer o que está acontecendo e afastar uma preocupação.",
      "minimizar": "Você tenta evitar uma briga por um hábito que parece comum.",
      "adiar": "Você está cansado de tentar se aproximar e receber uma recusa."
    },
    "adjustments": {
      "resolver": "Uma disputa pelo aparelho pode ocupar todo o espaço da conversa. Fora de uma situação de risco que exija ação imediata, explique sua preocupação e combine limites e acompanhamento adequados à idade.",
      "entender": "Pedir uma prova de que não esconde nada pode transformar a conversa em defesa. Comece pelo que observou e por uma pergunta sobre a experiência dele, sem presumir culpa.",
      "minimizar": "Ser comum não diz como esse uso está afetando seu filho. Observe sono, rotina e convivência e proponha combinados concretos, sem tratar a tela como explicação para tudo.",
      "adiar": "A frase pode comunicar desistência quando sua intenção é ser ouvido. Mantenha a aproximação e proponha um tempo juntos, com limites claros para as telas."
    },
    "prompts": {
      "pequenos": "“Quero saber o que você gosta de ver. Vamos olhar juntos um pouco? Depois guardamos o celular para fazer outra coisa.”",
      "escolares": "“Percebi que temos conversado menos quando o celular está por perto. Quero conhecer o que você gosta de fazer nele e combinar um tempo sem telas para ficarmos juntos.”",
      "maiores": "“Não quero começar te acusando. Tenho sentido falta do nosso tempo juntos e quero entender como está sua vida online. Vamos conversar sobre privacidade, segurança e os limites que precisamos combinar?”"
    },
    "why": "Você abre espaço para conhecer a experiência online e trata dos limites de forma explícita. A idade e os riscos concretos orientam o nível de acompanhamento.",
    "today": "Proponha um momento curto de convivência sem telas para todos, inclusive você. Pergunte sobre uma atividade online de que ele gosta e explique os combinados de uso e segurança.",
    "continuation": "“Podemos conversar depois, mas esse assunto merece nosso tempo. Vamos combinar um momento?” Se houver ameaça ou risco concreto online, priorize proteção e ajuda adequada.",
    "bridge": "O desafio continua quando chega a hora de guardar o celular, falar sobre uma amizade online ou ouvir algo que preocupa. Tenha referências para essas conversas também.",
    "offerTitle": "Mais presença nas conversas, dentro e fora das telas.",
    "cta": "Quero ter esse apoio no meu celular",
    "benefit": "Consulte o app para preparar suas palavras e adaptar a conversa à idade e ao contexto do seu filho.",
    "care": "Uso do telefone, sozinho, não comprova sofrimento ou segredo. Em ameaça, aliciamento ou violência, priorize proteção e apoio adequado."
  },
  "ignorado": {
    "label": "Ele se sente rejeitado, até entre pessoas próximas.",
    "detail": "Pode acontecer com amigos, parentes ou colegas. Ele começa a achar que não importa.",
    "tag": "Rejeição e convivência",
    "scene": "“Ninguém liga quando eu falo. Parece que tanto faz eu estar lá.”",
    "heading": "Cuidado: uma solução rápida pode deixar a dor sem resposta.",
    "lead": "Quando seu filho diz que não importa para ninguém, o impulso é provar que está errado ou dizer com quem deve conviver. Antes disso, ele precisa conseguir contar o que viveu.",
    "responses": {
      "resolver": "“Esquece essas pessoas. Procura outras companhias.”",
      "entender": "“Mas você também tentou participar? O que fez?”",
      "minimizar": "“Você precisa aprender a não ligar para essas coisas.”",
      "adiar": "“Depois a gente vê isso. Agora não dá.”"
    },
    "intentions": {
      "resolver": "Você quer oferecer uma saída e poupar seu filho de continuar sofrendo.",
      "entender": "Você quer descobrir o que aconteceu para saber como ajudar.",
      "minimizar": "Você quer ajudá-lo a enfrentar a rejeição.",
      "adiar": "Você precisa conciliar a conversa com outras demandas."
    },
    "adjustments": {
      "resolver": "Dizer para esquecer pode encerrar justamente o relato que você precisa compreender. Antes de escolher uma solução, reconheça o peso de se sentir deixado de lado.",
      "entender": "Começar pelo que ele fez pode soar como uma busca pela culpa dele. Primeiro escute a cena; depois procure contexto, com uma pergunta por vez.",
      "minimizar": "Pedir que não ligue pode soar como uma exigência de esconder o que sente. Entenda o episódio antes de orientar como reagir.",
      "adiar": "Adiar sem combinar uma retomada pode deixar o relato sem acolhimento. Reconheça o que ouviu e proponha um momento concreto para continuar."
    },
    "prompts": {
      "pequenos": "“Você queria ficar junto e se sentiu de fora? Quero escutar o que aconteceu.”",
      "escolares": "“Deve ter sido difícil sentir que não te escutavam. Me conta uma dessas vezes, do começo.”",
      "maiores": "“Quero levar isso a sério, sem decidir por você antes de entender. O que aconteceu e que apoio você gostaria de ter agora?”"
    },
    "why": "A conversa começa pelo que ele viveu, antes de indicar uma solução ou exigir que mude seu jeito.",
    "today": "Pergunte onde aconteceu e se tem se repetido. Combine um próximo passo com a criança e envolva os adultos responsáveis pelo ambiente quando for necessário.",
    "continuation": "“Você não precisa descobrir a solução sozinho. Podemos entender isso juntos, um passo de cada vez.” Se a situação envolver parentes ou amigos da família, não exponha o relato em uma conversa coletiva.",
    "bridge": "E se a rejeição vier de alguém da própria família? Ou ele pedir que você não fale com ninguém? A próxima decisão pede mais do que um conselho para procurar novos amigos.",
    "offerTitle": "Tenha um caminho para acolher e acompanhar.",
    "cta": "Quero orientar meu filho com mais cuidado",
    "benefit": "Preparar perguntas e formas de apoio antes de dar um conselho que ainda não considera o que aconteceu.",
    "care": "Rejeição repetida, humilhação e ameaças precisam de acompanhamento. Envolva os responsáveis pelo ambiente e procure apoio profissional quando houver sofrimento importante."
  },
  "medo": {
    "label": "Ele tem medo da sua reação e esconde um erro.",
    "detail": "Você quer orientar, mas percebe que ele teme contar a verdade.",
    "tag": "Medo de decepcionar",
    "scene": "“Eu fiz uma coisa errada… mas você vai ficar muito bravo se eu contar.”",
    "heading": "Alerta: a sua reação pode mudar o rumo dessa conversa.",
    "lead": "Você precisa conhecer o que aconteceu e manter os limites. Mas, se a primeira resposta for uma ameaça, pode ficar ainda mais difícil ouvir o restante.",
    "responses": {
      "resolver": "“Pode falar. Se fez coisa errada, vai ter consequência.”",
      "entender": "“O que você aprontou agora? Fala logo.”",
      "minimizar": "“Deve ser bobagem. Você está fazendo drama.”",
      "adiar": "“Não quero ouvir problema agora. Depois você conta.”"
    },
    "intentions": {
      "resolver": "Você quer deixar claro que responsabilidade e limites continuam existindo.",
      "entender": "Você está preocupado e quer saber logo a gravidade do que aconteceu.",
      "minimizar": "Você tenta diminuir o medo para que ele consiga contar.",
      "adiar": "Você percebe que não está pronto para lidar com outro problema."
    },
    "adjustments": {
      "resolver": "Trazer a consequência antes do relato pode confirmar o medo que ele acabou de expressar. Primeiro entenda os fatos e a segurança; depois trate de responsabilidade e reparação.",
      "entender": "“O que você aprontou agora?” e a pressa podem colocar seu filho na defensiva antes de contar. Evite antecipar uma culpa maior do que aquilo que você ainda conhece.",
      "minimizar": "Chamar o medo de drama pode aumentar a vergonha de falar. Convide para o relato sem diminuir o que ele está tentando comunicar.",
      "adiar": "Uma pausa pode ser necessária; uma recusa sem retomada deixa a dúvida no ar. Verifique primeiro se há risco e combine quando vai escutar."
    },
    "prompts": {
      "pequenos": "“Pode me contar o que aconteceu. Vou ouvir primeiro. Depois vamos ver o que precisa ser cuidado e consertado.”",
      "escolares": "“Obrigado por me contar, mesmo com medo. Vou ouvir até o fim. Depois vamos pensar na sua responsabilidade e em como reparar o que aconteceu.”",
      "maiores": "“Prefiro conhecer a verdade a deixar você lidar com isso sozinho. Vou ouvir antes de reagir. Depois conversamos sobre segurança, limites e o que precisa ser reparado.”"
    },
    "why": "Você reduz a pressa de julgar sem dar um passe livre para o erro. A conversa ganha uma ordem: ouvir, entender a segurança e só então orientar sobre responsabilidade.",
    "today": "Deixe que ele termine o relato. Verifique se alguém está em risco. Depois, explique o limite e combine uma reparação possível, sem humilhar ou expor a criança.",
    "continuation": "“Podemos ir por partes. Comece pelo que aconteceu primeiro.” Se você estiver muito alterado, diga que precisa de uma pausa para conversar com calma e combine quando vai retomar.",
    "bridge": "Ouvir um erro é só o começo. Depois vêm a responsabilidade, os limites e a chance de reparar sem transformar a conversa em uma ameaça.",
    "offerTitle": "Oriente com firmeza sem perder o espaço da conversa.",
    "cta": "Quero orientar sem fechar a conversa",
    "benefit": "Tenha referências para escutar relatos difíceis, organizar sua resposta e combinar limites com cuidado.",
    "care": "Se o relato envolver violência, abuso ou risco à segurança, priorize proteção e ajuda adequada. A criança não deve ser responsabilizada pela violência que sofreu."
  },
  "vergonha": {
    "label": "Uma comparação ou humilhação abalou seu filho.",
    "detail": "Foi na família, entre amigos ou na escola. Ele diz que não é bom o bastante.",
    "tag": "Vergonha e exposição",
    "scene": "“Você também acha que eu só faço tudo errado?”",
    "heading": "Alerta: tentar aliviar rápido pode soar como mais uma rejeição.",
    "lead": "Uma brincadeira, comparação ou bronca diante dos outros pode pesar mais do que você imaginava. Sua resposta precisa reconhecer isso antes de tentar encerrar o desconforto.",
    "responses": {
      "resolver": "“Você está levando isso muito a sério. Foi só uma brincadeira.”",
      "entender": "“Mas o que você fez para falarem isso?”",
      "minimizar": "“Eu já passei por coisa pior e superei.”",
      "adiar": "“Esquece isso. Vamos fazer alguma coisa para distrair.”"
    },
    "intentions": {
      "resolver": "Você quer diminuir a dor e mostrar que aquela situação não define seu filho.",
      "entender": "Você quer compreender a cena para encontrar uma forma de ajudar.",
      "minimizar": "Você quer mostrar que é possível seguir em frente.",
      "adiar": "Você quer aliviar o constrangimento rapidamente."
    },
    "adjustments": {
      "resolver": "“Foi só uma brincadeira” pode fazer ele precisar defender a própria dor, em vez de contar o que houve. Reconheça o impacto antes de explicar a intenção de quem falou.",
      "entender": "Essa pergunta pode soar como se ele precisasse justificar por que foi humilhado. Escute a cena sem partir da hipótese de que ele provocou a exposição.",
      "minimizar": "Comparar dores pode fazer ele precisar provar que também sofreu. Primeiro escute o que aconteceu com ele, sem medir com a sua história.",
      "adiar": "Uma distração pode ajudar depois, mas oferecê-la para encerrar o relato pode parecer que você não quer ouvir. Reconheça a dor antes de mudar de assunto."
    },
    "prompts": {
      "pequenos": "“Você ficou triste com o que ouviu? Eu quero te escutar. Você não precisa fazer tudo certo para ser amado.”",
      "escolares": "“Uma fala sobre algo que aconteceu não define quem você é. Quero entender o que te machucou e pensar com você no que fazer.”",
      "maiores": "“Não quero diminuir o que você sentiu nem justificar alguém antes de te ouvir. Se eu participei disso, também preciso reconhecer minha parte.”"
    },
    "why": "A pergunta reconhece a experiência sem exigir que ele prove que tinha motivo para ficar abalado.",
    "today": "Pergunte o que foi dito e de que apoio ele precisa. Se você participou da exposição, reconheça sua parte e peça desculpas de forma específica, sem exigir perdão imediato.",
    "continuation": "“Obrigado por me dizer que isso te machucou. Não precisa explicar tudo agora.” Evite compartilhar a história com familiares como forma de convencer a criança de que não foi nada.",
    "bridge": "E quando a frase que machucou saiu de você? Reconhecer, reparar e retomar a conversa pede palavras diferentes de simplesmente dizer para esquecer.",
    "offerTitle": "Encontre palavras para acolher sem minimizar.",
    "cta": "Quero preparar uma resposta mais cuidadosa",
    "benefit": "Consultar sugestões para responder, retomar o assunto e pensar no apoio, respeitando o momento e o jeito do seu filho.",
    "care": "Humilhações repetidas e sofrimento que interfere na rotina merecem acompanhamento e podem exigir apoio profissional."
  },
  "mudancas": {
    "label": "Uma mudança na família fez ele se sentir deixado para trás.",
    "detail": "Separação, mudança de casa ou ausência de alguém importante.",
    "tag": "Mudanças e medo de perder o vínculo",
    "scene": "“Se ele foi embora, é porque não gosta mais de mim?”",
    "heading": "Alerta: uma promessa impossível pode aumentar a confusão.",
    "lead": "Você também pode estar atravessando um momento difícil. A vontade de acabar com a dor dele pode levar a promessas que você não tem como cumprir.",
    "responses": {
      "resolver": "“Não pensa nisso. Logo tudo vai voltar a ser como antes.”",
      "entender": "“Por que você acha isso? Você sabe que não é assim.”",
      "minimizar": "“Você tem que ser forte e ajudar a gente agora.”",
      "adiar": "“Quando você crescer, vai entender. Agora não pense nisso.”"
    },
    "intentions": {
      "resolver": "Você quer devolver segurança num momento em que muita coisa parece incerta.",
      "entender": "Você quer afastar a ideia dolorosa de que ele deixou de ser amado.",
      "minimizar": "Você deseja que a família encontre forças para atravessar a mudança.",
      "adiar": "Você quer protegê-lo de um assunto difícil dos adultos."
    },
    "adjustments": {
      "resolver": "Garantir que tudo voltará ao que era pode criar uma expectativa que você não controla. Ofereça segurança com fatos e cuidados que você consegue sustentar hoje.",
      "entender": "Corrigir o sentimento antes de ouvi-lo pode fazer parecer que essa pergunta não deveria existir. Entenda o medo e dê uma explicação simples, compatível com os fatos.",
      "minimizar": "Pedir que seja forte pelos adultos pode dar à criança uma responsabilidade que não é dela. Diga como ela será cuidada e permita perguntas e sentimentos.",
      "adiar": "Uma explicação detalhada não é necessária; encerrar toda pergunta pode deixar a criança completar as lacunas sozinha. Explique o que muda no seu dia, com palavras adequadas."
    },
    "prompts": {
      "pequenos": "“Essa mudança não aconteceu por sua culpa. Eu vou cuidar de você. Vamos conversar sobre quem vai estar com você hoje.”",
      "escolares": "“As decisões dos adultos não são sua culpa nem sua responsabilidade. Vou te explicar o que muda na sua rotina e te ouvir sobre o que está difícil.”",
      "maiores": "“Você não precisa tomar partido nem resolver isso por nós. Quero explicar com honestidade o que já sabemos e ouvir quais mudanças estão pesando para você.”"
    },
    "why": "Uma resposta cuidadosa distingue os conflitos dos adultos das responsabilidades da criança e troca uma promessa vaga por informações concretas sobre seus cuidados.",
    "today": "Explique o que já está definido na rotina. Seja honesto sobre o que ainda não sabe. Preserve a criança de acusações entre adultos e mantenha os cuidados que você combinou.",
    "continuation": "“Podemos voltar a essa pergunta sempre que precisar. Se eu ainda não souber uma resposta, vou te dizer.” Repetir a pergunta pode ser uma forma de tentar compreender a mudança.",
    "bridge": "A dúvida pode voltar na hora de dormir, numa visita ou depois de uma despedida. Ter uma referência ajuda você a retomar sem improvisar promessas para encerrar a dor.",
    "offerTitle": "Ofereça presença quando a família estiver mudando.",
    "cta": "Quero preparar essas conversas difíceis",
    "benefit": "Consulte formas de responder a dúvidas sobre vínculos e mudanças, adaptando as palavras à realidade da sua família.",
    "care": "Cada contexto familiar exige cuidado. Conflitos intensos, violência e sofrimento persistente precisam de apoio adequado; o guia não substitui essa ajuda."
  },
  "conflito": {
    "label": "Toda tentativa de conversar vira uma discussão.",
    "detail": "Ele diz que você não entende. Você teme perder a autoridade se ceder.",
    "tag": "Conflito, limites e vínculo",
    "scene": "“Você nunca me entende! Não adianta conversar com você.”",
    "heading": "Alerta: disputar a última palavra pode interromper a escuta.",
    "lead": "Você quer respeito, mas também quer que ele continue procurando você. O desafio é sustentar o limite sem transformar a discordância em uma disputa por quem vence.",
    "responses": {
      "resolver": "“Enquanto morar aqui, vai fazer do meu jeito.”",
      "entender": "“Eu não te entendo? Depois de tudo o que faço por você?”",
      "minimizar": "“Você está exagerando. Não tem motivo para ficar assim.”",
      "adiar": "“Não vou mais conversar. O assunto está encerrado.”"
    },
    "intentions": {
      "resolver": "Você quer sustentar um limite e não deixar que a discussão vire desrespeito.",
      "entender": "Você se sente injustiçado e quer que seu esforço seja reconhecido.",
      "minimizar": "Você quer baixar a intensidade da discussão.",
      "adiar": "Você quer interromper uma discussão que saiu do controle."
    },
    "adjustments": {
      "resolver": "Encerrar a discussão pela autoridade pode manter a regra, mas deixar o conflito sem compreensão. Diga qual é o limite e permita que ele explique a discordância sem atacá-lo.",
      "entender": "Trazer tudo o que você faz pode deslocar a conversa para uma dívida de gratidão. Volte ao assunto concreto: o que ele tentou dizer e qual limite precisa ser mantido.",
      "minimizar": "Negar o sentimento pode prolongar a disputa. Reconheça que ele está frustrado e mantenha o limite sobre ofensas e comportamentos.",
      "adiar": "Parar pode ser necessário. Sem uma retomada combinada, porém, o conflito continua sem conversa. Faça uma pausa com um próximo momento definido."
    },
    "prompts": {
      "pequenos": "“Eu quero te ouvir. Não pode bater nem machucar. Vamos parar um pouco e depois você me conta o que queria.”",
      "escolares": "“Você pode ficar bravo e discordar. Não podemos nos ofender. Quero ouvir o que você acha que eu não entendi; depois vou explicar o limite.”",
      "maiores": "“Não quero transformar isso numa disputa. Quero ouvir sua razão e explicar a minha. Se estivermos muito alterados, vamos fazer uma pausa e combinar a hora de retomar.”"
    },
    "why": "Você separa sentimento, comportamento e limite. Dá espaço para discordar, sem abrir mão de proteger e orientar.",
    "today": "Retome um assunto por vez, num momento mais calmo. Explique a regra e o motivo. Se você elevou o tom ou ofendeu, reconheça isso sem condicionar o pedido de desculpas ao comportamento dele.",
    "continuation": "“Vamos fazer uma pausa, mas não vou abandonar a conversa. Retomamos depois de nos acalmarmos.” Combine um momento possível e cumpra a retomada.",
    "bridge": "A conversa continua quando o limite permanece e ele ainda está frustrado. É aí que uma referência pode ajudar você a acolher sem ceder no que precisa proteger.",
    "offerTitle": "Sustente os limites e cuide da proximidade.",
    "cta": "Quero conversar com mais firmeza e cuidado",
    "benefit": "Prepare respostas para discordâncias, pausas e retomadas, preservando espaço para ouvir e para orientar.",
    "care": "Agressões, ameaças e conflitos que colocam alguém em risco exigem proteção e apoio adequado. A experiência não avalia nem trata esses riscos."
  }
};
  const ages={pequenos:'4 a 6 anos',escolares:'7 a 10 anos',maiores:'11 anos ou mais'};
  const ageNotes={pequenos:'Use frases curtas e concretas. Ele pode preferir mostrar ou desenhar.',escolares:'Dê espaço para contar uma cena por vez, no próprio ritmo.',maiores:'Respeite a privacidade e pergunte que tipo de apoio ele quer.'};
  const order=['situacao','idade','resposta','orientacao','oferta'];
  const state={step:'inicio',situation:null,age:null,response:null,depth:0};
  const main=document.getElementById('experiencia');
  const journey=document.getElementById('journey');
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button=(label,target,secondary=false)=>'<button type="button" class="button '+(secondary?'secondary':'primary')+'" data-go="'+target+'">'+label+'</button>';
  const pick=(name,value,label,detail='',selected=false)=>'<label class="choice"><input type="radio" name="'+name+'" value="'+value+'" '+(selected?'checked':'')+' required><span><strong>'+escape(label)+'</strong>'+(detail?'<small>'+escape(detail)+'</small>':'')+'</span></label>';
  const context=()=>situations[state.situation]||null;
  const scene=entry=>'<div class="scene"><span>UMA CENA ILUSTRATIVA</span><p>'+escape(entry.scene)+'</p></div>';
  const intro=()=>'<section class="intro"><div><span class="eyebrow">UMA CONVERSA DE CADA VEZ</span><h1>Você está perto.<br><em>Mas consegue chegar até ele?</em></h1><p class="lead">Você percebe o silêncio, mede as palavras e tenta se aproximar. Mesmo assim, a conversa trava. É difícil sentir uma barreira entre vocês e não saber por onde começar.</p><p class="description">Quando ele esconde um erro, se sente rejeitado ou enfrenta uma mudança na família, só querer ajudar pode não trazer as palavras. Escolha uma cena, reconheça o ponto de atenção da sua resposta e experimente um caminho mais cuidadoso para continuar.</p><div class="actions">'+button('Quero saber como chegar até meu filho','situacao')+'</div><p class="price-disclosure">Experimente gratuitamente. Sem cadastro.</p><p class="small">Não pedimos nome nem informações pessoais da criança.</p></div><figure class="intro-art"><img src="/assets/hero-mae-filho.jpg" alt="Mãe escuta o filho no caminho para casa depois da escola"><div class="art-message"><span>O APOIO COMEÇA NA CONVERSA</span><p>Quando a conversa trava, tenha um caminho para continuar.</p></div><figcaption>Imagem ilustrativa.</figcaption></figure></section>';
  const question=(step,title,description,legend,options,note)=>'<section class="question"><span class="eyebrow">'+(step==='situacao'?'COMECE PELO QUE VOCÊ RECONHECE':step==='idade'?'A MESMA INTENÇÃO, OUTRAS PALAVRAS':'ANTES DE RESPONDER NO AUTOMÁTICO')+'</span><h1 tabindex="-1">'+title+'</h1><p class="context">'+description+'</p>'+(step==='resposta'?scene(context()):'')+'<form id="step-form" data-step="'+step+'"><fieldset class="choices"><legend>'+legend+'</legend>'+options+'</fieldset><div class="actions"><button class="button primary" type="submit" '+((step==='situacao'?state.situation:step==='idade'?state.age:state.response)?'':'disabled')+'>'+(step==='resposta'?'Ver como essa conversa pode continuar':'Continuar')+'</button></div></form><p class="note">'+note+'</p></section>';
  const checkoutHref=()=>{
    const config=window.MAE_DA_GUARDA_CONFIG||{};
    try {
      const url=new URL(config.checkoutUrl);
      if(!config.salesEnabled||!config.productReady||url.protocol!=='https:'||url.hostname!=='pay.cakto.com.br')return '';
      const params=new URLSearchParams(location.search);
      const keys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','sck','src','fbclid','gclid','ttclid'];
      const ownUtm=Array.from(url.searchParams.keys()).some(key=>key.startsWith('utm_'));
      keys.forEach(key=>{const value=params.get(key);if(value&&!(ownUtm&&key.startsWith('utm_'))&&!url.searchParams.has(key))url.searchParams.set(key,value);});
      return window.caktoTracker?.decorate?window.caktoTracker.decorate(url.href):url.href;
    }catch{return '';}
  };
  const purchaseLink = () => {
    const href = checkoutHref();
    return href
      ? '<a class="button primary" data-buy href="' + escape(href) + '" rel="noopener noreferrer" aria-describedby="guia-na-biblioteca">Quero liberar meu Guia</a>'
      : '<p>Não foi possível abrir o checkout. Atualize a página e tente novamente.</p>';
  };

  const offer = () => `
    <section class="offer app-offer">
      <span class="eyebrow">GUIA MÃE DA GUARDA · ACESSO VITALÍCIO</span>
      <h1 tabindex="-1">Saiba o que dizer.<br><em>E como orientar seu filho.</em></h1>
      <p class="offer-intro">Um guia para consultar no celular quando a conversa travar ou você não souber como ajudar.</p>
      <p class="offer-access">A compra libera o Guia na sua biblioteca da <strong>Comunidade Mãe da Guarda</strong>. Sua conta na comunidade é gratuita e você pode participar sempre que quiser.</p>
      <div class="app-showcase"><figure class="lifestyle"><img src="/assets/mae-consulta-app.jpg" alt="Cena ilustrativa de uma mãe sorrindo ao consultar o celular"><figcaption>Imagem ilustrativa.</figcaption></figure><figure class="phone-frame"><div class="phone-speaker" aria-hidden="true"></div><img src="/assets/app-real-celular.jpg" alt="Tela real do app Mãe da Guarda com guia por idade e situação"><figcaption>Tela do Guia</figcaption></figure><span class="floating-note"><img class="note-logo" src="/assets/logo-mae-da-guarda.png" alt="" width="24" height="24"> Seu apoio, sempre à mão.</span></div>
      <div class="lifetime-strip"><strong>Guia com acesso vitalício</strong><span>Pagamento único. Sem mensalidade.</span></div>

      <section class="offer-benefits" aria-labelledby="offer-benefits-title">
        <h2 id="offer-benefits-title">O que você encontra na sua conta</h2>
        <ul class="offer-benefit-pair">
          <li><strong>O Guia na sua biblioteca</strong><p>Consulte o material da sua compra sempre que precisar preparar uma conversa ou orientar seu filho.</p></li>
          <li><strong>A comunidade no dia a dia</strong><p>Use sua conta gratuita para trocar experiências e guardar ideias de outras mães.</p></li>
        </ul>
        <ul class="app-features"><li><span aria-hidden="true">◇</span><div><strong>Guia por situação e idade</strong><small>Escolha o contexto. Adapte as palavras.</small></div></li><li><span aria-hidden="true">◷</span><div><strong>Trilha de sete dias</strong><small>Pequenas ações, no ritmo de vocês.</small></div></li><li><span aria-hidden="true">✓</span><div><strong>Seu progresso para retomar</strong><small>Baixe a trilha e reabra o arquivo quando quiser.</small></div></li><li><span aria-hidden="true">“</span><div><strong>Frases e ferramentas de conversa</strong><small>Referências práticas para consultar no dia a dia.</small></div></li><li><span aria-hidden="true">↻</span><div><strong>Atualizações incluídas</strong><small>Novos conteúdos sobre os desafios da infância atual.</small></div></li><li><span aria-hidden="true">⌁</span><div><strong>No celular, sem complicar</strong><small>Acesse pelo navegador e consulte quando precisar.</small></div></li></ul>
      </section>

      <section class="community-section" aria-labelledby="community-title">
        <div class="community-intro">
          <div>
            <h2 id="community-title">Seu espaço <em>entre mães.</em></h2>
            <p>Encontre outras mães que, assim como você, querem cuidar dos seus maiores tesouros e fortalecer o vínculo com os filhos.</p>
            <p class="community-access">Você pode criar uma conta gratuita mesmo sem comprar o Guia.</p>
          </div>
          <figure class="community-photo">
            <img src="/assets/maes-conversando.jpg" alt="Duas mães conversando em um sofá iluminado pela luz do dia" width="1672" height="941" loading="lazy" decoding="async">
            <figcaption>Imagem ilustrativa.</figcaption>
          </figure>
        </div>
        <ul class="community-topics">
          <li><h3>Converse com quem vive desafios parecidos</h3><p>Troque experiências sobre a rotina, os limites em casa e as mudanças de cada fase dos filhos.</p></li>
          <li><h3>Leve ideias simples para casa</h3><p>Encontre e compartilhe brincadeiras, passeios e pequenos rituais em família. Salve as ideias que quiser experimentar.</p></li>
          <li><h3>Compartilhe dúvidas e pequenas conquistas</h3><p>Abra uma conversa quando estiver em dúvida ou conte como foi aquele dia em que você e seu filho conseguiram se escutar melhor.</p></li>
          <li><h3>Participe no seu ritmo</h3><p>Leia, publique, curta, comente, siga outras mães e volte às conversas que guardou.</p></li>
        </ul>
      </section>

      <div class="offer-box compact-offer">
        <span class="eyebrow">GUIA MÃE DA GUARDA</span>
        <h2>Tenha o Guia à mão<br><em>quando precisar conversar.</em></h2>
        <p id="guia-na-biblioteca" class="purchase-access">A compra libera o Guia com acesso vitalício na sua biblioteca. Com a mesma conta gratuita, você pode participar da Comunidade Mãe da Guarda.</p>
        <p class="offer-price">R$ 19,90 <span>· pagamento único</span></p>
        ${purchaseLink()}
        <p class="guarantee">Garantia de satisfação de sete dias.</p>
      </div>
      <p class="offer-footnote">A trilha é flexível. O progresso é retomado por arquivo. As marcações de ferramentas podem ficar neste navegador.</p>
      <div class="actions">${button(state.response ? 'Rever minha orientação' : 'Experimentar uma conversa', state.response ? 'orientacao' : 'situacao', true)}</div>
    </section>
  `;

  const result=()=>{
    const entry=context();
    return '<section class="result visual-result"><span class="eyebrow">UM AJUSTE NA RESPOSTA. MAIS CUIDADO NA CONVERSA.</span><h1 tabindex="-1">'+escape(entry.heading)+'</h1><div class="offer-summary"><span class="tag">'+escape(entry.tag)+'</span><span class="tag">'+escape(ages[state.age])+'</span></div><div class="feedback"><div class="card-label"><span class="alert-symbol" aria-hidden="true">!</span><span>O PONTO DE ATENÇÃO</span></div><blockquote class="chosen-response">'+escape(entry.responses[state.response])+'</blockquote><p>'+escape(entry.intentions[state.response])+'</p><div class="response-alert"><p>'+escape(entry.adjustments[state.response])+'</p></div></div><div class="turn-marker" aria-hidden="true">↓</div><div class="say"><div class="card-label"><img class="care-symbol site-logo" src="/assets/logo-mae-da-guarda.png" alt="" width="32" height="32"><span>UMA FORMA MAIS CUIDADOSA DE RESPONDER</span></div><blockquote>'+escape(entry.prompts[state.age])+'</blockquote><p>'+escape(ageNotes[state.age])+'</p><button type="button" class="copy-response" data-copy-response>Copiar esta sugestão</button><span class="copy-status" role="status" aria-live="polite"></span></div><p class="why-it-helps">'+escape(entry.why)+'</p><div class="method-cards" aria-label="Como continuar a conversa"><div><span>01</span><strong>Reconheça</strong><p>Mostre que ouviu antes de corrigir.</p></div><div><span>02</span><strong>Escute</strong><p>Uma pergunta por vez. Sem concluir antes.</p></div><div><span>03</span><strong>Combine</strong><p>Um próximo passo, com cuidado e limites.</p></div></div><div class="next-action"><span class="eyebrow">PARA A CONVERSA DE HOJE</span><p>'+escape(entry.today)+'</p></div><details class="continuation"><summary>E se ele não quiser falar agora?</summary><p>'+escape(entry.continuation)+'</p></details><div class="care"><p>'+escape(entry.care)+'</p></div><div class="bridge"><span class="eyebrow">A PRIMEIRA CONVERSA É SÓ O COMEÇO.</span><h2>Depois de abrir espaço,<br><em>saiba como continuar.</em></h2><p>Uma boa conversa pode abrir uma porta. Mas estar presente também é voltar ao assunto, perceber o que mudou e ajustar o apoio nos dias seguintes.</p><p>Para você não ficar sem saber o que fazer depois, o Mãe da Guarda traz uma trilha de sete dias: pequenas ações para observar, conversar e acompanhar, com liberdade para pausar, repetir e seguir no ritmo de vocês.</p><div class="actions">'+button('Quero conhecer a trilha de sete dias','oferta')+'</div><p class="guarantee">Garantia de satisfação de sete dias.</p></div></section>';
  };
  const safety=()=>'<section class="safe"><span class="eyebrow">PROTEÇÃO EM PRIMEIRO LUGAR</span><h1 tabindex="-1">Algumas situações precisam de ajuda agora.</h1><p>Se houver ameaça, agressão, suspeita de abuso ou risco de a criança se machucar, priorize a segurança. Em perigo imediato, procure atendimento de emergência. Não espere completar esta experiência.</p><p>Escute sem culpar, não prometa segredo absoluto e não pressione por detalhes. Busque os serviços de saúde ou proteção adequados. Envolva a escola quando isso contribuir para a segurança.</p><p>Esta experiência educativa não avalia risco nem substitui atendimento profissional.</p><div class="actions">'+button('Voltar à experiência','inicio',true)+'</div></section>';
  const render=()=>{
    const step=state.step;const entry=context();
    if(step==='inicio')main.innerHTML=intro();
    if(step==='situacao')main.innerHTML=question(step,'Qual conversa você gostaria de saber conduzir melhor?','Escolha uma cena que se pareça com algo que você já viveu ou gostaria de preparar.','Uma situação para experimentar',Object.entries(situations).map(([key,c])=>pick('situation',key,c.label,c.detail,state.situation===key)).join(''),'As cenas são exemplos. Não precisamos de nomes nem de um relato pessoal.');
    if(step==='idade')main.innerHTML=question(step,'Que linguagem faz sentido para ele?','A faixa etária ajusta as palavras do exemplo. O contexto e o jeito de cada criança também importam.','Escolha uma faixa etária',Object.entries(ages).map(([key,label])=>pick('age',key,label,'',state.age===key)).join(''),'Você pode voltar e trocar essa escolha a qualquer momento.');
    if(step==='resposta')main.innerHTML=question(step,'O que você teria mais vontade de responder?',escape(entry.lead),'Escolha a resposta mais próxima do seu impulso',Object.entries(entry.responses).map(([key,label])=>pick('response',key,label,'',state.response===key)).join(''),'Escolha o que você realmente teria vontade de dizer. Na próxima etapa, veja o ponto de atenção e uma forma mais cuidadosa de responder.');
    if(step==='orientacao')main.innerHTML=result();
    if(step==='oferta')main.innerHTML=offer();
    if(step==='cuidado')main.innerHTML=safety();
    const index=order.indexOf(step);journey.hidden=index<0;
    document.getElementById('progress-label').textContent=index>=0?'Etapa '+(index+1)+' de '+order.length:'';
    const bar=document.getElementById('journey-progress');bar.value=index+1;bar.setAttribute('aria-valuetext',index>=0?'Etapa '+(index+1)+' de '+order.length:'Início');
    document.querySelector('.header [data-go="oferta"]').hidden=step==='oferta'||step==='cuidado';
    main.dataset.step=step;
    const heading=main.querySelector('h1');heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});window.scrollTo(0,0);
  };
  const allowed=step=>{
    if(!['inicio',...order,'cuidado'].includes(step))return 'inicio';
    if(['idade','resposta','orientacao'].includes(step)&&!state.situation)return 'situacao';
    if(['resposta','orientacao'].includes(step)&&!state.age)return 'idade';
    if(step==='orientacao'&&!state.response)return 'resposta';
    return step;
  };
  const go=(requested,replace=false)=>{state.step=allowed(requested);if(!replace)state.depth++;history[replace?'replaceState':'pushState']({mdgPreview:state.step,depth:state.depth},'','#'+state.step);render();};
  document.addEventListener('click',event=>{
    const copy=event.target.closest('[data-copy-response]');if(copy){const text=context()?.prompts[state.age];if(text&&navigator.clipboard){navigator.clipboard.writeText(text).then(()=>{document.querySelector('.copy-status').textContent='Sugestão copiada.';}).catch(()=>{document.querySelector('.copy-status').textContent='Selecione a frase para copiar.';});}else document.querySelector('.copy-status').textContent='Selecione a frase para copiar.';return;}
    const reset=event.target.closest('[data-reset]');if(reset){state.situation=null;state.age=null;state.response=null;go('situacao');return;}
    const target=event.target.closest('[data-go]');if(target){event.preventDefault();go(target.dataset.go);}
  });
  document.addEventListener('change',event=>{
    const input=event.target;if(!input.matches('#step-form input[type="radio"]'))return;
    if(input.name==='situation'&&Object.hasOwn(situations,input.value)){if(state.situation!==input.value)state.response=null;state.situation=input.value;}
    if(input.name==='age'&&Object.hasOwn(ages,input.value))state.age=input.value;
    if(input.name==='response'&&context()&&Object.hasOwn(context().responses,input.value))state.response=input.value;
    document.querySelector('#step-form button[type="submit"]').disabled=false;
  });
  document.addEventListener('submit',event=>{if(event.target.id!=='step-form')return;event.preventDefault();const next={situacao:'idade',idade:'resposta',resposta:'orientacao'}[state.step];if(next)go(next);});
  document.getElementById('back').addEventListener('click',()=>{if(state.depth>0)history.back();else go('inicio',true);});
  window.addEventListener('popstate',event=>{state.depth=event.state?.depth||0;state.step=allowed(event.state?.mdgPreview||location.hash.slice(1));render();});
  const initial=location.hash.slice(1)||'inicio';go(initial,true);
})();
