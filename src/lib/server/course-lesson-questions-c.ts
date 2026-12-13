import "server-only";

export const courseLessonQuestionSetsC = {
  "lesson-14-salas-vip": [
    {
      id: "review-lesson-14-01",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "sala-vip.pdf", page: 2 },
      translations: {
        "pt-BR": {
          prompt: "Segundo o material, o que o app Lounge Review ajuda a consultar?",
          options: ["Salas VIP disponíveis para o cartão do usuário", "Preços de passagens em dinheiro", "Regras de bagagem de cada companhia", "A validade de pontos bancários"],
          explanation: "O PDF apresenta o Lounge Review como uma forma de ver salas VIP disponíveis para o cartão.",
        },
        en: {
          prompt: "According to the material, what can the Lounge Review app help you check?",
          options: ["Airport lounges available with the user's card", "Cash ticket prices", "Each airline's baggage rules", "The expiration date of bank points"],
          explanation: "The PDF presents Lounge Review as a way to see airport lounges available with a card.",
        },
        "pt-PT": {
          prompt: "Segundo o material, o que ajuda a consultar a aplicação Lounge Review?",
          options: ["Salas VIP disponíveis para o cartão do utilizador", "Preços de bilhetes pagos em dinheiro", "Regras de bagagem de cada companhia", "A validade dos pontos bancários"],
          explanation: "O PDF apresenta o Lounge Review como uma forma de ver as salas VIP disponíveis para um cartão.",
        },
        es: {
          prompt: "Según el material, ¿qué ayuda a consultar la aplicación Lounge Review?",
          options: ["Salas VIP disponibles para la tarjeta del usuario", "Precios de billetes pagados en efectivo", "Reglas de equipaje de cada aerolínea", "La fecha de vencimiento de los puntos bancarios"],
          explanation: "El PDF presenta Lounge Review como una forma de ver las salas VIP disponibles para una tarjeta.",
        },
        ja: {
          prompt: "教材によると、Lounge Reviewアプリでは何を確認できますか？",
          options: ["利用者のカードで使える空港ラウンジ", "現金で購入する航空券の価格", "各航空会社の手荷物規則", "銀行ポイントの有効期限"],
          explanation: "PDFでは、Lounge Reviewをカードで利用できる空港ラウンジを確認する方法として紹介しています。",
        },
        zh: {
          prompt: "根据材料，Lounge Review 应用可以帮助查询什么？",
          options: ["用户持有的卡可使用的机场贵宾室", "现金购买机票的价格", "各航空公司的行李规则", "银行积分的有效期"],
          explanation: "PDF 将 Lounge Review 介绍为查询卡片可用机场贵宾室的方式。",
        },
      },
    },
    {
      id: "review-lesson-14-02",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "sala-vip.pdf", page: 1 },
      translations: {
        "pt-BR": {
          prompt: "Quais outros dois aplicativos de salas VIP aparecem no material?",
          options: ["Mastercard Airport Experiences e Visa Airport Companion", "Google Flights e FlightConnections", "Livelo e Esfera", "Uber e Smiles"],
          explanation: "Esses dois nomes aparecem junto do Lounge Review na primeira página.",
        },
        en: {
          prompt: "Which two other airport lounge apps appear in the material?",
          options: ["Mastercard Airport Experiences and Visa Airport Companion", "Google Flights and FlightConnections", "Livelo and Esfera", "Uber and Smiles"],
          explanation: "These two names appear alongside Lounge Review on the first page.",
        },
        "pt-PT": {
          prompt: "Que outras duas aplicações de salas VIP aparecem no material?",
          options: ["Mastercard Airport Experiences e Visa Airport Companion", "Google Flights e FlightConnections", "Livelo e Esfera", "Uber e Smiles"],
          explanation: "Estes dois nomes aparecem junto do Lounge Review na primeira página.",
        },
        es: {
          prompt: "¿Qué otras dos aplicaciones de salas VIP aparecen en el material?",
          options: ["Mastercard Airport Experiences y Visa Airport Companion", "Google Flights y FlightConnections", "Livelo y Esfera", "Uber y Smiles"],
          explanation: "Estos dos nombres aparecen junto a Lounge Review en la primera página.",
        },
        ja: {
          prompt: "教材には、ほかにどの2つの空港ラウンジアプリが登場しますか？",
          options: ["Mastercard Airport Experiences と Visa Airport Companion", "Google Flights と FlightConnections", "Livelo と Esfera", "Uber と Smiles"],
          explanation: "最初のページで、Lounge Reviewとともにこの2つの名前が紹介されています。",
        },
        zh: {
          prompt: "材料中还出现了哪两个机场贵宾室应用？",
          options: ["Mastercard Airport Experiences 和 Visa Airport Companion", "Google Flights 和 FlightConnections", "Livelo 和 Esfera", "Uber 和 Smiles"],
          explanation: "第一页在介绍 Lounge Review 时也列出了这两个名称。",
        },
      },
    },
    {
      id: "challenge-lesson-14-01",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "sala-vip.pdf", page: 2 },
      translations: {
        "pt-BR": {
          prompt: "No exemplo de GRU, qual combinação descreve corretamente o W Premium Lounge T1?",
          options: ["Terminal 1, dentro da área segura, no andar 2", "Terminal 2, fora da área segura, perto do check-in D", "Terminal 1, antes do check-in, no andar térreo", "Terminal 2, dentro da área segura, no andar 2"],
          explanation: "O exemplo identifica o W Premium Lounge T1 no terminal 1, dentro da área segura, no andar 2.",
        },
        en: {
          prompt: "In the GRU example, which combination correctly describes W Premium Lounge T1?",
          options: ["Terminal 1, inside the secure area, on floor 2", "Terminal 2, outside the secure area, near check-in D", "Terminal 1, before check-in, on the ground floor", "Terminal 2, inside the secure area, on floor 2"],
          explanation: "The example places W Premium Lounge T1 in terminal 1, inside the secure area, on floor 2.",
        },
        "pt-PT": {
          prompt: "No exemplo de GRU, que combinação descreve corretamente o W Premium Lounge T1?",
          options: ["Terminal 1, dentro da área segura, no piso 2", "Terminal 2, fora da área segura, perto do check-in D", "Terminal 1, antes do check-in, no rés do chão", "Terminal 2, dentro da área segura, no piso 2"],
          explanation: "O exemplo situa o W Premium Lounge T1 no terminal 1, dentro da área segura, no piso 2.",
        },
        es: {
          prompt: "En el ejemplo de GRU, ¿qué combinación describe correctamente el W Premium Lounge T1?",
          options: ["Terminal 1, dentro de la zona segura, en la planta 2", "Terminal 2, fuera de la zona segura, cerca del check-in D", "Terminal 1, antes del check-in, en la planta baja", "Terminal 2, dentro de la zona segura, en la planta 2"],
          explanation: "El ejemplo sitúa W Premium Lounge T1 en la terminal 1, dentro de la zona segura, en la planta 2.",
        },
        ja: {
          prompt: "GRUの例で、W Premium Lounge T1の場所を正しく説明しているのはどれですか？",
          options: ["ターミナル1の制限エリア内、2階", "ターミナル2の制限エリア外、チェックインD付近", "ターミナル1のチェックイン前、地上階", "ターミナル2の制限エリア内、2階"],
          explanation: "例では、W Premium Lounge T1はターミナル1の制限エリア内、2階にあります。",
        },
        zh: {
          prompt: "在 GRU 的示例中，哪一项正确描述了 W Premium Lounge T1？",
          options: ["位于 1 号航站楼安检区内的 2 楼", "位于 2 号航站楼安检区外、D 值机区附近", "位于 1 号航站楼值机前的地面层", "位于 2 号航站楼安检区内的 2 楼"],
          explanation: "示例说明 W Premium Lounge T1 位于 1 号航站楼安检区内的 2 楼。",
        },
      },
    },
    {
      id: "challenge-lesson-14-02",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "sala-vip.pdf", page: 2 },
      translations: {
        "pt-BR": {
          prompt: "No mesmo exemplo, como o material diferencia o Plaza Premium Lounge do W Premium Lounge?",
          options: ["Plaza fica no terminal 2, fora da área segura, perto do check-in D; o W Premium fica no terminal 1, dentro da área segura", "Plaza fica no terminal 1 dentro da área segura; o W Premium fica no terminal 2 fora dela", "Ambos ficam no terminal 1 e antes da área de check-in", "Ambos ficam no terminal 2 dentro da área segura"],
          explanation: "A página descreve o Plaza no terminal 2, fora da área segura, e o W Premium no terminal 1, dentro dela.",
        },
        en: {
          prompt: "In the same example, how does the material distinguish Plaza Premium Lounge from W Premium Lounge?",
          options: ["Plaza is in terminal 2, outside the secure area near check-in D; W Premium is in terminal 1, inside the secure area", "Plaza is in terminal 1 inside the secure area; W Premium is in terminal 2 outside it", "Both are in terminal 1 before the check-in area", "Both are in terminal 2 inside the secure area"],
          explanation: "The page places Plaza in terminal 2 outside the secure area and W Premium in terminal 1 inside it.",
        },
        "pt-PT": {
          prompt: "No mesmo exemplo, como distingue o material o Plaza Premium Lounge do W Premium Lounge?",
          options: ["O Plaza fica no terminal 2, fora da área segura, perto do check-in D; o W Premium fica no terminal 1, dentro da área segura", "O Plaza fica no terminal 1, dentro da área segura; o W Premium fica no terminal 2, fora dela", "Ambos ficam no terminal 1, antes da área de check-in", "Ambos ficam no terminal 2, dentro da área segura"],
          explanation: "A página situa o Plaza no terminal 2, fora da área segura, e o W Premium no terminal 1, dentro dela.",
        },
        es: {
          prompt: "En el mismo ejemplo, ¿cómo diferencia el material Plaza Premium Lounge de W Premium Lounge?",
          options: ["Plaza está en la terminal 2, fuera de la zona segura y cerca del check-in D; W Premium está en la terminal 1, dentro de la zona segura", "Plaza está en la terminal 1 dentro de la zona segura; W Premium está en la terminal 2 fuera de ella", "Ambos están en la terminal 1, antes de la zona de check-in", "Ambos están en la terminal 2 dentro de la zona segura"],
          explanation: "La página sitúa Plaza en la terminal 2 fuera de la zona segura y W Premium en la terminal 1 dentro de ella.",
        },
        ja: {
          prompt: "同じ例で、教材はPlaza Premium LoungeとW Premium Loungeをどう区別していますか？",
          options: ["Plazaはターミナル2の制限エリア外、チェックインD付近。W Premiumはターミナル1の制限エリア内", "Plazaはターミナル1の制限エリア内。W Premiumはターミナル2の外", "どちらもターミナル1のチェックイン前", "どちらもターミナル2の制限エリア内"],
          explanation: "ページではPlazaをターミナル2の制限エリア外、W Premiumをターミナル1の制限エリア内に配置しています。",
        },
        zh: {
          prompt: "在同一示例中，材料如何区分 Plaza Premium Lounge 和 W Premium Lounge？",
          options: ["Plaza 位于 2 号航站楼安检区外、D 值机区附近；W Premium 位于 1 号航站楼安检区内", "Plaza 位于 1 号航站楼安检区内；W Premium 位于 2 号航站楼安检区外", "两者都在 1 号航站楼值机区之前", "两者都在 2 号航站楼安检区内"],
          explanation: "页面将 Plaza 放在 2 号航站楼安检区外，将 W Premium 放在 1 号航站楼安检区内。",
        },
      },
    },
  ],
  "lesson-06-sites-parceiros": [
    {
      id: "review-lesson-06-01",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "sites-parceiros.pdf", page: 1 },
      translations: {
        "pt-BR": {
          prompt: "Como o material orienta iniciar uma compra para pontuar em um site parceiro?",
          options: ["Entrar no portal do programa e acessar a loja pelo hotsite", "Comprar diretamente na loja sem abrir o portal", "Transferir pontos antes de selecionar a loja", "Fazer a compra por telefone com o banco"],
          explanation: "O PDF orienta acessar a loja pelo hotsite do programa de pontos.",
        },
        en: {
          prompt: "How does the material say you should start a purchase to earn points at a partner store?",
          options: ["Open the loyalty program portal and access the store through its shopping link", "Buy directly from the store without opening the portal", "Transfer points before choosing a store", "Place the order by phone with the bank"],
          explanation: "The PDF says to access the store through the points program's shopping portal.",
        },
        "pt-PT": {
          prompt: "Como recomenda o material iniciar uma compra para ganhar pontos numa loja parceira?",
          options: ["Entrar no portal do programa e aceder à loja pelo hotsite", "Comprar diretamente na loja sem abrir o portal", "Transferir pontos antes de escolher a loja", "Fazer a compra por telefone com o banco"],
          explanation: "O PDF recomenda aceder à loja através do hotsite do programa de pontos.",
        },
        es: {
          prompt: "¿Cómo recomienda el material iniciar una compra para acumular puntos en una tienda asociada?",
          options: ["Entrar en el portal del programa y acceder a la tienda mediante su enlace", "Comprar directamente en la tienda sin abrir el portal", "Transferir puntos antes de elegir la tienda", "Hacer la compra por teléfono con el banco"],
          explanation: "El PDF recomienda acceder a la tienda desde el portal del programa de puntos.",
        },
        ja: {
          prompt: "提携店でポイントを貯める買い物を始める方法として、教材が案内しているのはどれですか？",
          options: ["プログラムのポータルに入り、専用リンクから店舗へ移動する", "ポータルを開かず店舗で直接購入する", "店舗を選ぶ前にポイントを移行する", "銀行に電話して注文する"],
          explanation: "PDFでは、ポイントプログラムのポータルを経由して店舗にアクセスするよう案内しています。",
        },
        zh: {
          prompt: "材料建议如何开始一次可在合作商店赚取积分的购物？",
          options: ["进入积分计划门户，再通过其购物链接访问商店", "不打开门户，直接在商店购买", "选店前先转出积分", "打电话给银行下单"],
          explanation: "PDF 建议通过积分计划的购物门户进入商店。",
        },
      },
    },
    {
      id: "review-lesson-06-02",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "sites-parceiros.pdf", page: 1 },
      translations: {
        "pt-BR": {
          prompt: "Que registro o material recomenda guardar após a compra?",
          options: ["Print da compra", "Somente o extrato do cartão", "Uma foto do produto na loja física", "A senha do programa de fidelidade"],
          explanation: "O documento recomenda guardar uma captura da compra para comprovação.",
        },
        en: {
          prompt: "What record does the material recommend keeping after a purchase?",
          options: ["A screenshot of the purchase", "Only the card statement", "A photo of the product in a physical store", "The loyalty program password"],
          explanation: "The document recommends keeping a purchase screenshot as proof.",
        },
        "pt-PT": {
          prompt: "Que registo recomenda o material guardar após a compra?",
          options: ["Uma captura de ecrã da compra", "Apenas o extrato do cartão", "Uma fotografia do produto numa loja física", "A palavra-passe do programa de fidelidade"],
          explanation: "O documento recomenda guardar uma captura de ecrã da compra como comprovativo.",
        },
        es: {
          prompt: "¿Qué registro recomienda guardar el material después de la compra?",
          options: ["Una captura de pantalla de la compra", "Solo el extracto de la tarjeta", "Una foto del producto en una tienda física", "La contraseña del programa de fidelidad"],
          explanation: "El documento recomienda conservar una captura de la compra como comprobante.",
        },
        ja: {
          prompt: "購入後に保存するよう教材が勧めている記録は何ですか？",
          options: ["購入画面のスクリーンショット", "カード明細だけ", "実店舗での商品写真", "ポイントプログラムのパスワード"],
          explanation: "資料では、購入の証明として画面のスクリーンショットを保存するよう勧めています。",
        },
        zh: {
          prompt: "材料建议在购物后保留什么记录？",
          options: ["购物订单的屏幕截图", "只有银行卡账单", "实体店商品照片", "积分计划密码"],
          explanation: "材料建议保存购物截图作为凭证。",
        },
      },
    },
    {
      id: "challenge-lesson-06-01",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "sites-parceiros.pdf", page: 2 },
      translations: {
        "pt-BR": {
          prompt: "Qual sequência corresponde ao fluxo mostrado para lojas parceiras da Esfera?",
          options: ["Escolher a loja e ler as regras → ir ao site do parceiro → finalizar a compra", "Finalizar a compra → escolher a loja → procurar as regras", "Transferir pontos → escolher a loja → cancelar a compra", "Abrir a loja diretamente → pedir o crédito dos pontos antes de comprar"],
          explanation: "O material apresenta essa ordem: selecionar e ler as regras, acessar pelo link do parceiro e então concluir a compra.",
        },
        en: {
          prompt: "Which sequence matches the workflow shown for Esfera partner stores?",
          options: ["Choose a store and read its rules → visit the partner's site → complete the purchase", "Complete the purchase → choose a store → look for the rules", "Transfer points → choose a store → cancel the purchase", "Open the store directly → request points before buying"],
          explanation: "The material shows this order: choose the store and read its rules, access it through the partner link, then complete the purchase.",
        },
        "pt-PT": {
          prompt: "Que sequência corresponde ao fluxo apresentado para as lojas parceiras da Esfera?",
          options: ["Escolher a loja e ler as regras → aceder ao site do parceiro → concluir a compra", "Concluir a compra → escolher a loja → procurar as regras", "Transferir pontos → escolher a loja → cancelar a compra", "Abrir a loja diretamente → pedir os pontos antes de comprar"],
          explanation: "O material apresenta esta ordem: escolher a loja e ler as regras, aceder pelo link do parceiro e concluir a compra.",
        },
        es: {
          prompt: "¿Qué secuencia coincide con el proceso mostrado para las tiendas asociadas de Esfera?",
          options: ["Elegir la tienda y leer sus reglas → entrar en la web del socio → finalizar la compra", "Finalizar la compra → elegir la tienda → buscar las reglas", "Transferir puntos → elegir la tienda → cancelar la compra", "Abrir la tienda directamente → pedir los puntos antes de comprar"],
          explanation: "El material muestra este orden: elegir la tienda y leer sus reglas, acceder mediante el enlace del socio y completar la compra.",
        },
        ja: {
          prompt: "Esferaの提携店について、資料に示された手順はどれですか？",
          options: ["店舗を選んで規則を読む → 提携先サイトへ移動 → 購入を完了する", "購入を完了する → 店舗を選ぶ → 規則を探す", "ポイントを移行する → 店舗を選ぶ → 購入を取り消す", "店舗を直接開く → 購入前にポイントを請求する"],
          explanation: "資料の順序は、店舗と規則を確認し、提携リンクから移動して購入を完了する流れです。",
        },
        zh: {
          prompt: "哪一项符合材料中 Esfera 合作商店的购物流程？",
          options: ["选择商店并阅读规则 → 前往合作商店网站 → 完成购买", "完成购买 → 选择商店 → 查找规则", "转出积分 → 选择商店 → 取消购买", "直接打开商店 → 购买前申请积分"],
          explanation: "材料给出的顺序是先选店并阅读规则，再通过合作链接访问并完成购买。",
        },
      },
    },
    {
      id: "challenge-lesson-06-02",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "sites-parceiros.pdf", page: 3 },
      translations: {
        "pt-BR": {
          prompt: "Antes de contar com o crédito de uma compra, qual conjunto de verificações segue as orientações do material?",
          options: ["Conferir as regras da loja, verificar requisitos de cupom e elegibilidade do produto, e guardar o comprovante", "Usar qualquer cupom e presumir que todo produto pontua", "Comprar por qualquer caminho e apagar os registros depois", "Presumir que os pontos serão creditados imediatamente sem conferir as condições"],
          explanation: "O PDF recomenda conferir as regras e o cupom, verificar quem vende e entrega o produto, guardar o comprovante e observar o prazo indicado para a compra.",
        },
        en: {
          prompt: "Before expecting points from a purchase, which set of checks follows the material's guidance?",
          options: ["Check the store rules, coupon requirements and product eligibility, and keep proof of purchase", "Use any coupon and assume every product earns points", "Buy through any route and delete the records afterward", "Assume points will be credited immediately without checking the terms"],
          explanation: "The PDF says to check the rules and coupon, verify who sells and delivers the product, keep proof of purchase, and observe the timeline stated for that purchase.",
        },
        "pt-PT": {
          prompt: "Antes de contar com o crédito dos pontos de uma compra, que verificações seguem as orientações do material?",
          options: ["Consultar as regras da loja, confirmar os requisitos de cupão e a elegibilidade do produto e guardar o comprovativo", "Usar qualquer cupão e presumir que todos os produtos dão pontos", "Comprar por qualquer percurso e apagar os registos depois", "Presumir que os pontos são creditados de imediato sem consultar as condições"],
          explanation: "O PDF recomenda confirmar as regras e o cupão, verificar quem vende e entrega o produto, guardar o comprovativo e observar o prazo indicado para a compra.",
        },
        es: {
          prompt: "Antes de contar con los puntos de una compra, ¿qué conjunto de comprobaciones sigue las indicaciones del material?",
          options: ["Revisar las reglas de la tienda, los requisitos del cupón y la elegibilidad del producto, y guardar el comprobante", "Usar cualquier cupón y suponer que todos los productos acumulan puntos", "Comprar por cualquier medio y borrar los registros después", "Suponer que los puntos se acreditarán de inmediato sin revisar las condiciones"],
          explanation: "El PDF recomienda comprobar las reglas y el cupón, verificar quién vende y entrega el producto, guardar el comprobante y consultar el plazo indicado para la compra.",
        },
        ja: {
          prompt: "購入後のポイント付与を期待する前に、資料の案内に沿って行う確認はどれですか？",
          options: ["店舗規則、クーポン条件、商品の対象可否を確認し、購入証明を保存する", "どのクーポンでも使い、全商品が対象だと考える", "どの経路で買ってもよいので、後で記録を削除する", "条件を確認せず、ポイントがすぐ付与されると考える"],
          explanation: "PDFは規則とクーポン、販売・配送条件を確認し、購入証明を保存して、その購入に示された付与期間を確認するよう勧めています。",
        },
        zh: {
          prompt: "在期待购物积分到账前，哪组检查符合材料中的建议？",
          options: ["查看商店规则、优惠码要求和商品资格，并保存购物凭证", "使用任意优惠码，并假设所有商品都能积分", "通过任何渠道购买，之后删除记录", "不查看条款，假设积分会立即到账"],
          explanation: "PDF 建议核对规则和优惠码、商品的销售与配送条件，保存购物凭证，并查看该笔购买注明的积分到账期限。",
        },
      },
    },
  ],
  "lesson-10-transferencia-de-pontos": [
    {
      id: "review-lesson-10-01",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "transferencia-de-pontos.pdf", page: 1 },
      translations: {
        "pt-BR": {
          prompt: "Quais dois programas aparecem no material como opções de cadastro gratuito para acumular pontos?",
          options: ["Livelo e Esfera", "Uber e Smiles", "TAP e Iberia", "Lounge Review e Visa Airport Companion"],
          explanation: "A página cita cadastro gratuito na Livelo e na Esfera.",
        },
        en: {
          prompt: "Which two programs does the material name as free registration options for earning points?",
          options: ["Livelo and Esfera", "Uber and Smiles", "TAP and Iberia", "Lounge Review and Visa Airport Companion"],
          explanation: "The page mentions free registration with Livelo and Esfera.",
        },
        "pt-PT": {
          prompt: "Que dois programas são indicados no material como opções de inscrição gratuita para acumular pontos?",
          options: ["Livelo e Esfera", "Uber e Smiles", "TAP e Iberia", "Lounge Review e Visa Airport Companion"],
          explanation: "A página refere a inscrição gratuita na Livelo e na Esfera.",
        },
        es: {
          prompt: "¿Qué dos programas menciona el material como opciones de registro gratuito para acumular puntos?",
          options: ["Livelo y Esfera", "Uber y Smiles", "TAP e Iberia", "Lounge Review y Visa Airport Companion"],
          explanation: "La página menciona el registro gratuito en Livelo y Esfera.",
        },
        ja: {
          prompt: "ポイントを貯めるための無料登録先として、教材に挙げられている2つのプログラムはどれですか？",
          options: ["Livelo と Esfera", "Uber と Smiles", "TAP と Iberia", "Lounge Review と Visa Airport Companion"],
          explanation: "ページではLiveloとEsferaへの無料登録に触れています。",
        },
        zh: {
          prompt: "材料中提到哪两个可以免费注册并累积积分的计划？",
          options: ["Livelo 和 Esfera", "Uber 和 Smiles", "TAP 和 Iberia", "Lounge Review 和 Visa Airport Companion"],
          explanation: "页面提到可以免费注册 Livelo 和 Esfera。",
        },
      },
    },
    {
      id: "review-lesson-10-02",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "transferencia-de-pontos.pdf", page: 3 },
      translations: {
        "pt-BR": {
          prompt: "Qual tipo de campanha o PDF recomenda observar antes de transferir pontos?",
          options: ["Promoções bonificadas de transferência", "Promoções de compra de bagagem", "Descontos em hospedagem sem pontos", "Campanhas de emissão em dinheiro"],
          explanation: "O material recomenda aproveitar transferências bonificadas.",
        },
        en: {
          prompt: "What type of campaign does the PDF recommend checking before transferring points?",
          options: ["Transfer promotions that offer a bonus", "Baggage purchase promotions", "Hotel discounts without points", "Cash ticketing campaigns"],
          explanation: "The material recommends taking advantage of transfers with a bonus.",
        },
        "pt-PT": {
          prompt: "Que tipo de campanha recomenda o PDF observar antes de transferir pontos?",
          options: ["Promoções de transferência com bónus", "Promoções de compra de bagagem", "Descontos em alojamento sem pontos", "Campanhas de emissão em dinheiro"],
          explanation: "O material recomenda aproveitar transferências bonificadas.",
        },
        es: {
          prompt: "¿Qué tipo de campaña recomienda consultar el PDF antes de transferir puntos?",
          options: ["Promociones de transferencia con bonificación", "Promociones de compra de equipaje", "Descuentos de alojamiento sin puntos", "Campañas de emisión en efectivo"],
          explanation: "El material recomienda aprovechar las transferencias con bonificación.",
        },
        ja: {
          prompt: "ポイントを移行する前に確認するようPDFが勧めているキャンペーンはどれですか？",
          options: ["ボーナス付きポイント移行キャンペーン", "手荷物購入キャンペーン", "ポイントを使わない宿泊割引", "現金での航空券発券キャンペーン"],
          explanation: "教材はボーナス付きの移行を活用するよう勧めています。",
        },
        zh: {
          prompt: "PDF 建议在转移积分前关注哪类活动？",
          options: ["提供奖励积分的转积分活动", "购买行李额的促销", "不使用积分的住宿折扣", "现金出票活动"],
          explanation: "材料建议关注带奖励的积分转移活动。",
        },
      },
    },
    {
      id: "challenge-lesson-10-01",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "transferencia-de-pontos.pdf", page: 2 },
      translations: {
        "pt-BR": {
          prompt: "Uma captura antiga anuncia uma campanha de transferência. Qual é a decisão mais segura antes de agir hoje?",
          options: ["Conferir se a campanha ainda está vigente e ler as regras e elegibilidade nas fontes oficiais", "Presumir que a oferta ainda vale porque aparece no PDF", "Transferir imediatamente todo o saldo para qualquer programa", "Usar o percentual da imagem como garantia de bônus"],
          explanation: "A captura é um exemplo histórico; campanhas e condições mudam, então devem ser verificadas antes de transferir.",
        },
        en: {
          prompt: "An old screenshot shows a transfer campaign. What is the safest decision before acting today?",
          options: ["Check whether the campaign is still active and read the official rules and eligibility terms", "Assume the offer is still valid because it appears in the PDF", "Transfer the entire balance immediately to any program", "Treat the percentage in the image as a guaranteed bonus"],
          explanation: "The screenshot is a historical example; campaigns and terms change and must be checked before transferring.",
        },
        "pt-PT": {
          prompt: "Uma captura antiga apresenta uma campanha de transferência. Qual é a decisão mais segura antes de agir hoje?",
          options: ["Confirmar se a campanha ainda está ativa e consultar as regras e a elegibilidade nas fontes oficiais", "Presumir que a oferta continua válida por aparecer no PDF", "Transferir imediatamente todo o saldo para qualquer programa", "Considerar a percentagem da imagem uma garantia de bónus"],
          explanation: "A captura é um exemplo histórico; as campanhas e condições mudam e devem ser verificadas antes da transferência.",
        },
        es: {
          prompt: "Una captura antigua muestra una campaña de transferencia. ¿Qué decisión es más segura antes de actuar hoy?",
          options: ["Comprobar si la campaña sigue vigente y consultar las reglas y la elegibilidad en fuentes oficiales", "Suponer que la oferta sigue activa porque aparece en el PDF", "Transferir de inmediato todo el saldo a cualquier programa", "Tomar el porcentaje de la imagen como una bonificación garantizada"],
          explanation: "La captura es un ejemplo histórico; las campañas y sus condiciones cambian y deben verificarse antes de transferir.",
        },
        ja: {
          prompt: "古い画面例にポイント移行キャンペーンが載っています。今日実行する前の最も安全な判断はどれですか？",
          options: ["キャンペーンが現在も有効か確認し、公式情報で規則と対象条件を読む", "PDFに載っているので、今も有効だと考える", "残高すべてをすぐに任意のプログラムへ移行する", "画像の割合をボーナスの保証とみなす"],
          explanation: "画面例は過去のものです。キャンペーンや条件は変わるため、移行前に確認が必要です。",
        },
        zh: {
          prompt: "一张旧截图展示了积分转移活动。今天操作前，哪种做法最安全？",
          options: ["确认活动目前是否有效，并查阅官方规则和参与资格", "因为 PDF 中有该活动，就认为它仍然有效", "立即将全部余额转到任意计划", "把图片中的比例当作保证奖励"],
          explanation: "截图只是历史示例；活动和条件会变化，转移前应先核实。",
        },
      },
    },
    {
      id: "challenge-lesson-10-02",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "transferencia-de-pontos.pdf", page: 3 },
      translations: {
        "pt-BR": {
          prompt: "A pessoa quer transferir pontos da Esfera para um programa aéreo. O que melhor segue a recomendação do PDF?",
          options: ["Aguardar uma promoção bonificada adequada e verificar as condições antes de confirmar", "Transferir sem conferir a campanha porque toda transferência recebe bônus", "Escolher qualquer campanha antiga mostrada no material", "Converter primeiro os pontos em crédito Uber"],
          explanation: "O material recomenda transferir em campanhas bonificadas; a promoção e suas regras precisam ser verificadas no momento da operação.",
        },
        en: {
          prompt: "Someone wants to transfer Esfera points to an airline program. Which choice best follows the PDF's recommendation?",
          options: ["Wait for a suitable bonus promotion and check its terms before confirming", "Transfer without checking because every transfer earns a bonus", "Choose any old campaign shown in the material", "Convert the points to Uber credit first"],
          explanation: "The material recommends transfers during bonus campaigns; the offer and its rules must be checked at the time of transfer.",
        },
        "pt-PT": {
          prompt: "Alguém quer transferir pontos da Esfera para um programa aéreo. Que opção segue melhor a recomendação do PDF?",
          options: ["Aguardar uma promoção com bónus adequada e verificar as condições antes de confirmar", "Transferir sem consultar a campanha porque todas as transferências dão bónus", "Escolher qualquer campanha antiga apresentada no material", "Converter primeiro os pontos em crédito Uber"],
          explanation: "O material recomenda transferir durante campanhas bonificadas; a oferta e as regras devem ser verificadas no momento da transferência.",
        },
        es: {
          prompt: "Una persona quiere transferir puntos de Esfera a un programa aéreo. ¿Qué opción sigue mejor la recomendación del PDF?",
          options: ["Esperar una promoción con bonificación adecuada y revisar sus condiciones antes de confirmar", "Transferir sin revisar la campaña porque todas las transferencias reciben bonificación", "Elegir cualquier campaña antigua del material", "Convertir primero los puntos en crédito de Uber"],
          explanation: "El material recomienda transferir durante campañas con bonificación; hay que comprobar la oferta y sus reglas en ese momento.",
        },
        ja: {
          prompt: "Esferaのポイントを航空会社のプログラムへ移行したい場合、PDFの推奨に最も沿うのはどれですか？",
          options: ["適切なボーナスキャンペーンを待ち、確定前に条件を確認する", "すべての移行にボーナスがあるので確認せず移行する", "資料にある古いキャンペーンならどれでも選ぶ", "先にポイントをUberクレジットへ交換する"],
          explanation: "教材はボーナスキャンペーン中の移行を勧めています。実行時にオファーと規則を確認してください。",
        },
        zh: {
          prompt: "有人想把 Esfera 积分转到航空计划。哪种做法最符合 PDF 的建议？",
          options: ["等待合适的奖励活动，并在确认前核对条款", "不查活动就转，因为每次转分都有奖励", "选择材料中展示的任意旧活动", "先把积分兑换成 Uber 余额"],
          explanation: "材料建议在奖励活动期间转分；操作时应核实活动和规则。",
        },
      },
    },
  ],
  "lesson-05-milhas-com-uber": [
    {
      id: "review-lesson-05-01",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "uber.pdf", page: 2 },
      translations: {
        "pt-BR": {
          prompt: "Segundo o material, como o voucher comprado pode ser usado no Uber?",
          options: ["Adicionar saldo na carteira e inserir o código recebido", "Enviar o código ao banco para convertê-lo em milhas", "Usar o código como senha da conta", "Inserir o código na busca de viagens"],
          explanation: "O PDF mostra o caminho Carteira → Adicionar saldo → Gift card/código.",
        },
        en: {
          prompt: "According to the material, how can a purchased voucher be used in Uber?",
          options: ["Add balance in the wallet and enter the code received", "Send the code to the bank to convert it into miles", "Use the code as the account password", "Enter the code in the trip search"],
          explanation: "The PDF shows Wallet → Add balance → Gift card/code.",
        },
        "pt-PT": {
          prompt: "Segundo o material, como pode ser usado na Uber um voucher comprado?",
          options: ["Adicionar saldo na carteira e introduzir o código recebido", "Enviar o código ao banco para o converter em milhas", "Usar o código como palavra-passe da conta", "Introduzir o código na pesquisa de viagens"],
          explanation: "O PDF mostra o percurso Carteira → Adicionar saldo → Gift card/código.",
        },
        es: {
          prompt: "Según el material, ¿cómo se puede usar en Uber un vale comprado?",
          options: ["Añadir saldo en la cartera e introducir el código recibido", "Enviar el código al banco para convertirlo en millas", "Usar el código como contraseña de la cuenta", "Introducir el código en la búsqueda de viajes"],
          explanation: "El PDF muestra la ruta Cartera → Añadir saldo → Gift card/código.",
        },
        ja: {
          prompt: "教材によると、購入したバウチャーはUberでどのように使えますか？",
          options: ["ウォレットに残高を追加し、受け取ったコードを入力する", "コードを銀行へ送り、マイルに交換する", "コードをアカウントのパスワードとして使う", "乗車検索欄にコードを入力する"],
          explanation: "PDFでは「ウォレット → 残高を追加 → ギフトカード／コード」の手順を示しています。",
        },
        zh: {
          prompt: "根据材料，购买的代金券如何在 Uber 中使用？",
          options: ["在钱包中添加余额并输入收到的代码", "把代码发给银行兑换成里程", "把代码用作账户密码", "在行程搜索栏中输入代码"],
          explanation: "PDF 展示的路径是“钱包 → 添加余额 → 礼品卡/代码”。",
        },
      },
    },
    {
      id: "review-lesson-05-02",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "uber.pdf", page: 4 },
      translations: {
        "pt-BR": {
          prompt: "Que vínculo o material apresenta como forma de ganhar pontos em viagens elegíveis?",
          options: ["Vincular a conta Uber à Livelo", "Vincular Uber ao Google Flights", "Vincular Smiles ao Lounge Review", "Vincular o cartão à FlightConnections"],
          explanation: "A página descreve o vínculo entre Uber e Livelo para acumular pontos em viagens elegíveis.",
        },
        en: {
          prompt: "Which account link does the material present as a way to earn points on eligible trips?",
          options: ["Linking the Uber account to Livelo", "Linking Uber to Google Flights", "Linking Smiles to Lounge Review", "Linking the card to FlightConnections"],
          explanation: "The page describes linking Uber and Livelo to earn points on eligible trips.",
        },
        "pt-PT": {
          prompt: "Que associação apresenta o material como forma de ganhar pontos em viagens elegíveis?",
          options: ["Associar a conta Uber à Livelo", "Associar a Uber ao Google Flights", "Associar a Smiles ao Lounge Review", "Associar o cartão à FlightConnections"],
          explanation: "A página descreve a associação entre Uber e Livelo para acumular pontos em viagens elegíveis.",
        },
        es: {
          prompt: "¿Qué vinculación presenta el material como forma de acumular puntos en viajes elegibles?",
          options: ["Vincular la cuenta de Uber con Livelo", "Vincular Uber con Google Flights", "Vincular Smiles con Lounge Review", "Vincular la tarjeta con FlightConnections"],
          explanation: "La página describe la vinculación entre Uber y Livelo para acumular puntos en viajes elegibles.",
        },
        ja: {
          prompt: "対象となる乗車でポイントを獲得する方法として、教材が紹介している連携はどれですか？",
          options: ["UberアカウントとLiveloを連携する", "UberとGoogle Flightsを連携する", "SmilesとLounge Reviewを連携する", "カードとFlightConnectionsを連携する"],
          explanation: "ページでは対象となる乗車でポイントを貯めるため、UberとLiveloを連携する方法を説明しています。",
        },
        zh: {
          prompt: "材料介绍了哪种账户关联方式，可在符合条件的行程中赚取积分？",
          options: ["将 Uber 账户关联到 Livelo", "将 Uber 关联到 Google Flights", "将 Smiles 关联到 Lounge Review", "将银行卡关联到 FlightConnections"],
          explanation: "页面说明关联 Uber 和 Livelo 后，可在符合条件的行程中累积积分。",
        },
      },
    },
    {
      id: "challenge-lesson-05-01",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "uber.pdf", page: 2 },
      translations: {
        "pt-BR": {
          prompt: "Qual sequência de resgate do voucher aparece no PDF?",
          options: ["Uber → Carteira → Adicionar saldo → Gift card/código recebido por e-mail", "Uber → Viagens → buscar destino → inserir o voucher", "Livelo → transferir para o banco → solicitar código ao motorista", "Smiles → resgatar passagem → adicionar crédito à carteira"],
          explanation: "O material indica abrir a carteira do Uber, adicionar saldo e inserir o código recebido.",
        },
        en: {
          prompt: "Which voucher redemption sequence appears in the PDF?",
          options: ["Uber → Wallet → Add balance → Gift card/code received by email", "Uber → Trips → search for a destination → enter the voucher", "Livelo → transfer to the bank → request a code from the driver", "Smiles → redeem a ticket → add credit to the wallet"],
          explanation: "The material says to open the Uber wallet, add balance, and enter the code received.",
        },
        "pt-PT": {
          prompt: "Que sequência de resgate do voucher aparece no PDF?",
          options: ["Uber → Carteira → Adicionar saldo → Gift card/código recebido por e-mail", "Uber → Viagens → pesquisar destino → introduzir o voucher", "Livelo → transferir para o banco → pedir um código ao motorista", "Smiles → resgatar uma passagem → adicionar crédito à carteira"],
          explanation: "O material indica abrir a carteira da Uber, adicionar saldo e introduzir o código recebido.",
        },
        es: {
          prompt: "¿Qué secuencia para canjear el vale aparece en el PDF?",
          options: ["Uber → Cartera → Añadir saldo → Gift card/código recibido por correo electrónico", "Uber → Viajes → buscar destino → introducir el vale", "Livelo → transferir al banco → pedir un código al conductor", "Smiles → canjear un billete → añadir crédito a la cartera"],
          explanation: "El material indica abrir la cartera de Uber, añadir saldo e introducir el código recibido.",
        },
        ja: {
          prompt: "PDFに示されているバウチャーの利用手順はどれですか？",
          options: ["Uber → ウォレット → 残高を追加 → メールで受け取ったギフトカード／コード", "Uber → 乗車 → 行き先を検索 → バウチャーを入力", "Livelo → 銀行へ移行 → ドライバーにコードを依頼", "Smiles → 航空券を交換 → ウォレットにクレジットを追加"],
          explanation: "資料ではUberのウォレットを開いて残高を追加し、受け取ったコードを入力する手順です。",
        },
        zh: {
          prompt: "PDF 中展示的代金券兑换顺序是什么？",
          options: ["Uber → 钱包 → 添加余额 → 输入通过电子邮件收到的礼品卡/代码", "Uber → 行程 → 搜索目的地 → 输入代金券", "Livelo → 转到银行 → 向司机索取代码", "Smiles → 兑换机票 → 向钱包添加余额"],
          explanation: "材料建议打开 Uber 钱包、添加余额，然后输入收到的代码。",
        },
      },
    },
    {
      id: "challenge-lesson-05-02",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "uber.pdf", page: 4 },
      translations: {
        "pt-BR": {
          prompt: "Qual sequência resume o vínculo Uber-Livelo ilustrado no material?",
          options: ["Abrir o app Uber, acessar configurações/recompensas, entrar na Livelo e confirmar o vínculo por SMS", "Comprar um voucher, inserir o código e aguardar uma ligação da Livelo", "Abrir Google Flights, selecionar a rota e informar o número Livelo", "Transferir os pontos para Smiles e cadastrar o telefone no Uber"],
          explanation: "O fluxo ilustrado passa pelo app Uber, área de configurações/recompensas, login na Livelo e validação por SMS.",
        },
        en: {
          prompt: "Which sequence summarizes the Uber–Livelo linking process shown in the material?",
          options: ["Open the Uber app, go to settings/rewards, sign in to Livelo, and confirm the link by SMS", "Buy a voucher, enter the code, and wait for a call from Livelo", "Open Google Flights, select a route, and enter the Livelo number", "Transfer points to Smiles and register the phone in Uber"],
          explanation: "The illustrated flow uses the Uber app settings/rewards area, Livelo sign-in, and SMS verification.",
        },
        "pt-PT": {
          prompt: "Que sequência resume a associação Uber-Livelo ilustrada no material?",
          options: ["Abrir a aplicação Uber, aceder às definições/recompensas, iniciar sessão na Livelo e confirmar a associação por SMS", "Comprar um voucher, introduzir o código e aguardar uma chamada da Livelo", "Abrir o Google Flights, escolher a rota e indicar o número Livelo", "Transferir os pontos para a Smiles e registar o telefone na Uber"],
          explanation: "O fluxo ilustrado passa pelas definições/recompensas da Uber, pelo início de sessão na Livelo e pela confirmação por SMS.",
        },
        es: {
          prompt: "¿Qué secuencia resume la vinculación Uber-Livelo que muestra el material?",
          options: ["Abrir la aplicación Uber, entrar en configuración/recompensas, iniciar sesión en Livelo y confirmar el vínculo por SMS", "Comprar un vale, introducir el código y esperar una llamada de Livelo", "Abrir Google Flights, elegir la ruta e indicar el número Livelo", "Transferir los puntos a Smiles y registrar el teléfono en Uber"],
          explanation: "El flujo ilustrado pasa por la configuración/recompensas de Uber, el inicio de sesión en Livelo y la verificación por SMS.",
        },
        ja: {
          prompt: "教材に示されたUberとLiveloの連携手順をまとめているのはどれですか？",
          options: ["Uberアプリを開き、設定／特典へ進み、LiveloにログインしてSMSで連携を確認する", "バウチャーを購入してコードを入力し、Liveloからの電話を待つ", "Google Flightsを開き、ルートを選んでLivelo番号を入力する", "ポイントをSmilesへ移行し、Uberに電話番号を登録する"],
          explanation: "図の流れは、Uberの設定／特典、Liveloへのログイン、SMSによる確認です。",
        },
        zh: {
          prompt: "哪一项概括了材料中展示的 Uber-Livelo 关联步骤？",
          options: ["打开 Uber 应用，进入设置/奖励，登录 Livelo，并通过短信确认关联", "购买代金券、输入代码，然后等待 Livelo 来电", "打开 Google Flights，选择路线并填写 Livelo 号码", "把积分转到 Smiles，再在 Uber 登记电话号码"],
          explanation: "图示流程包括 Uber 设置/奖励、登录 Livelo，以及短信验证。",
        },
      },
    },
  ],
  "lesson-16-tabela-fixa-e-busca-de-voos": [
    {
      id: "review-lesson-16-01",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "tabela-fixa.pdf", page: 1 },
      translations: {
        "pt-BR": {
          prompt: "O que uma tabela fixa de resgate organiza, conforme a introdução do PDF?",
          options: ["Valores em pontos por região ou distância", "Preços de bagagem por companhia", "Horários de check-in por aeroporto", "Bônus de transferência por data"],
          explanation: "A introdução diz que os valores são determinados por região ou distância em uma tabela de pontos.",
        },
        en: {
          prompt: "What does a fixed award chart organize, according to the PDF introduction?",
          options: ["Point amounts by region or distance", "Baggage prices by airline", "Check-in times by airport", "Transfer bonuses by date"],
          explanation: "The introduction says point amounts are determined by region or distance in an award chart.",
        },
        "pt-PT": {
          prompt: "O que organiza uma tabela fixa de resgates, segundo a introdução do PDF?",
          options: ["Valores em pontos por região ou distância", "Preços de bagagem por companhia", "Horários de check-in por aeroporto", "Bónus de transferência por data"],
          explanation: "A introdução diz que os valores são definidos por região ou distância numa tabela de pontos.",
        },
        es: {
          prompt: "¿Qué organiza una tabla fija de canjes, según la introducción del PDF?",
          options: ["Cantidades de puntos por región o distancia", "Precios de equipaje por aerolínea", "Horarios de check-in por aeropuerto", "Bonificaciones de transferencia por fecha"],
          explanation: "La introducción indica que las cantidades se determinan por región o distancia en una tabla de puntos.",
        },
        ja: {
          prompt: "PDFの導入によると、固定特典表は何を整理したものですか？",
          options: ["地域または距離ごとの必要ポイント数", "航空会社別の手荷物料金", "空港別のチェックイン時刻", "日付別の移行ボーナス"],
          explanation: "導入では、ポイント数は地域または距離に基づく表で決まると説明しています。",
        },
        zh: {
          prompt: "根据 PDF 的介绍，固定兑换表整理了什么内容？",
          options: ["按地区或距离划分的积分数量", "按航空公司划分的行李价格", "按机场划分的值机时间", "按日期划分的转分奖励"],
          explanation: "介绍说明，所需积分按地区或距离通过积分表确定。",
        },
      },
    },
    {
      id: "review-lesson-16-02",
      kind: "review",
      points: 5,
      correctIndex: 0,
      source: { pdf: "tabela-fixa.pdf", page: 1, additionalPages: [2, 3] },
      translations: {
        "pt-BR": {
          prompt: "Quais programas têm tabelas fixas ilustradas no material?",
          options: ["TAP, Iberia e LATAM", "Smiles, Uber e Livelo", "Visa, Mastercard e Esfera", "Google Flights, Seats.aero e Lounge Review"],
          explanation: "O PDF traz exemplos de tabela para TAP, Iberia e LATAM.",
        },
        en: {
          prompt: "Which programs have fixed award charts illustrated in the material?",
          options: ["TAP, Iberia, and LATAM", "Smiles, Uber, and Livelo", "Visa, Mastercard, and Esfera", "Google Flights, Seats.aero, and Lounge Review"],
          explanation: "The PDF includes chart examples for TAP, Iberia, and LATAM.",
        },
        "pt-PT": {
          prompt: "Que programas têm tabelas fixas ilustradas no material?",
          options: ["TAP, Iberia e LATAM", "Smiles, Uber e Livelo", "Visa, Mastercard e Esfera", "Google Flights, Seats.aero e Lounge Review"],
          explanation: "O PDF apresenta exemplos de tabelas da TAP, Iberia e LATAM.",
        },
        es: {
          prompt: "¿Qué programas tienen tablas fijas ilustradas en el material?",
          options: ["TAP, Iberia y LATAM", "Smiles, Uber y Livelo", "Visa, Mastercard y Esfera", "Google Flights, Seats.aero y Lounge Review"],
          explanation: "El PDF incluye ejemplos de tablas de TAP, Iberia y LATAM.",
        },
        ja: {
          prompt: "教材には、どのプログラムの固定特典表が掲載されていますか？",
          options: ["TAP、Iberia、LATAM", "Smiles、Uber、Livelo", "Visa、Mastercard、Esfera", "Google Flights、Seats.aero、Lounge Review"],
          explanation: "PDFにはTAP、Iberia、LATAMの表の例が掲載されています。",
        },
        zh: {
          prompt: "材料中展示了哪些计划的固定兑换表？",
          options: ["TAP、Iberia 和 LATAM", "Smiles、Uber 和 Livelo", "Visa、Mastercard 和 Esfera", "Google Flights、Seats.aero 和 Lounge Review"],
          explanation: "PDF 展示了 TAP、Iberia 和 LATAM 的表格示例。",
        },
      },
    },
    {
      id: "challenge-lesson-16-01",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "tabela-fixa.pdf", page: 1 },
      translations: {
        "pt-BR": {
          prompt: "Ao consultar o exemplo de tabela da TAP, quais informações orientam a busca do valor de resgate?",
          options: ["Região de destino e classe da viagem", "Somente a data da compra do cartão", "A companhia do cartão e o preço em dinheiro", "O número de bagagens e o horário do voo"],
          explanation: "A tabela da TAP organiza os resgates por região e por classe (econômica, executiva e primeira). Os valores do PDF são exemplos do material.",
        },
        en: {
          prompt: "When consulting the TAP chart example, which details guide the search for an award amount?",
          options: ["Destination region and travel class", "Only the date the card was purchased", "The card issuer and cash price", "The number of bags and flight time"],
          explanation: "The TAP chart organizes awards by region and class (economy, executive, and first). The PDF values are examples from the material.",
        },
        "pt-PT": {
          prompt: "Ao consultar o exemplo da tabela da TAP, que informações orientam a procura do valor de resgate?",
          options: ["Região de destino e classe da viagem", "Apenas a data de compra do cartão", "A entidade emissora do cartão e o preço em dinheiro", "O número de bagagens e o horário do voo"],
          explanation: "A tabela da TAP organiza os resgates por região e classe (económica, executiva e primeira). Os valores do PDF são exemplos do material.",
        },
        es: {
          prompt: "Al consultar el ejemplo de tabla de TAP, ¿qué datos guían la búsqueda del valor del canje?",
          options: ["La región de destino y la clase del viaje", "Solo la fecha de compra de la tarjeta", "La entidad de la tarjeta y el precio en efectivo", "El número de equipajes y la hora del vuelo"],
          explanation: "La tabla de TAP organiza los canjes por región y clase (económica, ejecutiva y primera). Los valores del PDF son ejemplos del material.",
        },
        ja: {
          prompt: "TAPの表の例で、特典に必要なポイント数を探す際に見る情報はどれですか？",
          options: ["目的地の地域と搭乗クラス", "カードを購入した日付だけ", "カード発行会社と現金価格", "手荷物の個数と便の時刻"],
          explanation: "TAPの表は地域とクラス（エコノミー、エグゼクティブ、ファースト）で特典を整理しています。PDFの数値は教材内の例です。",
        },
        zh: {
          prompt: "查看 TAP 表格示例时，应依据哪些信息查找兑换所需积分？",
          options: ["目的地区域和旅行舱位", "仅看购买银行卡的日期", "银行卡发行方和现金价格", "行李件数和航班时间"],
          explanation: "TAP 表按区域和舱位（经济舱、商务舱、头等舱）整理兑换信息。PDF 中的数值只是材料示例。",
        },
      },
    },
    {
      id: "challenge-lesson-16-02",
      kind: "challenge",
      points: 10,
      correctIndex: 0,
      source: { pdf: "tabela-fixa.pdf", page: 2 },
      translations: {
        "pt-BR": {
          prompt: "No exemplo Iberia, uma rota aparece na seção “Exceções”. Qual procedimento corresponde à estrutura da tabela?",
          options: ["Consultar a linha específica de exceções em vez de aplicar automaticamente uma faixa comum", "Ignorar a exceção e usar sempre a primeira faixa de distância", "Aplicar a tabela da TAP porque a rota é internacional", "Somar os valores de todas as faixas"],
          explanation: "A tabela Iberia separa casos excepcionais, como a rota Madrid–Londres, das faixas regulares de distância.",
        },
        en: {
          prompt: "In the Iberia example, a route appears under “Exceptions.” Which action matches the chart's structure?",
          options: ["Check the specific exceptions row instead of automatically applying a regular distance band", "Ignore the exception and always use the first distance band", "Use the TAP chart because the route is international", "Add the values from every band together"],
          explanation: "The Iberia chart separates exceptions, such as Madrid–London, from the regular distance bands.",
        },
        "pt-PT": {
          prompt: "No exemplo da Iberia, uma rota aparece na secção “Exceções”. Que procedimento corresponde à estrutura da tabela?",
          options: ["Consultar a linha específica das exceções, em vez de aplicar automaticamente uma faixa de distância normal", "Ignorar a exceção e usar sempre a primeira faixa de distância", "Aplicar a tabela da TAP por a rota ser internacional", "Somar os valores de todas as faixas"],
          explanation: "A tabela da Iberia separa casos excecionais, como a rota Madrid–Londres, das faixas regulares de distância.",
        },
        es: {
          prompt: "En el ejemplo de Iberia, una ruta aparece en la sección “Excepciones”. ¿Qué procedimiento respeta la estructura de la tabla?",
          options: ["Consultar la fila específica de excepciones en vez de aplicar automáticamente un tramo de distancia normal", "Ignorar la excepción y usar siempre el primer tramo", "Aplicar la tabla de TAP porque la ruta es internacional", "Sumar los valores de todos los tramos"],
          explanation: "La tabla de Iberia separa casos excepcionales, como la ruta Madrid–Londres, de los tramos regulares de distancia.",
        },
        ja: {
          prompt: "Iberiaの例では、ある路線が「例外」欄にあります。表の構成に沿った確認方法はどれですか？",
          options: ["通常の距離区分を自動適用せず、例外の専用行を確認する", "例外を無視して常に最初の距離区分を使う", "国際路線なのでTAPの表を使う", "すべての距離区分の値を合計する"],
          explanation: "Iberiaの表では、Madrid–Londonなどの例外を通常の距離区分と分けて記載しています。",
        },
        zh: {
          prompt: "Iberia 示例中的一条航线列在“例外”部分。哪种做法符合表格结构？",
          options: ["查看专门的例外行，而不是自动套用普通距离区间", "忽略例外，始终使用第一个距离区间", "因为是国际航线，所以使用 TAP 表", "把所有距离区间的数值相加"],
          explanation: "Iberia 表将 Madrid–London 等例外航线与常规距离区间分开列出。",
        },
      },
    },
  ],
} as const;
