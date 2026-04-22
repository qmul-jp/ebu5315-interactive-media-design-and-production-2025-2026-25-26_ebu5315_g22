(function () {
  const MODEL_CACHE = {
    promise: null,
    classifier: null,
    error: null
  };

  const TOPIC_LIBRARY = [
    {
      id: "tangent-radius",
      keywords: ["tangent radius", "radius tangent", "切线 半径", "切线和半径", "切线垂直半径", "90 degree tangent", "90° tangent", "perpendicular tangent"],
      en: "A tangent is always perpendicular to the radius at the point of contact, so the angle there is 90 degrees.",
      zh: "切线在切点一定与半径垂直，所以那个角一定是 90 度。"
    },
    {
      id: "two-radii",
      keywords: ["two radii", "isosceles", "两条半径", "等腰三角形", "radii triangle"],
      en: "Two radii of the same circle are equal, so they form an isosceles triangle and the base angles are equal.",
      zh: "同一个圆的两条半径长度相等，所以构成等腰三角形，底角也相等。"
    },
    {
      id: "perpendicular-bisector",
      keywords: ["perpendicular bisector", "chord bisector", "弦的垂直平分线", "垂直平分线", "chord centre", "chord center"],
      en: "The perpendicular bisector of a chord always passes through the centre of the circle.",
      zh: "弦的垂直平分线一定经过圆心。"
    },
    {
      id: "centre-angle",
      keywords: ["angle at centre", "angle at center", "centre twice", "中心角", "圆心角", "twice circumference"],
      en: "The angle at the centre is twice the angle at the circumference standing on the same arc.",
      zh: "同弧所对的圆心角等于圆周角的两倍。"
    },
    {
      id: "semicircle",
      keywords: ["semicircle", "diameter 90", "半圆", "直径所对的圆周角", "angle in a semicircle"],
      en: "Any angle subtended by a diameter at the circumference is 90 degrees.",
      zh: "直径所对的圆周角恒为 90 度。"
    },
    {
      id: "same-segment",
      keywords: ["same segment", "same arc", "同弧", "同弓形", "angles in the same segment"],
      en: "Angles in the same segment are equal because they stand on the same chord or arc.",
      zh: "同弧或同弓形所对的圆周角相等。"
    },
    {
      id: "cyclic-quadrilateral",
      keywords: ["cyclic quadrilateral", "opposite angles 180", "圆内接四边形", "对角和180"],
      en: "Opposite angles in a cyclic quadrilateral add up to 180 degrees.",
      zh: "圆内接四边形的对角和等于 180 度。"
    },
    {
      id: "equal-tangents",
      keywords: ["equal tangents", "same point tangent", "同一点引切线", "切线长相等"],
      en: "Tangents drawn from the same external point to a circle are equal in length.",
      zh: "从圆外同一点引出的两条切线长度相等。"
    },
    {
      id: "alternate-segment",
      keywords: ["alternate segment", "弦切角", "切线和弦", "alternate segment theorem"],
      en: "The angle between a tangent and a chord equals the angle in the alternate segment.",
      zh: "切线与弦的夹角等于交错弓形内的圆周角。"
    },
    {
      id: "circle-formulas",
      keywords: ["area", "circumference", "sector", "segment area", "扇形", "弓形", "周长", "面积", "arc length"],
      en: "Use A = pi r squared, C = 2 pi r, sector area = x over 360 times the full circle area, and arc length = x over 360 times the full circumference.",
      zh: "常用公式有 A = πr²，C = 2πr；扇形面积等于 x/360 乘整个圆面积，弧长等于 x/360 乘整个圆周长。"
    }
  ];

  const INTENT_TRAINING_DATA = [
    { text: "hello", label: "greeting" },
    { text: "hi there", label: "greeting" },
    { text: "good morning", label: "greeting" },
    { text: "你好", label: "greeting" },
    { text: "嗨", label: "greeting" },
    { text: "晚上好", label: "greeting" },
    { text: "explain the tangent theorem", label: "explain" },
    { text: "what does angle at the centre mean", label: "explain" },
    { text: "tell me the rule for same segment", label: "explain" },
    { text: "解释一下切线和半径", label: "explain" },
    { text: "圆心角是什么意思", label: "explain" },
    { text: "帮我讲一下同弧所对角", label: "explain" },
    { text: "show me the proof", label: "proof" },
    { text: "how do i prove it", label: "proof" },
    { text: "step by step proof please", label: "proof" },
    { text: "给我证明过程", label: "proof" },
    { text: "怎么证明这个定理", label: "proof" },
    { text: "一步一步证明", label: "proof" },
    { text: "give me a quiz question", label: "quiz" },
    { text: "test me on circle theorems", label: "quiz" },
    { text: "practice question", label: "quiz" },
    { text: "给我一道题", label: "quiz" },
    { text: "我想做练习", label: "quiz" },
    { text: "考考我", label: "quiz" },
    { text: "help with my homework", label: "homework" },
    { text: "i am stuck on this question", label: "homework" },
    { text: "check my answer", label: "homework" },
    { text: "帮我做作业", label: "homework" },
    { text: "我卡住了", label: "homework" },
    { text: "帮我检查答案", label: "homework" },
    { text: "what should i study first", label: "recommend" },
    { text: "recommend a topic", label: "recommend" },
    { text: "i don't know where to start", label: "recommend" },
    { text: "我应该先学什么", label: "recommend" },
    { text: "推荐我先看哪部分", label: "recommend" },
    { text: "不知道从哪里开始", label: "recommend" }
  ];

  function containsChinese(text) {
    return /[\u3400-\u9fff]/.test(text);
  }

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function countKeywordHits(text, keyword) {
    const pattern = new RegExp(escapeRegExp(keyword.toLowerCase()), "g");
    const matches = text.match(pattern);
    return matches ? matches.length : 0;
  }

  function detectTopic(text) {
    const normalized = normalizeText(text);
    let bestTopic = null;
    let bestScore = 0;

    TOPIC_LIBRARY.forEach((topic) => {
      const score = topic.keywords.reduce((sum, keyword) => sum + countKeywordHits(normalized, normalizeText(keyword)), 0);
      if (score > bestScore) {
        bestScore = score;
        bestTopic = topic;
      }
    });

    return bestScore > 0 ? bestTopic : null;
  }

  function detectTone(text) {
    const normalized = normalizeText(text);
    const frustratedTerms = ["stuck", "hard", "confused", "don't understand", "help me", "不会", "好难", "看不懂", "卡住", "救命"];
    return frustratedTerms.some((term) => normalized.includes(normalizeText(term))) ? "frustrated" : "neutral";
  }

  function guessIntent(text) {
    const normalized = normalizeText(text);
    if (!normalized) return "greeting";
    if (/(hello|hi|hey|你好|嗨|早上好|下午好|晚上好)/.test(normalized)) return "greeting";
    if (/(proof|prove|证明)/.test(normalized)) return "proof";
    if (/(quiz|test me|practice question|练习|题|考考我)/.test(normalized)) return "quiz";
    if (/(homework|check my answer|作业|检查答案|卡住)/.test(normalized)) return "homework";
    if (/(recommend|where to start|study first|先学|推荐|哪里开始)/.test(normalized)) return "recommend";
    return "explain";
  }

  function loadScript(src) {
    const existing = document.querySelector(`script[data-circle-chat-src="${src}"]`);
    if (existing) {
      return existing.dataset.loaded === "true"
        ? Promise.resolve()
        : new Promise((resolve, reject) => {
            existing.addEventListener("load", resolve, { once: true });
            existing.addEventListener("error", reject, { once: true });
          });
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.dataset.circleChatSrc = src;
      script.addEventListener("load", () => {
        script.dataset.loaded = "true";
        resolve();
      }, { once: true });
      script.addEventListener("error", reject, { once: true });
      document.head.appendChild(script);
    });
  }

  async function ensureClassifier(ml5Src) {
    if (MODEL_CACHE.classifier || MODEL_CACHE.error) {
      return MODEL_CACHE.classifier;
    }

    if (!MODEL_CACHE.promise) {
      MODEL_CACHE.promise = (async () => {
        try {
          if (!window.ml5) {
            await loadScript(ml5Src);
          }

          if (!window.ml5 || typeof window.ml5.neuralNetwork !== "function") {
            throw new Error("ml5 neural network API is unavailable.");
          }

          const classifier = window.ml5.neuralNetwork({
            task: "classification",
            debug: false,
            inputs: ["text"],
            outputs: ["label"]
          });

          INTENT_TRAINING_DATA.forEach((sample) => {
            classifier.addData({ text: sample.text }, { label: sample.label });
          });

          classifier.normalizeData();

          await new Promise((resolve, reject) => {
            let settled = false;
            const finish = () => {
              if (!settled) {
                settled = true;
                resolve();
              }
            };

            try {
              classifier.train({ epochs: 28, batchSize: 8 }, null, finish);
              setTimeout(finish, 3000);
            } catch (error) {
              reject(error);
            }
          });

          MODEL_CACHE.classifier = classifier;
          return classifier;
        } catch (error) {
          MODEL_CACHE.error = error;
          console.warn("Circle chat fell back to keyword rules because ml5 could not initialize.", error);
          return null;
        }
      })();
    }

    return MODEL_CACHE.promise;
  }

  async function classifyIntent(text, ml5Src) {
    const fallbackIntent = guessIntent(text);
    const classifier = await ensureClassifier(ml5Src);
    if (!classifier) {
      return { label: fallbackIntent, confidence: 0.4, source: "rules" };
    }

    try {
      const results = await new Promise((resolve, reject) => {
        classifier.classify({ text }, function () {
          const args = Array.from(arguments);
          if (args.length === 2 && args[0] instanceof Error) {
            reject(args[0]);
            return;
          }

          if (args.length === 2 && Array.isArray(args[1])) {
            resolve(args[1]);
            return;
          }

          if (args.length === 2 && Array.isArray(args[0])) {
            resolve(args[0]);
            return;
          }

          if (Array.isArray(args[0])) {
            resolve(args[0]);
            return;
          }

          reject(new Error("Unexpected ml5 classify response."));
        });
      });

      const top = Array.isArray(results) && results[0] ? results[0] : null;
      if (!top) {
        return { label: fallbackIntent, confidence: 0.45, source: "rules" };
      }

      return {
        label: top.label || fallbackIntent,
        confidence: Number(top.confidence || 0),
        source: "ml5"
      };
    } catch (error) {
      console.warn("Circle chat classification failed, using rule-based intent instead.", error);
      return { label: fallbackIntent, confidence: 0.45, source: "rules" };
    }
  }

  function buildReply(text, intentResult, topic, tone) {
    const useChinese = containsChinese(text);
    const intent = intentResult.label;

    if (intent === "greeting") {
      return useChinese
        ? "你好！我可以帮你解释圆定理、给你出练习题，或者一步一步拆解一道题。你也可以直接问某个定理，比如“解释一下圆心角是圆周角两倍”。"
        : "Hi! I can explain circle theorems, give you a quick quiz, or break a problem into steps. Try asking about a rule like “Explain why the angle at the centre is twice the angle at the circumference.”";
    }

    if (intent === "recommend") {
      return useChinese
        ? "如果你刚开始学，我建议按这个顺序来：1. 切线和半径垂直 2. 两条半径构成等腰三角形 3. 半圆所对圆周角是 90° 4. 圆心角是圆周角两倍。这样最容易从基础走到综合题。"
        : "If you are just starting, a good order is: 1. tangent and radius are perpendicular, 2. two radii make an isosceles triangle, 3. angle in a semicircle is 90 degrees, 4. angle at the centre is twice the angle at the circumference. That path usually makes later mixed questions easier.";
    }

    if (intent === "quiz") {
      if (topic) {
        return useChinese
          ? `来一道和“${topic.zh}”相关的小题：如果一条切线与半径在切点相交，那个角是多少？先自己想想，再把答案发给我，我帮你检查。`
          : `Here is a quick question on that topic: if a tangent meets a radius at the point of contact, what is the angle between them? Send me your answer and I can check it.`;
      }

      return useChinese
        ? "来一道基础题：如果一个三角形的三个顶点都在圆上，其中一边是直径，那么与直径相对的那个角是多少？你先回答，我再告诉你为什么。"
        : "Try this starter question: if a triangle is drawn in a circle and one side is the diameter, what is the angle opposite the diameter? Reply with your answer and I will check it.";
    }

    if (intent === "proof") {
      if (topic) {
        const base = topic.id === "centre-angle"
          ? (useChinese
              ? "证明思路可以这样写：先连接圆心到弧的两个端点和圆周上的顶点，得到两个等腰三角形；再利用三角形内角和，把圆心角表示成两个底角之和，最后推出它等于圆周角的两倍。"
              : "A clean proof is: join the centre to the two arc endpoints and to the point on the circumference, form two isosceles triangles, use the angle sum in triangles, and then show the centre angle equals twice the circumference angle.")
          : (useChinese
              ? `这条定理的证明可以先从图形关系入手，再写出“已知 - 连接辅助线 - 角度关系 - 结论”四步。核心结论是：${topic.zh}`
              : `For this theorem, a good proof structure is: given facts, add the helpful construction, state the angle or side relationships, then conclude. The key fact is: ${topic.en}`);

        return tone === "frustrated"
          ? `${base} ${useChinese ? "如果你愿意，我下一条可以把它拆成更短的 3 步版本。" : "If you want, I can turn that into an even shorter 3-step version next."}`
          : base;
      }

      return useChinese
        ? "你可以先告诉我是哪一条定理，我就按“辅助线怎么画、用了什么已知、每一步怎么写”给你整理证明。"
        : "Tell me which theorem you want to prove and I can turn it into a clear structure with the construction, the known facts, and the exact proof steps.";
    }

    if (intent === "homework") {
      if (topic) {
        return useChinese
          ? `如果你这道题卡在这条定理上，先记住核心：${topic.zh}。你可以把题目条件或你的答案发给我，我会先提示思路，不会直接把整题做完。`
          : `If your homework question is using this theorem, remember the key idea: ${topic.en}. Send me the conditions or your current answer and I can guide you with hints instead of jumping straight to the full solution.`;
      }

      return useChinese
        ? "把题目条件、图里已知的角度，或者你已经做到哪一步发给我，我可以帮你判断下一步该用哪条圆定理。"
        : "Send me the given information, the angles marked on the diagram, or the step where you got stuck, and I can suggest which circle theorem to use next.";
    }

    if (topic) {
      return useChinese
        ? `${topic.zh} ${tone === "frustrated" ? "先抓住这一个核心结论就够了，别急着一次记全部。" : "如果你愿意，我还可以顺手给你一个对应的小题。"}`
        : `${topic.en} ${tone === "frustrated" ? "Focus on that one fact first, and do not worry about memorizing everything at once." : "If you want, I can also turn it into a quick practice question."}`;
    }

    return useChinese
      ? "我可以帮你解释圆定理、出练习题、检查答案，或者推荐先学哪部分。你可以试着输入“解释一下半圆所对圆周角”或者“给我一道圆定理练习题”。"
      : "I can explain a circle theorem, give you a practice question, check your answer, or recommend what to study first. Try something like “Explain the angle in a semicircle” or “Give me a circle theorem practice question.”";
  }

  function createAssistant(options) {
    const config = Object.assign(
      {
        ml5Src: "../vendor/ml5.min.js"
      },
      options || {}
    );

    return {
      warmupStarted: false,
      startWarmup() {
        if (this.warmupStarted) return;
        this.warmupStarted = true;
        ensureClassifier(config.ml5Src);
      },
      getWelcomeMessages() {
        return [
          `Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"}! I am a local circle theorem study assistant powered by on-device logic and ml5.js.`,
          "Try asking me to explain a theorem, generate a practice question, suggest what to study first, or help you step through homework."
        ];
      },
      async respond(text) {
        this.startWarmup();
        const [intentResult] = await Promise.all([
          classifyIntent(text, config.ml5Src)
        ]);

        const topic = detectTopic(text);
        const tone = detectTone(text);

        return {
          reply: buildReply(text, intentResult, topic, tone),
          intent: intentResult,
          topic
        };
      }
    };
  }

  window.CircleChatIntelligence = {
    createAssistant
  };
})();
