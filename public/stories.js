/* Portfólio editável de João Nunes (@nunes.ssh) — IA & Big Data, Cripto, Runner e Real Freestyle. */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'João Nunes',
    firstName: 'JOÃO',
    lastName: 'NUNES',
    handle: '@nunes.ssh',
    location: 'São Paulo, BR',
    timeZone: 'America/Sao_Paulo',
    jobTitle: 'Data Scientist · IA & Big Data',
    knowsAbout: ['IA & Big Data', 'Data Science', 'Cripto & On-Chain', 'Python', 'Spark', 'TypeScript'],
    githubUsername: 'Joao0298',
    gdevUrl: 'https://g.dev/nunes_ssh',
    contactEmail: ''
  },

  stories: {
    intro: {
      article: [
        'Transformo grandes volumes de dados, sinais de mercado e modelos de IA em produtos reais que respondem no ritmo certo.',
        'Sou João Nunes (@nunes.ssh), Data Scientist focado em IA & Big Data. Passo os dias entre arquiteturas distribuídas, modelos preditivos, análise on-chain de cripto e código pronto para produção.',
        'Fora do terminal, levo o mesmo foco para a corrida de rua e para viagens em estilo real freestyle — mochila leve, rota aberta e trilhas vulcânicas ao nascer do sol.',
        'Para sentir meu trabalho na prática, abra o Cripto Pulse para testar a sonificação em 8 blocos, ajuste a física de passada em Cadência ou explore meus perfis no GitHub e no Google Dev.'
      ],
      blocks: [
        { type: 'title', text: 'Oi, sou o João.' },
        { type: 'photo', src: '/assets/aistudio/Gemini_Generated_Image_9w8eq39w8eq39w8e_33b0d477.jfif', alt: 'Retrato de João Nunes sorrindo' },
        { type: 'topic', label: 'Projetos', to: 'work' },
        { type: 'external', label: 'g.dev/nunes_ssh', href: 'https://g.dev/nunes_ssh' },
        { type: 'topic', label: 'Trajetória', to: 'years' },
        { type: 'topic', label: 'Vamos falar', to: 'hello' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: '@nunes.ssh' },
        { type: 'photo', src: '/src/assets/images/volcano_adventure_1798561894570.jpg', alt: 'Trilha em crista vulcânica ao amanhecer' }
      ]
    },

    about: {
      article: [
        'Meu interesse por ciência de dados começou quando percebi que padrões invisíveis — em mercados, sensores ou passadas — sempre deixam rastro antes de virar tendência.',
        'Trabalho na interseção entre engenharia de Big Data e Inteligência Artificial aplicada: da ingestão escalável ao treinamento, avaliação rigorosa e deploy com baixa latência.',
        'Em cripto, estudo fluxos on-chain, liquidez e sinais de volatilidade. Na corrida, uso telemetria simples de cadência e ritmo para transformar constância em resultado.',
        'Gosto de sistemas diretos, transparentes e resilientes — seja num cluster em nuvem, num script via SSH ou numa trilha desconhecida.'
      ],
      blocks: [
        { type: 'title', text: 'nunes.ssh' },
        { type: 'photo', src: '/src/assets/images/data_crypto_desk_1798561896318.jpg', alt: 'Carteira hardware cripto e teclado mecânico' },
        { type: 'fact', text: 'IA & Big Data' },
        { type: 'topic', label: 'Cripto Pulse', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Real Freestyle', to: 'off' },
        { type: 'photo', src: '/assets/aistudio/Gemini_Generated_Image_9w8eq39w8eq39w8e_33b0d477.jfif', alt: 'João Nunes' },
        { type: 'external', label: 'GitHub', href: 'https://github.com/Joao0298' },
        { type: 'external', label: 'g.dev/nunes_ssh', href: 'https://g.dev/nunes_ssh' }
      ]
    },

    craft: {
      article: [
        'Um bom modelo de IA não impressiona no notebook; ele sobrevive ao dado sujo, ao pico de tráfego e à mudança de regime em produção.',
        'Quando desenho uma solução de Big Data, começo pelo fluxo mais curto entre o dado bruto e uma decisão mensurável. Garanto linhagem, schema confiável e baseline simples antes de subir complexidade.',
        'Depois testo sob pressão: latência de consulta, vazamento temporal em séries financeiras, drift de features e custo por execução em nuvem.',
        'Cada entrega fecha com pipeline reproduzível, métricas claras de negócio e documentação enxuta para o time evoluir sem medo.'
      ],
      blocks: [
        { type: 'title', text: 'Dado real.' },
        { type: 'photo', src: '/src/assets/images/data_crypto_desk_1798561896318.jpg', alt: 'Setup de análise cripto e dados' },
        { type: 'topic', label: 'Testar pulso', to: 'tape' },
        { type: 'fact', text: 'SSH + Python' },
        { type: 'topic', label: 'Ler notas', to: 'notes' },
        { type: 'topic', label: 'Minha stack', to: 'stack' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Em produção' },
        { type: 'photo', src: '/assets/aistudio/Gemini_Generated_Image_9w8eq39w8eq39w8e_33b0d477.jfif', alt: 'João Nunes' }
      ]
    },

    tape: {
      article: [
        'E se você pudesse ouvir o ritmo de uma janela de blocos on-chain em vez de encarar apenas linhas de log?',
        'O Cripto Pulse transforma 8 slots de uma época em um sequenciador direto no navegador. Cada bloco ativo dispara um tom puro via Web Audio API, sem arquivos externos nem atraso de rede.',
        'Experimente desligar o bloco 4 e ativar o 5 para deslocar a cadência do sinal. Ajuste o BPM ao vivo e acompanhe o cursor branco percorrendo cada janela de tempo.',
        'Na engenharia de tempo real, acoplar alerta ao redesenho da tela gera jitter. Separar o relógio de agendamento da camada visual mantém o pulso cravado mesmo sob carga.'
      ],
      blocks: [
        { type: 'title', text: 'Cripto Pulse' },
        { type: 'control', kind: 'buttons' },
        { type: 'control', kind: 'play' },
        { type: 'stepper', kind: 'tempo' },
        { type: 'photo', src: '/src/assets/images/data_crypto_desk_1798561896318.jpg', alt: 'Carteira hardware cripto e teclado mecânico' },
        { type: 'topic', label: 'Como funciona', to: 'notes' },
        { type: 'fact', text: '8 blocos' },
        { type: 'topic', label: 'Ver projetos', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    wave: {
      article: [
        'Em séries temporais de Big Data e cripto, plotar cada tick bruto vira um bloco ilegível em telas pequenas.',
        'Neste experimento interativo, substituí ruído de mercado por uma decomposição limpa: 52 barras amostram uma onda rápida modulada por um envelope lento, espelhadas no eixo central.',
        'Aumente o número de ciclos ao lado. As oscilações de alta frequência se comprimem enquanto a envoltória de tendência preserva o contorno macro do sinal.',
        'Na prática de ciência de dados, escolher a janela certa de agregação evita tanto o overfitting no ruído quanto perder o ponto exato de virada.'
      ],
      blocks: [
        { type: 'title', text: 'Sinal IA' },
        { type: 'control', kind: 'signal' },
        { type: 'stepper', kind: 'cycles' },
        { type: 'fact', text: '52 janelas' },
        { type: 'topic', label: 'Ver projetos', to: 'work' },
        { type: 'topic', label: 'Cadência', to: 'skate' },
        { type: 'code', text: 'sin(x × ciclos)' },
        { type: 'topic', label: 'Cripto Pulse', to: 'tape' },
        { type: 'fact', text: 'Séries' }
      ]
    },

    work: {
      article: [
        'Três experimentos interativos que codifiquei no navegador para testar intuições de dados, sinais em tempo real e física de movimento.',
        'Cripto Pulse · 2026|Como manter o ritmo exato ao sonificar eventos de uma janela de blocos? Edite os 8 passos ao vivo e abra a nota técnica sobre o escalonador.',
        'Cadência · 2025|Por que duas passadas com o mesmo tempo de voo geram impactos tão diferentes? Compare três níveis de amortecimento no pouso em tempo real.',
        'Sinal IA · 2024|Quanto de uma série temporal sobrevive em 52 barras compactas? Explore a modulação de ciclos e a regra de amostragem interativamente.'
      ],
      blocks: [
        { type: 'title', text: 'Projetos chave' },
        { type: 'photo', src: '/src/assets/images/data_crypto_desk_1798561896318.jpg', alt: 'Setup de análise cripto' },
        { type: 'topic', label: 'Cripto Pulse', to: 'tape' },
        { type: 'topic', label: 'Cadência', to: 'skate' },
        { type: 'photo', src: '/src/assets/images/runner_stride_1798561888783.jpg', alt: 'Corredor em passada sobre viaduto' },
        { type: 'topic', label: 'Sinal IA', to: 'wave' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: '2024–26' },
        { type: 'topic', label: 'Contato', to: 'hello' }
      ]
    },

    skate: {
      article: [
        'Correr longas distâncias ensina rápido que velocidade não depende só de força, mas de como você absorve o impacto a cada passada.',
        'Construí este estudo de movimento para isolar o que define uma aterrissagem responsiva. Cada passada fica exatos 480 milissegundos no ar; só muda a energia dissipada no toque com o solo.',
        'Compare o modo Macio contra o Firme observando o retorno na linha de base. Uma senoide amortecida governa o rebote, e o fator de amortecimento define em quanto tempo a vibração zera.',
        'O mesmo raciocínio vale para modelos e interfaces: manter o arco limpo e cortar o excesso de oscilação entrega resposta imediata.'
      ],
      blocks: [
        { type: 'title', text: 'Cadência' },
        { type: 'control', kind: 'board' },
        { type: 'control', kind: 'jump' },
        { type: 'control', kind: 'landings' },
        { type: 'photo', src: '/src/assets/images/runner_stride_1798561888783.jpg', alt: 'Corredor em passada ao entardecer' },
        { type: 'topic', label: 'Ler a nota', to: 'spring' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'Ver projetos', to: 'work' },
        { type: 'code', text: 'exp(−d × t)' }
      ]
    },

    stack: {
      article: [
        'Distribuição típica da minha rotina entre modelagem preditiva, engenharia de dados em escala e entrega de interfaces analíticas.',
        'Python · 45%|Núcleo diário para Machine Learning, IA generativa, notebooks exploratórios, PySpark e backtests quantitativos em séries financeiras e cripto.',
        'SQL & Big Data · 25%|Modelagem analítica, pipelines distribuídos, particionamento inteligente e consultas rápidas sobre milhões de eventos.',
        'TypeScript · 20% e Cloud/SSH · 10%|Interfaces interativas de dados, APIs leves, automação em Linux via SSH, containers e observabilidade em nuvem.'
      ],
      blocks: [
        { type: 'title', text: 'Minha stack' },
        { type: 'meter', value: 45, label: 'Python & IA' },
        { type: 'meter', value: 25, label: 'SQL & Big Data' },
        { type: 'meter', value: 20, label: 'TypeScript' },
        { type: 'meter', value: 10, label: 'Cloud & Cripto' },
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'topic', label: 'Projetos', to: 'work' },
        { type: 'external', label: 'g.dev/nunes_ssh', href: 'https://g.dev/nunes_ssh' },
        { type: 'fact', text: 'End-to-end' }
      ]
    },

    notes: {
      article: [
        'Séries temporais e pulso sem ruído',
        'A 120 batimentos por minuto, cada oitavo de compasso dura exatos 125 milissegundos. Um timer ingênuo na thread principal parece estável até o navegador executar um cálculo pesado.',
        'Eventos na thread principal entram na fila atrás do layout, causando atraso silencioso. Tanto em áudio quanto em streams de mercado, misturar relógio de coleta com renderização distorce o sinal.',
        'O Cripto Pulse consulta o relógio de hardware a cada 25 ms e agenda eventos numa janela de antecipação de 110 ms. O disparo ocorre com precisão de amostra enquanto a tela apenas acompanha.',
        'Por que travar a janela em 110 ms? Um buffer grande demais absorve travamentos, mas atrasa o feedback quando você alterna um bloco ao vivo.'
      ],
      blocks: [
        { type: 'title', text: 'Pulso exato' },
        { type: 'photo', src: '/src/assets/images/data_crypto_desk_1798561896318.jpg', alt: 'Setup de análise cripto' },
        { type: 'fact', text: '125 ms' },
        { type: 'topic', label: 'Testar agora', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Próxima nota', to: 'spring' },
        { type: 'fact', text: '120 bpm' },
        { type: 'fact', text: '01 / 02' },
        { type: 'topic', label: 'Projetos', to: 'work' }
      ]
    },

    spring: {
      article: [
        'Cadência, impacto e ritmo na corrida',
        'Na corrida, o olho percebe instantaneamente quando o pé trava no asfalto em vez de devolver energia. Medir só o tempo total da passada esconde o momento crítico do pouso.',
        'Dividi a curva exatamente no contato com o chão. Meio arco senoidal descreve o voo; no impacto, um segundo relógio zera e escala o rebote por decaimento exponencial.',
        'Os modos Macio, Médio e Firme compartilham o mesmo tempo aéreo. Só muda a taxa de amortecimento: quanto maior o fator d, mais rápido a oscilação residual desaparece.',
        'Visualizar a física lado a lado transforma um conceito abstrato em intuição direta — tanto no treino de rua quanto na calibragem de modelos dinâmicos.'
      ],
      blocks: [
        { type: 'title', text: 'Pouso limpo' },
        { type: 'photo', src: '/src/assets/images/runner_stride_1798561888783.jpg', alt: 'Corredor em passada' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'Testar física', to: 'skate' },
        { type: 'code', text: 'exp(−d × t)' },
        { type: 'topic', label: 'Primeira nota', to: 'notes' },
        { type: 'fact', text: '02 / 02' },
        { type: 'topic', label: 'Projetos', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    github: {
      article: [
        'Repositórios, experimentos e referências que acompanho no ecossistema de IA, Big Data e desenvolvimento moderno.',
        'github.com/Joao0298|Meu espaço principal de código aberto com estudos em Data Science, Python, TypeScript, automação e sistemas distribuídos.',
        'g.dev/nunes_ssh|Meu perfil Google Developer reunindo trilhas técnicas, certificações, cloud e experimentos em Inteligência Artificial.',
        'Clique em qualquer link ao lado para abrir diretamente os perfis e repositórios públicos.'
      ],
      blocks: [
        { type: 'title', text: 'Código & Dev' },
        { type: 'external', label: 'github.com/Joao0298', href: 'https://github.com/Joao0298' },
        { type: 'wave', f: 5 },
        { type: 'external', label: 'g.dev/nunes_ssh', href: 'https://g.dev/nunes_ssh' },
        { type: 'topic', label: 'Minha stack', to: 'stack' },
        { type: 'topic', label: 'Projetos', to: 'work' },
        { type: 'topic', label: 'Contato', to: 'hello' },
        { type: 'fact', text: '@nunes.ssh' },
        { type: 'photo', src: '/assets/aistudio/Gemini_Generated_Image_9w8eq39w8eq39w8e_33b0d477.jfif', alt: 'João Nunes' }
      ],
      configured: {
        article: [
          'Meus repositórios públicos mais recentes no GitHub (@Joao0298) e acesso direto ao perfil Google Developer (g.dev/nunes_ssh).',
          'Cada link abre o código ao vivo para você inspecionar arquitetura, notebooks de IA & Big Data e aplicações web.',
          'Se quiser explorar demos interativas sem sair daqui, abra Projetos chave: o Cripto Pulse roda Web Audio em 8 blocos e Cadência simula física de passada em tempo real.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub' },
          { type: 'repos' },
          { type: 'external', label: 'g.dev/nunes_ssh', href: 'https://g.dev/nunes_ssh' },
          { type: 'topic', label: 'Minha stack', to: 'stack' },
          { type: 'topic', label: 'Projetos', to: 'work' },
          { type: 'topic', label: 'Contato', to: 'hello' },
          { type: 'fact', text: '@Joao0298' },
          { type: 'photo', src: '/assets/aistudio/Gemini_Generated_Image_9w8eq39w8eq39w8e_33b0d477.jfif', alt: 'João Nunes' },
          { type: 'wave', f: 5 }
        ]
      }
    },

    years: {
      article: [
        'Construindo soluções orientadas a dados entre Inteligência Artificial, Big Data, criptoativos e engenharia full-stack.',
        '2024–26 · IA & Big Data · Data Scientist|Liderança técnica em pipelines analíticos, modelos de Machine Learning e aplicações de IA com foco em dados reais, automação e análise de mercados digitais.',
        '2021–24 · Dados & Engenharia Full-Stack|Desenvolvimento de bases analíticas em SQL e Python, integrações de APIs e produtos web em TypeScript para transformar métricas complexas em decisões claras.',
        'Próximo passo: colaborar em desafios ambiciosos de IA aplicada, Big Data em escala ou produtos inovadores no ecossistema cripto.'
      ],
      blocks: [
        { type: 'title', text: '21—26' },
        { type: 'photo', src: '/assets/aistudio/Gemini_Generated_Image_9w8eq39w8eq39w8e_33b0d477.jfif', alt: 'João Nunes' },
        { type: 'fact', text: 'IA & Big Data' },
        { type: 'topic', label: 'Projetos', to: 'work' },
        { type: 'photo', src: '/src/assets/images/data_crypto_desk_1798561896318.jpg', alt: 'Cripto e engenharia de dados' },
        { type: 'topic', label: 'Vamos falar', to: 'hello' },
        { type: 'external', label: 'g.dev/nunes_ssh', href: 'https://g.dev/nunes_ssh' },
        { type: 'topic', label: 'Minha stack', to: 'stack' },
        { type: 'wave', f: 5 }
      ]
    },

    off: {
      article: [
        'Real freestyle fora da tela: voo leve, quilômetros no asfalto cedo e trilhas vulcânicas onde o sinal cai e a perspectiva abre.',
        'Corrida · Ritmo e constância|Treinos longos ao amanhecer calibram a cabeça melhor do que qualquer café. Cadência constante, respiração controlada e respeito pelo quilômetro seguinte.',
        'Cripto · Curiosidade contínua|Acompanhar protocolos, ciclos de liquidez e arquitetura descentralizada mantém meu radar afiado para onde a infraestrutura financeira está indo.',
        'Aventura · Vulcões & rotas livres|Subir encostas de basalto acima das nuvens lembra por que construo tecnologia: para ter liberdade real de explorar o mundo.'
      ],
      blocks: [
        { type: 'title', text: 'Real Freestyle' },
        { type: 'photo', src: '/src/assets/images/volcano_adventure_1798561894570.jpg', alt: 'Trilha em crista vulcânica acima das nuvens' },
        { type: 'fact', text: 'Runner' },
        { type: 'topic', label: 'Testar Cadência', to: 'skate' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Sobre mim', to: 'about' },
        { type: 'photo', src: '/src/assets/images/runner_stride_1798561888783.jpg', alt: 'Corredor ao pôr do sol' },
        { type: 'fact', text: 'Aventura' },
        { type: 'photo', src: '/assets/aistudio/Gemini_Generated_Image_9w8eq39w8eq39w8e_33b0d477.jfif', alt: 'João Nunes' }
      ]
    },

    hello: {
      article: [
        'Tem um desafio de IA, Big Data, análise cripto ou produto digital? Me conta o problema e onde o dado trava hoje.',
        'Uma boa primeira mensagem vai direto ao ponto: qual decisão você precisa destravar, qual volume ou fonte de dados existe hoje e qual o horizonte de entrega.',
        'Você também pode me encontrar direto pelo GitHub (@Joao0298) ou pelo perfil Google Developer (g.dev/nunes_ssh) para acompanhar projetos e experimentos.',
        'Aberto a projetos estratégicos, consultorias de IA & Big Data e parcerias técnicas de alto impacto.'
      ],
      blocks: [
        { type: 'title', text: 'Vamos falar' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'status' },
        { type: 'external', label: 'github.com/Joao0298', href: 'https://github.com/Joao0298' },
        { type: 'external', label: 'g.dev/nunes_ssh', href: 'https://g.dev/nunes_ssh' },
        { type: 'photo', src: '/src/assets/images/volcano_adventure_1798561894570.jpg', alt: 'Aventura vulcânica' },
        { type: 'fact', text: '@nunes.ssh' }
      ]
    }
  }
};
