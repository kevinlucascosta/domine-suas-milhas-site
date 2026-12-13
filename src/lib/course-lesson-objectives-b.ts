import type { LessonLanguage } from "@/lib/course-lessons";

export type LessonObjectives = Record<LessonLanguage, readonly [string, string, string]>;

export const courseLessonObjectivesB: Record<string, LessonObjectives> = {
  "lesson-06-sites-parceiros": {
    "pt-BR": [
      "Identificar como compras em sites parceiros podem gerar pontos.",
      "Reconhecer regras de compra que precisam ser conferidas antes do pedido.",
      "Entender por que guardar comprovantes ajuda a acompanhar o crédito dos pontos.",
    ],
    en: [
      "Identify how purchases through partner websites can earn points.",
      "Recognize purchase rules to check before placing an order.",
      "Understand how keeping receipts helps track points credited to an account.",
    ],
    "pt-PT": [
      "Identificar como as compras em sites parceiros podem gerar pontos.",
      "Reconhecer as regras de compra a confirmar antes de fazer uma encomenda.",
      "Compreender como guardar comprovativos ajuda a acompanhar o crédito dos pontos.",
    ],
    es: [
      "Identificar cómo las compras en sitios asociados pueden generar puntos.",
      "Reconocer las reglas de compra que conviene comprobar antes de hacer un pedido.",
      "Entender cómo guardar los comprobantes ayuda a seguir la acreditación de puntos.",
    ],
    ja: [
      "提携サイトでの買い物がポイント獲得につながる仕組みを理解する。",
      "注文前に確認すべき購入条件を見分ける。",
      "購入証明を保管してポイントの付与状況を確認する理由を理解する。",
    ],
    zh: [
      "了解通过合作网站购物如何获得积分。",
      "识别下单前需要核对的购买规则。",
      "理解保留购物凭证有助于追踪积分到账情况。",
    ],
  },
  "lesson-07-pontos-extras": {
    "pt-BR": [
      "Reconhecer exemplos de compras e serviços que podem render pontos extras.",
      "Identificar as categorias citadas no material, como cartões-presente, viagens e aluguel de carros.",
      "Comparar as opções apresentadas sem presumir que os benefícios continuam disponíveis.",
    ],
    en: [
      "Recognize examples of purchases and services that may earn extra points.",
      "Identify the categories shown in the material, such as gift cards, travel, and car rentals.",
      "Compare the options presented without assuming that their benefits are still available.",
    ],
    "pt-PT": [
      "Reconhecer exemplos de compras e serviços que podem gerar pontos extra.",
      "Identificar as categorias apresentadas no material, como cartões-presente, viagens e aluguer de automóveis.",
      "Comparar as opções apresentadas sem presumir que os benefícios continuam disponíveis.",
    ],
    es: [
      "Reconocer ejemplos de compras y servicios que pueden generar puntos extra.",
      "Identificar las categorías del material, como tarjetas regalo, viajes y alquiler de coches.",
      "Comparar las opciones presentadas sin asumir que sus beneficios siguen disponibles.",
    ],
    ja: [
      "追加ポイントを獲得できる買い物やサービスの例を把握する。",
      "教材にあるギフトカード、旅行、レンタカーなどのカテゴリを識別する。",
      "特典が現在も利用できると決めつけずに、紹介された選択肢を比較する。",
    ],
    zh: [
      "识别可能获得额外积分的购物和服务示例。",
      "了解材料中提到的礼品卡、旅行和租车等类别。",
      "比较所列选项时，不预设相关权益仍然有效。",
    ],
  },
  "lesson-04-pontos-ao-abastecer": {
    "pt-BR": [
      "Conhecer os exemplos de programas e aplicativos de abastecimento apresentados no PDF.",
      "Entender que o acúmulo depende das condições vigentes de cada programa.",
      "Reconhecer os aplicativos, métodos de pagamento e programas parceiros mostrados no PDF.",
    ],
    en: [
      "Learn about the fuel programs and apps shown in the PDF.",
      "Understand that earning points depends on each program's current terms.",
      "Recognize the apps, payment methods, and partner programs shown in the PDF.",
    ],
    "pt-PT": [
      "Conhecer os exemplos de programas e aplicações de abastecimento apresentados no PDF.",
      "Compreender que a acumulação depende das condições atuais de cada programa.",
      "Reconhecer as aplicações, os métodos de pagamento e os programas parceiros apresentados no PDF.",
    ],
    es: [
      "Conocer los ejemplos de programas y aplicaciones de combustible que aparecen en el PDF.",
      "Entender que la acumulación depende de las condiciones vigentes de cada programa.",
      "Reconocer las aplicaciones, los métodos de pago y los programas asociados que aparecen en el PDF.",
    ],
    ja: [
      "PDFに掲載された給油プログラムやアプリの例を知る。",
      "ポイント獲得は各プログラムの現在の条件によって異なると理解する。",
      "PDFに掲載されたアプリ、支払い方法、提携プログラムを確認する。",
    ],
    zh: [
      "了解 PDF 中介绍的加油计划和应用示例。",
      "理解积分累积取决于各计划当前的条款。",
      "识别 PDF 中展示的应用、付款方式和合作计划。",
    ],
  },
  "lesson-05-milhas-com-uber": {
    "pt-BR": [
      "Reconhecer os exemplos de parceria entre Uber e programas de pontos citados no material.",
      "Entender as etapas gerais para vincular uma conta quando essa opção estiver disponível.",
      "Verificar as condições atuais diretamente nos aplicativos e programas envolvidos.",
    ],
    en: [
      "Recognize the Uber and rewards-program partnership examples in the material.",
      "Understand the general steps for linking an account when that option is available.",
      "Check current terms directly in the relevant apps and programs.",
    ],
    "pt-PT": [
      "Reconhecer os exemplos de parcerias entre a Uber e programas de pontos referidos no material.",
      "Compreender os passos gerais para associar uma conta quando essa opção estiver disponível.",
      "Confirmar as condições atuais diretamente nas aplicações e nos programas envolvidos.",
    ],
    es: [
      "Reconocer los ejemplos de colaboración entre Uber y programas de puntos mencionados en el material.",
      "Entender los pasos generales para vincular una cuenta cuando esa opción esté disponible.",
      "Comprobar las condiciones actuales directamente en las aplicaciones y programas correspondientes.",
    ],
    ja: [
      "教材にあるUberとポイントプログラムの提携例を理解する。",
      "アカウント連携が利用できる場合の一般的な手順を把握する。",
      "関係するアプリやプログラムで現在の条件を直接確認する。",
    ],
    zh: [
      "了解材料中提到的 Uber 与积分计划合作示例。",
      "在支持账户关联时，了解其一般操作步骤。",
      "直接在相关应用和计划中核实当前条款。",
    ],
  },
  "lesson-09-compra-de-pontos": {
    "pt-BR": [
      "Identificar os programas de fidelidade em que o material apresenta exemplos de compra de pontos.",
      "Comparar quantidade, preço e eventuais cupons antes de decidir por uma compra.",
      "Avaliar as condições atuais e o custo total em vez de se basear apenas em exemplos históricos.",
    ],
    en: [
      "Identify the loyalty programs for which the material shows point-purchase examples.",
      "Compare quantity, price, and any coupons before deciding to buy.",
      "Review current terms and total cost instead of relying only on historical examples.",
    ],
    "pt-PT": [
      "Identificar os programas de fidelização em que o material apresenta exemplos de compra de pontos.",
      "Comparar quantidade, preço e eventuais cupões antes de decidir comprar.",
      "Avaliar as condições atuais e o custo total, em vez de se basear apenas em exemplos históricos.",
    ],
    es: [
      "Identificar los programas de fidelidad en los que el material presenta ejemplos de compra de puntos.",
      "Comparar cantidad, precio y posibles cupones antes de decidir una compra.",
      "Evaluar las condiciones actuales y el coste total en vez de basarse solo en ejemplos históricos.",
    ],
    ja: [
      "ポイント購入例が掲載されているロイヤルティプログラムを識別する。",
      "購入を決める前に数量、価格、利用可能なクーポンを比較する。",
      "過去の例だけに頼らず、現在の条件と総費用を確認する。",
    ],
    zh: [
      "识别材料中展示积分购买示例的忠诚度计划。",
      "决定购买前比较数量、价格和可能适用的优惠券。",
      "核实当前条款和总成本，不只依赖历史示例。",
    ],
  },
};
