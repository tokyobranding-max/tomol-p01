const steps = [
  {
    title: "違和感と偏愛",
    focus: "今、許せないことや、時間を忘れて没頭してしまうこと",
    memoKey: "discomfort",
    question: "その違和感や偏愛を、最近いちばん強く感じた場面を一つだけ思い出すとしたら、どんな場面だろう？",
    examples: [
      "学校で声の大きい人ばかりが評価され、静かな人の考えが埋もれることに違和感がある",
      "地方に住んでいるだけで、挑戦の機会が少ないことが悔しい",
      "家族の介護をきっかけに、医療や福祉の情報が届きにくいことに怒りを感じた",
      "ものづくりに没頭していると、何時間でも集中できる",
      "誰かの挑戦を応援する場づくりに強く惹かれる"
    ]
  },
  {
    title: "記憶の深掘り",
    focus: "その感情の根っこにある、幼少期から思春期の具体的な出来事",
    memoKey: "experience",
    question: "その感情に似たものを、幼少期から思春期のどこかで初めて感じた場面はあるだろうか？",
    examples: [
      "小学生の頃、家庭環境の違いで友人が進路を諦める姿を見た",
      "部活動で努力している人が、目立たないという理由で評価されなかった",
      "祖父母の住む地域で、若者が減り、店や学校がなくなっていく寂しさを感じた",
      "海外経験を通じて、日本の学生が自分の意見を言いにくいことに気づいた",
      "病気や障害を持つ家族が、制度のはざまで困っている姿を見た"
    ]
  },
  {
    title: "意味づけ",
    focus: "その体験が、今の自分の価値観に与えている影響",
    memoKey: "values",
    question: "その体験から、今の君はどんな人を放っておけなくなったと思う？",
    examples: [
      "挑戦したい人が、環境のせいで諦める社会にしたくない",
      "声にならない声を拾いたい",
      "地方にいても世界に挑戦できる仕組みを作りたい",
      "家族だけで抱え込まない支援が必要だと感じる",
      "評価されにくい努力に光を当てたい"
    ]
  },
  {
    title: "情熱の火種",
    focus: "誰のどんな課題、地域のどんな課題を解決したいか",
    memoKey: "target",
    question: "その人の一日を少しだけ変えるとしたら、最初にどんな出会いや機会を届けたい？",
    examples: [
      "地方の高校生が、都市部と同じように起業家や専門家と出会える機会をつくる",
      "家族介護を抱える若者が、孤立せず相談できるオンラインコミュニティをつくる",
      "静かな学生の意見が埋もれない、対話型の学習支援ツールをつくる",
      "地域の空き家を、若者の挑戦拠点として再生する",
      "不登校経験者が自分のペースで社会と接続できるプロジェクトをつくる"
    ]
  },
  {
    title: "ストーリー化",
    focus: "他人にもWHYが伝わるストーリー",
    memoKey: "impact",
    question: "このストーリーの中で、君の言葉として一番しっくりくる一文はどこだろう？",
    examples: [
      "忘れられない原体験",
      "その時に感じた感情",
      "そこから生まれた価値観",
      "今、放っておけない人や課題",
      "起業やプロジェクトを通じて実現したい未来"
    ]
  }
];

const initialMessage =
  "TOMOLプロジェクトへようこそ。ここでは、ビジネスプランを練る前に、まず君の「内なる火種」を見つけることから始める。\n君が今まで生きてきた中で、どうしても忘れられない光景、あるいは胸が締め付けられるような悔しさ、言葉にできない喜びを感じた瞬間を一つ教えてくれないか？ 些細なことでも構わない。そこから、君だけの「原体験」を探しにいこう。";

const state = loadState() || {
  currentStep: 0,
  answers: {},
  messages: [{ role: "ai", text: initialMessage }]
};

const els = {
  chatLog: document.querySelector("#chatLog"),
  chatForm: document.querySelector("#chatForm"),
  userInput: document.querySelector("#userInput"),
  stepLabel: document.querySelector("#stepLabel"),
  stepTitle: document.querySelector("#stepTitle"),
  progressBar: document.querySelector("#progressBar"),
  remainingText: document.querySelector("#remainingText"),
  questionTitle: document.querySelector("#questionTitle"),
  storyOutput: document.querySelector("#storyOutput"),
  stepChips: document.querySelector("#stepChips"),
  examplesButton: document.querySelector("#examplesButton"),
  examplesDialog: document.querySelector("#examplesDialog"),
  examplesTitle: document.querySelector("#examplesTitle"),
  examplesList: document.querySelector("#examplesList"),
  closeExamplesButton: document.querySelector("#closeExamplesButton"),
  exportButton: document.querySelector("#exportButton"),
  exportDialog: document.querySelector("#exportDialog"),
  exportText: document.querySelector("#exportText"),
  closeExportButton: document.querySelector("#closeExportButton"),
  copyExportButton: document.querySelector("#copyExportButton"),
  copyStoryButton: document.querySelector("#copyStoryButton"),
  resetButton: document.querySelector("#resetButton"),
  memoDiscomfort: document.querySelector("#memoDiscomfort"),
  memoExperience: document.querySelector("#memoExperience"),
  memoValues: document.querySelector("#memoValues"),
  memoTarget: document.querySelector("#memoTarget"),
  memoImpact: document.querySelector("#memoImpact")
};

function saveState() {
  localStorage.setItem("tomol-prototype-state", JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem("tomol-prototype-state");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function render() {
  const step = steps[state.currentStep];
  els.stepLabel.textContent = `ステップ${state.currentStep + 1}/5`;
  els.stepTitle.textContent = step.title;
  els.questionTitle.textContent = step.focus;
  els.remainingText.textContent =
    state.currentStep === 4 ? "自由壁打ちへ進めます" : `あと${4 - state.currentStep}ステップ`;
  els.progressBar.style.width = `${((state.currentStep + 1) / steps.length) * 100}%`;

  els.chatLog.innerHTML = "";
  state.messages.forEach((message) => {
    const bubble = document.createElement("div");
    bubble.className = `message ${message.role}`;
    bubble.textContent = message.text;
    els.chatLog.appendChild(bubble);
  });
  els.chatLog.scrollTop = els.chatLog.scrollHeight;

  renderMemo();
  renderStory();
  renderChips();
  saveState();
}

function renderMemo() {
  const fallback = "まだ見つかっていません";
  els.memoDiscomfort.textContent = state.answers.discomfort || fallback;
  els.memoExperience.textContent = state.answers.experience || fallback;
  els.memoValues.textContent = state.answers.values || fallback;
  els.memoTarget.textContent = state.answers.target || fallback;
  els.memoImpact.textContent = state.answers.impact || fallback;
}

function renderStory() {
  const story = buildStory();
  els.storyOutput.textContent = story || "ステップが進むと、ここに君のWHYが立ち上がってきます。";
}

function renderChips() {
  els.stepChips.innerHTML = "";
  steps.forEach((step, index) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip${index === state.currentStep ? " active" : ""}`;
    chip.innerHTML = `<span>${index + 1}. ${step.title}</span><span>${state.answers[step.memoKey] ? "完了" : "未完"}</span>`;
    chip.addEventListener("click", () => {
      state.currentStep = index;
      render();
    });
    els.stepChips.appendChild(chip);
  });
}

function respondToAnswer(answer) {
  const step = steps[state.currentStep];
  state.answers[step.memoKey] = answer;

  if (state.currentStep === 4) {
    return (
      "その言葉、いいね。ここからは自由壁打ちとして、原体験と起業アイデアを何度でもつなぎ直していける。\n" +
      "今のWHYをさらに磨くなら、次は「誰に最初に届けたいか」を一緒に絞っていこう。"
    );
  }

  const nextStep = steps[state.currentStep + 1];
  const reflection = buildReflection(step, answer);
  state.currentStep += 1;

  if (state.currentStep === 4) {
    state.answers.impact = inferImpact();
    return `${reflection}\n\nここまでの話を、WHYが伝わるストーリーとして一度つないでみるね。\n\n${buildStory()}\n\nステップ5/5「${nextStep.title}」\n${nextStep.question}`;
  }

  return `${reflection}\n\nステップ${state.currentStep + 1}/5「${nextStep.title}」\n${nextStep.question}`;
}

function buildReflection(step, answer) {
  const clean = answer.trim();
  const fragments = {
    discomfort: `今の話、大事な手がかりが含まれていそうだ。「${shorten(clean)}」に、君の心が強く反応しているんだね。`,
    experience: `その場面は、ただの記憶ではなく、今の君につながる原体験候補かもしれない。「${shorten(clean)}」という具体性があるのが大事だと思う。`,
    values: `「${shorten(clean)}」という言葉の中に、君が大切にしたい価値観が見えてきている。急がず、この核を育てていこう。`,
    target: `見えてきたね。「${shorten(clean)}」は、個人的な記憶から社会実装へ向かう火種になりそうだ。`
  };
  return fragments[step.memoKey] || "その言葉は、君だけの貴重なデータだ。";
}

function shorten(text) {
  return text.length > 54 ? `${text.slice(0, 54)}...` : text;
}

function inferImpact() {
  const target = state.answers.target || "";
  if (!target) return "";
  return `${target}を起点に、身近な課題を社会や地域の仕組みとして変えていくこと`;
}

function buildStory() {
  const discomfort = state.answers.discomfort;
  const experience = state.answers.experience;
  const values = state.answers.values;
  const target = state.answers.target;
  const impact = state.answers.impact || inferImpact();

  if (!discomfort && !experience && !values && !target) return "";

  return [
    "30秒版",
    `私は、${experience || discomfort || "ある忘れられない経験"}を通じて、${values || "自分の中にある大切な価値観"}に気づきました。`,
    `${discomfort ? `その背景には、「${discomfort}」という強い違和感や偏愛があります。` : ""}`,
    `${target ? `だから今、私は${target}に向き合いたいです。` : ""}`,
    `${impact ? `この原体験を、${impact}につなげていきたいです。` : ""}`,
    "",
    "1分版",
    `私の原点には、${experience || "まだ言葉になりきっていないけれど、忘れられない体験"}があります。`,
    `その時に生まれた感情は、今の${values || "価値観"}につながっているように感じています。`,
    `私はこの体験を、自分だけの記憶で終わらせず、${target || "誰かの課題を解く挑戦"}へ変えていきたいです。`,
    `TOMOLで見つけたいのは、事業アイデアの正解ではなく、私が人生を懸けて向き合いたいWHYです。`
  ]
    .filter(Boolean)
    .join("\n");
}

function buildExportText() {
  return [
    "# TOMOL 原体験メモ",
    "",
    `## 現在ステップ`,
    `ステップ${state.currentStep + 1}/5: ${steps[state.currentStep].title}`,
    "",
    "## 違和感・偏愛",
    state.answers.discomfort || "未入力",
    "",
    "## 原体験候補",
    state.answers.experience || "未入力",
    "",
    "## 価値観",
    state.answers.values || "未入力",
    "",
    "## 届けたい相手・課題",
    state.answers.target || "未入力",
    "",
    "## 社会実装テーマ",
    state.answers.impact || inferImpact() || "未入力",
    "",
    "## WHYストーリー",
    buildStory() || "未生成"
  ].join("\n");
}

els.chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = els.userInput.value.trim();
  if (!answer) return;

  state.messages.push({ role: "user", text: answer });
  els.userInput.value = "";
  render();

  window.setTimeout(() => {
    state.messages.push({ role: "ai", text: respondToAnswer(answer) });
    render();
  }, 300);
});

els.examplesButton.addEventListener("click", () => {
  const step = steps[state.currentStep];
  els.examplesTitle.textContent = `${step.title}の事例`;
  els.examplesList.innerHTML = "";
  const lead = document.createElement("div");
  lead.className = "example-item";
  lead.textContent = "この中に近いものがあれば選んでもいいし、全然違っても大丈夫。";
  els.examplesList.appendChild(lead);

  step.examples.forEach((example) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "example-item";
    item.textContent = example;
    item.addEventListener("click", () => {
      els.userInput.value = example;
      els.examplesDialog.close();
      els.userInput.focus();
    });
    els.examplesList.appendChild(item);
  });
  els.examplesDialog.showModal();
});

els.closeExamplesButton.addEventListener("click", () => els.examplesDialog.close());

els.exportButton.addEventListener("click", () => {
  els.exportText.value = buildExportText();
  els.exportDialog.showModal();
});

els.closeExportButton.addEventListener("click", () => els.exportDialog.close());
els.copyExportButton.addEventListener("click", () => navigator.clipboard.writeText(els.exportText.value));
els.copyStoryButton.addEventListener("click", () => navigator.clipboard.writeText(buildStory()));

els.resetButton.addEventListener("click", () => {
  if (!confirm("対話をリセットしますか？")) return;
  localStorage.removeItem("tomol-prototype-state");
  state.currentStep = 0;
  state.answers = {};
  state.messages = [{ role: "ai", text: initialMessage }];
  render();
});

render();
