import "server-only";

type Language = "pt-BR" | "en" | "pt-PT" | "es" | "ja" | "zh";
type LocalizedFact = { review: string; scenario: string; answer: string };
type LocalizedText = Record<Language, string>;
type FactQuestionSet = {
  lessonId: string;
  pdf: string;
  pages: readonly number[];
  facts: Record<Language, readonly LocalizedFact[]>;
  distractors: Record<Language, readonly [string, string, string, string]>;
};

const languages: readonly Language[] = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"];
const correctPositions = [0, 1, 2, 3, 0, 1, 2, 3] as const;
const promptTemplates: Record<Language, { review: string; challenge: string; explanation: string }> = {
  "pt-BR": {
    review: "Segundo o PDF, qual afirmação está correta sobre {topic}?",
    challenge: "Uma pessoa está avaliando {scenario}. Qual decisão aplica o conteúdo do PDF?",
    explanation: "O material sustenta esta resposta: ",
  },
  en: {
    review: "According to the PDF, which statement about {topic} is correct?",
    challenge: "Someone is considering {scenario}. Which decision applies the PDF's guidance?",
    explanation: "The material supports this answer: ",
  },
  "pt-PT": {
    review: "Segundo o PDF, que afirmação está correta sobre {topic}?",
    challenge: "Alguém está a avaliar {scenario}. Que decisão aplica o conteúdo do PDF?",
    explanation: "O material sustenta esta resposta: ",
  },
  es: {
    review: "Según el PDF, ¿qué afirmación es correcta sobre {topic}?",
    challenge: "Una persona está evaluando {scenario}. ¿Qué decisión aplica el contenido del PDF?",
    explanation: "El material respalda esta respuesta: ",
  },
  ja: {
    review: "PDFによると、{topic}について正しい説明はどれですか？",
    challenge: "ある人が{scenario}を検討しています。PDFの内容に沿う判断はどれですか？",
    explanation: "資料が裏付けている答えは次のとおりです：",
  },
  zh: {
    review: "根据 PDF，关于{topic}哪项说法正确？",
    challenge: "有人正在考虑{scenario}。哪种做法符合 PDF 的内容？",
    explanation: "材料支持的答案是：",
  },
};

const distractorTemplates: Record<Language, readonly [string, string, string]> = {
  "pt-BR": [
    "O PDF garante que as condições de {topic} permanecem iguais em qualquer data.",
    "A decisão sobre {scenario} pode ser tomada sem conferir regras ou elegibilidade.",
    "O material diz que {topic} é obrigatório e igual para todos os programas.",
  ],
  en: [
    "The PDF guarantees that the terms for {topic} stay the same on every date.",
    "The decision about {scenario} can be made without checking rules or eligibility.",
    "The material says {topic} is mandatory and identical across all programs.",
  ],
  "pt-PT": [
    "O PDF garante que as condições de {topic} se mantêm iguais em qualquer data.",
    "A decisão sobre {scenario} pode ser tomada sem consultar regras ou elegibilidade.",
    "O material diz que {topic} é obrigatório e igual em todos os programas.",
  ],
  es: [
    "El PDF garantiza que las condiciones de {topic} son iguales en cualquier fecha.",
    "La decisión sobre {scenario} puede tomarse sin comprobar reglas ni elegibilidad.",
    "El material afirma que {topic} es obligatorio e igual en todos los programas.",
  ],
  ja: [
    "PDFは{topic}の条件がいつでも同じだと保証しています。",
    "規則や対象条件を確認せずに{scenario}を決められます。",
    "資料では{topic}がすべてのプログラムで必須かつ同一とされています。",
  ],
  zh: [
    "PDF 保证{topic}的条件在任何日期都相同。",
    "无需核对规则或资格即可决定{scenario}。",
    "材料称{topic}对所有计划都强制且相同。",
  ],
};

function buildQuestions(set: FactQuestionSet) {
  const lessonNumber = set.lessonId.match(/lesson-(\d{2})/)?.[1];
  if (!lessonNumber) throw new Error(`Invalid course lesson id: ${set.lessonId}`);
  const distractors = Object.fromEntries(languages.map((language) => [
    language,
    set.facts[language].map((fact) => distractorTemplates[language].map((template) =>
      template.replace("{topic}", fact.review).replace("{scenario}", fact.scenario),
    )),
  ])) as unknown as Record<Language, readonly [string, string, string][]>;
  return set.facts["pt-BR"].flatMap((_, index) => {
    const reviewId = `review-lesson-${lessonNumber}-${String(index + 3).padStart(2, "0")}`;
    const challengeId = `challenge-lesson-${lessonNumber}-${String(index + 3).padStart(2, "0")}`;
    const correctIndex = correctPositions[index];
    const page = set.pages[index];

    return (["review", "challenge"] as const).map((kind) => {
      const id = kind === "review" ? reviewId : challengeId;
      const translations = Object.fromEntries(languages.map((language) => {
        const fact = set.facts[language][index];
        const template = promptTemplates[language];
        const prompt = (kind === "review" ? template.review : template.challenge)
          .replace("{topic}", fact.review)
          .replace("{scenario}", fact.scenario);
        const selectedWrongs = distractors[language][index];
        const options = [...selectedWrongs];
        options.splice(correctIndex, 0, fact.answer);
        return [language, {
          prompt,
          options,
          explanation: `${template.explanation}${fact.answer}`,
        }];
      })) as Record<Language, { prompt: string; options: [string, string, string, string]; explanation: string }>;

      return {
        id,
        kind,
        points: kind === "review" ? 5 : 10,
        correctIndex,
        source: { pdf: set.pdf, page },
        translations,
      } as const;
    });
  });
}

const lessonSets: readonly FactQuestionSet[] = [
  {
    lessonId: "lesson-08-clubes-de-pontos",
    pdf: "clubes.pdf",
    pages: [1, 1, 1, 2, 2, 2, 1, 2],
    facts: {
      "pt-BR": [
        { review: "a captura de planos do Clube Esfera", scenario: "comparar os planos Esfera mostrados na imagem", answer: "A página apresenta planos e preços ilustrados, sem confirmar que ainda estejam válidos." },
        { review: "os nomes dos planos Esfera", scenario: "encontrar o nome de um plano exibido no PDF", answer: "A captura lista Essencial, Pro, Master, VIP, Premium e Exclusive." },
        { review: "os benefícios citados no painel do Clube Esfera", scenario: "avaliar um benefício citado no painel lateral", answer: "O painel menciona transferência para parceiros, compra de pontos, descontos e a opção de turbinar o plano." },
        { review: "a comparação dos planos do Clube Livelo", scenario: "comparar os níveis Classic, Special e Plus", answer: "A imagem compara seis planos e mostra pontos por mês e um preço mensal de exemplo." },
        { review: "os bônus anuais mostrados na captura Livelo", scenario: "calcular hoje um bônus anual usando a imagem", answer: "Os percentuais da captura são exemplos do PDF e podem não refletir as condições atuais." },
        { review: "a quantidade mensal de pontos dos planos", scenario: "estimar os pontos recebidos em cada mês", answer: "As imagens mostram quantidades mensais diferentes conforme o plano escolhido." },
        { review: "a recomendação sobre assinar um clube", scenario: "decidir se toda pessoa precisa assinar um clube", answer: "A sugestão de assinatura é uma recomendação do material, não uma necessidade universal." },
        { review: "a validade dos preços mostrados", scenario: "escolher um plano hoje usando só o preço do PDF", answer: "Os preços são os que aparecem nas capturas e não formam uma tabela atual confirmada." },
      ],
      en: [
        { review: "the Clube Esfera plan screenshot", scenario: "comparing the Esfera plans shown in the image", answer: "The page shows illustrated plans and prices without confirming they are still valid." },
        { review: "the Esfera plan names", scenario: "finding a plan name shown in the PDF", answer: "The screenshot lists Essencial, Pro, Master, VIP, Premium, and Exclusive." },
        { review: "the benefits in the Clube Esfera side panel", scenario: "evaluating a benefit mentioned in the side panel", answer: "The panel mentions partner transfers, buying points, discounts, and an option to boost a plan." },
        { review: "the Clube Livelo plan comparison", scenario: "comparing the Classic, Special, and Plus tiers", answer: "The image compares six plans and shows monthly points and an example monthly price." },
        { review: "the annual bonuses in the Livelo screenshot", scenario: "calculating an annual bonus today from the image", answer: "The screenshot percentages are PDF examples and may not match current terms." },
        { review: "the monthly points shown for the plans", scenario: "estimating how many points each plan gives per month", answer: "The images show different monthly point amounts for different plans." },
        { review: "the suggestion to subscribe to a club", scenario: "deciding whether every person needs a club subscription", answer: "The subscription is a recommendation in the material, not a universal requirement." },
        { review: "whether the shown prices are current", scenario: "choosing a plan today using only the PDF price", answer: "The prices are those shown in the screenshots and are not a confirmed current price list." },
      ],
      "pt-PT": [
        { review: "a captura dos planos do Clube Esfera", scenario: "comparar os planos Esfera apresentados na imagem", answer: "A página apresenta planos e preços ilustrados, sem confirmar que ainda estejam válidos." },
        { review: "os nomes dos planos Esfera", scenario: "identificar o nome de um plano apresentado no PDF", answer: "A captura lista Essencial, Pro, Master, VIP, Premium e Exclusive." },
        { review: "as vantagens referidas no painel do Clube Esfera", scenario: "avaliar uma vantagem mencionada no painel lateral", answer: "O painel menciona transferências para parceiros, compra de pontos, descontos e a opção de reforçar o plano." },
        { review: "a comparação dos planos do Clube Livelo", scenario: "comparar os níveis Classic, Special e Plus", answer: "A imagem compara seis planos e mostra pontos por mês e um preço mensal de exemplo." },
        { review: "os bónus anuais da captura Livelo", scenario: "calcular hoje um bónus anual com base na imagem", answer: "As percentagens da captura são exemplos do PDF e podem não corresponder às condições atuais." },
        { review: "os pontos mensais apresentados para os planos", scenario: "estimar os pontos recebidos em cada mês", answer: "As imagens mostram quantidades mensais diferentes conforme o plano escolhido." },
        { review: "a recomendação para aderir a um clube", scenario: "decidir se todas as pessoas precisam de aderir a um clube", answer: "A adesão é uma recomendação do material, não uma necessidade universal." },
        { review: "a validade dos preços apresentados", scenario: "escolher hoje um plano usando apenas o preço do PDF", answer: "Os preços são os que aparecem nas capturas e não constituem uma tabela atual confirmada." },
      ],
      es: [
        { review: "la captura de los planes de Clube Esfera", scenario: "comparar los planes Esfera de la imagen", answer: "La página muestra planes y precios ilustrativos, sin confirmar que sigan vigentes." },
        { review: "los nombres de los planes Esfera", scenario: "identificar el nombre de un plan del PDF", answer: "La captura enumera Essencial, Pro, Master, VIP, Premium y Exclusive." },
        { review: "los beneficios del panel lateral de Clube Esfera", scenario: "evaluar un beneficio mencionado en el panel lateral", answer: "El panel menciona transferencias a socios, compra de puntos, descuentos y la opción de potenciar el plan." },
        { review: "la comparación de planes de Clube Livelo", scenario: "comparar los niveles Classic, Special y Plus", answer: "La imagen compara seis planes y muestra puntos mensuales y un precio mensual de ejemplo." },
        { review: "las bonificaciones anuales de la captura de Livelo", scenario: "calcular hoy una bonificación anual con la imagen", answer: "Los porcentajes de la captura son ejemplos del PDF y pueden no reflejar las condiciones actuales." },
        { review: "los puntos mensuales de los planes", scenario: "estimar cuántos puntos da cada plan al mes", answer: "Las imágenes muestran cantidades mensuales distintas según el plan elegido." },
        { review: "la recomendación de suscribirse a un club", scenario: "decidir si todas las personas necesitan una suscripción", answer: "La suscripción es una recomendación del material, no una necesidad universal." },
        { review: "la vigencia de los precios mostrados", scenario: "elegir un plan hoy usando solo el precio del PDF", answer: "Los precios son los de las capturas y no constituyen una lista actual confirmada." },
      ],
      ja: [
        { review: "Clube Esferaのプラン画面", scenario: "画像にあるEsferaのプランを比較する", answer: "ページにはプランと価格の画面例があり、現在も有効とは確認されていません。" },
        { review: "Esferaのプラン名", scenario: "PDFにあるプラン名を見つける", answer: "画面例にはEssencial、Pro、Master、VIP、Premium、Exclusiveが載っています。" },
        { review: "Clube Esferaのサイドパネルにある特典", scenario: "サイドパネルに記載された特典を評価する", answer: "パネルには提携先への移行、ポイント購入、割引、プラン強化の選択肢が記載されています。" },
        { review: "Clube Liveloのプラン比較", scenario: "Classic、Special、Plusの段階を比較する", answer: "画像は6つのプランを比較し、月ごとのポイント数と価格例を示しています。" },
        { review: "Liveloの画面例にある年払いボーナス", scenario: "画像を使って今日の年払いボーナスを計算する", answer: "画面の割合はPDFの例であり、現在の条件とは異なる可能性があります。" },
        { review: "プランごとの月間ポイント数", scenario: "各プランで毎月もらえるポイントを見積もる", answer: "画像にはプランごとに異なる月間ポイント数が示されています。" },
        { review: "クラブ加入の提案", scenario: "すべての人がクラブに加入する必要があるか決める", answer: "加入は資料の提案であり、誰にとっても必須という意味ではありません。" },
        { review: "表示された価格が現在も有効か", scenario: "PDFの価格だけで今日のプランを選ぶ", answer: "価格は画面例に載っている値で、現在の料金表とは確認されていません。" },
      ],
      zh: [
        { review: "Clube Esfera 计划截图", scenario: "比较图片中的 Esfera 计划", answer: "页面展示的是计划和价格示例，并未确认目前仍然有效。" },
        { review: "Esfera 计划名称", scenario: "找出 PDF 中展示的一个计划名称", answer: "截图列出了 Essencial、Pro、Master、VIP、Premium 和 Exclusive。" },
        { review: "Clube Esfera 侧栏提到的权益", scenario: "评估侧栏提到的一项权益", answer: "侧栏提到了转入合作伙伴、购买积分、折扣以及升级计划的选项。" },
        { review: "Clube Livelo 计划对比", scenario: "比较 Classic、Special 和 Plus 等级", answer: "图片比较了六种计划，并展示每月积分和月费示例。" },
        { review: "Livelo 截图中的年度奖励", scenario: "今天根据图片计算年度奖励", answer: "截图中的比例只是 PDF 示例，可能不符合当前条件。" },
        { review: "计划展示的月积分数量", scenario: "估算每个计划每月提供多少积分", answer: "图片显示不同计划对应不同的月积分数量。" },
        { review: "加入俱乐部的建议", scenario: "判断是否每个人都需要订阅俱乐部", answer: "订阅是材料中的建议，并非所有人都必须加入。" },
        { review: "所示价格是否仍有效", scenario: "今天只根据 PDF 价格选择计划", answer: "这些价格来自截图示例，并非已确认的当前价目表。" },
      ],
    },
    distractors: {
      "pt-BR": ["Os preços das capturas são garantidamente atuais.", "Todos os clubes têm a mesma quantidade mensal de pontos.", "Assinar é obrigatório para qualquer pessoa que acumule milhas.", "O painel confirma que todo benefício está disponível sem condições."],
      en: ["The screenshot prices are guaranteed to be current.", "All clubs give the same number of points each month.", "A subscription is required for everyone who earns miles.", "The panel confirms every benefit is available without conditions."],
      "pt-PT": ["Os preços das capturas estão garantidamente atualizados.", "Todos os clubes dão a mesma quantidade mensal de pontos.", "A adesão é obrigatória para todas as pessoas que acumulam milhas.", "O painel confirma que todas as vantagens estão disponíveis sem condições."],
      es: ["Los precios de las capturas están garantizados como actuales.", "Todos los clubes dan la misma cantidad de puntos al mes.", "La suscripción es obligatoria para todas las personas que acumulan millas.", "El panel confirma que todos los beneficios están disponibles sin condiciones."],
      ja: ["画面の価格は必ず現在も有効です。", "すべてのクラブが毎月同じポイント数を付与します。", "マイルを貯める人は全員加入が必要です。", "条件なしですべての特典を利用できるとパネルが保証しています。"],
      zh: ["截图中的价格保证是当前价格。", "所有俱乐部每月提供的积分都相同。", "所有累积里程的人都必须订阅。", "侧栏确认所有权益都可以无条件使用。"],
    },
  },
  {
    lessonId: "lesson-07-pontos-extras",
    pdf: "ganhar-pontos-extra.pdf",
    pages: [1, 2, 3, 4, 5, 6, 7, 8],
    facts: {
      "pt-BR": [
        { review: "o exemplo da busca por gift card", scenario: "comprar um gift card no Magalu", answer: "O PDF usa a busca por gift card no Magalu como exemplo de compra que pode gerar pontos." },
        { review: "o acesso ao shopping de parceiros", scenario: "acessar o shopping Livelo antes da compra", answer: "A orientação é estar conectado à Livelo ou à Esfera antes de comprar pelo parceiro." },
        { review: "a busca por parceiros no portal", scenario: "procurar ClickBus ou Buser", answer: "O material orienta pesquisar parceiros como ClickBus ou Buser no site da Livelo." },
        { review: "a taxa ilustrada para ClickBus", scenario: "usar hoje a taxa mostrada na captura de ClickBus", answer: "A taxa da captura é apenas um exemplo do PDF e não confirma uma oferta atual." },
        { review: "as marcas de hospedagem mostradas", scenario: "buscar Booking ou Hoteis.com no shopping Livelo", answer: "A página mostra a busca por Booking e Hoteis.com no shopping Livelo." },
        { review: "a taxa ilustrada para Booking", scenario: "considerar atual a taxa de Booking que aparece na imagem", answer: "O valor de pontos mostrado para Booking é um exemplo histórico da captura." },
        { review: "as regras do parceiro e o crédito dos pontos", scenario: "concluir uma compra e ainda não ver os pontos na conta", answer: "O material recomenda conferir as regras do parceiro e aguardar o crédito dos pontos." },
        { review: "os serviços da última página", scenario: "ver Netflix, Prime Video e operadoras na página final", answer: "A página final apenas exibe marcas; não informa taxas ou regras para esses serviços." },
      ],
      en: [
        { review: "the gift-card search example", scenario: "buying a gift card on Magalu", answer: "The PDF uses a Magalu gift-card search as an example of a purchase that may earn points." },
        { review: "access to the partner shopping portal", scenario: "opening Livelo's shopping portal before buying", answer: "The guidance is to be signed in to Livelo or Esfera before shopping through the partner." },
        { review: "searching for partners in the portal", scenario: "looking for ClickBus or Buser", answer: "The material says to search for partners such as ClickBus or Buser on Livelo's website." },
        { review: "the pictured ClickBus rate", scenario: "using the ClickBus rate shown in the screenshot today", answer: "The screenshot rate is only a PDF example and does not confirm a current offer." },
        { review: "the hotel brands shown", scenario: "searching for Booking or Hoteis.com in Livelo shopping", answer: "The page shows searches for Booking and Hoteis.com in Livelo's shopping portal." },
        { review: "the pictured Booking rate", scenario: "treating the Booking rate in the image as current", answer: "The points rate shown for Booking is a historical screenshot example." },
        { review: "partner rules and points credit", scenario: "finishing a purchase but not seeing points in the account yet", answer: "The material recommends checking partner rules and waiting for the points to post." },
        { review: "the services on the last page", scenario: "seeing Netflix, Prime Video, and carriers on the final page", answer: "The last page only displays brands; it gives no rates or rules for those services." },
      ],
      "pt-PT": [
        { review: "o exemplo da pesquisa de gift card", scenario: "comprar um gift card na Magalu", answer: "O PDF usa a pesquisa de um gift card na Magalu como exemplo de compra que pode gerar pontos." },
        { review: "o acesso ao shopping de parceiros", scenario: "abrir o shopping da Livelo antes de comprar", answer: "A indicação é iniciar sessão na Livelo ou na Esfera antes de comprar através do parceiro." },
        { review: "a pesquisa de parceiros no portal", scenario: "procurar a ClickBus ou a Buser", answer: "O material recomenda pesquisar parceiros como a ClickBus ou a Buser no site da Livelo." },
        { review: "a taxa ilustrada para a ClickBus", scenario: "usar hoje a taxa da ClickBus mostrada na captura", answer: "A taxa da captura é apenas um exemplo do PDF e não confirma uma oferta atual." },
        { review: "as marcas de alojamento apresentadas", scenario: "pesquisar Booking ou Hoteis.com no shopping da Livelo", answer: "A página mostra a pesquisa de Booking e Hoteis.com no shopping da Livelo." },
        { review: "a taxa ilustrada para a Booking", scenario: "considerar atual a taxa da Booking que surge na imagem", answer: "O valor de pontos indicado para a Booking é um exemplo histórico da captura." },
        { review: "as regras do parceiro e o crédito dos pontos", scenario: "terminar uma compra sem ver ainda os pontos na conta", answer: "O material recomenda consultar as regras do parceiro e aguardar o crédito dos pontos." },
        { review: "os serviços da última página", scenario: "ver Netflix, Prime Video e operadoras na página final", answer: "A página final apenas apresenta marcas; não indica taxas nem regras para esses serviços." },
      ],
      es: [
        { review: "el ejemplo de búsqueda de una tarjeta regalo", scenario: "comprar una tarjeta regalo en Magalu", answer: "El PDF usa la búsqueda de una tarjeta regalo en Magalu como ejemplo de compra que puede generar puntos." },
        { review: "el acceso al portal de compras asociadas", scenario: "abrir el portal de compras de Livelo antes de comprar", answer: "La indicación es iniciar sesión en Livelo o Esfera antes de comprar mediante el socio." },
        { review: "la búsqueda de socios en el portal", scenario: "buscar ClickBus o Buser", answer: "El material indica buscar socios como ClickBus o Buser en el sitio de Livelo." },
        { review: "la tasa ilustrada para ClickBus", scenario: "usar hoy la tasa de ClickBus de la captura", answer: "La tasa de la captura es solo un ejemplo del PDF y no confirma una oferta vigente." },
        { review: "las marcas de alojamiento mostradas", scenario: "buscar Booking o Hoteis.com en el portal de Livelo", answer: "La página muestra búsquedas de Booking y Hoteis.com en el portal de Livelo." },
        { review: "la tasa ilustrada para Booking", scenario: "considerar vigente la tasa de Booking de la imagen", answer: "La cantidad de puntos de Booking es un ejemplo histórico de la captura." },
        { review: "las reglas del socio y el abono de puntos", scenario: "terminar una compra sin ver aún los puntos en la cuenta", answer: "El material recomienda revisar las reglas del socio y esperar a que se abonen los puntos." },
        { review: "los servicios de la última página", scenario: "ver Netflix, Prime Video y operadoras en la página final", answer: "La página final solo muestra marcas; no indica tasas ni reglas para esos servicios." },
      ],
      ja: [
        { review: "ギフトカード検索の例", scenario: "Magaluでギフトカードを購入する", answer: "PDFでは、ポイント獲得につながる買い物の例としてMagaluでのギフトカード検索を示しています。" },
        { review: "提携ショッピングサイトへのログイン", scenario: "購入前にLiveloのショッピングサイトを開く", answer: "提携先で購入する前にLiveloまたはEsferaへログインするよう案内されています。" },
        { review: "ポータルでの提携先検索", scenario: "ClickBusまたはBuserを探す", answer: "資料ではLiveloのサイトでClickBusやBuserなどの提携先を検索するよう案内しています。" },
        { review: "ClickBusの画面例のポイント率", scenario: "今日、ClickBusの画面にあるポイント率を使う", answer: "画面のポイント率はPDFの例にすぎず、現在のオファーを示すものではありません。" },
        { review: "掲載された宿泊ブランド", scenario: "LiveloショッピングでBookingやHoteis.comを検索する", answer: "ページにはLiveloショッピングでBookingとHoteis.comを検索する例があります。" },
        { review: "Bookingの画面例のポイント率", scenario: "画像のBookingのポイント率を現在も有効と考える", answer: "Bookingのポイント数は画面にある過去の例です。" },
        { review: "提携先の規則とポイント付与", scenario: "購入後すぐにはアカウントにポイントが表示されない", answer: "提携先の規則を確認し、ポイント付与を待つよう資料は勧めています。" },
        { review: "最後のページにあるサービス", scenario: "最後のページでNetflix、Prime Video、通信会社を見る", answer: "最後のページはブランドを表示するだけで、サービスのポイント率や規則はありません。" },
      ],
      zh: [
        { review: "礼品卡搜索示例", scenario: "在 Magalu 购买礼品卡", answer: "PDF 以在 Magalu 搜索礼品卡为例，说明这类购物可能获得积分。" },
        { review: "访问合作购物平台", scenario: "购买前打开 Livelo 购物平台", answer: "材料提示通过合作商家购物前应登录 Livelo 或 Esfera。" },
        { review: "在平台中搜索合作商家", scenario: "搜索 ClickBus 或 Buser", answer: "材料建议在 Livelo 网站搜索 ClickBus 或 Buser 等合作商家。" },
        { review: "ClickBus 截图中的积分比例", scenario: "今天使用 ClickBus 截图里显示的比例", answer: "截图比例只是 PDF 示例，并不能证明当前仍有该优惠。" },
        { review: "展示的住宿品牌", scenario: "在 Livelo 购物平台搜索 Booking 或 Hoteis.com", answer: "页面展示了在 Livelo 购物平台搜索 Booking 和 Hoteis.com 的例子。" },
        { review: "Booking 截图中的积分比例", scenario: "把图片中的 Booking 比例当作当前条件", answer: "Booking 显示的积分数只是截图中的历史示例。" },
        { review: "合作商家规则与积分到账", scenario: "完成购物后暂时还看不到积分", answer: "材料建议先查看合作商家规则，并等待积分入账。" },
        { review: "最后一页展示的服务", scenario: "在最后一页看到 Netflix、Prime Video 和运营商", answer: "最后一页只展示品牌，没有说明这些服务的积分比例或规则。" },
      ],
    },
    distractors: {
      "pt-BR": ["A captura prova que a oferta está ativa hoje.", "Os pontos devem aparecer antes de qualquer confirmação.", "Não é necessário seguir as regras do parceiro.", "O material diz para transferir pontos para uma conta bancária."],
      en: ["The screenshot proves the offer is active today.", "Points must appear before any confirmation.", "There is no need to follow partner rules.", "The material says to transfer points to a bank account."],
      "pt-PT": ["A captura prova que a oferta está ativa hoje.", "Os pontos têm de surgir antes de qualquer confirmação.", "Não é necessário seguir as regras do parceiro.", "O material recomenda transferir pontos para uma conta bancária."],
      es: ["La captura demuestra que la oferta está activa hoy.", "Los puntos deben aparecer antes de cualquier confirmación.", "No es necesario seguir las reglas del socio.", "El material indica transferir puntos a una cuenta bancaria."],
      ja: ["画面例は今日もオファーが有効だと証明しています。", "確認前にポイントが表示されるはずです。", "提携先の規則に従う必要はありません。", "資料はポイントを銀行口座へ移すよう案内しています。"],
      zh: ["截图证明该优惠今天仍有效。", "任何确认前积分都必须显示。", "无需遵守合作商家的规则。", "材料建议把积分转入银行账户。"],
    },
  },
  {
    lessonId: "lesson-09-compra-de-pontos", pdf: "compra-de-pontos.pdf", pages: [1, 1, 2, 3, 4, 4, 5, 1],
    facts: {
      "pt-BR": [
        { review: "a compra pelo aplicativo PaGol", scenario: "comprar pontos no aplicativo PaGol", answer: "O material apresenta etapas de compra pelo aplicativo PaGol e informa que as milhas podem ir para a Smiles após a confirmação." },
        { review: "o destino das milhas compradas na PaGol", scenario: "verificar onde as milhas da compra serão creditadas", answer: "Segundo o material, as milhas podem ser creditadas diretamente na Smiles após a confirmação." },
        { review: "as categorias de desconto da LATAM Pass", scenario: "comparar as opções de compra exibidas na LATAM Pass", answer: "A captura da LATAM Pass mostra categorias ou condições de desconto para a compra de pontos." },
        { review: "o limite exibido na captura da Azul", scenario: "usar hoje o limite de até 100 mil pontos da captura", answer: "O limite e o parcelamento são exemplos da captura, não garantia das condições atuais." },
        { review: "as opções de compra na Livelo", scenario: "comprar pontos para si ou para outra pessoa", answer: "A tela apresenta as opções Para você e Para um amigo, além de um campo de cupom." },
        { review: "os valores exibidos nas telas de compra", scenario: "usar os valores do PDF como preço atual", answer: "Os valores são exemplos das capturas e devem ser conferidos na oferta vigente." },
        { review: "a página da Azul Viagens", scenario: "confundir a página de pacotes com uma tela de compra de pontos", answer: "A página da Azul Viagens mostrada é de pacotes de viagem, não de compra de pontos." },
        { review: "a verificação de campanhas antes da compra", scenario: "decidir se deve comprar durante uma promoção", answer: "O material sugere acompanhar promoções, mas é necessário conferir as regras e condições atuais." },
      ],
      en: [
        { review: "buying through the PaGol app", scenario: "buying points in the PaGol app", answer: "The material shows purchase steps in PaGol and says miles may go to Smiles after confirmation." },
        { review: "where PaGol miles are credited", scenario: "checking where a PaGol purchase will be credited", answer: "According to the material, miles may be credited directly to Smiles after confirmation." },
        { review: "LATAM Pass discount categories", scenario: "comparing purchase options shown by LATAM Pass", answer: "The LATAM Pass screenshot shows discount categories or terms for buying points." },
        { review: "the limit in the Azul screenshot", scenario: "using the screenshot's up-to-100,000-point limit today", answer: "The limit and installments are screenshot examples, not a guarantee of current terms." },
        { review: "Livelo purchase options", scenario: "buying points for yourself or another person", answer: "The screen shows For you and For a friend options, plus a coupon field." },
        { review: "amounts shown on purchase screens", scenario: "using PDF amounts as today's price", answer: "The amounts are screenshot examples and must be checked against the current offer." },
        { review: "the Azul Viagens page", scenario: "mistaking a travel-package page for a points-purchase screen", answer: "The Azul Viagens page shown is for travel packages, not buying points." },
        { review: "checking campaigns before purchasing", scenario: "deciding whether to buy during a promotion", answer: "The material suggests following promotions while checking current rules and terms." },
      ],
      "pt-PT": [
        { review: "a compra através da aplicação PaGol", scenario: "comprar pontos na aplicação PaGol", answer: "O material apresenta etapas de compra na PaGol e indica que as milhas podem seguir para a Smiles após a confirmação." },
        { review: "o destino das milhas compradas na PaGol", scenario: "confirmar onde serão creditadas as milhas da compra", answer: "Segundo o material, as milhas podem ser creditadas diretamente na Smiles após a confirmação." },
        { review: "as categorias de desconto da LATAM Pass", scenario: "comparar as opções de compra da LATAM Pass", answer: "A captura mostra categorias ou condições de desconto na compra de pontos." },
        { review: "o limite apresentado na captura da Azul", scenario: "usar hoje o limite de até 100 mil pontos da captura", answer: "O limite e o pagamento em prestações são exemplos, não uma garantia das condições atuais." },
        { review: "as opções de compra da Livelo", scenario: "comprar pontos para si ou para outra pessoa", answer: "O ecrã apresenta as opções Para si e Para um amigo, além de um campo de cupão." },
        { review: "os valores apresentados nos ecrãs", scenario: "usar os valores do PDF como preço atual", answer: "Os valores são exemplos das capturas e devem ser confirmados na oferta em vigor." },
        { review: "a página da Azul Viagens", scenario: "confundir a página de pacotes com a compra de pontos", answer: "A página da Azul Viagens mostrada é de pacotes de viagem, não de compra de pontos." },
        { review: "a consulta de campanhas antes da compra", scenario: "decidir se deve comprar durante uma promoção", answer: "O material sugere acompanhar promoções, mas é preciso confirmar as regras em vigor." },
      ],
      es: [
        { review: "la compra desde la aplicación PaGol", scenario: "comprar puntos en la aplicación PaGol", answer: "El material muestra pasos de compra en PaGol e indica que las millas pueden pasar a Smiles tras la confirmación." },
        { review: "el destino de las millas compradas en PaGol", scenario: "comprobar dónde se acreditarán las millas", answer: "Según el material, las millas pueden acreditarse directamente en Smiles después de confirmar." },
        { review: "las categorías de descuento de LATAM Pass", scenario: "comparar las opciones de compra de LATAM Pass", answer: "La captura muestra categorías o condiciones de descuento para comprar puntos." },
        { review: "el límite de la captura de Azul", scenario: "usar hoy el límite de hasta 100.000 puntos", answer: "El límite y las cuotas son ejemplos, no una garantía de las condiciones actuales." },
        { review: "las opciones de compra de Livelo", scenario: "comprar puntos para uno mismo o para otra persona", answer: "La pantalla muestra Para ti y Para un amigo, además de un campo de cupón." },
        { review: "los importes mostrados en las pantallas", scenario: "usar los importes del PDF como precio actual", answer: "Los importes son ejemplos y deben comprobarse en la oferta vigente." },
        { review: "la página de Azul Viagens", scenario: "confundir la página de paquetes con la compra de puntos", answer: "La página mostrada es de paquetes de viaje, no de compra de puntos." },
        { review: "comprobar campañas antes de comprar", scenario: "decidir si comprar durante una promoción", answer: "El material sugiere seguir promociones y comprobar las reglas actuales." },
      ],
      ja: [
        { review: "PaGolアプリでの購入", scenario: "PaGolアプリでポイントを購入する", answer: "資料はPaGolでの購入手順を示し、確認後にマイルがSmilesへ進む場合があると説明しています。" },
        { review: "PaGolで購入したマイルの付与先", scenario: "購入したマイルの付与先を確認する", answer: "資料によると、確認後にマイルがSmilesへ直接付与される場合があります。" },
        { review: "LATAM Passの割引カテゴリー", scenario: "LATAM Passの購入条件を比較する", answer: "画面例にはポイント購入の割引カテゴリーまたは条件が示されています。" },
        { review: "Azulの画面例にある上限", scenario: "画面例の最大10万ポイントを今日使う", answer: "上限や分割払いは画面例であり、現在の条件を保証しません。" },
        { review: "Liveloの購入オプション", scenario: "自分または他の人のために購入する", answer: "画面には「自分用」と「友人用」の選択肢とクーポン欄があります。" },
        { review: "購入画面に表示された金額", scenario: "PDFの金額を現在の価格として使う", answer: "表示金額は画面例なので、現在のオファーで確認する必要があります。" },
        { review: "Azul Viagensのページ", scenario: "旅行パッケージのページをポイント購入画面と取り違える", answer: "資料のページは旅行パッケージ用で、ポイント購入画面ではありません。" },
        { review: "購入前のキャンペーン確認", scenario: "キャンペーン中に購入するか判断する", answer: "資料はキャンペーン確認を勧めていますが、現在の規則と条件の確認が必要です。" },
      ],
      zh: [
        { review: "通过 PaGol 应用购买", scenario: "在 PaGol 应用中购买积分", answer: "材料展示 PaGol 的购买步骤，并说明确认后里程可能进入 Smiles。" },
        { review: "PaGol 购买里程的入账位置", scenario: "确认购买的里程会记入哪里", answer: "根据材料，确认后里程可能直接记入 Smiles。" },
        { review: "LATAM Pass 的折扣类别", scenario: "比较 LATAM Pass 展示的购买选项", answer: "截图展示了购买积分的折扣类别或条件。" },
        { review: "Azul 截图中的上限", scenario: "今天使用截图中的最多十万积分上限", answer: "上限和分期只是截图示例，不保证当前条件仍然如此。" },
        { review: "Livelo 的购买选项", scenario: "为自己或他人购买积分", answer: "页面提供“为自己”和“送给朋友”的选项，并有优惠码栏。" },
        { review: "购买页面展示的金额", scenario: "把 PDF 金额当作当前价格", answer: "这些金额是截图示例，应以当前优惠页面为准。" },
        { review: "Azul Viagens 页面", scenario: "把旅行套餐页误认为积分购买页", answer: "材料中的页面是旅行套餐页，不是积分购买页面。" },
        { review: "购买前核对促销", scenario: "决定是否在促销期间购买", answer: "材料建议关注促销，但仍需核对当前规则和条件。" },
      ],
    },
    distractors: {
      "pt-BR": ["O crédito é garantido antes da confirmação.", "A Azul Viagens vende pontos nessa página.", "Os valores são preços atuais garantidos.", "Não é preciso conferir as regras da promoção."],
      en: ["Credit is guaranteed before confirmation.", "Azul Viagens sells points on that page.", "The amounts are guaranteed current prices.", "Promotion rules do not need to be checked."],
      "pt-PT": ["O crédito é garantido antes da confirmação.", "A Azul Viagens vende pontos nessa página.", "Os valores são preços atuais garantidos.", "Não é necessário confirmar as regras da promoção."],
      es: ["El abono está garantizado antes de confirmar.", "Azul Viagens vende puntos en esa página.", "Los importes son precios actuales garantizados.", "No hace falta comprobar las reglas."],
      ja: ["確認前の付与が保証されています。", "そのページでAzul Viagensがポイントを販売しています。", "画面例の金額は現在価格として保証されています。", "キャンペーン規則の確認は不要です。"],
      zh: ["确认前保证入账。", "Azul Viagens 页面销售积分。", "截图金额保证是当前价格。", "无需核对促销规则。"],
    },
  },
  {
    lessonId: "lesson-10-transferencia-de-pontos", pdf: "transferencia-de-pontos.pdf", pages: [1, 2, 3, 4, 2, 1, 3, 1],
    facts: {
      "pt-BR": [
        { review: "o cadastro na Livelo e na Esfera", scenario: "começar a acumular pontos nesses programas", answer: "O PDF apresenta o cadastro gratuito na Livelo e na Esfera como etapa inicial." },
        { review: "a campanha Esfera–TudoAzul mostrada", scenario: "usar hoje o bônus da captura", answer: "A captura mostra uma campanha antiga; bônus e prazo não representam oferta atual." },
        { review: "os percentuais de bônus", scenario: "tratar um percentual do PDF como garantia para toda transferência", answer: "Os percentuais são exemplos de campanhas e dependem das regras de cada oferta." },
        { review: "as listas de percentuais do material", scenario: "combinar valores de listas distintas", answer: "As listas apresentam valores diferentes e não formam uma tabela atual única confirmada." },
        { review: "o prazo na imagem da campanha", scenario: "considerar vigente o prazo mostrado na captura", answer: "O prazo pertence à campanha retratada e não confirma uma oferta ativa hoje." },
        { review: "a necessidade de assinar um clube", scenario: "decidir se toda transferência exige assinatura", answer: "A assinatura é sugerida, mas não aparece como requisito universal para transferir." },
        { review: "a conferência das regras da campanha", scenario: "participar de uma transferência bonificada", answer: "É preciso conferir as regras oficiais, a elegibilidade e as condições antes de transferir." },
        { review: "a confirmação do destino dos pontos", scenario: "transferir sem verificar o programa de destino", answer: "O destino e as regras devem ser verificados antes de confirmar a transferência." },
      ],
      en: [
        { review: "registration with Livelo and Esfera", scenario: "starting to earn points in these programs", answer: "The PDF presents free registration with Livelo and Esfera as an initial step." },
        { review: "the Esfera–TudoAzul campaign shown", scenario: "using the screenshot bonus today", answer: "The screenshot shows an old campaign; its bonus and deadline are not a current offer." },
        { review: "the bonus percentages", scenario: "treating a PDF percentage as guaranteed for every transfer", answer: "The percentages are campaign examples and depend on each offer's rules." },
        { review: "the percentage lists in the material", scenario: "combining values from separate lists", answer: "The lists show different values and do not make one confirmed current table." },
        { review: "the campaign deadline in the image", scenario: "treating the screenshot deadline as current", answer: "The deadline belongs to the pictured campaign and does not confirm an active offer." },
        { review: "whether a club subscription is required", scenario: "deciding if every transfer requires a subscription", answer: "A subscription is suggested, not stated as a universal transfer requirement." },
        { review: "checking campaign terms", scenario: "joining a bonus transfer", answer: "Check official rules, eligibility, and campaign terms before transferring." },
        { review: "confirming the points destination", scenario: "transferring without checking the destination program", answer: "Check the destination and rules before confirming a transfer." },
      ],
      "pt-PT": [
        { review: "o registo na Livelo e na Esfera", scenario: "começar a acumular pontos nestes programas", answer: "O PDF apresenta o registo gratuito na Livelo e na Esfera como etapa inicial." },
        { review: "a campanha Esfera–TudoAzul apresentada", scenario: "usar hoje o bónus da captura", answer: "A captura mostra uma campanha antiga; o bónus e o prazo não são uma oferta atual." },
        { review: "as percentagens de bónus", scenario: "considerar uma percentagem garantida em todas as transferências", answer: "As percentagens são exemplos e dependem das regras de cada campanha." },
        { review: "as listas de percentagens do material", scenario: "combinar valores de listas diferentes", answer: "As listas têm valores diferentes e não formam uma tabela atual confirmada." },
        { review: "o prazo na imagem", scenario: "considerar atual o prazo da captura", answer: "O prazo pertence à campanha retratada e não confirma uma oferta ativa." },
        { review: "a necessidade de aderir a um clube", scenario: "decidir se todas as transferências exigem adesão", answer: "A adesão é sugerida, mas não é apresentada como requisito universal." },
        { review: "a consulta das regras da campanha", scenario: "participar numa transferência bonificada", answer: "Consulte regras oficiais, elegibilidade e condições antes de transferir." },
        { review: "a confirmação do destino dos pontos", scenario: "transferir sem verificar o programa de destino", answer: "O destino e as regras devem ser confirmados antes de validar a transferência." },
      ],
      es: [
        { review: "el registro en Livelo y Esfera", scenario: "empezar a acumular puntos en esos programas", answer: "El PDF presenta el registro gratuito en Livelo y Esfera como paso inicial." },
        { review: "la campaña Esfera–TudoAzul mostrada", scenario: "usar hoy el bono de la captura", answer: "La captura muestra una campaña antigua; el bono y el plazo no son una oferta actual." },
        { review: "los porcentajes de bono", scenario: "considerar garantizado un porcentaje para toda transferencia", answer: "Los porcentajes son ejemplos y dependen de las reglas de cada oferta." },
        { review: "las listas de porcentajes", scenario: "combinar valores de listas distintas", answer: "Las listas muestran valores distintos y no forman una tabla actual confirmada." },
        { review: "el plazo de la imagen", scenario: "considerar vigente el plazo de la captura", answer: "El plazo pertenece a la campaña ilustrada y no confirma una oferta activa." },
        { review: "si hace falta suscribirse a un club", scenario: "decidir si toda transferencia exige suscripción", answer: "La suscripción se sugiere, pero no es un requisito universal indicado." },
        { review: "comprobar las reglas de la campaña", scenario: "participar en una transferencia con bono", answer: "Comprueba reglas oficiales, elegibilidad y condiciones antes de transferir." },
        { review: "confirmar el destino de los puntos", scenario: "transferir sin revisar el programa de destino", answer: "Hay que revisar el destino y las reglas antes de confirmar." },
      ],
      ja: [
        { review: "LiveloとEsferaへの登録", scenario: "これらのプログラムでポイントを貯め始める", answer: "PDFではLiveloとEsferaへの無料登録を最初の手順として紹介しています。" },
        { review: "表示されたEsfera–TudoAzulキャンペーン", scenario: "画面例のボーナスを今日利用する", answer: "画面例は過去のキャンペーンで、ボーナスや期限は現在のオファーではありません。" },
        { review: "ボーナス率", scenario: "PDFの割合がすべての移行で保証されると考える", answer: "割合はキャンペーン例で、各オファーの規則によって異なります。" },
        { review: "資料内の割合リスト", scenario: "別々のリストの値を組み合わせる", answer: "リストには異なる値があり、確認済みの現在の表ではありません。" },
        { review: "画像にあるキャンペーン期限", scenario: "画面例の期限を現在も有効とみなす", answer: "期限は掲載されたキャンペーンのもので、現在の実施を示しません。" },
        { review: "移行時のクラブ加入の必要性", scenario: "すべての移行に加入が必要か判断する", answer: "加入は提案であり、すべての移行に必須とはされていません。" },
        { review: "キャンペーン規則の確認", scenario: "ボーナス移行に参加する", answer: "移行前に公式規則、対象条件、キャンペーン条件を確認します。" },
        { review: "ポイントの移行先確認", scenario: "移行先を確認せずに移行する", answer: "確定前に移行先と規則を確認します。" },
      ],
      zh: [
        { review: "注册 Livelo 和 Esfera", scenario: "开始在这些计划中累积积分", answer: "PDF 将免费注册 Livelo 和 Esfera 作为起始步骤。" },
        { review: "展示的 Esfera–TudoAzul 活动", scenario: "今天使用截图中的奖励", answer: "截图是旧活动，奖励和截止日期不代表当前优惠。" },
        { review: "奖励比例", scenario: "认为 PDF 中的比例适用于每次转入", answer: "这些比例是活动示例，取决于每项优惠的规则。" },
        { review: "材料中的比例列表", scenario: "合并不同列表中的数值", answer: "列表数值不同，并未构成一张已确认的当前表。" },
        { review: "图片中的活动截止日期", scenario: "把截图日期当作当前有效期限", answer: "该日期属于截图中的活动，不能证明当前仍有效。" },
        { review: "转入是否必须订阅俱乐部", scenario: "判断每次转入是否都需要订阅", answer: "材料建议订阅，但没有说订阅是所有转入的通用要求。" },
        { review: "核对活动规则", scenario: "参加奖励转入活动", answer: "转入前应核对官方规则、参与资格和活动条件。" },
        { review: "确认积分转入目标", scenario: "不核对目标计划就转入", answer: "确认转入前应检查目标计划和相关规则。" },
      ],
    },
    distractors: {
      "pt-BR": ["O bônus antigo vale automaticamente hoje.", "O prazo da captura continua ativo sem consulta.", "Assinar clube é obrigatório para todos.", "O destino dos pontos não precisa ser conferido."],
      en: ["The old bonus automatically applies today.", "The screenshot deadline remains active without checking.", "Everyone must subscribe to a club.", "The points destination does not need checking."],
      "pt-PT": ["O bónus antigo aplica-se automaticamente hoje.", "O prazo da captura continua ativo sem confirmação.", "Toda a gente tem de aderir a um clube.", "Não é necessário confirmar o destino dos pontos."],
      es: ["El bono antiguo se aplica automáticamente hoy.", "El plazo de la captura sigue activo sin comprobarlo.", "Todos deben suscribirse a un club.", "No hace falta comprobar el destino de los puntos."],
      ja: ["古いボーナスは今日も自動適用されます。", "画面の期限は確認なしで有効です。", "全員がクラブに加入する必要があります。", "移行先を確認する必要はありません。"],
      zh: ["旧奖励今天会自动适用。", "截图期限无需核对仍然有效。", "所有人都必须订阅俱乐部。", "无需核对积分转入目标。"],
    },
  },
  {
    lessonId: "lesson-11-comprar-milhas", pdf: "comprar-milhas.pdf", pages: [1, 1, 3, 2, 3, 4, 4, 4],
    facts: {
      "pt-BR": [
        { review: "a busca de voos na Smiles", scenario: "pesquisar ida e volta ou apenas ida", answer: "O material mostra opções de busca na Smiles para ida e volta ou apenas ida." },
        { review: "a escolha de pagamento em milhas", scenario: "selecionar um resgate com milhas Smiles", answer: "A tela apresentada permite buscar e selecionar voos usando milhas Smiles." },
        { review: "a procura por códigos promocionais", scenario: "usar um código sem verificar suas regras", answer: "O PDF sugere procurar códigos promocionais, mas é necessário conferir validade e condições." },
        { review: "os dados do voo BSB–GRU", scenario: "usar hoje os horários e milhas da captura", answer: "Horários, duração e milhas do trecho BSB–GRU são dados do exemplo capturado." },
        { review: "a opção de milhas e dinheiro da LATAM", scenario: "comparar o pagamento combinado", answer: "A captura da LATAM mostra uma modalidade que combina milhas e dinheiro." },
        { review: "as categorias tarifárias da LATAM", scenario: "comparar Light, Standard, Full e Premium Economy", answer: "A tela compara categorias com valores e condições diferentes." },
        { review: "a comparação entre milhas e dinheiro", scenario: "escolher uma tarifa olhando apenas as milhas", answer: "A captura exibe milhas e valores em dinheiro; ambos devem ser considerados." },
        { review: "a disponibilidade dos voos ilustrados", scenario: "assumir que os voos do PDF estão disponíveis agora", answer: "As capturas são exemplos e não confirmam disponibilidade ou preços atuais." },
      ],
      en: [
        { review: "searching for flights on Smiles", scenario: "searching for a round trip or one-way flight", answer: "The material shows Smiles search options for round trips or one-way trips." },
        { review: "choosing payment with miles", scenario: "selecting a Smiles miles redemption", answer: "The screen lets users search and select flights using Smiles miles." },
        { review: "looking for promo codes", scenario: "using a code without checking its rules", answer: "The PDF suggests finding promo codes, while checking validity and terms." },
        { review: "the BSB–GRU flight details", scenario: "using the screenshot's times and miles today", answer: "The BSB–GRU times, duration, and miles are example screenshot data." },
        { review: "LATAM's miles-and-cash option", scenario: "comparing the combined payment option", answer: "The LATAM screenshot shows a payment method combining miles and cash." },
        { review: "LATAM fare categories", scenario: "comparing Light, Standard, Full, and Premium Economy", answer: "The screen compares fare categories with different amounts and terms." },
        { review: "comparing miles and cash", scenario: "choosing a fare by looking only at miles", answer: "The screenshot shows miles and cash amounts, so consider both." },
        { review: "availability of the illustrated flights", scenario: "assuming the PDF flights are currently available", answer: "The screenshots are examples and do not confirm current availability or prices." },
      ],
      "pt-PT": [
        { review: "a pesquisa de voos na Smiles", scenario: "pesquisar ida e volta ou apenas ida", answer: "O material mostra opções de pesquisa na Smiles para ida e volta ou apenas ida." },
        { review: "a escolha de pagamento com milhas", scenario: "selecionar um resgate com milhas Smiles", answer: "O ecrã permite pesquisar e selecionar voos com milhas Smiles." },
        { review: "a procura de códigos promocionais", scenario: "usar um código sem verificar as regras", answer: "O PDF sugere procurar códigos, mas é necessário confirmar validade e condições." },
        { review: "os dados do voo BSB–GRU", scenario: "usar hoje os horários e as milhas da captura", answer: "Os horários, a duração e as milhas são dados do exemplo capturado." },
        { review: "a opção de milhas e dinheiro da LATAM", scenario: "comparar o pagamento combinado", answer: "A captura mostra uma modalidade que combina milhas e dinheiro." },
        { review: "as categorias tarifárias LATAM", scenario: "comparar Light, Standard, Full e Premium Economy", answer: "O ecrã compara categorias com valores e condições diferentes." },
        { review: "a comparação entre milhas e dinheiro", scenario: "escolher olhando apenas para as milhas", answer: "A captura apresenta milhas e valores em dinheiro; ambos devem ser considerados." },
        { review: "a disponibilidade dos voos apresentados", scenario: "assumir que os voos do PDF estão disponíveis", answer: "As capturas são exemplos e não confirmam disponibilidade ou preços atuais." },
      ],
      es: [
        { review: "la búsqueda de vuelos en Smiles", scenario: "buscar ida y vuelta o solo ida", answer: "El material muestra opciones de búsqueda en Smiles para ida y vuelta o solo ida." },
        { review: "la elección del pago con millas", scenario: "seleccionar un canje con millas Smiles", answer: "La pantalla permite buscar y seleccionar vuelos con millas Smiles." },
        { review: "buscar códigos promocionales", scenario: "usar un código sin revisar sus reglas", answer: "El PDF sugiere buscar códigos, pero hay que comprobar vigencia y condiciones." },
        { review: "los datos del vuelo BSB–GRU", scenario: "usar hoy los horarios y millas de la captura", answer: "Los horarios, la duración y las millas son datos del ejemplo." },
        { review: "la opción de millas y dinero de LATAM", scenario: "comparar el pago combinado", answer: "La captura muestra una modalidad que combina millas y dinero." },
        { review: "las categorías tarifarias de LATAM", scenario: "comparar Light, Standard, Full y Premium Economy", answer: "La pantalla compara categorías con importes y condiciones diferentes." },
        { review: "comparar millas e importe en efectivo", scenario: "elegir mirando solo las millas", answer: "La captura muestra millas e importes en efectivo; hay que considerar ambos." },
        { review: "la disponibilidad de los vuelos ilustrados", scenario: "suponer que los vuelos del PDF siguen disponibles", answer: "Las capturas son ejemplos y no confirman disponibilidad ni precios actuales." },
      ],
      ja: [
        { review: "Smilesでのフライト検索", scenario: "往復または片道を検索する", answer: "資料ではSmilesで往復または片道を検索する選択肢が示されています。" },
        { review: "マイルでの支払い選択", scenario: "Smilesマイルでの特典航空券を選ぶ", answer: "画面例ではSmilesマイルを使ってフライトを検索・選択できます。" },
        { review: "プロモーションコードの検索", scenario: "規則を確認せずコードを使う", answer: "PDFはコードを探すことを提案していますが、有効性と条件の確認が必要です。" },
        { review: "BSB–GRU便の情報", scenario: "画面例の時刻とマイル数を今日使う", answer: "時刻、所要時間、マイル数は画面例のデータです。" },
        { review: "LATAMのマイルと現金の選択肢", scenario: "組み合わせ支払いを比較する", answer: "画面例にはマイルと現金を組み合わせる方法があります。" },
        { review: "LATAMの運賃カテゴリー", scenario: "Light、Standard、Full、Premium Economyを比べる", answer: "画面は金額や条件が異なる運賃カテゴリーを比較しています。" },
        { review: "マイルと現金額の比較", scenario: "マイル数だけを見て運賃を選ぶ", answer: "画面にはマイルと現金額の両方があるため、両方を考慮します。" },
        { review: "例示された便の空席状況", scenario: "PDFの便が今も予約できると思い込む", answer: "画面例は現在の空席や価格を保証しません。" },
      ],
      zh: [
        { review: "在 Smiles 搜索航班", scenario: "搜索往返或单程航班", answer: "材料展示了在 Smiles 搜索往返或单程航班的选项。" },
        { review: "选择使用里程付款", scenario: "选择使用 Smiles 里程兑换", answer: "页面允许使用 Smiles 里程搜索并选择航班。" },
        { review: "查找促销代码", scenario: "不核对规则就使用代码", answer: "PDF 建议寻找促销代码，但需要核对有效期和条件。" },
        { review: "BSB–GRU 航班信息", scenario: "今天使用截图中的时间和里程数", answer: "时间、时长和里程数只是截图示例数据。" },
        { review: "LATAM 的里程加现金选项", scenario: "比较组合付款方式", answer: "截图展示了里程与现金组合付款的方式。" },
        { review: "LATAM 票价类别", scenario: "比较 Light、Standard、Full 和 Premium Economy", answer: "页面比较了金额和条件不同的票价类别。" },
        { review: "比较里程和现金金额", scenario: "只看里程数选择票价", answer: "截图同时显示里程和现金金额，应综合考虑两者。" },
        { review: "示例航班的可用性", scenario: "假设 PDF 中的航班目前仍可预订", answer: "截图只是示例，不能确认当前余票或价格。" },
      ],
    },
    distractors: {
      "pt-BR": ["A captura garante disponibilidade e preço atuais.", "A tarifa deve ser escolhida só pelo número de milhas.", "O código promocional elimina a necessidade de ler regras.", "Toda busca exige ida e volta."],
      en: ["The screenshot guarantees current availability and price.", "A fare should be chosen only by miles amount.", "A promo code removes the need to read terms.", "Every search requires a round trip."],
      "pt-PT": ["A captura garante disponibilidade e preço atuais.", "A tarifa deve ser escolhida apenas pelas milhas.", "O código elimina a necessidade de ler regras.", "Todas as pesquisas exigem ida e volta."],
      es: ["La captura garantiza disponibilidad y precio actuales.", "La tarifa debe elegirse solo por las millas.", "El código evita leer las reglas.", "Toda búsqueda exige ida y vuelta."],
      ja: ["画面例は現在の空席と価格を保証します。", "マイル数だけで運賃を選びます。", "コードがあれば条件を読む必要はありません。", "すべての検索で往復が必要です。"],
      zh: ["截图保证当前有票且价格不变。", "只根据里程数选择票价。", "有代码就无需阅读规则。", "每次搜索都必须选择往返。"],
    },
  },
];

export const courseLessonQuestionSetsExtraB = Object.fromEntries(
  lessonSets.map((set) => [set.lessonId, buildQuestions(set)]),
) as Record<string, readonly ReturnType<typeof buildQuestions>[number][]>;
