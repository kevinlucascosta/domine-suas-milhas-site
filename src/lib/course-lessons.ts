import { courseLessonTitleOverrides } from "./course-lesson-title-overrides";

export type CourseLesson = {
  id: string;
  moduleId:
    | "fundamentos"
    | "programas"
    | "cartoes"
    | "compras"
    | "cotidiano"
    | "compra-pontos"
    | "emissao"
    | "hospedagem"
    | "beneficios-viagem";
  number: number;
  title: string;
  icon: CourseIconName;
  sourceFile?: string;
  materialKey?: string;
  poster?: string;
  status: "published" | "preparing";
};

export type CourseIconName =
  | "book"
  | "spark"
  | "creditCard"
  | "users"
  | "shoppingBag"
  | "wallet"
  | "coins"
  | "fuel"
  | "car"
  | "gift"
  | "repeat"
  | "compass"
  | "globe"
  | "plane"
  | "armchair"
  | "hotel"
  | "table"
  | "suitcase";

// Counts are shared with the client-side course map; question answers and XP
// are still validated and persisted by the server-side question endpoint.
export const courseLessonQuestionCounts: Readonly<Record<number, { review: number; challenge: number }>> = {
  1: { review: 10, challenge: 10 },
  2: { review: 10, challenge: 10 },
  3: { review: 10, challenge: 10 },
  4: { review: 5, challenge: 5 },
  5: { review: 10, challenge: 10 },
  6: { review: 10, challenge: 10 },
  7: { review: 10, challenge: 10 },
  8: { review: 10, challenge: 10 },
  9: { review: 10, challenge: 10 },
  10: { review: 10, challenge: 10 },
  11: { review: 10, challenge: 10 },
  12: { review: 10, challenge: 10 },
  13: { review: 10, challenge: 10 },
  14: { review: 10, challenge: 10 },
  15: { review: 10, challenge: 10 },
  16: { review: 10, challenge: 10 },
};

export type LessonLanguage = "pt-BR" | "en" | "pt-PT" | "es" | "ja" | "zh";

export type CourseLessonProgressState = "completed" | "in-progress" | "not-started" | "unavailable";

export type CourseModuleDefinition = {
  id: CourseLesson["moduleId"];
  number: string;
  title: string;
  icon: CourseIconName;
};

export const courseModules: readonly CourseModuleDefinition[] = [
  { id: "fundamentos", number: "01", title: "Fundamentos das milhas", icon: "book" },
  { id: "programas", number: "02", title: "Programas de fidelidade", icon: "users" },
  { id: "cartoes", number: "03", title: "Cartões que pontuam", icon: "creditCard" },
  { id: "compras", number: "04", title: "Compras que geram pontos", icon: "shoppingBag" },
  { id: "cotidiano", number: "05", title: "Pontos no dia a dia", icon: "wallet" },
  { id: "compra-pontos", number: "06", title: "Compra de pontos e milhas", icon: "coins" },
  { id: "emissao", number: "07", title: "Emissão de passagens", icon: "plane" },
  { id: "hospedagem", number: "08", title: "Hospedagem com milhas", icon: "hotel" },
  { id: "beneficios-viagem", number: "09", title: "Benefícios em viagem", icon: "suitcase" },
];

// Aula 01 stays in its original implementation; this metadata only lets the
// course map and lesson navigation point to it without duplicating its content.
export const foundationLesson01 = {
  id: "lesson-01-fundamentos-das-milhas",
  moduleId: "fundamentos",
  number: 1,
  title: "Fundamentos das milhas",
  icon: "book" as const,
  status: "published" as const,
};

export const courseLessonUi: Record<LessonLanguage, Record<string, string>> = {
  "pt-BR": { lessons: "aulas", available: "Disponível", preparing: "Vídeo pendente", nextLessons: "Aulas do percurso", courseDescription: "Os PDFs traduzidos e as questões já estão disponíveis. Os vídeos serão adicionados quando forem entregues.", publishedCount: "aula disponível", plannedCount: "aulas no curso", moduleLabel: "Módulo", lessonLabel: "Aula", materialLabel: "Material da aula", previousLesson: "Aula anterior", nextLesson: "Próxima aula", previousPdf: "PDF anterior", nextPdf: "Próximo PDF", openPdf: "Abrir PDF original", preparation: "O PDF e as questões desta aula estão disponíveis. O vídeo será adicionado quando estiver pronto.", nextSteps: "Próximas etapas", objectivesLabel: "Objetivos desta aula", questionProgress: "questões respondidas", videoMaterial: "Vídeo pendente; materiais de estudo disponíveis.", reviewQuestions: "Atividades práticas e questões de revisão.", progressAfterRelease: "O progresso é registrado conforme você responde às questões.", contentPreparing: "Vídeo ainda não disponível" },
  en: { lessons: "lessons", available: "Available", preparing: "Video pending", nextLessons: "Course lessons", courseDescription: "The translated PDFs and questions are available now. Videos will be added when they are ready.", publishedCount: "lesson available", plannedCount: "lessons in the course", moduleLabel: "Module", lessonLabel: "Lesson", materialLabel: "Lesson material", previousLesson: "Previous lesson", nextLesson: "Next lesson", previousPdf: "Previous PDF", nextPdf: "Next PDF", openPdf: "Open original PDF", preparation: "The PDF and questions for this lesson are available. The video will be added when it is ready.", nextSteps: "Next steps", objectivesLabel: "Lesson objectives", questionProgress: "questions answered", videoMaterial: "Video pending; study material available.", reviewQuestions: "Practice activities and review questions.", progressAfterRelease: "Progress is recorded as you answer questions.", contentPreparing: "Video not available yet" },
  "pt-PT": { lessons: "aulas", available: "Disponível", preparing: "Vídeo pendente", nextLessons: "Aulas do percurso", courseDescription: "Os PDFs traduzidos e as perguntas já estão disponíveis. Os vídeos serão adicionados quando estiverem prontos.", publishedCount: "aula disponível", plannedCount: "aulas no curso", moduleLabel: "Módulo", lessonLabel: "Aula", materialLabel: "Material da aula", previousLesson: "Aula anterior", nextLesson: "Próxima aula", previousPdf: "PDF anterior", nextPdf: "PDF seguinte", openPdf: "Abrir PDF original", preparation: "O PDF e as perguntas desta aula estão disponíveis. O vídeo será adicionado quando estiver pronto.", nextSteps: "Próximas etapas", objectivesLabel: "Objetivos desta aula", questionProgress: "perguntas respondidas", videoMaterial: "Vídeo pendente; materiais de estudo disponíveis.", reviewQuestions: "Atividades práticas e perguntas de revisão.", progressAfterRelease: "O progresso é registado à medida que responde às perguntas.", contentPreparing: "Vídeo ainda não disponível" },
  es: { lessons: "clases", available: "Disponible", preparing: "Vídeo pendiente", nextLessons: "Clases del curso", courseDescription: "Los PDF traducidos y las preguntas ya están disponibles. Los vídeos se añadirán cuando estén listos.", publishedCount: "clase disponible", plannedCount: "clases del curso", moduleLabel: "Módulo", lessonLabel: "Lección", materialLabel: "Material de la lección", previousLesson: "Lección anterior", nextLesson: "Siguiente lección", previousPdf: "PDF anterior", nextPdf: "PDF siguiente", openPdf: "Abrir PDF original", preparation: "El PDF y las preguntas de esta lección están disponibles. El vídeo se añadirá cuando esté listo.", nextSteps: "Próximos pasos", objectivesLabel: "Objetivos de la lección", questionProgress: "preguntas respondidas", videoMaterial: "Vídeo pendiente; material de estudio disponible.", reviewQuestions: "Actividades prácticas y preguntas de repaso.", progressAfterRelease: "El progreso se registra a medida que respondes las preguntas.", contentPreparing: "Vídeo aún no disponible" },
  ja: { lessons: "レッスン", available: "利用可能", preparing: "動画準備中", nextLessons: "コースのレッスン", courseDescription: "翻訳済みPDFと問題は利用できます。動画は準備ができ次第追加されます。", publishedCount: "利用可能なレッスン", plannedCount: "コースのレッスン数", moduleLabel: "モジュール", lessonLabel: "レッスン", materialLabel: "レッスン教材", previousLesson: "前のレッスン", nextLesson: "次のレッスン", previousPdf: "前のPDF", nextPdf: "次のPDF", openPdf: "原文PDFを開く", preparation: "このレッスンのPDFと問題は利用できます。動画は準備ができ次第追加されます。", nextSteps: "次のステップ", objectivesLabel: "このレッスンの目標", questionProgress: "回答済みの問題", videoMaterial: "動画準備中、学習教材は利用可能です。", reviewQuestions: "練習課題と復習問題。", progressAfterRelease: "問題に回答すると進捗が記録されます。", contentPreparing: "動画はまだありません" },
  zh: { lessons: "课", available: "可用", preparing: "视频待添加", nextLessons: "课程内容", courseDescription: "翻译后的PDF和问题现已开放。视频准备好后会添加。", publishedCount: "节可用课程", plannedCount: "课程总数", moduleLabel: "模块", lessonLabel: "课程", materialLabel: "课程资料", previousLesson: "上一课", nextLesson: "下一课", previousPdf: "上一个PDF", nextPdf: "下一个PDF", openPdf: "打开原始PDF", preparation: "本课PDF和问题已经开放。视频准备好后会添加。", nextSteps: "后续步骤", objectivesLabel: "本课目标", questionProgress: "已回答问题", videoMaterial: "视频待添加，学习资料已开放。", reviewQuestions: "实践活动和复习题。", progressAfterRelease: "回答问题后会记录学习进度。", contentPreparing: "视频尚未提供" },
};

export const courseLessonPageCopy: Record<LessonLanguage, {
  breadcrumbCourse: string;
  videoPlay: string;
  completionAfterReview: string;
  lessonContent: string;
  lessonTopics: string;
  whatYouWillLearn: string;
  howPointsWork: string;
  understandExampleHowTo: string;
  testYourKnowledge: string;
  moduleQuiz: string;
  appliedChallenge: string;
  supplementaryMaterial: string;
  backToMap: string;
  progressSaved: string;
  videoPending: string;
  readStudyMaterial: string;
  specialistTip: string;
  consistencyTip: string;
  noLessonsInFilter: string;
  loadingQuestions: string;
  questionsUnavailable: string;
  lessonInProgress: string;
  lessonCompleted: string;
  progressUnavailable: string;
  progressLoading: string;
  signInToSeeProgress: string;
}> = {
  "pt-BR": {
    breadcrumbCourse: "Curso", videoPlay: "Reproduzir aula", completionAfterReview: "Conclusão liberada após a revisão",
    lessonContent: "CONTEÚDO DA AULA", lessonTopics: "TEMAS E MATERIAIS", whatYouWillLearn: "O que você vai aprender",
    howPointsWork: "Como os pontos funcionam", understandExampleHowTo: "Entenda · Exemplo · Como fazer", testYourKnowledge: "Teste seu conhecimento",
    moduleQuiz: "Exercício e quiz da aula", appliedChallenge: "Desafio aplicado", supplementaryMaterial: "PDF da aula",
    backToMap: "Voltar ao mapa", progressSaved: "Seu progresso fica salvo.", videoPending: "Vídeo ainda não disponível. O material e as questões desta aula já podem ser acessados.",
    readStudyMaterial: "Abrir material de estudo", specialistTip: "Dica de especialista:", consistencyTip: "Não tenha pressa. A consistência vale mais que a velocidade.",
    noLessonsInFilter: "Nenhum módulo corresponde a este filtro ainda.", loadingQuestions: "Carregando questões…", questionsUnavailable: "Não foi possível carregar as questões. Tente novamente mais tarde.",
    lessonInProgress: "Em andamento", lessonCompleted: "Concluído",
    progressUnavailable: "Não foi possível carregar o progresso agora.", progressLoading: "Carregando seu progresso…", signInToSeeProgress: "Entre na sua conta para ver o seu progresso pessoal.",
  },
  en: {
    breadcrumbCourse: "Course", videoPlay: "Play lesson", completionAfterReview: "Completion unlocks after the review",
    lessonContent: "LESSON CONTENT", lessonTopics: "TOPICS AND MATERIALS", whatYouWillLearn: "What you will learn",
    howPointsWork: "How points work", understandExampleHowTo: "Understand · Example · How to", testYourKnowledge: "Test your knowledge",
    moduleQuiz: "Lesson exercise and quiz", appliedChallenge: "Applied challenge", supplementaryMaterial: "Lesson PDF",
    backToMap: "Back to course map", progressSaved: "Your progress is saved.", videoPending: "Video not available yet. You can already access this lesson's material and questions.",
    readStudyMaterial: "Open study material", specialistTip: "Expert tip:", consistencyTip: "Take your time. Consistency matters more than speed.",
    noLessonsInFilter: "No modules match this filter yet.", loadingQuestions: "Loading questions…", questionsUnavailable: "Questions could not be loaded. Please try again later.",
    lessonInProgress: "In progress", lessonCompleted: "Completed",
    progressUnavailable: "Progress could not be loaded right now.", progressLoading: "Loading your progress…", signInToSeeProgress: "Sign in to see your personal progress.",
  },
  "pt-PT": {
    breadcrumbCourse: "Curso", videoPlay: "Reproduzir aula", completionAfterReview: "A conclusão é desbloqueada após a revisão",
    lessonContent: "CONTEÚDO DA AULA", lessonTopics: "TÓPICOS E MATERIAIS", whatYouWillLearn: "O que vai aprender",
    howPointsWork: "Como funcionam os pontos", understandExampleHowTo: "Perceber · Exemplo · Como fazer", testYourKnowledge: "Teste os seus conhecimentos",
    moduleQuiz: "Exercício e questionário da aula", appliedChallenge: "Desafio aplicado", supplementaryMaterial: "PDF da aula",
    backToMap: "Voltar ao mapa", progressSaved: "O seu progresso fica guardado.", videoPending: "Vídeo ainda indisponível. Já pode consultar o material e as perguntas desta aula.",
    readStudyMaterial: "Abrir material de estudo", specialistTip: "Dica de especialista:", consistencyTip: "Não tenha pressa. A consistência vale mais do que a velocidade.",
    noLessonsInFilter: "Ainda não há módulos que correspondam a este filtro.", loadingQuestions: "A carregar as perguntas…", questionsUnavailable: "Não foi possível carregar as perguntas. Tente novamente mais tarde.",
    lessonInProgress: "Em curso", lessonCompleted: "Concluído",
    progressUnavailable: "Não foi possível carregar o progresso agora.", progressLoading: "A carregar o seu progresso…", signInToSeeProgress: "Inicie sessão para ver o seu progresso pessoal.",
  },
  es: {
    breadcrumbCourse: "Curso", videoPlay: "Reproducir lección", completionAfterReview: "La finalización se desbloquea después del repaso",
    lessonContent: "CONTENIDO DE LA LECCIÓN", lessonTopics: "TEMAS Y MATERIALES", whatYouWillLearn: "Lo que aprenderás",
    howPointsWork: "Cómo funcionan los puntos", understandExampleHowTo: "Entender · Ejemplo · Cómo hacerlo", testYourKnowledge: "Pon a prueba tus conocimientos",
    moduleQuiz: "Ejercicio y cuestionario de la lección", appliedChallenge: "Desafío práctico", supplementaryMaterial: "PDF de la lección",
    backToMap: "Volver al mapa del curso", progressSaved: "Tu progreso queda guardado.", videoPending: "El vídeo aún no está disponible. Ya puedes consultar el material y las preguntas de esta lección.",
    readStudyMaterial: "Abrir material de estudio", specialistTip: "Consejo de especialista:", consistencyTip: "No tengas prisa. La constancia vale más que la velocidad.",
    noLessonsInFilter: "Aún no hay módulos que coincidan con este filtro.", loadingQuestions: "Cargando preguntas…", questionsUnavailable: "No se pudieron cargar las preguntas. Inténtalo de nuevo más tarde.",
    lessonInProgress: "En curso", lessonCompleted: "Completado",
    progressUnavailable: "No se pudo cargar el progreso ahora.", progressLoading: "Cargando tu progreso…", signInToSeeProgress: "Inicia sesión para ver tu progreso personal.",
  },
  ja: {
    breadcrumbCourse: "コース", videoPlay: "レッスンを再生", completionAfterReview: "復習後に完了できます",
    lessonContent: "レッスン内容", lessonTopics: "トピックと教材", whatYouWillLearn: "このレッスンで学ぶこと",
    howPointsWork: "ポイントの仕組み", understandExampleHowTo: "理解 · 例 · 方法", testYourKnowledge: "理解度を確認",
    moduleQuiz: "レッスンの練習問題とクイズ", appliedChallenge: "実践チャレンジ", supplementaryMaterial: "レッスンPDF",
    backToMap: "コースマップに戻る", progressSaved: "学習の進捗は保存されます。", videoPending: "動画はまだありません。教材と問題はすでに利用できます。",
    readStudyMaterial: "学習教材を開く", specialistTip: "専門家からのヒント：", consistencyTip: "焦らず進めましょう。速さより継続が大切です。",
    noLessonsInFilter: "この条件に一致するモジュールはまだありません。", loadingQuestions: "問題を読み込み中…", questionsUnavailable: "問題を読み込めませんでした。時間をおいて再度お試しください。",
    lessonInProgress: "進行中", lessonCompleted: "完了",
    progressUnavailable: "現在、進捗を読み込めませんでした。", progressLoading: "進捗を読み込み中…", signInToSeeProgress: "個人の進捗を確認するにはログインしてください。",
  },
  zh: {
    breadcrumbCourse: "课程", videoPlay: "播放课程", completionAfterReview: "完成复习后即可完成本课",
    lessonContent: "课程内容", lessonTopics: "主题与资料", whatYouWillLearn: "本课学习内容",
    howPointsWork: "积分如何运作", understandExampleHowTo: "理解 · 示例 · 操作方法", testYourKnowledge: "测试你的知识",
    moduleQuiz: "课程练习与测验", appliedChallenge: "实践挑战", supplementaryMaterial: "课程PDF",
    backToMap: "返回课程地图", progressSaved: "学习进度已保存。", videoPending: "课程视频尚未提供。你现在可以查看本课资料并回答问题。",
    readStudyMaterial: "打开学习资料", specialistTip: "专家提示：", consistencyTip: "不必着急，坚持比速度更重要。",
    noLessonsInFilter: "目前没有符合此筛选条件的模块。", loadingQuestions: "正在加载问题…", questionsUnavailable: "无法加载问题，请稍后重试。",
    lessonInProgress: "进行中", lessonCompleted: "已完成",
    progressUnavailable: "目前无法加载学习进度。", progressLoading: "正在加载你的学习进度…", signInToSeeProgress: "登录后即可查看个人学习进度。",
  },
};

export const courseMaterialReaderCopy: Record<LessonLanguage, {
  preparing: string;
  originalNote: string;
  verifyCurrentTerms: string;
  readingTitle: string;
  readingLoading: string;
  readingError: string;
  readingRetry: string;
  readingSessionExpired: string;
  readingAccessRequired: string;
  readingSignIn: string;
  readingAccessLink: string;
  readingPage: string;
}> = {
  "pt-BR": { preparing: "O PDF traduzido e as questões estão disponíveis; falta apenas o vídeo da aula.", originalNote: "O PDF original está disponível em português.", verifyCurrentTerms: "Preços, bônus, prazos, parcerias, tabelas e regras de acesso apresentados no PDF podem ser históricos. Confirme as condições atuais diretamente com o programa ou a empresa antes de tomar uma decisão.", readingTitle: "Leitura do material no idioma selecionado", readingLoading: "Carregando a leitura traduzida…", readingError: "Não foi possível carregar a leitura traduzida.", readingRetry: "Tentar novamente", readingSessionExpired: "Sua sessão expirou. Entre novamente para continuar.", readingAccessRequired: "Sua conta não tem acesso ativo a este material.", readingSignIn: "Entrar novamente", readingAccessLink: "Verificar acesso", readingPage: "Página do PDF" },
  en: { preparing: "The translated PDF and questions are available; only the lesson video is pending.", originalNote: "The original PDF is available in Portuguese.", verifyCurrentTerms: "Prices, bonuses, timelines, partnerships, award charts, and access rules in the PDF may be historical. Check current terms directly with the program or provider before making a decision.", readingTitle: "Study material in your selected language", readingLoading: "Loading the translated reading…", readingError: "The translated reading could not be loaded.", readingRetry: "Try again", readingSessionExpired: "Your session expired. Sign in again to continue.", readingAccessRequired: "Your account does not have active access to this material.", readingSignIn: "Sign in again", readingAccessLink: "Check access", readingPage: "PDF page" },
  "pt-PT": { preparing: "O PDF traduzido e as perguntas estão disponíveis; falta apenas o vídeo da aula.", originalNote: "O PDF original está disponível em português.", verifyCurrentTerms: "Os preços, bónus, prazos, parcerias, tabelas e regras de acesso apresentados no PDF podem ser históricos. Confirme as condições atuais diretamente com o programa ou a empresa antes de tomar uma decisão.", readingTitle: "Leitura do material no idioma selecionado", readingLoading: "A carregar a leitura traduzida…", readingError: "Não foi possível carregar a leitura traduzida.", readingRetry: "Tentar novamente", readingSessionExpired: "A sua sessão expirou. Inicie sessão novamente para continuar.", readingAccessRequired: "A sua conta não tem acesso ativo a este material.", readingSignIn: "Iniciar sessão novamente", readingAccessLink: "Verificar acesso", readingPage: "Página do PDF" },
  es: { preparing: "El PDF traducido y las preguntas están disponibles; solo falta el vídeo de la lección.", originalNote: "El PDF original está disponible en portugués.", verifyCurrentTerms: "Los precios, bonos, plazos, asociaciones, tablas de premios y reglas de acceso del PDF pueden ser históricos. Confirma las condiciones actuales directamente con el programa o la empresa antes de decidir.", readingTitle: "Lectura del material en el idioma seleccionado", readingLoading: "Cargando la lectura traducida…", readingError: "No se pudo cargar la lectura traducida.", readingRetry: "Intentar de nuevo", readingSessionExpired: "Tu sesión ha caducado. Inicia sesión de nuevo para continuar.", readingAccessRequired: "Tu cuenta no tiene acceso activo a este material.", readingSignIn: "Iniciar sesión de nuevo", readingAccessLink: "Comprobar acceso", readingPage: "Página del PDF" },
  ja: { preparing: "翻訳済みPDFと問題は利用できます。未公開なのはレッスン動画のみです。", originalNote: "原文PDFはポルトガル語で利用できます。", verifyCurrentTerms: "PDFに記載された料金、ボーナス、付与期間、提携、特典表、利用条件は過去の情報である場合があります。判断する前に、提供元へ現在の条件を直接確認してください。", readingTitle: "選択した言語で教材を読む", readingLoading: "翻訳を読み込んでいます…", readingError: "翻訳を読み込めませんでした。", readingRetry: "再試行", readingSessionExpired: "セッションの有効期限が切れました。続けるには再度ログインしてください。", readingAccessRequired: "この教材を利用できる有効なアクセス権がありません。", readingSignIn: "再度ログイン", readingAccessLink: "アクセス状況を確認", readingPage: "PDFのページ" },
  zh: { preparing: "翻译后的PDF和问题已开放；仅课程视频尚未提供。", originalNote: "原始PDF提供葡萄牙语版本。", verifyCurrentTerms: "PDF中的价格、奖励、到账期限、合作关系、兑换表和使用规则可能是历史信息。作出决定前，请直接向相关计划或服务商核实当前条件。", readingTitle: "以所选语言阅读学习材料", readingLoading: "正在加载译文…", readingError: "无法加载译文。", readingRetry: "重试", readingSessionExpired: "登录会话已过期。请重新登录后继续。", readingAccessRequired: "此账户没有此资料的有效访问权限。", readingSignIn: "重新登录", readingAccessLink: "检查访问权限", readingPage: "PDF页码" },
};

// Aula 01 is intentionally not included here. Its PDFs, questions and XP
// flow remain isolated in lesson-01-content.ts and must not be duplicated.
export const courseLessons: readonly CourseLesson[] = [
  { id: "lesson-02-como-acumular-milhas", moduleId: "fundamentos", number: 2, title: "Como acumular milhas", icon: "wallet", sourceFile: "COMO ACUMULAR MILHAS.pdf", materialKey: "como-acumular-milhas", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-03-cartoes-de-credito", moduleId: "cartoes", number: 3, title: "Cartões de crédito: escolha e uso estratégico", icon: "creditCard", sourceFile: "CARTÕES DE CRÉDITO.pdf", materialKey: "cartoes-de-credito", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-04-pontos-ao-abastecer", moduleId: "cotidiano", number: 4, title: "Abastecendo o carro", icon: "fuel", sourceFile: "ABASTECENDO O CARRO.pdf", materialKey: "abastecendo-o-carro", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-05-milhas-com-uber", moduleId: "cotidiano", number: 5, title: "Uber", icon: "car", sourceFile: "UBER.pdf", materialKey: "uber", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-06-sites-parceiros", moduleId: "compras", number: 6, title: "Sites parceiros", icon: "shoppingBag", sourceFile: "SITES PARCEIROS.pdf", materialKey: "sites-parceiros", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-07-pontos-extras", moduleId: "compras", number: 7, title: "Ganhar pontos extra", icon: "gift", sourceFile: "GANHAR PONTOS EXTRA.pdf", materialKey: "ganhar-pontos-extra", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-08-clubes-de-pontos", moduleId: "programas", number: 8, title: "Clubes", icon: "users", sourceFile: "CLUBES.pdf", materialKey: "clubes", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-09-compra-de-pontos", moduleId: "compra-pontos", number: 9, title: "Compra de pontos", icon: "coins", sourceFile: "COMPRA DE PONTOS.pdf", materialKey: "compra-de-pontos", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-10-transferencia-de-pontos", moduleId: "programas", number: 10, title: "Transferência de pontos", icon: "repeat", sourceFile: "TRANSFERÊNCIA DE PONTOS.pdf", materialKey: "transferencia-de-pontos", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-11-comprar-milhas", moduleId: "compra-pontos", number: 11, title: "Como emitir passagens com milhas", icon: "plane", sourceFile: "COMPRAR MILHAS.pdf", materialKey: "comprar-milhas", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-12-estrategias-com-milhas-e-programas", moduleId: "programas", number: 12, title: "Estratégias com milhas e programas", icon: "compass", sourceFile: "MILHAS E PROGRAMAS.pdf", materialKey: "estrategias-com-milhas-e-programas", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-13-contas-globais", moduleId: "beneficios-viagem", number: 13, title: "Contas globais", icon: "globe", sourceFile: "CONTAS GLOBAIS.pdf", materialKey: "contas-globais", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-14-salas-vip", moduleId: "beneficios-viagem", number: 14, title: "Sala VIP", icon: "armchair", sourceFile: "SALA VIP.pdf", materialKey: "sala-vip", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-15-hospedagem-com-milhas", moduleId: "hospedagem", number: 15, title: "Hospedagem com milhas", icon: "hotel", sourceFile: "HOSPEDAGEM COM MILHAS.pdf", materialKey: "hospedagem-com-milhas", poster: "/lesson-placeholder.png", status: "published" },
  { id: "lesson-16-tabela-fixa-e-busca-de-voos", moduleId: "emissao", number: 16, title: "Tabela fixa", icon: "table", sourceFile: "TABELA FIXA.pdf", materialKey: "tabela-fixa", poster: "/lesson-placeholder.png", status: "published" },
];

export const allCourseLessons = [foundationLesson01, ...courseLessons] as const;

const moduleTitles: Record<LessonLanguage, Record<CourseLesson["moduleId"], string>> = {
  "pt-BR": { fundamentos: "Fundamentos das milhas", programas: "Programas de fidelidade", cartoes: "Cartões que pontuam", compras: "Compras que geram pontos", cotidiano: "Pontos no dia a dia", "compra-pontos": "Compra de pontos e milhas", emissao: "Emissão de passagens", hospedagem: "Hospedagem com milhas", "beneficios-viagem": "Benefícios em viagem" },
  en: { fundamentos: "Miles fundamentals", programas: "Loyalty programs", cartoes: "Points-earning cards", compras: "Shopping that earns points", cotidiano: "Everyday points", "compra-pontos": "Buying points and miles", emissao: "Award flight bookings", hospedagem: "Hotel stays with miles", "beneficios-viagem": "Travel benefits" },
  "pt-PT": { fundamentos: "Fundamentos das milhas", programas: "Programas de fidelização", cartoes: "Cartões que acumulam pontos", compras: "Compras que geram pontos", cotidiano: "Pontos no dia a dia", "compra-pontos": "Compra de pontos e milhas", emissao: "Reserva de voos com milhas", hospedagem: "Alojamento com milhas", "beneficios-viagem": "Benefícios em viagem" },
  es: { fundamentos: "Fundamentos de las millas", programas: "Programas de fidelidad", cartoes: "Tarjetas que acumulan puntos", compras: "Compras que generan puntos", cotidiano: "Puntos en el día a día", "compra-pontos": "Compra de puntos y millas", emissao: "Emisión de vuelos", hospedagem: "Alojamiento con millas", "beneficios-viagem": "Beneficios de viaje" },
  ja: { fundamentos: "マイルの基礎", programas: "ロイヤルティプログラム", cartoes: "ポイントが貯まるカード", compras: "ポイントが貯まる買い物", cotidiano: "日常生活で貯めるポイント", "compra-pontos": "ポイントとマイルの購入", emissao: "マイルで航空券を予約", hospedagem: "マイルを使った宿泊", "beneficios-viagem": "旅行の特典" },
  zh: { fundamentos: "里程基础", programas: "忠诚度计划", cartoes: "积分信用卡", compras: "购物赚积分", cotidiano: "日常积分", "compra-pontos": "购买积分和里程", emissao: "里程兑换机票", hospedagem: "使用里程预订住宿", "beneficios-viagem": "旅行权益" },
};

const lessonTitles: Record<LessonLanguage, Record<string, string>> = {
  "pt-BR": { [foundationLesson01.id]: foundationLesson01.title, "lesson-02-como-acumular-milhas": "Como acumular milhas", "lesson-08-clubes-de-pontos": "Clubes de pontos", "lesson-10-transferencia-de-pontos": "Transferência de pontos e bônus", "lesson-12-estrategias-com-milhas-e-programas": "Milhas em programas internacionais", "lesson-03-cartoes-de-credito": "Cartões de crédito que pontuam", "lesson-06-sites-parceiros": "Compras em sites parceiros", "lesson-07-pontos-extras": "Pontos extras em compras e serviços", "lesson-04-pontos-ao-abastecer": "Pontos ao abastecer", "lesson-05-milhas-com-uber": "Milhas com Uber", "lesson-09-compra-de-pontos": "Como comprar pontos e milhas", "lesson-11-comprar-milhas": "Como emitir passagens com milhas", "lesson-16-tabela-fixa-e-busca-de-voos": "Tabelas fixas e busca de voos", "lesson-15-hospedagem-com-milhas": "Hospedagem com pontos e milhas", "lesson-14-salas-vip": "Acesso a salas VIP", "lesson-13-contas-globais": "Contas globais para viagens" },
  en: { [foundationLesson01.id]: "Miles fundamentals", "lesson-02-como-acumular-milhas": "How to earn miles", "lesson-08-clubes-de-pontos": "Points clubs", "lesson-10-transferencia-de-pontos": "Points transfers and bonuses", "lesson-12-estrategias-com-milhas-e-programas": "Miles in international programs", "lesson-03-cartoes-de-credito": "Credit cards that earn points", "lesson-06-sites-parceiros": "Shopping with partner websites", "lesson-07-pontos-extras": "Extra points on purchases and services", "lesson-04-pontos-ao-abastecer": "Points from fueling up", "lesson-05-milhas-com-uber": "Earn miles with Uber", "lesson-09-compra-de-pontos": "How to buy points and miles", "lesson-11-comprar-milhas": "How to book flights with miles", "lesson-16-tabela-fixa-e-busca-de-voos": "Fixed award charts and flight search", "lesson-15-hospedagem-com-milhas": "Hotel stays with points and miles", "lesson-14-salas-vip": "Airport lounge access", "lesson-13-contas-globais": "Global accounts for travel" },
  "pt-PT": { [foundationLesson01.id]: "Fundamentos das milhas", "lesson-02-como-acumular-milhas": "Como acumular milhas", "lesson-08-clubes-de-pontos": "Clubes de pontos", "lesson-10-transferencia-de-pontos": "Transferência de pontos e bónus", "lesson-12-estrategias-com-milhas-e-programas": "Milhas em programas internacionais", "lesson-03-cartoes-de-credito": "Cartões de crédito que acumulam pontos", "lesson-06-sites-parceiros": "Compras em sites parceiros", "lesson-07-pontos-extras": "Pontos extra em compras e serviços", "lesson-04-pontos-ao-abastecer": "Pontos ao abastecer", "lesson-05-milhas-com-uber": "Milhas com a Uber", "lesson-09-compra-de-pontos": "Como comprar pontos e milhas", "lesson-11-comprar-milhas": "Como reservar voos com milhas", "lesson-16-tabela-fixa-e-busca-de-voos": "Tabelas fixas e pesquisa de voos", "lesson-15-hospedagem-com-milhas": "Alojamento com pontos e milhas", "lesson-14-salas-vip": "Acesso a salas VIP", "lesson-13-contas-globais": "Contas globais para viajar" },
  es: { [foundationLesson01.id]: "Fundamentos de las millas", "lesson-02-como-acumular-milhas": "Cómo acumular millas", "lesson-08-clubes-de-pontos": "Clubes de puntos", "lesson-10-transferencia-de-pontos": "Transferencia de puntos y bonificaciones", "lesson-12-estrategias-com-milhas-e-programas": "Millas en programas internacionales", "lesson-03-cartoes-de-credito": "Tarjetas de crédito que acumulan puntos", "lesson-06-sites-parceiros": "Compras en sitios asociados", "lesson-07-pontos-extras": "Puntos extra en compras y servicios", "lesson-04-pontos-ao-abastecer": "Puntos al repostar", "lesson-05-milhas-com-uber": "Millas con Uber", "lesson-09-compra-de-pontos": "Cómo comprar puntos y millas", "lesson-11-comprar-milhas": "Cómo reservar vuelos con millas", "lesson-16-tabela-fixa-e-busca-de-voos": "Tablas fijas y búsqueda de vuelos", "lesson-15-hospedagem-com-milhas": "Alojamiento con puntos y millas", "lesson-14-salas-vip": "Acceso a salas VIP", "lesson-13-contas-globais": "Cuentas globales para viajar" },
  ja: { [foundationLesson01.id]: "マイルの基礎", "lesson-02-como-acumular-milhas": "マイルの貯め方", "lesson-08-clubes-de-pontos": "ポイントクラブ", "lesson-10-transferencia-de-pontos": "ポイント移行とボーナス", "lesson-12-estrategias-com-milhas-e-programas": "海外プログラムのマイル", "lesson-03-cartoes-de-credito": "ポイントが貯まるクレジットカード", "lesson-06-sites-parceiros": "提携サイトでの買い物", "lesson-07-pontos-extras": "買い物やサービスで追加ポイント", "lesson-04-pontos-ao-abastecer": "給油でポイントを貯める", "lesson-05-milhas-com-uber": "Uberでマイルを貯める", "lesson-09-compra-de-pontos": "ポイントとマイルの購入方法", "lesson-11-comprar-milhas": "マイルで航空券を予約する", "lesson-16-tabela-fixa-e-busca-de-voos": "固定特典表と航空券検索", "lesson-15-hospedagem-com-milhas": "ポイントとマイルで宿泊", "lesson-14-salas-vip": "空港ラウンジの利用", "lesson-13-contas-globais": "旅行用グローバル口座" },
  zh: { [foundationLesson01.id]: "里程基础", "lesson-02-como-acumular-milhas": "如何积累里程", "lesson-08-clubes-de-pontos": "积分俱乐部", "lesson-10-transferencia-de-pontos": "积分转移与奖励", "lesson-12-estrategias-com-milhas-e-programas": "国际计划中的里程", "lesson-03-cartoes-de-credito": "积分信用卡", "lesson-06-sites-parceiros": "在合作网站购物", "lesson-07-pontos-extras": "购物和服务的额外积分", "lesson-04-pontos-ao-abastecer": "加油积累积分", "lesson-05-milhas-com-uber": "使用Uber积累里程", "lesson-09-compra-de-pontos": "如何购买积分和里程", "lesson-11-comprar-milhas": "如何用里程兑换机票", "lesson-16-tabela-fixa-e-busca-de-voos": "固定兑换表和航班搜索", "lesson-15-hospedagem-com-milhas": "使用积分和里程预订住宿", "lesson-14-salas-vip": "机场贵宾室使用权", "lesson-13-contas-globais": "旅行全球账户" },
};

const lessonDescriptions: Record<LessonLanguage, Record<string, string>> = {
  "pt-BR": {
    "lesson-02-como-acumular-milhas": "Conheça formas de acumular milhas com cartões, compras em parceiros, despesas do dia a dia e transferências bonificadas.",
    "lesson-08-clubes-de-pontos": "Compare exemplos dos clubes Livelo e Esfera, com valores, pontos mensais e benefícios apresentados nos materiais.",
    "lesson-10-transferencia-de-pontos": "Veja exemplos de transferências da Livelo e da Esfera para programas aéreos e campanhas com bônus.",
    "lesson-12-estrategias-com-milhas-e-programas": "Conheça formas de acumular milhas em programas internacionais por transferências, compras e parcerias.",
    "lesson-03-cartoes-de-credito": "Veja exemplos de cartões que geram pontos bancários ou milhas e uma comparação histórica de spread cambial.",
    "lesson-06-sites-parceiros": "Aprenda o fluxo de compra em lojas parceiras, a conferir regras e a guardar comprovantes para acompanhar os pontos.",
    "lesson-07-pontos-extras": "Explore exemplos de pontos em vales-presente, reservas de viagem, aluguel de carros e despesas recorrentes.",
    "lesson-04-pontos-ao-abastecer": "Veja exemplos de acúmulo de pontos ao abastecer usando Shell Box, Premmia e abastece aí.",
    "lesson-05-milhas-com-uber": "Conheça exemplos de compra de créditos Uber pela Smiles e de vínculo da conta Uber com a Livelo.",
    "lesson-09-compra-de-pontos": "Veja exemplos de compra de saldo na PaGol/Smiles, LATAM Pass, Azul e Livelo, com promoções e cupons.",
    "lesson-11-comprar-milhas": "Acompanhe buscas de passagens na Smiles e na LATAM, inclusive opções que combinam milhas e dinheiro.",
    "lesson-16-tabela-fixa-e-busca-de-voos": "Consulte tabelas da TAP, Iberia e LATAM e ferramentas para pesquisar preços, rotas e disponibilidade.",
    "lesson-15-hospedagem-com-milhas": "Veja exemplos de reservas com pontos do ALL Accor e da Azul ou milhas da Smiles.",
    "lesson-14-salas-vip": "Conheça aplicativos para localizar salas VIP e consultar as opções associadas a um cartão.",
    "lesson-13-contas-globais": "Conheça contas globais como Wise, Nomad e AstroPay, com exemplos de câmbio e benefícios dos materiais.",
  },
  en: {
    "lesson-02-como-acumular-milhas": "Learn ways to earn miles through cards, partner shopping, everyday spending, and bonus transfers.",
    "lesson-08-clubes-de-pontos": "Compare Livelo and Esfera club examples, including prices, monthly points, and listed benefits.",
    "lesson-10-transferencia-de-pontos": "See Livelo and Esfera transfer examples to airline programs and bonus campaigns.",
    "lesson-12-estrategias-com-milhas-e-programas": "Explore ways to earn miles in international programs through transfers, purchases, and partnerships.",
    "lesson-03-cartoes-de-credito": "Review cards that earn bank points or miles and a historical foreign-exchange spread comparison.",
    "lesson-06-sites-parceiros": "Learn the partner-store purchase flow, how to check its rules, and keep proof to track points.",
    "lesson-07-pontos-extras": "Explore points examples involving gift cards, travel bookings, car rentals, and recurring expenses.",
    "lesson-04-pontos-ao-abastecer": "See examples of earning points when fueling up with Shell Box, Premmia, and abastece aí.",
    "lesson-05-milhas-com-uber": "Learn about buying Uber credits through Smiles and linking an Uber account with Livelo.",
    "lesson-09-compra-de-pontos": "See point-purchase examples from PaGol/Smiles, LATAM Pass, Azul, and Livelo, including offers and coupons.",
    "lesson-11-comprar-milhas": "Follow flight searches on Smiles and LATAM, including options that combine miles and cash.",
    "lesson-16-tabela-fixa-e-busca-de-voos": "Review TAP, Iberia, and LATAM award charts and tools for searching prices, routes, and availability.",
    "lesson-15-hospedagem-com-milhas": "See booking examples using ALL Accor or Azul points and Smiles miles.",
    "lesson-14-salas-vip": "Explore apps for finding airport lounges and checking options associated with a card.",
    "lesson-13-contas-globais": "Explore global accounts such as Wise, Nomad, and AstroPay, with exchange and benefit examples from the material.",
  },
  "pt-PT": {
    "lesson-02-como-acumular-milhas": "Conheça formas de acumular milhas com cartões, compras em parceiros, despesas do dia a dia e transferências bonificadas.",
    "lesson-08-clubes-de-pontos": "Compare exemplos dos clubes Livelo e Esfera, com valores, pontos mensais e benefícios apresentados nos materiais.",
    "lesson-10-transferencia-de-pontos": "Veja exemplos de transferências da Livelo e da Esfera para programas aéreos e campanhas com bónus.",
    "lesson-12-estrategias-com-milhas-e-programas": "Conheça formas de acumular milhas em programas internacionais através de transferências, compras e parcerias.",
    "lesson-03-cartoes-de-credito": "Veja exemplos de cartões que geram pontos bancários ou milhas e uma comparação histórica de spread cambial.",
    "lesson-06-sites-parceiros": "Conheça o processo de compra em lojas parceiras, as regras e os comprovativos para acompanhar os pontos.",
    "lesson-07-pontos-extras": "Explore exemplos de pontos em vales-presente, reservas de viagem, aluguer de automóveis e despesas recorrentes.",
    "lesson-04-pontos-ao-abastecer": "Veja exemplos de acumulação de pontos ao abastecer com Shell Box, Premmia e abastece aí.",
    "lesson-05-milhas-com-uber": "Conheça a compra de créditos Uber pela Smiles e a associação da conta Uber à Livelo.",
    "lesson-09-compra-de-pontos": "Veja exemplos de compra de saldo na PaGol/Smiles, LATAM Pass, Azul e Livelo, com promoções e cupões.",
    "lesson-11-comprar-milhas": "Acompanhe pesquisas de voos na Smiles e na LATAM, incluindo opções que combinam milhas e dinheiro.",
    "lesson-16-tabela-fixa-e-busca-de-voos": "Consulte tabelas da TAP, Iberia e LATAM e ferramentas para pesquisar preços, rotas e disponibilidade.",
    "lesson-15-hospedagem-com-milhas": "Veja exemplos de reservas com pontos ALL Accor e Azul ou milhas Smiles.",
    "lesson-14-salas-vip": "Conheça aplicações para localizar salas VIP e consultar as opções associadas a um cartão.",
    "lesson-13-contas-globais": "Conheça contas globais como Wise, Nomad e AstroPay, com exemplos de câmbio e benefícios dos materiais.",
  },
  es: {
    "lesson-02-como-acumular-milhas": "Conoce formas de acumular millas con tarjetas, compras en socios, gastos diarios y transferencias con bonificación.",
    "lesson-08-clubes-de-pontos": "Compara ejemplos de los clubes Livelo y Esfera, con precios, puntos mensuales y beneficios indicados.",
    "lesson-10-transferencia-de-pontos": "Consulta transferencias de Livelo y Esfera a programas aéreos y campañas con bonificaciones.",
    "lesson-12-estrategias-com-milhas-e-programas": "Explora cómo acumular millas en programas internacionales mediante transferencias, compras y alianzas.",
    "lesson-03-cartoes-de-credito": "Revisa tarjetas que generan puntos bancarios o millas y una comparación histórica del diferencial cambiario.",
    "lesson-06-sites-parceiros": "Conoce el proceso de compra en tiendas asociadas, sus reglas y los comprobantes para seguir tus puntos.",
    "lesson-07-pontos-extras": "Explora ejemplos de puntos con tarjetas regalo, viajes, alquiler de coches y gastos recurrentes.",
    "lesson-04-pontos-ao-abastecer": "Consulta ejemplos para ganar puntos al repostar con Shell Box, Premmia y abastece aí.",
    "lesson-05-milhas-com-uber": "Conoce la compra de créditos Uber mediante Smiles y la vinculación de Uber con Livelo.",
    "lesson-09-compra-de-pontos": "Consulta ejemplos de compra de saldo en PaGol/Smiles, LATAM Pass, Azul y Livelo, con ofertas y cupones.",
    "lesson-11-comprar-milhas": "Sigue búsquedas de vuelos en Smiles y LATAM, incluidas opciones que combinan millas y dinero.",
    "lesson-16-tabela-fixa-e-busca-de-voos": "Consulta tablas de TAP, Iberia y LATAM y herramientas para buscar precios, rutas y disponibilidad.",
    "lesson-15-hospedagem-com-milhas": "Descubre reservas con puntos ALL Accor y Azul o millas Smiles.",
    "lesson-14-salas-vip": "Conoce aplicaciones para localizar salas VIP y consultar las opciones vinculadas a una tarjeta.",
    "lesson-13-contas-globais": "Explora cuentas globales como Wise, Nomad y AstroPay, con ejemplos de cambio y beneficios del material.",
  },
  ja: {
    "lesson-02-como-acumular-milhas": "カード、提携店での買い物、日常の支出、ボーナス付き移行でマイルを貯める方法を紹介します。",
    "lesson-08-clubes-de-pontos": "LiveloとEsferaのクラブ例を通じて、料金、月ごとのポイント、特典を比較します。",
    "lesson-10-transferencia-de-pontos": "LiveloやEsferaから航空会社プログラムへの移行例とボーナスキャンペーンを紹介します。",
    "lesson-12-estrategias-com-milhas-e-programas": "移行、購入、提携を通じて海外プログラムでマイルを貯める方法を紹介します。",
    "lesson-03-cartoes-de-credito": "銀行ポイントやマイルが貯まるカードと、過去の為替スプレッド比較例を紹介します。",
    "lesson-06-sites-parceiros": "提携店での購入手順、条件の確認方法、ポイント追跡用の購入証明を紹介します。",
    "lesson-07-pontos-extras": "ギフトカード、旅行予約、レンタカー、定期支出でポイントを貯める例を紹介します。",
    "lesson-04-pontos-ao-abastecer": "Shell Box、Premmia、abastece aíを使った給油時のポイント獲得例を紹介します。",
    "lesson-05-milhas-com-uber": "SmilesでUberクレジットを購入する方法と、UberアカウントをLiveloに連携する例を紹介します。",
    "lesson-09-compra-de-pontos": "PaGol/Smiles、LATAM Pass、Azul、Liveloでのポイント購入例やクーポンを紹介します。",
    "lesson-11-comprar-milhas": "SmilesとLATAMでの航空券検索例と、マイルと現金を組み合わせる選択肢を紹介します。",
    "lesson-16-tabela-fixa-e-busca-de-voos": "TAP、Iberia、LATAMの特典表と、価格・路線・空席を調べるツールを紹介します。",
    "lesson-15-hospedagem-com-milhas": "ALL AccorやAzulのポイント、またはSmilesのマイルを使った宿泊予約例を紹介します。",
    "lesson-14-salas-vip": "空港ラウンジを探すアプリと、カードに関連する利用可能な選択肢を紹介します。",
    "lesson-13-contas-globais": "Wise、Nomad、AstroPayなどの海外口座、為替、教材に記載された特典例を紹介します。",
  },
  zh: {
    "lesson-02-como-acumular-milhas": "介绍通过信用卡、合作商店购物、日常消费和奖励转点积累里程的方式。",
    "lesson-08-clubes-de-pontos": "通过Livelo和Esfera俱乐部示例比较价格、月度积分和材料列出的权益。",
    "lesson-10-transferencia-de-pontos": "查看Livelo和Esfera转入航空计划的示例及奖励积分活动。",
    "lesson-12-estrategias-com-milhas-e-programas": "介绍通过转点、购买和合作伙伴在国际计划中积累里程的方式。",
    "lesson-03-cartoes-de-credito": "查看可赚取银行积分或里程的信用卡示例，以及历史汇率价差比较。",
    "lesson-06-sites-parceiros": "了解合作商店购买流程、规则核对方法，以及用于追踪积分的凭证保存方式。",
    "lesson-07-pontos-extras": "查看礼品卡、旅行预订、租车和定期支出赚取额外积分的示例。",
    "lesson-04-pontos-ao-abastecer": "查看使用Shell Box、Premmia和abastece aí加油赚积分的示例。",
    "lesson-05-milhas-com-uber": "了解通过Smiles购买Uber余额，以及将Uber账户关联到Livelo的示例。",
    "lesson-09-compra-de-pontos": "查看PaGol/Smiles、LATAM Pass、Azul和Livelo的积分购买示例及优惠券。",
    "lesson-11-comprar-milhas": "了解Smiles和LATAM的机票搜索示例，包括里程与现金组合选项。",
    "lesson-16-tabela-fixa-e-busca-de-voos": "查看TAP、Iberia和LATAM固定兑换表，以及搜索价格、航线和余位的工具。",
    "lesson-15-hospedagem-com-milhas": "了解使用ALL Accor或Azul积分、Smiles里程预订住宿的示例。",
    "lesson-14-salas-vip": "了解用于查找机场贵宾室的应用，以及与某张卡相关的可选服务。",
    "lesson-13-contas-globais": "了解Wise、Nomad和AstroPay等全球账户，以及教材中的汇率和权益示例。",
  },
};

export function getCourseModuleTitle(moduleId: CourseLesson["moduleId"], language: LessonLanguage) {
  return moduleTitles[language][moduleId];
}

export function getCourseLessonTitle(lessonId: string, fallback: string, language: LessonLanguage) {
  return courseLessonTitleOverrides[lessonId]?.[language] ?? lessonTitles[language][lessonId] ?? fallback;
}

export function getCourseLessonDescription(lessonId: string, language: LessonLanguage) {
  return lessonDescriptions[language][lessonId] ?? courseLessonUi[language].preparation;
}

export function getCourseLessonByMaterialKey(materialKey: string) {
  return courseLessons.find((lesson) => lesson.materialKey === materialKey);
}

export function getCourseLessonsByModule(moduleId: CourseLesson["moduleId"]) {
  return courseLessons.filter((lesson) => lesson.moduleId === moduleId);
}
