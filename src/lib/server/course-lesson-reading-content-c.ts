import "server-only";

import type { LessonLanguage } from "@/lib/course-lessons";
import type { CourseLessonLocalizedReading, CourseLessonReadingBlock, CourseLessonReadingPage } from "./course-lesson-reading-types";

type LocaleText = Record<LessonLanguage, string>;
type LocalizedBlock = Record<LessonLanguage, CourseLessonReadingBlock>;

const languages: readonly LessonLanguage[] = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"];
const paragraph = (text: LocaleText): LocalizedBlock => Object.fromEntries(languages.map((language) => [language, { type: "paragraph", text: text[language] }])) as LocalizedBlock;
const list = (title: LocaleText, items: readonly LocaleText[]): LocalizedBlock => Object.fromEntries(languages.map((language) => [language, { type: "list", title: title[language], items: items.map((item) => item[language]) }])) as unknown as LocalizedBlock;
const table = (caption: LocaleText, headers: readonly LocaleText[], rows: readonly (readonly LocaleText[])[]): LocalizedBlock => Object.fromEntries(languages.map((language) => [language, { type: "table", caption: caption[language], headers: headers.map((header) => header[language]), rows: rows.map((row) => row.map((cell) => cell[language])) }])) as unknown as LocalizedBlock;
const page = (sourcePage: number, title: LocaleText, blocks: readonly LocalizedBlock[]): Record<LessonLanguage, CourseLessonReadingPage> => Object.fromEntries(languages.map((language) => [language, { sourcePage, title: title[language], blocks: blocks.map((block) => block[language]) }])) as unknown as Record<LessonLanguage, CourseLessonReadingPage>;
const localized = (...pages: readonly Record<LessonLanguage, CourseLessonReadingPage>[]): CourseLessonLocalizedReading => Object.fromEntries(languages.map((language) => [language, pages.map((entry) => entry[language])])) as unknown as CourseLessonLocalizedReading;

const notice = paragraph({
  "pt-BR": "Aviso: valores, proporções de transferência, promoções, regras, disponibilidade e benefícios reproduzem o material de referência e podem mudar. Confirme as condições atuais diretamente com o programa ou serviço antes de tomar uma decisão.",
  en: "Notice: values, transfer ratios, promotions, rules, availability, and benefits reflect the source material and may change. Confirm current terms directly with the program or service before making a decision.",
  "pt-PT": "Aviso: valores, proporções de transferência, campanhas, regras, disponibilidade e benefícios reproduzem o material de referência e podem mudar. Confirme as condições atuais diretamente junto do programa ou serviço antes de decidir.",
  es: "Aviso: los valores, las proporciones de transferencia, las promociones, las reglas, la disponibilidad y los beneficios reflejan el material de referencia y pueden cambiar. Confirma las condiciones vigentes directamente con el programa o servicio antes de decidir.",
  ja: "注意：金額、移行比率、キャンペーン、規則、利用可能状況、特典は参照資料の内容であり、変更される場合があります。判断する前に、プログラムまたはサービスの最新条件を直接確認してください。",
  zh: "提示：金额、转点比例、促销、规则、可用情况和权益均为参考资料中的信息，可能发生变化。作出决定前，请直接向相关计划或服务确认最新条件。",
});

const milesProgramRows = [
  ["AAdvantage", "—", "American Airlines / Santander", "Origem ou cartão citado", "O PDF não indica uma proporção"],
  ["Iberia Plus / Esfera", "2:1", "Esfera", "Transferência de pontos", "Proporção exibida no material"],
  ["Livelo / Iberia Plus", "3,5:1", "Livelo", "Transferência de pontos", "Proporção exibida no material"],
  ["C6, Caixa, Itaú, Porto Seguro, Sicoob e BRB", "1:1", "Programas citados", "Transferência de pontos", "O material também cita ALL Accor"],
  ["British Airways / Iberia", "3,5:1", "Livelo", "Transferência via Iberia", "Informação do material de referência"],
  ["Flying Blue (KLM / Air France)", "3,5:1", "Livelo", "Transferência de pontos", "Também cita Santander Amex 1:1 e compra de milhas"],
  ["Aeroplan (Air Canada)", "—", "Air Canada", "Compra de milhas", "O material não informa proporção"],
  ["Alaska Mileage Plan", "—", "Alaska Airlines", "Compra de milhas", "O material não informa proporção"],
  ["Delta SkyMiles", "—", "Santander Amex", "Cartão/parceria", "O material não informa proporção"],
  ["LifeMiles (Avianca)", "—", "Smiles", "Parceria citada; compra de milhas", "O material cita parceria Smiles x Avianca"],
  ["Club Premier (Aeroméxico)", "3,5:1", "Livelo", "Transferência de pontos", "Também cita ALL Accor"],
  ["ConnectMiles (Copa Airlines)", "3:1", "Livelo", "Transferência de pontos", "Proporção exibida no material"],
  ["Suma (Air Europa)", "—", "Air Europa", "Compra de milhas", "O material não informa proporção"],
] as const;
const programCellText: Record<string, LocaleText> = {
  "Transferência de pontos": { "pt-BR": "Transferência de pontos", en: "Points transfer", "pt-PT": "Transferência de pontos", es: "Transferencia de puntos", ja: "ポイント移行", zh: "积分转入" },
  "Cartão ou parceiro": { "pt-BR": "Cartão ou parceiro", en: "Card or partner", "pt-PT": "Cartão ou parceiro", es: "Tarjeta o socio", ja: "カードまたは提携先", zh: "银行卡或合作方" },
  "Origem ou cartão citado": { "pt-BR": "Origem ou cartão citado", en: "Source or card cited", "pt-PT": "Origem ou cartão indicado", es: "Origen o tarjeta mencionada", ja: "記載された移行元またはカード", zh: "提及的来源或银行卡" },
  "A relação exata depende da campanha e do produto": { "pt-BR": "A relação exata depende da campanha e do produto", en: "The exact ratio depends on the promotion and product", "pt-PT": "A proporção exata depende da campanha e do produto", es: "La proporción exacta depende de la promoción y del producto", ja: "正確な比率はキャンペーンと商品によって異なります", zh: "具体比例取决于促销活动和产品" },
  "O PDF não indica uma proporção": { "pt-BR": "O PDF não indica uma proporção", en: "The PDF does not specify a ratio", "pt-PT": "O PDF não indica uma proporção", es: "El PDF no indica una proporción", ja: "PDFには比率の記載がありません", zh: "PDF 未注明比例" },
  "Proporção exibida no material": { "pt-BR": "Proporção exibida no material", en: "Ratio shown in the source", "pt-PT": "Proporção apresentada no material", es: "Proporción indicada en el material", ja: "資料に記載された比率", zh: "资料中显示的比例" },
  "O material também cita ALL Accor": { "pt-BR": "O material também cita ALL Accor", en: "The source also mentions ALL Accor", "pt-PT": "O material também refere ALL Accor", es: "El material también menciona ALL Accor", ja: "資料ではALL Accorにも言及", zh: "资料还提到 ALL Accor" },
  "Transferência via Iberia": { "pt-BR": "Transferência via Iberia", en: "Transfer via Iberia", "pt-PT": "Transferência através da Iberia", es: "Transferencia a través de Iberia", ja: "Iberia経由の移行", zh: "通过 Iberia 转入" },
  "Informação do material de referência": { "pt-BR": "Informação do material de referência", en: "Information from the source material", "pt-PT": "Informação do material de referência", es: "Información del material de referencia", ja: "参考資料の情報", zh: "参考资料中的信息" },
  "Compra de milhas": { "pt-BR": "Compra de milhas", en: "Buying miles", "pt-PT": "Compra de milhas", es: "Compra de millas", ja: "マイルの購入", zh: "购买里程" },
  "Também cita Santander Amex 1:1 e compra de milhas": { "pt-BR": "Também cita Santander Amex 1:1 e compra de milhas", en: "Also mentions Santander Amex 1:1 and buying miles", "pt-PT": "Também refere Santander Amex 1:1 e compra de milhas", es: "También menciona Santander Amex 1:1 y la compra de millas", ja: "Santander Amex 1:1とマイル購入にも言及", zh: "还提及 Santander Amex 1:1 及购买里程" },
  "O material não informa proporção": { "pt-BR": "O material não informa proporção", en: "The source does not state a ratio", "pt-PT": "O material não indica a proporção", es: "El material no indica la proporción", ja: "資料には比率の記載がありません", zh: "资料未注明比例" },
  "Cartão/parceria": { "pt-BR": "Cartão/parceria", en: "Card/partnership", "pt-PT": "Cartão/parceria", es: "Tarjeta/alianza", ja: "カード・提携", zh: "银行卡/合作关系" },
  "Parceria citada; compra de milhas": { "pt-BR": "Parceria citada; compra de milhas", en: "Partnership mentioned; miles purchase", "pt-PT": "Parceria referida; compra de milhas", es: "Alianza mencionada; compra de millas", ja: "提携とマイル購入に言及", zh: "提及合作关系及购买里程" },
  "O material cita parceria Smiles x Avianca": { "pt-BR": "O material cita parceria Smiles x Avianca", en: "The source mentions a Smiles–Avianca partnership", "pt-PT": "O material refere uma parceria Smiles x Avianca", es: "El material menciona una alianza Smiles–Avianca", ja: "資料ではSmilesとAviancaの提携に言及", zh: "资料提及 Smiles 与 Avianca 的合作" },
};
const milesProgramTableFor = (programRows: readonly (typeof milesProgramRows[number])[]) => table(
  { "pt-BR": "Programas, parceiros e condições mencionados no PDF", en: "Programs, partners, and terms mentioned in the PDF", "pt-PT": "Programas, parceiros e condições mencionados no PDF", es: "Programas, socios y condiciones mencionados en el PDF", ja: "PDFに記載されたプログラム、提携先、条件", zh: "PDF中提及的计划、合作方与条件" },
  [
    { "pt-BR": "Programa", en: "Program", "pt-PT": "Programa", es: "Programa", ja: "プログラム", zh: "计划" },
    { "pt-BR": "Proporção", en: "Ratio", "pt-PT": "Proporção", es: "Proporción", ja: "比率", zh: "比例" },
    { "pt-BR": "Origem/parceiro", en: "Source/partner", "pt-PT": "Origem/parceiro", es: "Origen/socio", ja: "移行元・提携先", zh: "来源/合作方" },
    { "pt-BR": "Forma citada", en: "Method cited", "pt-PT": "Forma indicada", es: "Método indicado", ja: "記載された方法", zh: "提及的方式" },
    { "pt-BR": "Observação do PDF", en: "PDF note", "pt-PT": "Nota do PDF", es: "Nota del PDF", ja: "PDFの注記", zh: "PDF备注" },
  ],
  programRows.map(([program, ratio, source, method, note]) => [program, ratio, source, method, note].map((value) => programCellText[value] ?? { "pt-BR": value, en: value, "pt-PT": value, es: value, ja: value, zh: value })),
);

const lesson12 = localized(
  page(1, { "pt-BR": "Compra de pontos Livelo e Esfera", en: "Buying points through Livelo and Esfera", "pt-PT": "Compra de pontos Livelo e Esfera", es: "Compra de puntos en Livelo y Esfera", ja: "LiveloとEsferaでポイントを購入", zh: "通过 Livelo 和 Esfera 购买积分" }, [
    paragraph({ "pt-BR": "O PDF apresenta a compra de pontos nos sites ou aplicativos Livelo e Esfera: escolher a quantidade, conferir o pagamento e observar promoções e o valor praticado.", en: "The PDF presents buying points on the Livelo and Esfera websites or apps: choose an amount, review payment, and check promotions and the listed price.", "pt-PT": "O PDF apresenta a compra de pontos nos sites ou aplicações Livelo e Esfera: escolher a quantidade, rever o pagamento e consultar campanhas e o preço indicado.", es: "El PDF presenta la compra de puntos en los sitios o aplicaciones de Livelo y Esfera: elegir la cantidad, revisar el pago y consultar promociones y el precio indicado.", ja: "PDFでは、LiveloとEsferaのウェブサイトまたはアプリでポイントを購入する流れ（数量の選択、支払いの確認、キャンペーンと表示価格の確認）を紹介しています。", zh: "PDF介绍了在 Livelo 和 Esfera 网站或应用中购买积分的流程：选择数量、确认付款，并查看促销与标示价格。" }),
    list({ "pt-BR": "Etapas ilustradas", en: "Illustrated steps", "pt-PT": "Etapas ilustradas", es: "Pasos ilustrados", ja: "図解された手順", zh: "图示步骤" }, [
      { "pt-BR": "Definir se os pontos serão para a própria conta ou para presente.", en: "Choose whether the points are for your own account or as a gift.", "pt-PT": "Indicar se os pontos se destinam à própria conta ou a uma oferta.", es: "Indicar si los puntos son para la cuenta propia o para regalar.", ja: "ポイントを自分用にするか、贈り物にするかを選ぶ。", zh: "选择积分用于本人账户还是赠送。" },
      { "pt-BR": "Informar a quantidade e, se disponível, um cupom.", en: "Enter the amount and, if available, a coupon.", "pt-PT": "Indicar a quantidade e, se disponível, um cupão.", es: "Indicar la cantidad y, si está disponible, un cupón.", ja: "数量を入力し、利用可能な場合はクーポンを入力する。", zh: "输入数量；如有优惠码，也可填写。" },
      { "pt-BR": "Conferir a oferta, o total e as condições antes de pagar.", en: "Review the offer, total, and terms before paying.", "pt-PT": "Confirmar a oferta, o total e as condições antes de pagar.", es: "Revisar la oferta, el total y las condiciones antes de pagar.", ja: "支払い前に、オファー、合計金額、条件を確認する。", zh: "付款前核对优惠、总额和条款。" },
    ]),
    notice,
  ]),
  page(2, { "pt-BR": "Formas de acumular milhas nos programas", en: "Ways to earn miles across programs", "pt-PT": "Formas de acumular milhas nos programas", es: "Formas de acumular millas en los programas", ja: "各プログラムでマイルを貯める方法", zh: "各计划的里程累积方式" }, [
    paragraph({ "pt-BR": "A página relaciona programas de fidelidade e caminhos de acúmulo ou transferência por meio de cartões e parceiros. Também explica que a proporção 1:1 significa que cada ponto transferido corresponde a um ponto recebido.", en: "This page lists loyalty programs and earning or transfer paths through cards and partners. It also explains that a 1:1 ratio means each transferred point corresponds to one point received.", "pt-PT": "Esta página relaciona programas de fidelização e formas de acumular ou transferir pontos através de cartões e parceiros. Explica ainda que a proporção 1:1 significa que cada ponto transferido corresponde a um ponto recebido.", es: "Esta página relaciona programas de fidelidad y vías para acumular o transferir puntos mediante tarjetas y socios. También explica que una proporción 1:1 significa que cada punto transferido corresponde a un punto recibido.", ja: "このページでは、カードや提携先を通じた各マイレージプログラムの獲得・移行方法を示しています。1:1は、移行したポイント1ポイントにつき1ポイントを受け取る意味だと説明しています。", zh: "本页列出通过银行卡及合作方累积或转入各常旅客计划的方式，并说明 1:1 表示每转入 1 积分，对应获得 1 积分。" }),
    milesProgramTableFor(milesProgramRows.slice(0, 5)),
    notice,
  ]),
  page(3, { "pt-BR": "Flying Blue e outros programas", en: "Flying Blue and other programs", "pt-PT": "Flying Blue e outros programas", es: "Flying Blue y otros programas", ja: "Flying Blueとその他のプログラム", zh: "Flying Blue 与其他计划" }, [
    paragraph({ "pt-BR": "A página apresenta o Flying Blue, programa associado à KLM e à Air France, com referências a Livelo (3,5:1), Santander Amex (1:1) e compra de milhas. Também cita compra de milhas nos programas Aeroplan (Air Canada) e Alaska Mileage Plan, além de Santander Amex associado à Delta SkyMiles.", en: "This page presents Flying Blue, associated with KLM and Air France, and references Livelo (3.5:1), Santander Amex (1:1), and buying miles. It also mentions buying miles in Aeroplan (Air Canada) and Alaska Mileage Plan, as well as Santander Amex associated with Delta SkyMiles.", "pt-PT": "A página apresenta o Flying Blue, associado à KLM e à Air France, com referências à Livelo (3,5:1), Santander Amex (1:1) e compra de milhas. Cita ainda a compra de milhas nos programas Aeroplan (Air Canada) e Alaska Mileage Plan, além do Santander Amex associado à Delta SkyMiles.", es: "Esta página presenta Flying Blue, asociado con KLM y Air France, y menciona Livelo (3,5:1), Santander Amex (1:1) y la compra de millas. También cita la compra de millas en Aeroplan (Air Canada) y Alaska Mileage Plan, además de Santander Amex asociado a Delta SkyMiles.", ja: "このページではKLMおよびAir Franceに関連するFlying Blueを紹介し、Livelo（3.5:1）、Santander Amex（1:1）、マイル購入に言及しています。またAeroplan（Air Canada）とAlaska Mileage Planでのマイル購入、およびDelta SkyMilesに関連するSantander Amexも記載しています。", zh: "本页介绍与 KLM 和 Air France 相关的 Flying Blue，并提及 Livelo（3.5:1）、Santander Amex（1:1）及购买里程。还提到在 Aeroplan（Air Canada）和 Alaska Mileage Plan 购买里程，以及与 Delta SkyMiles 相关的 Santander Amex。" }),
    milesProgramTableFor(milesProgramRows.slice(5, 9)),
    notice,
  ]),
  page(4, { "pt-BR": "Mais programas e parcerias", en: "More programs and partnerships", "pt-PT": "Mais programas e parcerias", es: "Más programas y alianzas", ja: "その他のプログラムと提携", zh: "更多计划与合作关系" }, [
    paragraph({ "pt-BR": "A última página cita LifeMiles em parceria com Smiles e Avianca, Club Premier da Aeroméxico, ConnectMiles da Copa Airlines e Suma da Air Europa. Os logótipos aparecem junto às formas de acúmulo indicadas no documento.", en: "The final page mentions LifeMiles in connection with Smiles and Avianca, Aeroméxico’s Club Premier, Copa Airlines’ ConnectMiles, and Air Europa’s Suma. Logos appear beside the earning methods shown in the document.", "pt-PT": "A última página cita LifeMiles em parceria com Smiles e Avianca, Club Premier da Aeroméxico, ConnectMiles da Copa Airlines e Suma da Air Europa. Os logótipos aparecem junto das formas de acumulação indicadas no documento.", es: "La última página menciona LifeMiles junto a Smiles y Avianca, Club Premier de Aeroméxico, ConnectMiles de Copa Airlines y Suma de Air Europa. Los logotipos aparecen junto a los métodos de acumulación indicados en el documento.", ja: "最終ページには、SmilesおよびAviancaとのLifeMiles、AeroméxicoのClub Premier、Copa AirlinesのConnectMiles、Air EuropaのSumaが記載されています。ロゴとともに、資料に示された獲得方法が掲載されています。", zh: "最后一页提到与 Smiles 和 Avianca 相关的 LifeMiles、Aeroméxico 的 Club Premier、Copa Airlines 的 ConnectMiles，以及 Air Europa 的 Suma。页面以标志展示资料中提及的累积方式。" }),
    notice,
  ]),
);

const lesson13 = localized(
  page(1, { "pt-BR": "Wise", en: "Wise", "pt-PT": "Wise", es: "Wise", ja: "Wise", zh: "Wise" }, [
    paragraph({ "pt-BR": "A página apresenta um convite da Wise e afirma que o cadastro é gratuito para converter valores em dólar e euro. O texto promocional oferece desconto na primeira transferência de dinheiro feita pelo link impresso no PDF.", en: "This page presents a Wise invitation and states that registration is free for converting amounts in US dollars and euros. Its promotional text offers a discount on the first money transfer made through the link printed in the PDF.", "pt-PT": "A página apresenta um convite da Wise e indica registo gratuito para converter valores em dólares e euros. O texto promocional oferece um desconto na primeira transferência de dinheiro através da ligação impressa no PDF.", es: "La página presenta una invitación de Wise e indica que el registro es gratuito para convertir importes en dólares y euros. El texto promocional ofrece un descuento en la primera transferencia de dinero mediante el enlace impreso en el PDF.", ja: "このページではWiseの招待リンクを紹介し、米ドルとユーロへの両替登録は無料と記載しています。PDFに印刷されたリンクから初回送金を行うと割引があるという宣伝文句も掲載されています。", zh: "本页展示 Wise 邀请信息，称注册后可免费兑换美元和欧元。PDF 中的宣传文字表示，通过所列链接进行首次汇款可获得折扣。" }),
    list({ "pt-BR": "Referências impressas no PDF", en: "References printed in the PDF", "pt-PT": "Referências impressas no PDF", es: "Referencias incluidas en el PDF", ja: "PDFに記載された参照情報", zh: "PDF 中列出的参考信息" }, [
      { "pt-BR": "Link impresso no material: https://wise.com/invite/ilpc/laryanyf?utm_source=ios-launchpad-copylink&utm_medium=invite&referralCode=laryanyf", en: "Link printed in the material: https://wise.com/invite/ilpc/laryanyf?utm_source=ios-launchpad-copylink&utm_medium=invite&referralCode=laryanyf", "pt-PT": "Ligação impressa no material: https://wise.com/invite/ilpc/laryanyf?utm_source=ios-launchpad-copylink&utm_medium=invite&referralCode=laryanyf", es: "Enlace impreso en el material: https://wise.com/invite/ilpc/laryanyf?utm_source=ios-launchpad-copylink&utm_medium=invite&referralCode=laryanyf", ja: "資料に記載されたリンク：https://wise.com/invite/ilpc/laryanyf?utm_source=ios-launchpad-copylink&utm_medium=invite&referralCode=laryanyf", zh: "资料中印刷的链接：https://wise.com/invite/ilpc/laryanyf?utm_source=ios-launchpad-copylink&utm_medium=invite&referralCode=laryanyf" },
      { "pt-BR": "Observação do material: verifique diretamente no serviço se a conta, as taxas, a sala VIP e as condições ainda estão disponíveis.", en: "Material note: check directly with the service whether the account, fees, lounge, and terms are still available.", "pt-PT": "Nota do material: confirme diretamente junto do serviço se a conta, as taxas, a sala VIP e as condições continuam disponíveis.", es: "Nota del material: confirma directamente con el servicio si la cuenta, las tarifas, la sala VIP y las condiciones siguen disponibles.", ja: "資料の注記：口座、手数料、ラウンジ、条件が現在も利用可能か、サービス提供元に直接確認してください。", zh: "资料备注：请直接向服务方确认账户、费用、贵宾休息室及相关条件目前是否仍可用。" },
    ]),
    notice,
  ]),
  page(2, { "pt-BR": "AstroPay", en: "AstroPay", "pt-PT": "AstroPay", es: "AstroPay", ja: "AstroPay", zh: "AstroPay" }, [
    paragraph({ "pt-BR": "A página apresenta a AstroPay como serviço de conversão e utilização de dólar e euro, indica cadastro gratuito e recomenda consultar o câmbio. O endereço impresso é https://www.astropay.com/pt.", en: "This page presents AstroPay as a service for converting and using US dollars and euros, states that registration is free, and says to check the exchange rate. The printed address is https://www.astropay.com/pt.", "pt-PT": "A página apresenta a AstroPay como um serviço para converter e utilizar dólares e euros, indica registo gratuito e sugere consultar o câmbio. O endereço impresso é https://www.astropay.com/pt.", es: "La página presenta AstroPay como un servicio para convertir y utilizar dólares y euros, indica que el registro es gratuito y sugiere consultar el tipo de cambio. La dirección impresa es https://www.astropay.com/pt.", ja: "このページでは、AstroPayを米ドルとユーロの両替・利用サービスとして紹介し、登録無料と記載し、為替レートの確認を促しています。掲載URLは https://www.astropay.com/pt です。", zh: "本页将 AstroPay 介绍为美元和欧元兑换及使用服务，称注册免费，并提示查询汇率。印刷的网址为 https://www.astropay.com/pt。" }),
    notice,
  ]),
  page(3, { "pt-BR": "Inter Global Account", en: "Inter Global Account", "pt-PT": "Inter Global Account", es: "Inter Global Account", ja: "Inter Global Account", zh: "Inter Global Account" }, [
    paragraph({ "pt-BR": "A página mostra a marca Inter Global Account e um cartão de débito Mastercard associado à conta global. O PDF não apresenta, nesta página, uma tabela de tarifas ou instruções completas de abertura.", en: "This page shows the Inter Global Account brand and a Mastercard debit card associated with the global account. The PDF does not provide a fee table or complete account-opening instructions on this page.", "pt-PT": "A página mostra a marca Inter Global Account e um cartão de débito Mastercard associado à conta global. Nesta página, o PDF não apresenta uma tabela de comissões nem instruções completas de abertura.", es: "La página muestra la marca Inter Global Account y una tarjeta de débito Mastercard asociada a la cuenta global. En esta página, el PDF no incluye una tabla de tarifas ni instrucciones completas para abrirla.", ja: "このページにはInter Global Accountのブランドと、グローバル口座に関連付けられたMastercardデビットカードが示されています。このページには手数料表や口座開設の詳しい手順はありません。", zh: "本页展示 Inter Global Account 品牌及与全球账户关联的 Mastercard 借记卡。PDF 本页未提供费用表或完整的开户说明。" }),
    notice,
  ]),
  page(4, { "pt-BR": "C6 Bank Global e Nubank Global", en: "C6 Bank Global and Nubank Global", "pt-PT": "C6 Bank Global e Nubank Global", es: "C6 Bank Global y Nubank Global", ja: "C6 Bank GlobalとNubank Global", zh: "C6 Bank Global 与 Nubank Global" }, [
    paragraph({ "pt-BR": "A última página exibe imagens de cartões e os nomes C6 Bank Global e Nubank Global. Na imagem do Nubank aparece a frase “zera spread & devolve IOF”. Ela é reproduzida como informação promocional do material, não como garantia de condição atual.", en: "The final page shows card images and the names C6 Bank Global and Nubank Global. The Nubank image includes the phrase “zero spread & IOF refund.” It is reproduced as promotional wording from the source, not as a guarantee of current terms.", "pt-PT": "A última página apresenta imagens de cartões e os nomes C6 Bank Global e Nubank Global. Na imagem do Nubank surge a frase “zera spread & devolve IOF”. É reproduzida como texto promocional do material, não como garantia de condições atuais.", es: "La última página muestra imágenes de tarjetas y los nombres C6 Bank Global y Nubank Global. La imagen de Nubank incluye la frase “cero spread y devolución del IOF”. Se reproduce como texto promocional del material, no como garantía de condiciones actuales.", ja: "最終ページにはカード画像とC6 Bank Global、Nubank Globalの名称があります。Nubankの画像には「スプレッドゼロ、IOF還付」と記されています。これは資料内の宣伝文句として記録したもので、現在の条件を保証するものではありません。", zh: "最后一页展示银行卡图片以及 C6 Bank Global 和 Nubank Global 名称。Nubank 图片上写有“免点差并返还 IOF”。此处仅作为资料中的宣传语转录，不代表当前条件保证如此。" }),
    notice,
  ]),
);

const lesson14 = localized(
  page(1, { "pt-BR": "Aplicativos citados para localizar salas VIP", en: "Apps mentioned for finding airport lounges", "pt-PT": "Aplicações citadas para localizar salas VIP", es: "Aplicaciones mencionadas para localizar salas VIP", ja: "空港ラウンジ検索アプリ", zh: "用于查找机场贵宾休息室的应用" }, [
    paragraph({ "pt-BR": "O PDF reúne três referências de aplicativos ou serviços para consultar salas VIP ligadas a cartões: LoungeReview, Mastercard Airport Experiences e Visa Airport Companion.", en: "The PDF lists three apps or services for checking card-related airport lounges: LoungeReview, Mastercard Airport Experiences, and Visa Airport Companion.", "pt-PT": "O PDF reúne três referências de aplicações ou serviços para consultar salas VIP associadas a cartões: LoungeReview, Mastercard Airport Experiences e Visa Airport Companion.", es: "El PDF reúne tres aplicaciones o servicios para consultar salas VIP asociadas a tarjetas: LoungeReview, Mastercard Airport Experiences y Visa Airport Companion.", ja: "PDFでは、カードに関連する空港ラウンジを調べるためのアプリまたはサービスとして、LoungeReview、Mastercard Airport Experiences、Visa Airport Companionの3つを紹介しています。", zh: "PDF 列出三个用于查询银行卡相关机场贵宾休息室的应用或服务：LoungeReview、Mastercard Airport Experiences 和 Visa Airport Companion。" }),
    list({ "pt-BR": "Serviços mostrados", en: "Services shown", "pt-PT": "Serviços apresentados", es: "Servicios mostrados", ja: "掲載サービス", zh: "展示的服务" }, [
      { "pt-BR": "LoungeReview", en: "LoungeReview", "pt-PT": "LoungeReview", es: "LoungeReview", ja: "LoungeReview", zh: "LoungeReview" },
      { "pt-BR": "Mastercard Airport Experiences", en: "Mastercard Airport Experiences", "pt-PT": "Mastercard Airport Experiences", es: "Mastercard Airport Experiences", ja: "Mastercard Airport Experiences", zh: "Mastercard Airport Experiences" },
      { "pt-BR": "Visa Airport Companion", en: "Visa Airport Companion", "pt-PT": "Visa Airport Companion", es: "Visa Airport Companion", ja: "Visa Airport Companion", zh: "Visa Airport Companion" },
    ]),
    notice,
  ]),
  page(2, { "pt-BR": "Exemplo de consulta no Aeroporto de Guarulhos", en: "Example search at Guarulhos Airport", "pt-PT": "Exemplo de pesquisa no Aeroporto de Guarulhos", es: "Ejemplo de consulta en el Aeropuerto de Guarulhos", ja: "グアルーリョス空港での検索例", zh: "瓜鲁柳斯机场查询示例" }, [
    paragraph({ "pt-BR": "O PDF afirma que o LoungeReview mostra salas VIP disponíveis para determinado cartão. A captura usa o aeroporto GRU, permite escolher o terminal e exibe exemplos de salas, localização, regras de acesso e estado indicado no aplicativo.", en: "The PDF says LoungeReview displays lounges available for a given card. Its screenshot uses GRU airport, offers terminal selection, and shows sample lounges, locations, access details, and the status displayed in the app.", "pt-PT": "O PDF indica que o LoungeReview mostra as salas VIP disponíveis para determinado cartão. A captura utiliza o aeroporto GRU, permite escolher o terminal e apresenta exemplos de salas, localização, regras de acesso e estado indicado na aplicação.", es: "El PDF indica que LoungeReview muestra las salas VIP disponibles para una tarjeta determinada. La captura usa el aeropuerto GRU, permite elegir terminal y muestra ejemplos de salas, ubicación, acceso y estado indicado en la aplicación.", ja: "PDFでは、LoungeReviewがカードごとに利用可能なラウンジを表示すると説明しています。GRU空港の画面例には、ターミナル選択、ラウンジの例、場所、入室条件、アプリに表示された状態が含まれます。", zh: "PDF 称 LoungeReview 可显示特定银行卡可使用的贵宾休息室。截图以 GRU 机场为例，可选择航站楼，并展示休息室示例、位置、进入条件及应用中显示的状态。" }),
    list({ "pt-BR": "Exemplos visíveis na captura", en: "Examples visible in the screenshot", "pt-PT": "Exemplos visíveis na captura", es: "Ejemplos visibles en la captura", ja: "画面例に表示された項目", zh: "截图中可见的示例" }, [
      { "pt-BR": "W Premium Lounge T1 (Terminal 1).", en: "W Premium Lounge T1 (Terminal 1).", "pt-PT": "W Premium Lounge T1 (Terminal 1).", es: "W Premium Lounge T1 (Terminal 1).", ja: "W Premium Lounge T1（第1ターミナル）。", zh: "W Premium Lounge T1（1 号航站楼）。" },
      { "pt-BR": "Plaza Premium Lounge, indicada como área externa/de segurança, próxima ao check-in D.", en: "Plaza Premium Lounge, shown outside the secure area, near check-in D.", "pt-PT": "Plaza Premium Lounge, indicada como estando fora da área segura, perto do check-in D.", es: "Plaza Premium Lounge, indicada fuera de la zona segura, cerca del check-in D.", ja: "Plaza Premium Lounge（保安検査区域外、チェックインD付近と表示）。", zh: "Plaza Premium Lounge，标示为安检区外、靠近 D 值机区。" },
    ]),
    notice,
  ]),
);

const lesson15 = localized(
  page(1, { "pt-BR": "Hospedagem com pontos ALL Accor", en: "Hotel stays with ALL Accor points", "pt-PT": "Estadias com pontos ALL Accor", es: "Alojamiento con puntos ALL Accor", ja: "ALL Accorポイントでの宿泊", zh: "使用 ALL Accor 积分预订住宿" }, [
    paragraph({ "pt-BR": "A página apresenta o programa ALL Accor Live Limitless e informa que 2 mil pontos ALL Accor equivalem a 20 euros. Lista hotéis das marcas Sofitel, Pullman, Novotel, Suite Novotel, Mercure, ibis e ibis Styles.", en: "This page presents the ALL Accor Live Limitless program and states that 2,000 ALL Accor points equal 20 euros. It lists Sofitel, Pullman, Novotel, Suite Novotel, Mercure, ibis, and ibis Styles hotels.", "pt-PT": "A página apresenta o programa ALL Accor Live Limitless e indica que 2 mil pontos ALL Accor equivalem a 20 euros. Lista hotéis das marcas Sofitel, Pullman, Novotel, Suite Novotel, Mercure, ibis e ibis Styles.", es: "La página presenta el programa ALL Accor Live Limitless e indica que 2.000 puntos ALL Accor equivalen a 20 euros. Enumera hoteles de las marcas Sofitel, Pullman, Novotel, Suite Novotel, Mercure, ibis e ibis Styles.", ja: "このページではALL Accor Live Limitlessプログラムを紹介し、ALL Accorポイント2,000ポイントが20ユーロ相当と記載しています。Sofitel、Pullman、Novotel、Suite Novotel、Mercure、ibis、ibis Stylesのホテルを挙げています。", zh: "本页介绍 ALL Accor Live Limitless 计划，并称 2,000 个 ALL Accor 积分相当于 20 欧元。列出的酒店品牌包括 Sofitel、Pullman、Novotel、Suite Novotel、Mercure、ibis 和 ibis Styles。" }),
    list({ "pt-BR": "Informações exibidas na captura", en: "Information shown in the screenshot", "pt-PT": "Informações apresentadas na captura", es: "Información mostrada en la captura", ja: "画面例の情報", zh: "截图展示的信息" }, [
      { "pt-BR": "Exemplo de saldo Reward: 10.716 pontos, com validade mostrada até 16/04/2026.", en: "Reward balance example: 10,716 points, shown as valid until 16 April 2026.", "pt-PT": "Exemplo de saldo Reward: 10.716 pontos, com validade indicada até 16/04/2026.", es: "Ejemplo de saldo Reward: 10.716 puntos, con validez indicada hasta el 16/04/2026.", ja: "Reward残高の例：10,716ポイント。有効期限は2026年4月16日と表示。", zh: "Reward 余额示例：10,716 积分，截图显示有效期至 2026 年 4 月 16 日。" },
      { "pt-BR": "A captura também mostra nível Classic, 45 pontos Status e 1 noite Status.", en: "The screenshot also shows Classic status, 45 Status points, and 1 Status night.", "pt-PT": "A captura também mostra o nível Classic, 45 pontos Status e 1 noite Status.", es: "La captura también muestra el nivel Classic, 45 puntos Status y 1 noche Status.", ja: "画面例にはClassic会員、Statusポイント45、Status宿泊1泊も表示。", zh: "截图还显示 Classic 等级、45 个 Status 积分和 1 个 Status 房晚。" },
    ]),
    notice,
  ]),
  page(2, { "pt-BR": "Hospedagem com pontos Azul", en: "Hotel stays with Azul points", "pt-PT": "Estadias com pontos Azul", es: "Alojamiento con puntos Azul", ja: "Azulポイントでの宿泊", zh: "使用 Azul 积分预订住宿" }, [
    paragraph({ "pt-BR": "O PDF mostra uma busca de hospedagem pela Azul Viagens e informa uma oferta de até 20% de desconto em hotéis ao pagar com pontos mais reais. A tela ilustrada inclui destino, datas de entrada e saída, viajantes e quartos.", en: "The PDF shows an accommodation search through Azul Viagens and advertises up to 20% off hotels when paying with points plus cash. The illustrated screen includes destination, check-in and check-out dates, travelers, and rooms.", "pt-PT": "O PDF mostra uma pesquisa de alojamento na Azul Viagens e indica uma oferta de até 20% de desconto em hotéis ao pagar com pontos e dinheiro. A interface ilustrada inclui destino, datas de entrada e saída, viajantes e quartos.", es: "El PDF muestra una búsqueda de alojamiento en Azul Viagens y anuncia hasta un 20% de descuento en hoteles al pagar con puntos y dinero. La pantalla ilustrada incluye destino, fechas de entrada y salida, viajeros y habitaciones.", ja: "PDFではAzul Viagensでの宿泊検索を示し、ポイントと現金の併用でホテルが最大20%割引になる特典を掲載しています。画面例には目的地、チェックイン・チェックアウト日、旅行者、部屋数があります。", zh: "PDF 展示了通过 Azul Viagens 搜索住宿，并称使用积分加现金付款可享酒店最高 20% 折扣。示例界面包含目的地、入住和退房日期、旅客及房间数。" }),
    notice,
  ]),
  page(3, { "pt-BR": "Hospedagem com milhas Smiles", en: "Hotel stays with Smiles miles", "pt-PT": "Estadias com milhas Smiles", es: "Alojamiento con millas Smiles", ja: "Smilesマイルでの宿泊", zh: "使用 Smiles 里程预订住宿" }, [
    paragraph({ "pt-BR": "A página mostra uma oferta Smiles de hospedagem. O quadro informa 8 milhas por real para clientes Clube Smiles ou Diamante e 4 milhas por real para os demais clientes; também anuncia até 20% de desconto em resgates de diárias.", en: "This page shows a Smiles hotel offer. The graphic states 8 miles per real for Clube Smiles or Diamante members and 4 miles per real for other customers; it also advertises up to 20% off hotel-night redemptions.", "pt-PT": "A página apresenta uma oferta de alojamento Smiles. O quadro indica 8 milhas por real para clientes Clube Smiles ou Diamante e 4 milhas por real para os restantes clientes; anuncia ainda até 20% de desconto no resgate de noites.", es: "La página muestra una oferta de alojamiento de Smiles. El gráfico indica 8 millas por real para miembros de Clube Smiles o Diamante y 4 millas por real para los demás clientes; también anuncia hasta un 20% de descuento al canjear noches.", ja: "このページにはSmilesの宿泊特典が示されています。図にはClube SmilesまたはDiamante会員は1レアルにつき8マイル、その他の顧客は4マイル、宿泊の特典交換は最大20%割引と記載されています。", zh: "本页展示 Smiles 住宿优惠。图示称 Clube Smiles 或 Diamante 客户每消费 1 雷亚尔可获 8 里程，其他客户可获 4 里程；兑换住宿晚数还可享最高 20% 折扣。" }),
    paragraph({ "pt-BR": "A imagem de busca também exibe uma hospedagem Hard Rock em Punta Cana. As quantidades de milhas e descontos são as que constam no documento e podem estar desatualizadas.", en: "The search image also shows a Hard Rock stay in Punta Cana. The mile amounts and discounts are those printed in the document and may be outdated.", "pt-PT": "A imagem da pesquisa também mostra uma estadia Hard Rock em Punta Cana. As quantidades de milhas e os descontos são os indicados no documento e podem estar desatualizados.", es: "La imagen de búsqueda también muestra un alojamiento Hard Rock en Punta Cana. Las cantidades de millas y los descuentos son los que aparecen en el documento y pueden estar desactualizados.", ja: "検索画面にはPunta CanaのHard Rock宿泊施設も表示されています。マイル数や割引率は資料に記載された値であり、古くなっている可能性があります。", zh: "搜索截图还展示了 Punta Cana 的 Hard Rock 住宿。里程数量和折扣比例均为资料中的数值，可能已过时。" }),
    notice,
  ]),
);

const tapRows = [
  ["África Ocidental, Central e Oriental", "70.000", "115.000", "165.000"],
  ["Ásia", "95.000", "140.000", "180.000"],
  ["Canadá, EUA, México e Caraíbas", "55.000", "95.000", "115.000"],
  ["América Central e do Sul", "35.000", "55.000", "65.000"],
  ["Europa e Norte de África", "75.000", "120.000", "160.000"],
  ["Médio Oriente", "95.000", "150.000", "205.000"],
  ["Oceânia", "80.000", "130.000", "180.000"],
  ["África Austral", "70.000", "115.000", "165.000"],
] as const;
const tapTable = table(
  { "pt-BR": "Tabela de utilização de voos — época baixa, por trecho (valores exibidos no PDF)", en: "Award flight table — low season, per segment (values shown in the PDF)", "pt-PT": "Tabela de utilização de voos — época baixa, por trecho (valores apresentados no PDF)", es: "Tabla de uso de vuelos — temporada baja, por trayecto (valores del PDF)", ja: "特典航空券表—ローシーズン、片道区間ごと（PDF記載値）", zh: "奖励机票表——淡季、按单程区间（PDF 所示数值）" },
  [
    { "pt-BR": "Região", en: "Region", "pt-PT": "Região", es: "Región", ja: "地域", zh: "地区" },
    { "pt-BR": "Econômica", en: "Economy", "pt-PT": "Económica", es: "Turista", ja: "エコノミー", zh: "经济舱" },
    { "pt-BR": "Executiva", en: "Business", "pt-PT": "Executiva", es: "Business", ja: "ビジネス", zh: "商务舱" },
    { "pt-BR": "Primeira", en: "First", "pt-PT": "Primeira", es: "Primera", ja: "ファースト", zh: "头等舱" },
  ],
  tapRows.map(([region, economy, business, first]) => [
    { "pt-BR": region, en: region === "África Ocidental, Central e Oriental" ? "West, Central, and East Africa" : region === "Canadá, EUA, México e Caraíbas" ? "Canada, USA, Mexico, and Caribbean" : region === "América Central e do Sul" ? "Central and South America" : region === "Europa e Norte de África" ? "Europe and North Africa" : region === "Médio Oriente" ? "Middle East" : region === "Oceânia" ? "Oceania" : region === "África Austral" ? "Southern Africa" : "Asia", "pt-PT": region, es: region === "África Ocidental, Central e Oriental" ? "África occidental, central y oriental" : region === "Canadá, EUA, México e Caraíbas" ? "Canadá, EE. UU., México y Caribe" : region === "América Central e do Sul" ? "América Central y del Sur" : region === "Europa e Norte de África" ? "Europa y norte de África" : region === "Médio Oriente" ? "Oriente Medio" : region === "Oceânia" ? "Oceanía" : region === "África Austral" ? "África austral" : "Asia", ja: region === "África Ocidental, Central e Oriental" ? "西・中央・東アフリカ" : region === "Canadá, EUA, México e Caraíbas" ? "カナダ・米国・メキシコ・カリブ海" : region === "América Central e do Sul" ? "中南米" : region === "Europa e Norte de África" ? "ヨーロッパ・北アフリカ" : region === "Médio Oriente" ? "中東" : region === "Oceânia" ? "オセアニア" : region === "África Austral" ? "南部アフリカ" : "アジア", zh: region === "África Ocidental, Central e Oriental" ? "西非、中非和东非" : region === "Canadá, EUA, México e Caraíbas" ? "加拿大、美国、墨西哥和加勒比地区" : region === "América Central e do Sul" ? "中美洲和南美洲" : region === "Europa e Norte de África" ? "欧洲和北非" : region === "Médio Oriente" ? "中东" : region === "Oceânia" ? "大洋洲" : region === "África Austral" ? "南部非洲" : "亚洲" },
    ...[economy, business, first].map((value) => ({ "pt-BR": value, en: value, "pt-PT": value, es: value, ja: value, zh: value })),
  ]),
);

const fixedTableCaution = paragraph({
  "pt-BR": "Estas tabelas e ferramentas foram reproduzidas do PDF. Regras de resgate, disponibilidade, tarifas, regiões, parceiros e valores podem mudar; consulte a fonte oficial da companhia antes de planejar ou emitir uma passagem.",
  en: "These tables and tools are reproduced from the PDF. Award rules, availability, fees, regions, partners, and values may change; check the airline’s official source before planning or booking.",
  "pt-PT": "Estas tabelas e ferramentas foram reproduzidas do PDF. As regras de resgate, disponibilidade, taxas, regiões, parceiros e valores podem mudar; consulte a fonte oficial da companhia antes de planear ou emitir uma passagem.",
  es: "Estas tablas y herramientas se reproducen del PDF. Las reglas de canje, la disponibilidad, las tarifas, las regiones, los socios y los valores pueden cambiar; consulta la fuente oficial de la aerolínea antes de planificar o emitir un billete.",
  ja: "これらの表とツールはPDFから転記したものです。特典交換規則、空席状況、料金、地域、提携先、必要ポイント数は変更される場合があります。計画や予約の前に航空会社の公式情報を確認してください。",
  zh: "这些表格和工具摘录自 PDF。兑换规则、可用情况、费用、地区、合作方及数值都可能变化；规划或出票前请查阅航空公司的官方信息。",
});

const iberiaRows = [
  ["Brazil", "0", "24.000", "24.000", "42.000", "57.000", "80.700", "72.000", "73.000", "36.000", "72.000", "60.000"],
  ["Argentina", "24.000", "24.000", "24.000", "42.000", "42.000", "48.000", "72.000", "54.000", "30.000", "72.000", "60.000"],
  ["South America", "24.000", "24.000", "24.000", "42.000", "42.000", "48.000", "72.000", "54.000", "30.000", "72.000", "60.000"],
  ["Central America", "42.000", "42.000", "42.000", "30.000", "30.000", "36.000", "48.000", "48.000", "42.000", "48.000", "60.000"],
  ["North America", "57.000", "42.000", "42.000", "30.000", "30.000", "36.000", "36.000", "72.000", "42.000", "48.000", "60.000"],
  ["Europe", "80.700", "48.000", "48.000", "36.000", "36.000", "24.000", "60.000", "30.000", "36.000", "60.000", "48.000"],
  ["Oceania", "72.000", "72.000", "72.000", "48.000", "48.000", "60.000", "30.000", "48.000", "48.000", "48.000", "60.000"],
  ["Middle East", "73.000", "54.000", "54.000", "48.000", "72.000", "30.000", "48.000", "24.000", "30.000", "36.000", "30.000"],
  ["Africa", "36.000", "30.000", "30.000", "42.000", "42.000", "36.000", "48.000", "30.000", "24.000", "48.000", "42.000"],
  ["East Asia", "72.000", "72.000", "72.000", "48.000", "48.000", "60.000", "48.000", "36.000", "48.000", "24.000", "30.000"],
  ["West Asia", "60.000", "60.000", "60.000", "60.000", "60.000", "48.000", "60.000", "30.000", "42.000", "30.000", "24.000"],
] as const;
const regionLocale: Record<string, LocaleText> = {
  Brazil: { "pt-BR": "Brasil", en: "Brazil", "pt-PT": "Brasil", es: "Brasil", ja: "ブラジル", zh: "巴西" },
  Argentina: { "pt-BR": "Argentina", en: "Argentina", "pt-PT": "Argentina", es: "Argentina", ja: "アルゼンチン", zh: "阿根廷" },
  "South America": { "pt-BR": "América do Sul", en: "South America", "pt-PT": "América do Sul", es: "América del Sur", ja: "南米", zh: "南美洲" },
  "Central America": { "pt-BR": "América Central", en: "Central America", "pt-PT": "América Central", es: "América Central", ja: "中米", zh: "中美洲" },
  "North America": { "pt-BR": "América do Norte", en: "North America", "pt-PT": "América do Norte", es: "América del Norte", ja: "北米", zh: "北美洲" },
  Europe: { "pt-BR": "Europa", en: "Europe", "pt-PT": "Europa", es: "Europa", ja: "ヨーロッパ", zh: "欧洲" },
  Oceania: { "pt-BR": "Oceania", en: "Oceania", "pt-PT": "Oceânia", es: "Oceanía", ja: "オセアニア", zh: "大洋洲" },
  "Middle East": { "pt-BR": "Oriente Médio", en: "Middle East", "pt-PT": "Médio Oriente", es: "Oriente Medio", ja: "中東", zh: "中东" },
  Africa: { "pt-BR": "África", en: "Africa", "pt-PT": "África", es: "África", ja: "アフリカ", zh: "非洲" },
  "East Asia": { "pt-BR": "Ásia Oriental", en: "East Asia", "pt-PT": "Ásia Oriental", es: "Asia Oriental", ja: "東アジア", zh: "东亚" },
  "West Asia": { "pt-BR": "Ásia Ocidental", en: "West Asia", "pt-PT": "Ásia Ocidental", es: "Asia Occidental", ja: "西アジア", zh: "西亚" },
};
const iberiaHeaders = ["Brazil", "Argentina", "South America", "Central America", "North America", "Europe", "Oceania", "Middle East", "Africa", "East Asia", "West Asia"] as const;
const iberiaTable = table(
  { "pt-BR": "Tabela fixa Iberia — valores da matriz exibida no PDF", en: "Iberia fixed award table — values in the PDF matrix", "pt-PT": "Tabela fixa Iberia — valores da matriz apresentada no PDF", es: "Tabla fija de Iberia — valores de la matriz del PDF", ja: "Iberia固定特典表—PDFのマトリックス数値", zh: "Iberia 固定兑换表——PDF 矩阵数值" },
  [{ "pt-BR": "Origem ↓ / Destino →", en: "Origin ↓ / Destination →", "pt-PT": "Origem ↓ / Destino →", es: "Origen ↓ / Destino →", ja: "出発地 ↓ / 目的地 →", zh: "出发地 ↓ / 目的地 →" }, ...iberiaHeaders.map((key) => regionLocale[key])],
  iberiaRows.map((row) => [regionLocale[row[0]], ...row.slice(1).map((value) => ({ "pt-BR": value, en: value, "pt-PT": value, es: value, ja: value, zh: value }))]),
);

const latamRows = [
  ["Brasil", "0", "24.000", "24.000", "42.000", "57.000", "80.700", "72.000", "73.000", "36.000", "72.000", "60.000"],
  ["Argentina", "24.000", "24.000", "24.000", "42.000", "42.000", "48.000", "72.000", "54.000", "30.000", "72.000", "60.000"],
  ["América do Sul", "24.000", "24.000", "24.000", "42.000", "42.000", "48.000", "72.000", "54.000", "30.000", "72.000", "60.000"],
  ["América Central", "42.000", "42.000", "42.000", "30.000", "30.000", "36.000", "48.000", "48.000", "42.000", "48.000", "60.000"],
  ["América do Norte", "57.000", "42.000", "42.000", "30.000", "30.000", "36.000", "36.000", "72.000", "42.000", "48.000", "60.000"],
  ["Europa", "80.700", "48.000", "48.000", "36.000", "36.000", "24.000", "60.000", "30.000", "36.000", "60.000", "48.000"],
  ["Oceania", "72.000", "72.000", "72.000", "48.000", "48.000", "60.000", "30.000", "48.000", "48.000", "48.000", "60.000"],
  ["Oriente Médio", "73.000", "54.000", "54.000", "48.000", "72.000", "30.000", "48.000", "24.000", "30.000", "36.000", "30.000"],
  ["África", "36.000", "30.000", "30.000", "42.000", "42.000", "36.000", "48.000", "30.000", "24.000", "48.000", "42.000"],
  ["Ásia Oriental", "72.000", "72.000", "72.000", "48.000", "48.000", "60.000", "48.000", "36.000", "48.000", "24.000", "30.000"],
  ["Ásia Ocidental", "60.000", "60.000", "60.000", "60.000", "60.000", "48.000", "60.000", "30.000", "42.000", "30.000", "24.000"],
] as const;
const latamHeaders: readonly LocaleText[] = [
  { "pt-BR": "Brasil", en: "Brazil", "pt-PT": "Brasil", es: "Brasil", ja: "ブラジル", zh: "巴西" },
  { "pt-BR": "Argentina", en: "Argentina", "pt-PT": "Argentina", es: "Argentina", ja: "アルゼンチン", zh: "阿根廷" },
  regionLocale["South America"], regionLocale["Central America"], regionLocale["North America"], regionLocale.Europe, regionLocale.Oceania, regionLocale["Middle East"], regionLocale.Africa, regionLocale["East Asia"], regionLocale["West Asia"],
];
const latamTable = table(
  { "pt-BR": "Tabela fixa LATAM — valores da matriz exibida no PDF", en: "LATAM fixed award table — values in the PDF matrix", "pt-PT": "Tabela fixa LATAM — valores da matriz apresentada no PDF", es: "Tabla fija de LATAM — valores de la matriz del PDF", ja: "LATAM固定特典表—PDFのマトリックス数値", zh: "LATAM 固定兑换表——PDF 矩阵数值" },
  [{ "pt-BR": "Origem ↓ / Destino →", en: "Origin ↓ / Destination →", "pt-PT": "Origem ↓ / Destino →", es: "Origen ↓ / Destino →", ja: "出発地 ↓ / 目的地 →", zh: "出发地 ↓ / 目的地 →" }, ...latamHeaders],
  latamRows.map((row) => [
    row[0] === "Brasil" ? latamHeaders[0] : row[0] === "Argentina" ? latamHeaders[1] : row[0] === "América do Sul" ? regionLocale["South America"] : row[0] === "América Central" ? regionLocale["Central America"] : row[0] === "América do Norte" ? regionLocale["North America"] : row[0] === "Europa" ? regionLocale.Europe : row[0] === "Oceania" ? regionLocale.Oceania : row[0] === "Oriente Médio" ? regionLocale["Middle East"] : row[0] === "África" ? regionLocale.Africa : row[0] === "Ásia Oriental" ? regionLocale["East Asia"] : regionLocale["West Asia"],
    ...row.slice(1).map((value) => ({ "pt-BR": value, en: value, "pt-PT": value, es: value, ja: value, zh: value })),
  ]),
);

const lesson16 = localized(
  page(1, { "pt-BR": "Tabela fixa TAP — época baixa", en: "TAP fixed award table — low season", "pt-PT": "Tabela fixa TAP — época baixa", es: "Tabla fija de TAP — temporada baja", ja: "TAP固定特典表—ローシーズン", zh: "TAP 固定兑换表——淡季" }, [
    paragraph({ "pt-BR": "A página apresenta valores por trecho para resgates TAP em época baixa, organizados por região e cabine. O cabeçalho destaca América Central e do Sul como região de destino.", en: "This page shows per-segment TAP award values for low season, organized by region and cabin. The heading highlights Central and South America as the destination region.", "pt-PT": "A página apresenta valores por trecho para resgates TAP em época baixa, organizados por região e cabine. O cabeçalho destaca a América Central e do Sul como região de destino.", es: "La página muestra valores por trayecto para canjes de TAP en temporada baja, organizados por región y cabina. El encabezado destaca América Central y del Sur como región de destino.", ja: "このページは、ローシーズンのTAP特典航空券の片道区間ごとの必要数を地域・客室クラス別に示しています。見出しでは目的地地域として中南米を強調しています。", zh: "本页按地区和舱位列出 TAP 淡季单程兑换数值。表头突出显示中美洲和南美洲这一目的地区域。" }),
    tapTable,
    paragraph({ "pt-BR": "O material também aponta exceções para Ponte Aérea e Madrid–Londres e inclui um endereço de referência do site Passageiro de Primeira sobre a tabela TAP.", en: "The material also lists exceptions for the Air Bridge and Madrid–London, and includes a Passageiro de Primeira reference about the TAP table.", "pt-PT": "O material indica ainda exceções para a Ponte Aérea e Madrid–Londres e inclui uma referência do site Passageiro de Primeira sobre a tabela TAP.", es: "El material también indica excepciones para el Puente Aéreo y Madrid–Londres e incluye una referencia de Passageiro de Primeira sobre la tabla TAP.", ja: "資料にはPonte Aéreaおよびマドリード–ロンドンの例外と、TAP表に関するPassageiro de Primeiraの参照先も記載されています。", zh: "资料还列出 Ponte Aérea 和马德里至伦敦的例外，并提供 Passageiro de Primeira 网站关于 TAP 表格的参考链接。" }),
    fixedTableCaution,
  ]),
  page(2, { "pt-BR": "Tabela fixa Iberia — época baixa", en: "Iberia fixed award table — low season", "pt-PT": "Tabela fixa Iberia — época baixa", es: "Tabla fija de Iberia — temporada baja", ja: "Iberia固定特典表—ローシーズン", zh: "Iberia 固定兑换表——淡季" }, [
    paragraph({ "pt-BR": "A página sugere acumular pontos Esfera e transferi-los para a Iberia. A matriz mostra valores por origem e destino em uma tabela de utilização de voos em época baixa.", en: "This page suggests earning Esfera points and transferring them to Iberia. The matrix shows values by origin and destination in a low-season award-flight table.", "pt-PT": "A página sugere acumular pontos Esfera e transferi-los para a Iberia. A matriz mostra valores por origem e destino numa tabela de utilização de voos em época baixa.", es: "La página sugiere acumular puntos Esfera y transferirlos a Iberia. La matriz muestra valores por origen y destino en una tabla de uso de vuelos en temporada baja.", ja: "このページではEsferaポイントを貯めてIberiaへ移行する方法に触れています。マトリックスにはローシーズン特典航空券の出発地・目的地別の数値が示されています。", zh: "本页提到累积 Esfera 积分并转入 Iberia。矩阵按出发地和目的地展示淡季奖励机票数值。" }),
    iberiaTable,
    paragraph({ "pt-BR": "O PDF indica uma tabela de utilização de voos em época baixa e cita como referência um guia do programa Iberia Plus.", en: "The PDF identifies this as a low-season award-flight table and cites an Iberia Plus program guide as a reference.", "pt-PT": "O PDF identifica esta como uma tabela de utilização de voos em época baixa e cita um guia do programa Iberia Plus como referência.", es: "El PDF identifica esta como una tabla de uso de vuelos en temporada baja y cita como referencia una guía del programa Iberia Plus.", ja: "PDFではローシーズンの特典航空券表として示し、Iberia Plusプログラムのガイドを参照先に挙げています。", zh: "PDF 将其标为淡季奖励机票表，并列出 Iberia Plus 计划指南作为参考。" }),
    fixedTableCaution,
  ]),
  page(3, { "pt-BR": "Tabela fixa LATAM", en: "LATAM fixed award table", "pt-PT": "Tabela fixa LATAM", es: "Tabla fija de LATAM", ja: "LATAM固定特典表", zh: "LATAM 固定兑换表" }, [
    paragraph({ "pt-BR": "A matriz reproduz valores por região de origem e destino para a tabela LATAM apresentada no PDF.", en: "The matrix reproduces origin-to-destination regional values from the LATAM table shown in the PDF.", "pt-PT": "A matriz reproduz valores por região de origem e destino da tabela LATAM apresentada no PDF.", es: "La matriz reproduce valores por región de origen y destino de la tabla de LATAM incluida en el PDF.", ja: "マトリックスはPDFに掲載されたLATAM表の出発地域から目的地域への数値を転記しています。", zh: "矩阵转录了 PDF 中 LATAM 表格按出发地区和目的地区划分的数值。" }),
    latamTable,
    paragraph({ "pt-BR": "A página também indica um artigo de referência sobre a tabela de resgate com companhias parceiras LATAM Pass.", en: "The page also points to a reference article about the LATAM Pass partner-airline award table.", "pt-PT": "A página indica também um artigo de referência sobre a tabela de resgate com companhias parceiras LATAM Pass.", es: "La página también señala un artículo de referencia sobre la tabla de canje con aerolíneas asociadas de LATAM Pass.", ja: "このページにはLATAM Pass提携航空会社の特典表に関する参考記事も記載されています。", zh: "本页还列出一篇关于 LATAM Pass 合作航空公司兑换表的参考文章。" }),
    fixedTableCaution,
  ]),
  page(4, { "pt-BR": "Google Flights para pesquisar preços", en: "Google Flights for fare searches", "pt-PT": "Google Flights para pesquisar preços", es: "Google Flights para buscar precios", ja: "運賃検索に使うGoogle Flights", zh: "使用 Google Flights 搜索票价" }, [
    paragraph({ "pt-BR": "A página apresenta o Google Flights como ferramenta para pesquisar preços de passagens aéreas. A captura contém campos de origem, destino, datas e filtros, além de resultados de voos e valores em reais.", en: "This page presents Google Flights as a tool for searching airfare. The screenshot contains origin, destination, and date fields, filters, flight results, and prices in Brazilian reais.", "pt-PT": "A página apresenta o Google Flights como ferramenta para pesquisar preços de passagens aéreas. A captura inclui origem, destino, datas, filtros, resultados de voos e valores em reais.", es: "La página presenta Google Flights como herramienta para buscar precios de billetes. La captura incluye origen, destino, fechas, filtros, resultados de vuelos y precios en reales brasileños.", ja: "このページでは航空券価格の検索ツールとしてGoogle Flightsを紹介しています。画面例には出発地、目的地、日付、フィルター、便の検索結果、ブラジルレアルの価格が表示されています。", zh: "本页将 Google Flights 作为机票价格搜索工具。截图包含出发地、目的地、日期、筛选条件、航班结果及巴西雷亚尔价格。" }),
    fixedTableCaution,
  ]),
  page(5, { "pt-BR": "FlightConnections para consultar rotas", en: "FlightConnections for checking routes", "pt-PT": "FlightConnections para consultar rotas", es: "FlightConnections para consultar rutas", ja: "ルート検索に使うFlightConnections", zh: "使用 FlightConnections 查询航线" }, [
    paragraph({ "pt-BR": "A ferramenta é apresentada para buscar aeroportos próximos ao destino e visualizar conexões. A captura mostra uma rota partindo de São Paulo (GRU) para Miami (MIA) e um mapa com ligações aéreas.", en: "The tool is presented for finding airports near a destination and viewing connections. The screenshot shows a route from São Paulo (GRU) to Miami (MIA) and a map of air links.", "pt-PT": "A ferramenta é apresentada para encontrar aeroportos próximos do destino e consultar ligações. A captura mostra uma rota de São Paulo (GRU) para Miami (MIA) e um mapa de ligações aéreas.", es: "La herramienta se presenta para buscar aeropuertos cercanos al destino y consultar conexiones. La captura muestra una ruta de São Paulo (GRU) a Miami (MIA) y un mapa de enlaces aéreos.", ja: "このツールは目的地周辺の空港や乗り継ぎを調べる用途として紹介されています。画面例にはサンパウロ（GRU）からマイアミ（MIA）への検索と航空路線図が表示されています。", zh: "该工具用于查找目的地附近的机场并查看航线连接。截图展示了从圣保罗（GRU）到迈阿密（MIA）的路线搜索及航线地图。" }),
    fixedTableCaution,
  ]),
  page(6, { "pt-BR": "Seats.aero para pesquisar voos com milhas", en: "Seats.aero for searching award flights", "pt-PT": "Seats.aero para pesquisar voos com milhas", es: "Seats.aero para buscar vuelos con millas", ja: "マイル航空券の検索に使うSeats.aero", zh: "使用 Seats.aero 搜索里程机票" }, [
    paragraph({ "pt-BR": "A página apresenta o Seats.aero para pesquisar disponibilidade de voos com milhas. A captura inclui filtros para programa, aliança, companhias, classe, pontos e datas; os exemplos de rotas e quantidades são apenas os mostrados no momento da captura do material.", en: "This page presents Seats.aero for searching award-flight availability. The screenshot includes filters for program, alliance, airlines, cabin, points, and dates; the route and mileage examples are only those shown when the source material was captured.", "pt-PT": "A página apresenta o Seats.aero para pesquisar disponibilidade de voos com milhas. A captura inclui filtros para programa, aliança, companhias, classe, pontos e datas; os exemplos de rotas e quantidades são apenas os mostrados quando o material foi capturado.", es: "La página presenta Seats.aero para buscar disponibilidad de vuelos con millas. La captura incluye filtros de programa, alianza, aerolíneas, clase, puntos y fechas; las rutas y cantidades son solo las que aparecían al capturar el material.", ja: "このページではマイル特典航空券の空席検索にSeats.aeroを紹介しています。画面例にはプログラム、アライアンス、航空会社、客室クラス、必要ポイント、日付のフィルターがあります。路線や必要数は資料作成時の表示例です。", zh: "本页介绍使用 Seats.aero 搜索里程机票可用情况。截图包含计划、联盟、航空公司、舱位、积分和日期筛选；示例路线及里程数仅反映资料截图时的显示。" }),
    fixedTableCaution,
  ]),
);

export const courseLessonReadingContentC: Record<string, CourseLessonLocalizedReading> = {
  "lesson-12-estrategias-com-milhas-e-programas": lesson12,
  "lesson-13-contas-globais": lesson13,
  "lesson-14-salas-vip": lesson14,
  "lesson-15-hospedagem-com-milhas": lesson15,
  "lesson-16-tabela-fixa-e-busca-de-voos": lesson16,
};
