import "server-only";

import type { LessonLanguage } from "@/lib/course-lessons";
import type {
  CourseLessonLocalizedReading,
  CourseLessonReadingBlock,
  CourseLessonReadingPage,
} from "./course-lesson-reading-types";

type Copy = Record<LessonLanguage, string>;
type DraftBlock =
  | { type: "paragraph"; text: Copy }
  | { type: "list"; title?: Copy; items: readonly Copy[] }
  | {
      type: "table";
      caption?: Copy;
      headers: readonly Copy[];
      rows: readonly (readonly string[])[];
    }
type DraftPage = { sourcePage: number; title: Copy; blocks: readonly DraftBlock[] };

const paragraph = (text: Copy): DraftBlock => ({ type: "paragraph", text });
const list = (title: Copy, items: readonly Copy[]): DraftBlock => ({ type: "list", title, items });
const table = (headers: readonly Copy[], rows: readonly (readonly string[])[], caption?: Copy): DraftBlock => ({
  type: "table",
  headers,
  rows,
  ...(caption ? { caption } : {}),
});

const languages: readonly LessonLanguage[] = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"];

function renderBlock(block: DraftBlock, language: LessonLanguage): CourseLessonReadingBlock {
  if (block.type === "paragraph") return { type: "paragraph", text: block.text[language] };
  if (block.type === "list") {
    return {
      type: "list",
      ...(block.title ? { title: block.title[language] } : {}),
      items: block.items.map((item) => item[language]),
    };
  }
  return {
    type: "table",
    ...(block.caption ? { caption: block.caption[language] } : {}),
    headers: block.headers.map((header) => header[language]),
    rows: block.rows,
  };
}

function renderPage(page: DraftPage, language: LessonLanguage): CourseLessonReadingPage {
  return {
    sourcePage: page.sourcePage,
    title: page.title[language],
    blocks: page.blocks.map((block) => renderBlock(block, language)),
  };
}

const cardSpreadRows = [
  ["1º", "Sicoob", "R$ 5,22", "R$ 5,22", "PTAX do dia", "0%"],
  ["1º", "Unicred", "R$ 5,34", "R$ 5,34", "PTAX do dia anterior", "0%"],
  ["3º", "Inter", "R$ 5,34", "R$ 5,40", "PTAX do dia anterior + 1%", "1,0%"],
  ["3º", "Sicredi", "R$ 5,34", "R$ 5,40", "PTAX do dia anterior + 1%", "1,0%"],
  ["5º", "Banrisul", "R$ 5,34", "R$ 5,50", "PTAX do dia anterior + 3%", "3,0%"],
  ["6º", "Banco do Brasil", "R$ 5,34", "R$ 5,56", "PTAX do dia anterior + 4%", "4,0%"],
  ["6º", "Nubank", "R$ 5,22", "R$ 5,43", "PTAX do dia + 4%", "4,0%"],
  ["6º", "C6 Bank", "R$ 5,22", "R$ 5,43", "PTAX do dia + 4%", "4,0%"],
  ["6º", "BRB Card", "R$ 5,34", "R$ 5,56", "PTAX do dia anterior + 4%", "4,0%"],
  ["10º", "BV", "R$ 5,34", "R$ 5,59", "PTAX do dia anterior + 4,5%", "4,5%"],
  ["11º", "Caixa", "R$ 5,22", "R$ 5,47", "PTAX do dia + 4% a 5%", "4,6%"],
  ["12º", "Porto Seguro", "R$ 5,34", "R$ 5,61", "PTAX do dia anterior + 5%", "5,0%"],
  ["12º", "Banco do Nordeste", "R$ 5,34", "R$ 5,61", "PTAX do dia anterior + 5%", "5,0%"],
  ["12º", "Uniprime", "R$ 5,34", "R$ 5,61", "PTAX do dia anterior + 5%", "5,0%"],
  ["15º", "Bradesco", "R$ 5,22", "R$ 5,50", "PTAX do dia + 5,3%", "5,3%"],
  ["16º", "Itaucard", "R$ 5,22", "R$ 5,51", "PTAX do dia + 5,5%", "5,5%"],
  ["16º", "Credicard", "R$ 5,22", "R$ 5,51", "PTAX do dia + 5,5%", "5,5%"],
  ["18º", "Santander", "R$ 5,34", "R$ 5,66", "PTAX do dia anterior + 6%", "6,0%"],
  ["18º", "Banco PAN", "R$ 5,34", "R$ 5,67", "PTAX do dia anterior + 6%", "6,0%"],
  ["20º", "Safra", "R$ 5,22", "R$ 5,59", "PTAX do dia + 5% a 7%", "7,0%"],
] as const;

const lessonDrafts: Record<string, readonly DraftPage[]> = {
  "lesson-02-como-acumular-milhas": [
    {
      sourcePage: 1,
      title: {
        "pt-BR": "Como acumular milhas?",
        en: "How to earn miles",
        "pt-PT": "Como acumular milhas?",
        es: "¿Cómo acumular millas?",
        ja: "マイルの貯め方",
        zh: "如何累积里程？",
      },
      blocks: [
        paragraph({
          "pt-BR": "O PDF apresenta cinco práticas para acumular pontos e milhas. As taxas e campanhas mencionadas são exemplos do material; confirme as condições atuais com o banco e os programas antes de tomar decisões.",
          en: "The PDF presents five practices for earning points and miles. Rates and campaigns mentioned are examples from the material; check current terms with the bank and programs before making decisions.",
          "pt-PT": "O PDF apresenta cinco práticas para acumular pontos e milhas. As taxas e campanhas mencionadas são exemplos do material; confirme as condições atuais junto do banco e dos programas antes de tomar decisões.",
          es: "El PDF presenta cinco prácticas para acumular puntos y millas. Las tasas y campañas mencionadas son ejemplos del material; confirma las condiciones actuales con el banco y los programas antes de tomar decisiones.",
          ja: "PDFでは、ポイントやマイルを貯める5つの方法を紹介しています。記載された還元率やキャンペーンは資料内の例です。判断する前に、銀行や各プログラムで現在の条件を確認してください。",
          zh: "PDF介绍了五种累积积分和里程的做法。文中提到的比例和活动只是资料中的示例；作出决定前，请向银行和相关计划核实当前条款。",
        }),
        list(
          {
            "pt-BR": "Práticas descritas no material",
            en: "Practices described in the material",
            "pt-PT": "Práticas descritas no material",
            es: "Prácticas descritas en el material",
            ja: "資料に記載された方法",
            zh: "材料中介绍的做法",
          },
          [
            {
              "pt-BR": "Cartão de crédito: verificar com o banco qual cartão se adequa à renda. O PDF cita pontuação de 1,5, 2,2 e 2,5 pontos por dólar como exemplos.",
              en: "Credit card: check with the bank which card fits the person's income. The PDF gives 1.5, 2.2, and 2.5 points per dollar as examples.",
              "pt-PT": "Cartão de crédito: confirmar junto do banco qual o cartão adequado ao rendimento. O PDF cita 1,5, 2,2 e 2,5 pontos por dólar como exemplos.",
              es: "Tarjeta de crédito: consultar con el banco qué tarjeta se ajusta a los ingresos. El PDF cita 1,5, 2,2 y 2,5 puntos por dólar como ejemplos.",
              ja: "クレジットカード：収入に合うカードを銀行に確認する。PDFには1ドルあたり1.5、2.2、2.5ポイントの例があります。",
              zh: "信用卡：向银行确认哪种卡适合自己的收入。PDF以每美元1.5、2.2和2.5积分为例。",
            },
            {
              "pt-BR": "Transferência: enviar pontos do banco para um programa. A dica do PDF é acompanhar promoções com bônus de 80%, 90% ou 100%.",
              en: "Transfers: move bank points to a program. The PDF's tip is to watch for promotions with 80%, 90%, or 100% bonuses.",
              "pt-PT": "Transferências: enviar pontos do banco para um programa. A dica do PDF é acompanhar campanhas com bónus de 80%, 90% ou 100%.",
              es: "Transferencias: enviar puntos del banco a un programa. El consejo del PDF es estar atento a promociones con bonificaciones del 80%, 90% o 100%.",
              ja: "ポイント移行：銀行ポイントをプログラムへ移す。PDFでは80%、90%、100%のボーナスキャンペーンを確認するよう勧めています。",
              zh: "转点：将银行积分转入某个计划。PDF建议关注奖励比例为80%、90%或100%的活动。",
            },
            {
              "pt-BR": "Compras: usar sites parceiros da Livelo ou da Esfera, conforme as regras de cada compra.",
              en: "Shopping: use Livelo or Esfera partner websites, subject to each purchase's rules.",
              "pt-PT": "Compras: utilizar sites parceiros da Livelo ou da Esfera, de acordo com as regras de cada compra.",
              es: "Compras: utilizar los sitios asociados de Livelo o Esfera, según las reglas de cada compra.",
              ja: "買い物：各購入の条件に従い、LiveloまたはEsferaの提携サイトを利用する。",
              zh: "购物：按照每笔购物的规则，通过Livelo或Esfera的合作网站购买。",
            },
            {
              "pt-BR": "Bônus e promoções: acompanhar campanhas de transferência de pontos.",
              en: "Bonuses and promotions: keep track of points-transfer campaigns.",
              "pt-PT": "Bónus e campanhas: acompanhar campanhas de transferência de pontos.",
              es: "Bonificaciones y promociones: seguir las campañas de transferencia de puntos.",
              ja: "ボーナスとキャンペーン：ポイント移行キャンペーンを確認する。",
              zh: "奖励与促销：关注积分转移活动。",
            },
            {
              "pt-BR": "Despesas do dia a dia: o material sugere pagar contas recorrentes, como Netflix e telefone, com cartão de crédito.",
              en: "Everyday expenses: the material suggests paying recurring bills, such as Netflix and phone service, with a credit card.",
              "pt-PT": "Despesas do dia a dia: o material sugere pagar despesas recorrentes, como Netflix e telefone, com cartão de crédito.",
              es: "Gastos cotidianos: el material sugiere pagar gastos recurrentes, como Netflix y teléfono, con tarjeta de crédito.",
              ja: "日常の支出：Netflixや電話料金などの定期支払いをクレジットカードで払う方法を資料が提案しています。",
              zh: "日常开支：材料建议使用信用卡支付Netflix、电话等定期账单。",
            },
          ],
        ),
      ],
    },
  ],
  "lesson-03-cartoes-de-credito": [
    {
      sourcePage: 1,
      title: {
        "pt-BR": "Qual é o melhor cartão de crédito?",
        en: "Which credit card is best?",
        "pt-PT": "Qual é o melhor cartão de crédito?",
        es: "¿Cuál es la mejor tarjeta de crédito?",
        ja: "最適なクレジットカードは？",
        zh: "哪种信用卡更合适？",
      },
      blocks: [
        paragraph({
          "pt-BR": "O PDF afirma que um cartão que acumule acima de 1,5 ponto por dólar já representa uma boa pontuação. Essa é uma afirmação do material, não uma comparação atualizada de cartões.",
          en: "The PDF says that a card earning more than 1.5 points per dollar is already a good earning rate. This is a statement from the material, not an up-to-date card comparison.",
          "pt-PT": "O PDF afirma que um cartão que acumule mais de 1,5 ponto por dólar já representa uma boa pontuação. Esta é uma afirmação do material, não uma comparação atualizada de cartões.",
          es: "El PDF afirma que una tarjeta que acumula más de 1,5 puntos por dólar ya ofrece una buena acumulación. Es una afirmación del material, no una comparación actualizada de tarjetas.",
          ja: "PDFでは、1ドルあたり1.5ポイントを超えるカードは高い還元率だと述べています。これは資料内の記述であり、最新カードの比較ではありません。",
          zh: "PDF称每美元累积超过1.5积分的信用卡就算积分表现不错。这是材料中的说法，并非最新的信用卡比较。",
        }),
        paragraph({
          "pt-BR": "O PDF inclui o endereço https://passageirodeprimeira.com/melhores-cartoes-pontos-milhas/ como referência chamada de “melhores cartões de 2026”. A página externa e seus critérios não foram verificados nesta leitura.",
          en: "The PDF includes https://passageirodeprimeira.com/melhores-cartoes-pontos-milhas/ as a reference described as “best cards of 2026.” The external page and its criteria were not verified in this reading.",
          "pt-PT": "O PDF inclui o endereço https://passageirodeprimeira.com/melhores-cartoes-pontos-milhas/ como referência intitulada “melhores cartões de 2026”. A página externa e os seus critérios não foram verificados nesta leitura.",
          es: "El PDF incluye https://passageirodeprimeira.com/melhores-cartoes-pontos-milhas/ como referencia titulada “mejores tarjetas de 2026”. La página externa y sus criterios no se verificaron en esta lectura.",
          ja: "PDFには「2026年のおすすめカード」として https://passageirodeprimeira.com/melhores-cartoes-pontos-milhas/ が記載されています。この読解では外部ページや選定基準を確認していません。",
          zh: "PDF列出 https://passageirodeprimeira.com/melhores-cartoes-pontos-milhas/，并称其为“2026年最佳信用卡”参考。本次阅读未核实该外部页面及其评选标准。",
        }),
        paragraph({
          "pt-BR": "Para cartões co-branded de companhias aéreas, o material recomenda pedir durante promoções de Smiles, LATAM ou Azul. Verifique se a oferta e as condições ainda estão disponíveis.",
          en: "For airline co-branded cards, the material recommends applying during Smiles, LATAM, or Azul promotions. Check whether the offer and its terms are still available.",
          "pt-PT": "Para cartões co-branded de companhias aéreas, o material recomenda pedir durante campanhas da Smiles, LATAM ou Azul. Confirme se a oferta e as condições continuam disponíveis.",
          es: "Para las tarjetas co-branded de aerolíneas, el material recomienda solicitarlas durante promociones de Smiles, LATAM o Azul. Comprueba si la oferta y sus condiciones siguen disponibles.",
          ja: "航空会社との提携カードについて、資料はSmiles、LATAM、Azulのキャンペーン中に申し込むよう勧めています。現在も利用できる特典か確認してください。",
          zh: "对于航空公司联名卡，材料建议在Smiles、LATAM或Azul促销期间申请。请确认优惠及其条件是否仍然有效。",
        }),
      ],
    },
    {
      sourcePage: 2,
      title: {
        "pt-BR": "Programas de pontos dos cartões",
        en: "Card rewards programs",
        "pt-PT": "Programas de pontos dos cartões",
        es: "Programas de puntos de las tarjetas",
        ja: "カードのポイントプログラム",
        zh: "信用卡积分计划",
      },
      blocks: [
        list(
          {
            "pt-BR": "Exemplos de cartões bancários mostrados",
            en: "Examples of bank cards shown",
            "pt-PT": "Exemplos de cartões bancários apresentados",
            es: "Ejemplos de tarjetas bancarias mostradas",
            ja: "掲載された銀行系カードの例",
            zh: "展示的银行信用卡示例",
          },
          ["BRB", "C6 Bank", "Sicoob", "Inter"].map((name) => ({
            "pt-BR": name, en: name, "pt-PT": name, es: name, ja: name, zh: name,
          })),
        ),
        paragraph({
          "pt-BR": "O PDF chama de co-branded os cartões de companhias aéreas e diz que eles pontuam diretamente nas companhias. As imagens incluem exemplos associados a Azul/Itaú, Itaú Personnalité/Pass e Santander.",
          en: "The PDF calls airline-issued cards co-branded and says they earn points directly with the airlines. The images include examples associated with Azul/Itaú, Itaú Personnalité/Pass, and Santander.",
          "pt-PT": "O PDF chama co-branded aos cartões de companhias aéreas e afirma que acumulam pontos diretamente nas companhias. As imagens incluem exemplos associados à Azul/Itaú, Itaú Personnalité/Pass e Santander.",
          es: "El PDF llama co-branded a las tarjetas de aerolíneas y dice que acumulan puntos directamente en ellas. Las imágenes incluyen ejemplos asociados con Azul/Itaú, Itaú Personnalité/Pass y Santander.",
          ja: "PDFでは航空会社のカードをco-brandedと呼び、ポイントが航空会社に直接加算されると説明しています。画像にはAzul/Itaú、Itaú Personnalité/Pass、Santanderに関連する例があります。",
          zh: "PDF将航空公司联名卡称为co-branded，并称积分会直接记入航空公司计划。图片展示了与Azul/Itaú、Itaú Personnalité/Pass及Santander相关的示例。",
        }),
        paragraph({
          "pt-BR": "São exemplos apresentados no PDF; a forma de acúmulo depende do cartão e das condições vigentes do emissor e do programa.",
          en: "These are examples shown in the PDF; earning rules depend on the card and the issuer's and program's current terms.",
          "pt-PT": "São exemplos apresentados no PDF; a forma de acumulação depende do cartão e das condições atuais do emissor e do programa.",
          es: "Son ejemplos del PDF; la forma de acumulación depende de la tarjeta y de las condiciones vigentes del emisor y del programa.",
          ja: "これらはPDF内の例です。ポイントの付与方法はカード、発行会社、プログラムの現在の条件によって異なります。",
          zh: "这些是PDF中的示例；积分规则取决于信用卡以及发卡机构和计划的当前条款。",
        }),
      ],
    },
    {
      sourcePage: 3,
      title: {
        "pt-BR": "Spread dos cartões de crédito (2020)",
        en: "Credit card foreign-exchange spread (2020)",
        "pt-PT": "Spread dos cartões de crédito (2020)",
        es: "Spread de las tarjetas de crédito (2020)",
        ja: "クレジットカードの為替スプレッド（2020年）",
        zh: "信用卡外汇价差（2020年）",
      },
      blocks: [
        paragraph({
          "pt-BR": "Esta tabela é histórica: o título informa 2020 e a fonte indica 23/06/2020. Ela compara o dólar oficial PTAX, o valor cobrado em 22/6, o cálculo e o ágio. Não use estes números como tarifas atuais.",
          en: "This table is historical: its heading says 2020 and the source is dated 23 June 2020. It compares the official PTAX dollar rate, the amount charged on 22 June, the calculation, and the spread. Do not use these figures as current fees.",
          "pt-PT": "Esta tabela é histórica: o título indica 2020 e a fonte tem a data de 23/06/2020. Compara o dólar oficial PTAX, o valor cobrado em 22/6, o cálculo e o ágio. Não utilize estes números como taxas atuais.",
          es: "Esta tabla es histórica: el título indica 2020 y la fuente está fechada el 23/06/2020. Compara el dólar oficial PTAX, el importe cobrado el 22/6, el cálculo y el diferencial. No uses estas cifras como tarifas actuales.",
          ja: "この表は過去のデータです。見出しは2020年、出典の日付は2020年6月23日です。公式PTAXレート、6月22日の請求額、計算方法、上乗せ率を比較しています。現在の手数料として使わないでください。",
          zh: "此表为历史数据：标题标注2020年，来源日期为2020年6月23日。表中比较官方PTAX美元汇率、6月22日收取的金额、计算方式和价差。请勿将这些数字当作当前费用。",
        }),
        table(
          [
            { "pt-BR": "Classificação", en: "Rank", "pt-PT": "Classificação", es: "Puesto", ja: "順位", zh: "排名" },
            { "pt-BR": "Instituição", en: "Institution", "pt-PT": "Instituição", es: "Institución", ja: "金融機関", zh: "机构" },
            { "pt-BR": "Dólar oficial PTAX", en: "Official PTAX dollar", "pt-PT": "Dólar oficial PTAX", es: "Dólar oficial PTAX", ja: "公式PTAX米ドル", zh: "官方PTAX美元汇率" },
            { "pt-BR": "Valor cobrado em 22/6", en: "Amount charged on 22 June", "pt-PT": "Valor cobrado em 22/6", es: "Importe cobrado el 22/6", ja: "6月22日の請求額", zh: "6月22日收取金额" },
            { "pt-BR": "Forma de cálculo", en: "Calculation method", "pt-PT": "Método de cálculo", es: "Método de cálculo", ja: "計算方法", zh: "计算方式" },
            { "pt-BR": "Ágio (spread)", en: "Spread", "pt-PT": "Ágio (spread)", es: "Diferencial (spread)", ja: "上乗せ率（スプレッド）", zh: "价差（spread）" },
          ],
          cardSpreadRows,
          {
            "pt-BR": "Ranking reproduzido do PDF; referência de 2020, não uma comparação atual.",
            en: "Ranking reproduced from the PDF; 2020 reference, not a current comparison.",
            "pt-PT": "Ranking reproduzido do PDF; referência de 2020, não uma comparação atual.",
            es: "Clasificación reproducida del PDF; referencia de 2020, no es una comparación actual.",
            ja: "PDFのランキングを再掲しています。2020年の資料であり、現在の比較ではありません。",
            zh: "此排名摘自PDF，是2020年的参考资料，并非当前比较。",
          },
        ),
      ],
    },
  ],
  "lesson-04-pontos-ao-abastecer": [
    {
      sourcePage: 1,
      title: {
        "pt-BR": "Como ganhar pontos abastecendo o veículo?",
        en: "How to earn points when fueling up",
        "pt-PT": "Como ganhar pontos ao abastecer o veículo?",
        es: "¿Cómo ganar puntos al repostar?",
        ja: "給油でポイントを貯める方法",
        zh: "加油时如何赚取积分？",
      },
      blocks: [
        list(
          {
            "pt-BR": "Exemplos apresentados no PDF",
            en: "Examples shown in the PDF",
            "pt-PT": "Exemplos apresentados no PDF",
            es: "Ejemplos presentados en el PDF",
            ja: "PDFに掲載された例",
            zh: "PDF中的示例",
          },
          [
            {
              "pt-BR": "Shell Box: baixar o aplicativo, usar o código da bomba e fazer o pagamento parceiro Smiles.",
              en: "Shell Box: download the app, use the pump code, and make the partner payment through Smiles.",
              "pt-PT": "Shell Box: descarregar a aplicação, utilizar o código da bomba e fazer o pagamento parceiro Smiles.",
              es: "Shell Box: descargar la aplicación, usar el código de la bomba y realizar el pago asociado a Smiles.",
              ja: "Shell Box：アプリをダウンロードし、給油機のコードを使ってSmiles提携決済を行う。",
              zh: "Shell Box：下载应用，使用油泵代码，并通过Smiles合作方式付款。",
            },
            {
              "pt-BR": "Premmia: baixar o aplicativo, usar o código da bomba e fazer o pagamento parceiro Smiles. O PDF também cita uma promoção grátis por ano.",
              en: "Premmia: download the app, use the pump code, and make the partner payment through Smiles. The PDF also mentions one free promotion per year.",
              "pt-PT": "Premmia: descarregar a aplicação, utilizar o código da bomba e fazer o pagamento parceiro Smiles. O PDF também refere uma campanha gratuita por ano.",
              es: "Premmia: descargar la aplicación, usar el código de la bomba y realizar el pago asociado a Smiles. El PDF también menciona una promoción gratuita al año.",
              ja: "Premmia：アプリをダウンロードし、給油機のコードを使ってSmiles提携決済を行う。PDFには年1回無料のキャンペーンも記載されています。",
              zh: "Premmia：下载应用，使用油泵代码，并通过Smiles合作方式付款。PDF还提到每年一次的免费促销。",
            },
            {
              "pt-BR": "abastece aí (Ipiranga): baixar o aplicativo, usar o código da bomba e pagar. O PDF lista LATAM, Azul, Smiles e Livelo como parceiros.",
              en: "abastece aí (Ipiranga): download the app, use the pump code, and pay. The PDF lists LATAM, Azul, Smiles, and Livelo as partners.",
              "pt-PT": "abastece aí (Ipiranga): descarregar a aplicação, utilizar o código da bomba e pagar. O PDF lista LATAM, Azul, Smiles e Livelo como parceiros.",
              es: "abastece aí (Ipiranga): descargar la aplicación, usar el código de la bomba y pagar. El PDF enumera a LATAM, Azul, Smiles y Livelo como socios.",
              ja: "abastece aí（Ipiranga）：アプリをダウンロードし、給油機のコードを使って支払う。PDFには提携先としてLATAM、Azul、Smiles、Liveloが挙げられています。",
              zh: "abastece aí（Ipiranga）：下载应用，使用油泵代码并付款。PDF列出的合作方有LATAM、Azul、Smiles和Livelo。",
            },
          ],
        ),
        paragraph({
          "pt-BR": "As parcerias, etapas nos aplicativos e promoções podem mudar. As informações acima descrevem o PDF; confira as regras vigentes no aplicativo e no programa antes de abastecer.",
          en: "Partnerships, app steps, and promotions can change. The information above describes the PDF; check current rules in the app and program before fueling up.",
          "pt-PT": "As parcerias, os passos nas aplicações e as campanhas podem mudar. As informações acima descrevem o PDF; confirme as regras atuais na aplicação e no programa antes de abastecer.",
          es: "Las asociaciones, los pasos de las aplicaciones y las promociones pueden cambiar. La información anterior describe el PDF; consulta las reglas vigentes en la aplicación y el programa antes de repostar.",
          ja: "提携内容、アプリの手順、キャンペーンは変更されることがあります。上記はPDFの内容です。給油前にアプリとプログラムで現在のルールを確認してください。",
          zh: "合作关系、应用操作步骤和促销可能变化。以上内容描述的是PDF；加油前请在应用和计划中确认现行规则。",
        }),
      ],
    },
  ],
  "lesson-05-milhas-com-uber": [
    {
      sourcePage: 1,
      title: {
        "pt-BR": "Como ganhar milhas com Uber?",
        en: "How to earn miles with Uber",
        "pt-PT": "Como ganhar milhas com a Uber?",
        es: "¿Cómo ganar millas con Uber?",
        ja: "Uberでマイルを貯める方法",
        zh: "如何通过Uber赚取里程？",
      },
      blocks: [
        paragraph({
          "pt-BR": "O PDF apresenta a compra de créditos Uber como uma forma de acumular pontos pelo cartão e menciona vouchers da Smiles. A orientação do material é não trocar milhas por crédito Uber.",
          en: "The PDF presents buying Uber credits as a way to earn card points and mentions Smiles vouchers. The material advises against exchanging miles for Uber credit.",
          "pt-PT": "O PDF apresenta a compra de créditos Uber como forma de acumular pontos através do cartão e menciona vouchers da Smiles. O material recomenda não trocar milhas por crédito Uber.",
          es: "El PDF presenta la compra de créditos de Uber como una forma de acumular puntos con la tarjeta y menciona vales de Smiles. El material recomienda no canjear millas por crédito de Uber.",
          ja: "PDFではUberクレジットの購入をカードポイント獲得方法として紹介し、Smilesのバウチャーにも触れています。資料はマイルをUberクレジットに交換しないよう勧めています。",
          zh: "PDF介绍了购买Uber余额以通过信用卡累积积分，并提到Smiles代金券。材料建议不要把里程兑换为Uber余额。",
        }),
        paragraph({
          "pt-BR": "A página mostra opções ilustrativas de R$ 50, R$ 80 e R$ 120, com exemplos de 50, 80 e 120 milhas, ou 150, 240 e 360 milhas para Clube Smiles. Esses números dependem de ofertas e condições e não devem ser tratados como atuais.",
          en: "The page shows illustrative options of R$50, R$80, and R$120, with examples of 50, 80, and 120 miles, or 150, 240, and 360 miles for Clube Smiles. These figures depend on offers and terms and should not be treated as current.",
          "pt-PT": "A página mostra opções ilustrativas de R$ 50, R$ 80 e R$ 120, com exemplos de 50, 80 e 120 milhas, ou 150, 240 e 360 milhas para o Clube Smiles. Estes valores dependem das ofertas e condições e não devem ser considerados atuais.",
          es: "La página muestra opciones ilustrativas de R$ 50, R$ 80 y R$ 120, con ejemplos de 50, 80 y 120 millas, o 150, 240 y 360 millas para Clube Smiles. Estas cifras dependen de las ofertas y condiciones y no deben considerarse actuales.",
          ja: "ページにはR$50、R$80、R$120の例があり、通常の例として50、80、120マイル、Clube Smilesの例として150、240、360マイルが示されています。これらの数値は特典や条件に依存するため、現在の内容として扱わないでください。",
          zh: "页面展示了R$50、R$80和R$120的示例，普通示例分别为50、80和120里程，Clube Smiles示例为150、240和360里程。这些数字取决于优惠和条款，不应视为当前数据。",
        }),
      ],
    },
    {
      sourcePage: 2,
      title: {
        "pt-BR": "Adicionar saldo com um voucher",
        en: "Add balance with a voucher",
        "pt-PT": "Adicionar saldo com um voucher",
        es: "Añadir saldo con un vale",
        ja: "バウチャーで残高を追加する",
        zh: "使用代金券添加余额",
      },
      blocks: [
        list(
          {
            "pt-BR": "Sequência mostrada no material",
            en: "Sequence shown in the material",
            "pt-PT": "Sequência apresentada no material",
            es: "Secuencia mostrada en el material",
            ja: "資料に示された手順",
            zh: "材料中的操作顺序",
          },
          [
            {
              "pt-BR": "Abra o aplicativo Uber e acesse Carteira.",
              en: "Open the Uber app and go to Wallet.",
              "pt-PT": "Abra a aplicação Uber e aceda a Carteira.",
              es: "Abre la aplicación de Uber y entra en Cartera.",
              ja: "Uberアプリを開き、ウォレットに進みます。",
              zh: "打开Uber应用并进入钱包。",
            },
            {
              "pt-BR": "Escolha Adicionar saldo e Gift card.",
              en: "Choose Add balance and Gift card.",
              "pt-PT": "Escolha Adicionar saldo e Gift card.",
              es: "Elige Añadir saldo y Gift card.",
              ja: "「残高を追加」と「ギフトカード」を選びます。",
              zh: "选择“添加余额”和“礼品卡”。",
            },
            {
              "pt-BR": "Cole o código recebido por e-mail.",
              en: "Enter the code received by email.",
              "pt-PT": "Introduza o código recebido por e-mail.",
              es: "Introduce el código recibido por correo electrónico.",
              ja: "メールで受け取ったコードを入力します。",
              zh: "输入通过电子邮件收到的代码。",
            },
          ],
        ),
        paragraph({
          "pt-BR": "Os nomes e caminhos dos menus podem mudar conforme a versão do aplicativo e o dispositivo; os passos acima reproduzem a tela mostrada no PDF.",
          en: "Menu names and paths may change with the app version and device; the steps above reproduce the screen shown in the PDF.",
          "pt-PT": "Os nomes e percursos dos menus podem mudar conforme a versão da aplicação e o dispositivo; os passos acima reproduzem o ecrã apresentado no PDF.",
          es: "Los nombres y rutas de los menús pueden cambiar según la versión de la aplicación y el dispositivo; los pasos anteriores reproducen la pantalla del PDF.",
          ja: "メニュー名や操作経路はアプリのバージョンや端末によって変わる場合があります。上記はPDFに掲載された画面の手順です。",
          zh: "菜单名称和路径可能因应用版本和设备而变化；以上步骤复述了PDF中的界面。",
        }),
      ],
    },
    {
      sourcePage: 3,
      title: {
        "pt-BR": "Adicionar o voucher como forma de pagamento",
        en: "Add the voucher as a payment method",
        "pt-PT": "Adicionar o voucher como forma de pagamento",
        es: "Añadir el vale como método de pago",
        ja: "バウチャーを支払い方法として追加する",
        zh: "将代金券添加为付款方式",
      },
      blocks: [
        list(
          {
            "pt-BR": "Passos reproduzidos na imagem do PDF",
            en: "Steps reproduced from the PDF image",
            "pt-PT": "Passos reproduzidos na imagem do PDF",
            es: "Pasos reproducidos de la imagen del PDF",
            ja: "PDF画像にある手順",
            zh: "PDF图片中的步骤",
          },
          [
            {
              "pt-BR": "Abra Conta e selecione Pagamento.",
              en: "Open Account and select Payment.",
              "pt-PT": "Abra Conta e selecione Pagamento.",
              es: "Abre Cuenta y selecciona Pago.",
              ja: "「アカウント」を開き、「支払い」を選択します。",
              zh: "打开“账户”并选择“付款”。",
            },
            {
              "pt-BR": "Selecione Adicionar forma de pagamento.",
              en: "Select Add payment method.",
              "pt-PT": "Selecione Adicionar forma de pagamento.",
              es: "Selecciona Añadir método de pago.",
              ja: "「支払い方法を追加」を選択します。",
              zh: "选择“添加付款方式”。",
            },
            {
              "pt-BR": "Escolha Gift card em dispositivos iOS ou cartão de oferta em Android.",
              en: "Choose Gift card on iOS or Gift card on Android (the PDF labels it “cartão de oferta”).",
              "pt-PT": "Escolha Gift card em dispositivos iOS ou cartão-oferta em Android.",
              es: "Elige Gift card en dispositivos iOS o tarjeta regalo en Android.",
              ja: "iOSでは「ギフトカード」、Androidでは「ギフトカード」（PDFでは「cartão de oferta」）を選びます。",
              zh: "iOS设备选择“礼品卡”，Android选择礼品卡选项（PDF标注为“cartão de oferta”）。",
            },
            {
              "pt-BR": "Digite o código de resgate recebido por e-mail; o PDF diz que os créditos ficam disponíveis no aplicativo.",
              en: "Enter the redemption code received by email; the PDF says the credits then become available in the app.",
              "pt-PT": "Introduza o código de resgate recebido por e-mail; o PDF indica que os créditos ficam disponíveis na aplicação.",
              es: "Introduce el código de canje recibido por correo electrónico; el PDF indica que los créditos quedan disponibles en la aplicación.",
              ja: "メールで受け取ったコードを入力します。PDFでは、その後アプリでクレジットを利用できるとしています。",
              zh: "输入通过电子邮件收到的兑换码；PDF称之后即可在应用中使用余额。",
            },
          ],
        ),
        paragraph({
          "pt-BR": "Esta sequência vem de uma imagem de instruções incluída no PDF. A disponibilidade de voucher e os menus atuais devem ser confirmados no Uber e no fornecedor do voucher.",
          en: "This sequence comes from an instructional image included in the PDF. Confirm voucher availability and current menus in Uber and with the voucher provider.",
          "pt-PT": "Esta sequência vem de uma imagem de instruções incluída no PDF. Confirme a disponibilidade do voucher e os menus atuais na Uber e junto do fornecedor do voucher.",
          es: "Esta secuencia procede de una imagen de instrucciones incluida en el PDF. Confirma la disponibilidad del vale y los menús actuales en Uber y con el proveedor del vale.",
          ja: "この手順はPDFに含まれる操作画像からのものです。バウチャーの利用可否と現在のメニューはUberおよび提供元で確認してください。",
          zh: "这些步骤来自PDF中的操作说明图片。请向Uber和代金券提供方确认代金券是否可用以及当前菜单路径。",
        }),
      ],
    },
    {
      sourcePage: 4,
      title: {
        "pt-BR": "Vincular Uber e Livelo",
        en: "Link Uber and Livelo",
        "pt-PT": "Associar a Uber e a Livelo",
        es: "Vincular Uber y Livelo",
        ja: "UberとLiveloを連携する",
        zh: "关联Uber与Livelo",
      },
      blocks: [
        paragraph({
          "pt-BR": "O PDF apresenta como novidade a possibilidade de vincular uma conta Uber à Livelo e acumular pontos em viagens elegíveis. Essa parceria e os critérios de elegibilidade podem mudar; confirme se continuam ativos antes de seguir os passos.",
          en: "The PDF presents linking an Uber account to Livelo and earning points on eligible rides as a new feature. This partnership and eligibility criteria may change; confirm they are still active before following the steps.",
          "pt-PT": "O PDF apresenta como novidade a possibilidade de associar uma conta Uber à Livelo e acumular pontos em viagens elegíveis. Esta parceria e os critérios de elegibilidade podem mudar; confirme se continuam ativos antes de seguir os passos.",
          es: "El PDF presenta como novedad la posibilidad de vincular una cuenta de Uber con Livelo y acumular puntos en viajes elegibles. La asociación y los criterios de elegibilidad pueden cambiar; confirma que siguen activos antes de seguir los pasos.",
          ja: "PDFでは、UberアカウントをLiveloに連携し、対象となる乗車でポイントを貯める方法を新機能として紹介しています。提携や対象条件は変更される場合があるため、手順を行う前に現在も有効か確認してください。",
          zh: "PDF将Uber账户关联Livelo并在符合条件的行程中赚取积分作为一项新功能介绍。合作关系和资格条件可能变化；操作前请确认该功能仍然有效。",
        }),
        list(
          {
            "pt-BR": "Etapas ilustradas no PDF",
            en: "Steps illustrated in the PDF",
            "pt-PT": "Etapas ilustradas no PDF",
            es: "Pasos ilustrados en el PDF",
            ja: "PDFに示された手順",
            zh: "PDF中的操作步骤",
          },
          [
            { "pt-BR": "Abrir o aplicativo Uber no celular.", en: "Open the Uber app on a phone.", "pt-PT": "Abrir a aplicação Uber no telemóvel.", es: "Abrir la aplicación de Uber en el móvil.", ja: "スマートフォンでUberアプリを開きます。", zh: "在手机上打开Uber应用。" },
            { "pt-BR": "Nas configurações, acessar a área de recompensas e selecionar Livelo.", en: "In Settings, open Rewards and select Livelo.", "pt-PT": "Nas definições, aceder à área de recompensas e selecionar Livelo.", es: "En Configuración, entrar en Recompensas y seleccionar Livelo.", ja: "設定からリワードを開き、Liveloを選択します。", zh: "在设置中进入奖励专区并选择Livelo。" },
            { "pt-BR": "Entrar na conta Livelo ou criar uma conta, conforme a tela apresentada.", en: "Sign in to Livelo or create an account, as prompted.", "pt-PT": "Iniciar sessão na Livelo ou criar uma conta, conforme indicado no ecrã.", es: "Iniciar sesión en Livelo o crear una cuenta, según se indique.", ja: "画面の案内に従い、Liveloにログインするかアカウントを作成します。", zh: "根据页面提示登录Livelo或创建账户。" },
            { "pt-BR": "Verificar a conta por SMS e concluir a vinculação.", en: "Verify the account by SMS and complete the link.", "pt-PT": "Validar a conta por SMS e concluir a associação.", es: "Verificar la cuenta por SMS y completar la vinculación.", ja: "SMSでアカウントを認証し、連携を完了します。", zh: "通过短信验证账户并完成关联。" },
            { "pt-BR": "O PDF diz que, depois disso, é possível acumular pontos em viagens elegíveis.", en: "The PDF says that eligible rides can earn points after this step.", "pt-PT": "O PDF indica que, depois disso, é possível acumular pontos em viagens elegíveis.", es: "El PDF indica que, después de esto, se pueden acumular puntos en viajes elegibles.", ja: "PDFでは、その後、対象となる乗車でポイントを獲得できると説明しています。", zh: "PDF称完成后，可在符合条件的行程中赚取积分。" },
          ],
        ),
      ],
    },
  ],
  "lesson-06-sites-parceiros": [
    {
      sourcePage: 1,
      title: {
        "pt-BR": "Compras em sites parceiros — Livelo",
        en: "Shopping through partner websites — Livelo",
        "pt-PT": "Compras em sites parceiros — Livelo",
        es: "Compras en sitios asociados — Livelo",
        ja: "提携サイトでの買い物 — Livelo",
        zh: "合作网站购物 — Livelo",
      },
      blocks: [
        paragraph({
          "pt-BR": "O PDF mostra a área “Juntar pontos” e a opção “Sites Parceiros” da Livelo. A orientação é entrar na loja pelo hotsite da Livelo, fazer a compra e guardar capturas de tela como comprovante, se necessário.",
          en: "The PDF shows Livelo's “Earn points” area and “Partner websites” option. It advises opening the store through Livelo's shopping link, making the purchase, and keeping screenshots as proof if needed.",
          "pt-PT": "O PDF mostra a área “Juntar pontos” e a opção “Sites Parceiros” da Livelo. A indicação é aceder à loja pelo hotsite da Livelo, fazer a compra e guardar capturas de ecrã como comprovativo, se necessário.",
          es: "El PDF muestra la sección “Sumar puntos” y la opción “Sitios asociados” de Livelo. Indica acceder a la tienda desde el enlace de Livelo, comprar y guardar capturas de pantalla como comprobante si es necesario.",
          ja: "PDFにはLiveloの「ポイントを貯める」内にある「提携サイト」が示されています。Liveloの専用リンクから店舗へ進んで購入し、必要に備えて画面キャプチャを保存するよう案内しています。",
          zh: "PDF展示了Livelo的“累积积分”区域和“合作网站”选项。材料建议通过Livelo购物链接进入商店购买，并在需要时保留截图作为凭证。",
        }),
        paragraph({
          "pt-BR": "O material cita prazos de 30 e 60 dias para o crédito dos pontos. Esses prazos são exemplos do PDF e podem variar conforme a loja e as regras atuais.",
          en: "The material mentions 30- and 60-day point-crediting periods. These are examples from the PDF and may vary by store and current terms.",
          "pt-PT": "O material refere prazos de 30 e 60 dias para o crédito dos pontos. São exemplos do PDF e podem variar conforme a loja e as regras atuais.",
          es: "El material menciona plazos de 30 y 60 días para acreditar los puntos. Son ejemplos del PDF y pueden variar según la tienda y las reglas vigentes.",
          ja: "資料にはポイント付与まで30日または60日という例が記載されています。これらはPDF内の例であり、店舗や現在の条件によって異なる場合があります。",
          zh: "材料提到积分入账时间为30天或60天。这些是PDF中的示例，可能因商店和现行规则而异。",
        }),
      ],
    },
    {
      sourcePage: 2,
      title: {
        "pt-BR": "Compras em sites parceiros — Esfera",
        en: "Shopping through partner websites — Esfera",
        "pt-PT": "Compras em sites parceiros — Esfera",
        es: "Compras en sitios asociados — Esfera",
        ja: "提携サイトでの買い物 — Esfera",
        zh: "合作网站购物 — Esfera",
      },
      blocks: [
        list(
          {
            "pt-BR": "Fluxo mostrado na página",
            en: "Flow shown on the page",
            "pt-PT": "Percurso apresentado na página",
            es: "Proceso mostrado en la página",
            ja: "ページに示された流れ",
            zh: "页面展示的流程",
          },
          [
            { "pt-BR": "Na Esfera, acessar “Juntar” e abrir “Lojas parceiras”.", en: "In Esfera, open “Earn” and then “Partner stores.”", "pt-PT": "Na Esfera, aceder a “Juntar” e abrir “Lojas parceiras”.", es: "En Esfera, abrir “Sumar” y después “Tiendas asociadas”.", ja: "Esferaで「貯める」を開き、「提携店舗」に進みます。", zh: "在Esfera中进入“累积积分”，再打开“合作商店”。" },
            { "pt-BR": "Escolher a loja e ler as regras indicadas.", en: "Choose a store and read its listed rules.", "pt-PT": "Escolher a loja e ler as regras indicadas.", es: "Elegir la tienda y leer las reglas indicadas.", ja: "店舗を選び、表示された条件を読みます。", zh: "选择商店并阅读列出的规则。" },
            { "pt-BR": "Clicar para ir ao site do parceiro e finalizar a compra por esse caminho.", en: "Follow the link to the partner's website and complete the purchase through that route.", "pt-PT": "Seguir a ligação para o site do parceiro e concluir a compra por esse percurso.", es: "Seguir el enlace al sitio del socio y completar la compra mediante ese acceso.", ja: "提携先サイトへのリンクを開き、その経路から購入を完了します。", zh: "点击进入合作商店网站，并通过该链接完成购买。" },
            { "pt-BR": "Guardar prints da compra para comprovação, se necessário.", en: "Keep purchase screenshots as proof if needed.", "pt-PT": "Guardar capturas de ecrã da compra como comprovativo, se necessário.", es: "Guardar capturas de la compra como comprobante si es necesario.", ja: "必要に備えて購入画面のスクリーンショットを保存します。", zh: "保留购物截图，以备需要时作为凭证。" },
          ],
        ),
        paragraph({
          "pt-BR": "O PDF cita períodos de 30 e 60 dias para o crédito dos pontos. Confira o prazo e as condições exibidos pela loja no momento da compra.",
          en: "The PDF mentions 30- and 60-day point-crediting periods. Check the store's stated timeline and terms when purchasing.",
          "pt-PT": "O PDF refere períodos de 30 e 60 dias para o crédito dos pontos. Confirme o prazo e as condições indicados pela loja no momento da compra.",
          es: "El PDF menciona plazos de 30 y 60 días para acreditar los puntos. Comprueba el plazo y las condiciones que indique la tienda al comprar.",
          ja: "PDFにはポイント付与まで30日または60日という期間が記載されています。購入時に店舗が示す期限と条件を確認してください。",
          zh: "PDF提到积分入账时间为30天或60天。购买时请确认商店列出的时间和条款。",
        }),
      ],
    },
    {
      sourcePage: 3,
      title: {
        "pt-BR": "Regras dos sites parceiros",
        en: "Partner website rules",
        "pt-PT": "Regras dos sites parceiros",
        es: "Reglas de los sitios asociados",
        ja: "提携サイトのルール",
        zh: "合作网站规则",
      },
      blocks: [
        list(
          {
            "pt-BR": "Verificações destacadas no PDF",
            en: "Checks highlighted in the PDF",
            "pt-PT": "Verificações destacadas no PDF",
            es: "Comprobaciones destacadas en el PDF",
            ja: "PDFで強調されている確認事項",
            zh: "PDF强调的核查事项",
          },
          [
            { "pt-BR": "Verificar se o produto selecionado exige cupom. O PDF dá Livelo, Livelo10 e BlackLivelo como exemplos de códigos.", en: "Check whether the selected product requires a coupon. The PDF gives Livelo, Livelo10, and BlackLivelo as code examples.", "pt-PT": "Confirmar se o produto escolhido exige cupão. O PDF dá Livelo, Livelo10 e BlackLivelo como exemplos de códigos.", es: "Comprobar si el producto elegido requiere un cupón. El PDF da Livelo, Livelo10 y BlackLivelo como ejemplos de códigos.", ja: "選んだ商品にクーポンが必要か確認します。PDFにはLivelo、Livelo10、BlackLiveloがコード例として記載されています。", zh: "确认所选商品是否需要优惠码。PDF列举了Livelo、Livelo10和BlackLivelo作为代码示例。" },
            { "pt-BR": "O material diz que o produto deve ser vendido e entregue pela própria loja.", en: "The material says the product must be sold and delivered by the store itself.", "pt-PT": "O material indica que o produto deve ser vendido e entregue pela própria loja.", es: "El material indica que el producto debe ser vendido y entregado por la propia tienda.", ja: "資料では、商品は店舗自身が販売し、配送する必要があるとしています。", zh: "材料称商品必须由商店自营销售并配送。" },
            { "pt-BR": "O PDF apresenta o prazo como “X dias após a entrega do produto”; confirme o prazo específico nas regras da loja.", en: "The PDF gives the timeline as “X days after product delivery”; check the specific period in the store's rules.", "pt-PT": "O PDF apresenta o prazo como “X dias após a entrega do produto”; confirme o prazo específico nas regras da loja.", es: "El PDF indica el plazo como “X días después de la entrega del producto”; consulta el plazo concreto en las reglas de la tienda.", ja: "PDFの期限表記は「商品到着後X日」です。店舗の規則で具体的な日数を確認してください。", zh: "PDF将期限写作“商品送达后X天”；请在商店规则中确认具体时间。" },
            { "pt-BR": "Filmar a tela ou tirar prints da compra para comprovação.", en: "Record the screen or take screenshots of the purchase as proof.", "pt-PT": "Gravar o ecrã ou tirar capturas da compra como comprovativo.", es: "Grabar la pantalla o tomar capturas de la compra como comprobante.", ja: "購入の証明として画面を録画するかスクリーンショットを撮ります。", zh: "录制屏幕或截取购物页面，作为购买凭证。" },
          ],
        ),
        paragraph({
          "pt-BR": "Cupons, produtos elegíveis, prazos e regras de crédito são definidos por cada parceiro e podem mudar. As marcas e orientações acima reproduzem o documento; confirme as regras atuais antes de comprar.",
          en: "Coupons, eligible products, crediting periods, and terms are set by each partner and may change. The brands and guidance above reproduce the document; check current rules before buying.",
          "pt-PT": "Os cupões, produtos elegíveis, prazos e regras de crédito são definidos por cada parceiro e podem mudar. As marcas e indicações acima reproduzem o documento; confirme as regras atuais antes de comprar.",
          es: "Los cupones, productos elegibles, plazos y reglas de acreditación los define cada socio y pueden cambiar. Las marcas y orientaciones anteriores reproducen el documento; consulta las reglas vigentes antes de comprar.",
          ja: "クーポン、対象商品、付与期限、条件は各提携先が定め、変更される場合があります。上記のブランド名と案内は資料の内容です。購入前に現在の規則を確認してください。",
          zh: "优惠码、符合条件的商品、入账期限和规则由各合作商店决定，可能发生变化。以上品牌和说明复述了原文；购物前请核对现行规则。",
        }),
      ],
    },
  ],
};

export const courseLessonReadingContentA: Record<string, CourseLessonLocalizedReading> =
  Object.fromEntries(
    Object.entries(lessonDrafts).map(([lessonId, pages]) => [
      lessonId,
      Object.fromEntries(
        languages.map((language) => [
          language,
          pages.map((page) => renderPage(page, language)),
        ]),
      ),
    ]),
  ) as unknown as Record<string, CourseLessonLocalizedReading>;
