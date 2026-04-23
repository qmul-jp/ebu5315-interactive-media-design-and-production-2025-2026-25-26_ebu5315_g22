const topicImageMap = {
  tangent_radius_perpendicular: "images/topics/tangent_radius_perpendicular.png",
  two_radii_isosceles: "images/topics/two_radii_isosceles.png",
  perpendicular_bisector_chord: "images/topics/perpendicular_bisector_chord.png",
  central_angle_twice: "images/topics/central_angle_twice.png",
  angle_in_semicircle: "images/topics/angle_in_semicircle.png",
  same_segment_equal: "images/topics/same_segment_equal.png",
  cyclic_quadrilateral: "images/topics/cyclic_quadrilateral.png",
  equal_tangents: "images/topics/equal_tangents.png",
  alternate_segment: "images/topics/alternate_segment.png",
  circle_area_circumference: "images/topics/circle_area_circumference.png",
  sector_arc_segment: "images/topics/sector_arc_segment.png"
};
  
const topicMeta = [
  {
    key: "tangent_radius_perpendicular",
    title: { en: "Tangent and Radius are Perpendicular", zh: "切线与半径垂直定理" },
    subtitle: {
      en: "A tangent meets the radius at the point of tangency at 90 degrees.",
      zh: "切线在切点处与半径垂直，夹角为 90°。"
    }
  },
  {
    key: "two_radii_isosceles",
    title: { en: "Two Radii Form an Isosceles Triangle", zh: "两半径构成等腰三角形定理" },
    subtitle: {
      en: "Two radii of the same circle are equal, forming an isosceles triangle.",
      zh: "同一圆的两条半径相等，因此可构成等腰三角形。"
    }
  },
  {
    key: "perpendicular_bisector_chord",
    title: { en: "Perpendicular Bisector of a Chord Passes Through the Centre", zh: "弦的垂直平分线过圆心定理" },
    subtitle: {
      en: "The perpendicular bisector of any chord passes through the centre.",
      zh: "任意弦的垂直平分线都经过圆心。"
    }
  },
  {
    key: "central_angle_twice",
    title: { en: "Angle at the Centre is Twice the Angle at the Circumference", zh: "圆心角是圆周角的两倍定理" },
    subtitle: {
      en: "The central angle subtending an arc is twice the angle at the circumference.",
      zh: "同弧所对的圆心角等于圆周角的两倍。"
    }
  },
  {
    key: "angle_in_semicircle",
    title: { en: "Angle in a Semicircle is 90°", zh: "半圆所对圆周角为 90 度定理" },
    subtitle: {
      en: "The angle subtended by a diameter at the circumference is a right angle.",
      zh: "直径所对的圆周角是直角。"
    }
  },
  {
    key: "same_segment_equal",
    title: { en: "Angles in the Same Segment are Equal", zh: "同弧所对圆周角相等定理" },
    subtitle: {
      en: "Angles standing on the same chord or arc in the same segment are equal.",
      zh: "同弧或同弦所对的圆周角相等。"
    }
  },
  {
    key: "cyclic_quadrilateral",
    title: { en: "Opposite Angles in a Cyclic Quadrilateral Sum to 180°", zh: "圆内接四边形对角互补定理" },
    subtitle: {
      en: "Opposite angles of a cyclic quadrilateral are supplementary.",
      zh: "圆内接四边形的对角互补。"
    }
  },
  {
    key: "equal_tangents",
    title: { en: "Tangents from the Same Point are Equal", zh: "同一点引圆的两条切线长度相等定理" },
    subtitle: {
      en: "Tangents drawn from the same external point to a circle are equal in length.",
      zh: "从圆外同一点引出的两条切线长度相等。"
    }
  },
  {
    key: "alternate_segment",
    title: { en: "Alternate Segment Theorem", zh: "弦切角定理" },
    subtitle: {
      en: "The angle between a tangent and a chord equals the angle in the opposite segment.",
      zh: "切线与弦所成的角等于对弧所对的圆周角。"
    }
  },
  {
    key: "circle_area_circumference",
    title: { en: "Area and Circumference of Circles", zh: "圆面积与圆周长公式" },
    subtitle: {
      en: "Apply formulas for area and circumference using radius or diameter.",
      zh: "利用半径或直径求圆的面积与周长。"
    }
  },
  {
    key: "sector_arc_segment",
    title: { en: "Sectors, Arcs and Segments", zh: "扇形面积、弧长与弓形面积公式" },
    subtitle: {
      en: "Use formulas for sector area, arc length and segment area.",
      zh: "使用扇形面积、弧长与弓形面积公式。"
    }
  }
];

const uiText = {
  en: {
    langBtn: "中文",
    startQuiz: "Start Quiz",
    reviewErrors: "Review Errors",
    homeTitle: "Master Circle Geometry",
    homeSubtitle: "Practice makes progress. Dive into the Circle Arena to sharpen your knowledge in a fun, pressure-free environment and track your unique learning journey.",
    playTitleAudio: "Play title audio",
    chooseTopic: "Quiz Menu",
    topicSubtitle: "Select a topic, then choose a difficulty.",
    backHome: "Back to Quiz",
    backToTopics: "Back to Quiz Menu",
    basic: "Basic",
    advanced: "Advanced",
    challenge: "Challenge",
    score: "Score",
    topic: "Topic",
    level: "Level",
    question: "Question",
    of: "of",
    hint: "Hint",
    hintTitle: "Hint",
    close: "Close",
    submit: "SUBMIT",
    helpText: "Do you need some help?",
    correctPrefix: "Correct! ",
    incorrectPrefix: "Incorrect. The correct answer is ",
    errorCollection: "Error Collection",
    tryAgain: "Try Again",
    nextQuestion: "Next Question",
    quizComplete: "Quiz Complete!",
    correct: "Correct",
    finalBadge: "Circle Master",
    returnHome: "Return to Quiz",
    clearAll: "Clear All",
    mastered: "Mastered",
    remove: "Remove",
    showExplanation: "Show Explanation",
    yourAnswer: "Your Answer",
    correctAnswer: "Correct Answer",
    emptyErrors: "The error collection is currently empty.",
    emptyErrorsSubtitle: "Great job. There are no questions waiting for retry.",
    emptyRetryHome: "Home",
    emptyRetryQuizMenu: "Basic Quiz Menu",
    retryQuestion: "Retry Question",
    retryPractice: "Practice from Error Collection",
    retryMode: "Retry Mode",
    retryHelp: "Retry this question carefully.",
    submitRetry: "Submit Retry",
    backToErrors: "Back to Errors",
    backToErrorCollection: "Back to Error Collection",
    backToQuiz: "Back to Quiz",
    explanation: "Explanation",
    pleaseSelect: "Please select an answer first.",
    greatRetry: "Great! You got it right this time.",
    retryMarked: "This question has been marked as mastered in Error Collection.",
    stillIncorrect: "Still incorrect.",
    retryCorrectAnswer: "Correct answer: ",
    retryReview: " You can review it again in Error Collection.",
    topicLabel: "Topic",
    settings: "Settings",
    language: "Language",
    fontSize: "Font Size",
    eyeComfort: "Eye Comfort",
    visualAssist: "Visual Assist",
    quiz: "Quiz",
    topics: "Quiz Menu",
    darkMode: "Dark Mode",
    blankAnswer: "Your Answer",
    blankPlaceholder: "Type your answer here",
    pleaseTypeAnswer: "Please type your answer first.",
    cancel: "Cancel",
    confirmClearAllTitle: "Clear your Mistake Book?",
    confirmClearAllDesc: "Are you sure you want to clear your Mistake Book? This action cannot be undone.",
    confirmClearAllAction: "Clear All",
    confirmChatClearTitle: "Clear the AI chat?",
    confirmChatClearDesc: "This will remove the current chat messages and your input. This action cannot be undone.",
    confirmChatClearAction: "Clear Chat"
  },
  zh: {
    langBtn: "EN",
    startQuiz: "开始答题",
    reviewErrors: "回顾错题",
    homeTitle: "掌握圆几何",
    homeSubtitle: "练习带来进步。在轻松无压力的 Circle Arena 中巩固知识，并持续记录属于你的学习轨迹。",
    playTitleAudio: "播放标题语音",
    chooseTopic: "测验菜单",
    topicSubtitle: "先选择知识点，再选择难度。",
    backHome: "返回测验入口",
    backToTopics: "返回测验菜单",
    basic: "基础",
    advanced: "进阶",
    challenge: "挑战",
    score: "得分",
    topic: "知识点",
    level: "难度",
    question: "题目",
    of: "共",
    hint: "提示",
    hintTitle: "提示",
    close: "关闭",
    submit: "提交",
    helpText: "你需要帮忙吗？",
    correctPrefix: "回答正确！",
    incorrectPrefix: "回答错误。正确答案是 ",
    errorCollection: "错题集",
    tryAgain: "重试",
    nextQuestion: "下一题",
    quizComplete: "测验完成！",
    correct: "答对",
    finalBadge: "圆形达人",
    returnHome: "返回测验入口",
    clearAll: "清空全部",
    mastered: "已掌握",
    remove: "移除",
    showExplanation: "查看解析",
    yourAnswer: "你的答案",
    correctAnswer: "正确答案",
    emptyErrors: "错题集当前为空",
    emptyErrorsSubtitle: "太棒了，目前没有需要重做的题目。",
    emptyRetryHome: "首页",
    emptyRetryQuizMenu: "基础测验菜单",
    retryQuestion: "错题重做",
    retryPractice: "来自错题集的练习",
    retryMode: "重做模式",
    retryHelp: "请认真重做这道题。",
    submitRetry: "提交重做",
    backToErrors: "返回错题集",
    backToErrorCollection: "回到错题集",
    backToQuiz: "回到答题页",
    explanation: "解析",
    pleaseSelect: "请先选择一个答案。",
    greatRetry: "这次答对了！",
    retryMarked: "这道题已在错题集中标记为已掌握。",
    stillIncorrect: "仍然答错。",
    retryCorrectAnswer: "正确答案：",
    retryReview: "。你可以继续在错题集中复习。",
    topicLabel: "知识点",
    settings: "设置",
    language: "语言",
    fontSize: "字号",
    eyeComfort: "护眼模式",
    visualAssist: "视障辅助",
    quiz: "测验",
    topics: "测验菜单",
    darkMode: "黑夜",
    blankAnswer: "你的答案",
    blankPlaceholder: "请在这里输入答案",
    pleaseTypeAnswer: "请先输入答案。",
    cancel: "取消",
    confirmClearAllTitle: "要清空错题本吗？",
    confirmClearAllDesc: "你确定要清空错题本吗？此操作无法撤销。",
    confirmClearAllAction: "全部清空",
    confirmChatClearTitle: "要清空 AI 聊天吗？",
    confirmChatClearDesc: "这会删除当前聊天消息和输入内容，此操作无法撤销。",
    confirmChatClearAction: "清空聊天"
  }
};

const questionBank = {
  tangent_radius_perpendicular: {
    Basic: [
      {
        id: "trp_b_1",
        caption: {
          en: "Figure: PT is tangent to the circle at T, and OT is a radius.",
          zh: "图示：PT 在 T 点与圆相切，OT 是半径。"
        },
        question: {
          en: "If PT is tangent to the circle at T and OT is a radius, what is ∠OTP?",
          zh: "若 PT 在 T 点与圆相切，OT 为半径，则 ∠OTP 等于多少？"
        },
        options: { en: ["45°", "60°", "90°", "180°"], zh: ["45°", "60°", "90°", "180°"] },
        correctAnswer: { en: "90°", zh: "90°" },
        explanation: {
          en: "A tangent is perpendicular to the radius at the point of tangency.",
          zh: "切线在切点处与半径垂直。"
        }
      }
    ],
    Advanced: [
      {
        id: "trp_a_1",
        caption: {
          en: "Figure: OP is a radius and line l touches the circle only at P.",
          zh: "图示：OP 是半径，直线 l 仅在 P 点与圆接触。"
        },
        question: {
          en: "Which statement must be true?",
          zh: "下列哪一项一定成立？"
        },
        options: {
          en: ["l ∥ OP", "l ⟂ OP", "l = OP", "l bisects OP"],
          zh: ["l ∥ OP", "l ⟂ OP", "l = OP", "l 平分 OP"]
        },
        correctAnswer: { en: "l ⟂ OP", zh: "l ⟂ OP" },
        explanation: {
          en: "A tangent meets the radius at 90 degrees.",
          zh: "切线与半径相交成 90°。"
        }
      }
    ],
    Challenge: [
      {
        id: "trp_c_1",
        type: "blank",
        caption: {
          en: "Figure: Radius OA meets tangent AB at A.",
          zh: "图示：半径 OA 与切线 AB 在 A 点相交。"
        },
        question: {
          en: "If ∠OAB = x, find x.",
          zh: "若 ∠OAB = x，求 x。"
        },
        correctAnswer: { en: "90°", zh: "90°" },
        acceptedAnswers: {
          en: ["90°", "90"],
          zh: ["90°", "90"]
        },
        explanation: {
          en: "A tangent is perpendicular to the radius at the point of tangency.",
          zh: "切线在切点处与半径垂直。"
        }
      }
    ]
  },

  two_radii_isosceles: {
    Basic: [
      {
        id: "tri_b_1",
        caption: {
          en: "Figure: O is the centre, A and B lie on the circle.",
          zh: "图示：O 为圆心，A、B 在圆上。"
        },
        question: {
          en: "Why is triangle OAB isosceles?",
          zh: "为什么 △OAB 是等腰三角形？"
        },
        options: {
          en: ["AB is a diameter", "OA = OB", "∠A = ∠B = 90°", "AB is tangent"],
          zh: ["AB 是直径", "OA = OB", "∠A = ∠B = 90°", "AB 是切线"]
        },
        correctAnswer: { en: "OA = OB", zh: "OA = OB" },
        explanation: {
          en: "OA and OB are radii of the same circle, so they are equal.",
          zh: "OA 和 OB 都是同一圆的半径，因此相等。"
        }
      }
    ],
    Advanced: [
      {
        id: "tri_a_1",
        caption: {
          en: "Figure: OA and OB are radii. Triangle OAB is formed.",
          zh: "图示：OA、OB 是半径，形成三角形 OAB。"
        },
        question: {
          en: "If OA = OB, which pair of base angles are equal?",
          zh: "若 OA = OB，则哪一对底角相等？"
        },
        options: {
          en: ["∠OAB and ∠OBA", "∠AOB and ∠OAB", "∠AOB and ∠OBA", "None"],
          zh: ["∠OAB 和 ∠OBA", "∠AOB 和 ∠OAB", "∠AOB 和 ∠OBA", "都不对"]
        },
        correctAnswer: { en: "∠OAB and ∠OBA", zh: "∠OAB 和 ∠OBA" },
        explanation: {
          en: "Equal sides in an isosceles triangle subtend equal base angles.",
          zh: "等腰三角形中，等边所对的底角相等。"
        }
      }
    ],
    Challenge: [
      {
        id: "tri_c_1",
        type: "blank",
        caption: {
          en: "Figure: OA and OB are radii of the same circle.",
          zh: "图示：OA 和 OB 是同一圆的两条半径。"
        },
        question: {
          en: "If triangle OAB is formed, complete: OA ___ OB.",
          zh: "若构成三角形 OAB，填空：OA ___ OB。"
        },
        correctAnswer: { en: "=", zh: "=" },
        acceptedAnswers: {
          en: ["=", "equals"],
          zh: ["=", "等于"]
        },
        explanation: {
          en: "All radii of the same circle are equal.",
          zh: "同一圆的所有半径都相等。"
        }
      }
    ]
  },

  perpendicular_bisector_chord: {
    Basic: [
      {
        id: "pbc_b_1",
        caption: {
          en: "Figure: AB is a chord and M is the midpoint of AB.",
          zh: "图示：AB 是弦，M 是 AB 的中点。"
        },
        question: {
          en: "The perpendicular bisector of chord AB always passes through the:",
          zh: "弦 AB 的垂直平分线一定经过："
        },
        options: {
          en: ["circumference", "centre", "tangent point", "diameter endpoint"],
          zh: ["圆周", "圆心", "切点", "直径端点"]
        },
        correctAnswer: { en: "centre", zh: "圆心" },
        explanation: {
          en: "The perpendicular bisector of any chord passes through the centre of the circle.",
          zh: "任意弦的垂直平分线都经过圆心。"
        }
      }
    ],
    Advanced: [
      {
        id: "pbc_a_1",
        caption: {
          en: "Figure: O lies on the perpendicular bisector of chord AB.",
          zh: "图示：O 位于弦 AB 的垂直平分线上。"
        },
        question: {
          en: "If M is the midpoint of AB, what is OM relative to AB?",
          zh: "若 M 为 AB 中点，则 OM 与 AB 的关系是？"
        },
        options: {
          en: ["Parallel", "Perpendicular", "Equal", "Tangent"],
          zh: ["平行", "垂直", "相等", "相切"]
        },
        correctAnswer: { en: "Perpendicular", zh: "垂直" },
        explanation: {
          en: "The line from the centre to the midpoint of a chord is perpendicular to the chord.",
          zh: "圆心到弦中点的连线垂直于该弦。"
        }
      }
    ],
    Challenge: [
      {
        id: "pbc_c_1",
        type: "blank",
        caption: {
          en: "Figure: AB is a chord and its perpendicular bisector is drawn.",
          zh: "图示：AB 是一条弦，作出了它的垂直平分线。"
        },
        question: {
          en: "The perpendicular bisector of chord AB passes through the ___.",
          zh: "弦 AB 的垂直平分线经过圆的___。"
        },
        correctAnswer: { en: "centre", zh: "圆心" },
        acceptedAnswers: {
          en: ["centre", "center"],
          zh: ["圆心"]
        },
        explanation: {
          en: "The perpendicular bisector of any chord passes through the centre of the circle.",
          zh: "任意弦的垂直平分线都经过圆心。"
        }
      }
    ]
  },

  central_angle_twice: {
    Basic: [
      {
        id: "cat_b_1",
        caption: {
          en: "Figure: ∠AOB is the central angle and ∠ACB is the angle at the circumference on the same arc.",
          zh: "图示：∠AOB 为圆心角，∠ACB 为同弧圆周角。"
        },
        question: {
          en: "If ∠ACB = 35°, find ∠AOB.",
          zh: "若 ∠ACB = 35°，求 ∠AOB。"
        },
        options: { en: ["35°", "70°", "105°", "140°"], zh: ["35°", "70°", "105°", "140°"] },
        correctAnswer: { en: "70°", zh: "70°" },
        explanation: {
          en: "The angle at the centre is twice the angle at the circumference on the same arc.",
          zh: "同弧所对的圆心角等于圆周角的两倍。"
        }
      }
    ],
    Advanced: [
      {
        id: "cat_a_1",
        caption: {
          en: "Figure: The central angle standing on arc AB is 120°.",
          zh: "图示：弧 AB 所对的圆心角为 120°。"
        },
        question: {
          en: "Find the angle at the circumference on the same arc.",
          zh: "求同弧所对的圆周角。"
        },
        options: { en: ["30°", "60°", "90°", "120°"], zh: ["30°", "60°", "90°", "120°"] },
        correctAnswer: { en: "60°", zh: "60°" },
        explanation: {
          en: "The angle at the circumference is half the angle at the centre.",
          zh: "同弧圆周角等于圆心角的一半。"
        }
      }
    ],
    Challenge: [
      {
        id: "cat_c_1",
        type: "blank",
        caption: {
          en: "Figure: The angle at the centre and the angle at the circumference stand on the same arc.",
          zh: "图示：圆心角和圆周角所对的是同一条弧。"
        },
        question: {
          en: "If the angle at the circumference is 35°, the angle at the centre is ___.",
          zh: "若圆周角为 35°，则圆心角为___。"
        },
        correctAnswer: { en: "70°", zh: "70°" },
        acceptedAnswers: {
          en: ["70°", "70"],
          zh: ["70°", "70"]
        },
        explanation: {
          en: "The angle at the centre is twice the angle at the circumference.",
          zh: "同弧所对的圆心角等于圆周角的两倍。"
        }
      }
    ]
  },

  angle_in_semicircle: {
    Basic: [
      {
        id: "ais_b_1",
        caption: {
          en: "Figure: AB is a diameter and C is a point on the semicircle.",
          zh: "图示：AB 是直径，C 是半圆上的一点。"
        },
        question: {
          en: "What is ∠ACB?",
          zh: "∠ACB 等于多少？"
        },
        options: { en: ["45°", "60°", "90°", "180°"], zh: ["45°", "60°", "90°", "180°"] },
        correctAnswer: { en: "90°", zh: "90°" },
        explanation: {
          en: "The angle in a semicircle is always 90 degrees.",
          zh: "半圆所对的圆周角恒为 90°。"
        }
      }
    ],
    Advanced: [
      {
        id: "ais_a_1",
        caption: {
          en: "Figure: Triangle ACB is inscribed in a semicircle with AB as diameter.",
          zh: "图示：△ACB 内接于半圆，AB 为直径。"
        },
        question: {
          en: "Which type of triangle is ACB?",
          zh: "△ACB 是什么三角形？"
        },
        options: {
          en: ["Acute", "Obtuse", "Right-angled", "Equilateral"],
          zh: ["锐角三角形", "钝角三角形", "直角三角形", "等边三角形"]
        },
        correctAnswer: { en: "Right-angled", zh: "直角三角形" },
        explanation: {
          en: "A diameter subtends a right angle at the circumference.",
          zh: "直径所对的圆周角是直角。"
        }
      }
    ],
    Challenge: [
      {
        id: "ais_c_1",
        type: "blank",
        caption: {
          en: "Figure: AB is a diameter and C lies on the circle.",
          zh: "图示：AB 是直径，C 在圆上。"
        },
        question: {
          en: "Find ∠ACB.",
          zh: "求 ∠ACB。"
        },
        correctAnswer: { en: "90°", zh: "90°" },
        acceptedAnswers: {
          en: ["90°", "90"],
          zh: ["90°", "90"]
        },
        explanation: {
          en: "The angle in a semicircle is always 90 degrees.",
          zh: "半圆所对的圆周角恒为 90°。"
        }
      }
    ]
  },

  same_segment_equal: {
    Basic: [
      {
        id: "sse_b_1",
        caption: {
          en: "Figure: C and D lie on the same segment subtended by chord AB.",
          zh: "图示：C、D 位于弦 AB 所对的同一弧段上。"
        },
        question: {
          en: "Which angles are equal?",
          zh: "哪两个角相等？"
        },
        options: {
          en: ["∠ACB and ∠ADB", "∠A and ∠B", "∠AOB and ∠ACB", "∠ABC and ∠BCD"],
          zh: ["∠ACB 和 ∠ADB", "∠A 和 ∠B", "∠AOB 和 ∠ACB", "∠ABC 和 ∠BCD"]
        },
        correctAnswer: { en: "∠ACB and ∠ADB", zh: "∠ACB 和 ∠ADB" },
        explanation: {
          en: "Angles in the same segment are equal.",
          zh: "同弧所对的圆周角相等。"
        }
      }
    ],
    Advanced: [
      {
        id: "sse_a_1",
        caption: {
          en: "Figure: ∠ACB = 48° and C, D lie on the same segment of chord AB.",
          zh: "图示：∠ACB = 48°，且 C、D 位于弦 AB 的同一弧段上。"
        },
        question: {
          en: "Find ∠ADB.",
          zh: "求 ∠ADB。"
        },
        options: { en: ["24°", "48°", "96°", "132°"], zh: ["24°", "48°", "96°", "132°"] },
        correctAnswer: { en: "48°", zh: "48°" },
        explanation: {
          en: "Angles in the same segment are equal, so ∠ADB = ∠ACB.",
          zh: "同弧所对圆周角相等，因此 ∠ADB = ∠ACB。"
        }
      }
    ],
    Challenge: [
      {
        id: "sse_c_1",
        type: "blank",
        caption: {
          en: "Figure: Two angles stand on the same chord AB.",
          zh: "图示：两个圆周角都对着同一条弦 AB。"
        },
        question: {
          en: "Angles in the same segment are ___.",
          zh: "同弧所对的圆周角___。"
        },
        correctAnswer: { en: "equal", zh: "相等" },
        acceptedAnswers: {
          en: ["equal"],
          zh: ["相等"]
        },
        explanation: {
          en: "Angles standing on the same chord or arc in the same segment are equal.",
          zh: "同弧或同弦所对的圆周角相等。"
        }
      }
    ]
  },

  cyclic_quadrilateral: {
    Basic: [
      {
        id: "cq_b_1",
        caption: {
          en: "Figure: ABCD is a cyclic quadrilateral.",
          zh: "图示：ABCD 是圆内接四边形。"
        },
        question: {
          en: "What is the sum of opposite angles in a cyclic quadrilateral?",
          zh: "圆内接四边形的一组对角和是多少？"
        },
        options: { en: ["90°", "120°", "180°", "360°"], zh: ["90°", "120°", "180°", "360°"] },
        correctAnswer: { en: "180°", zh: "180°" },
        explanation: {
          en: "Opposite angles in a cyclic quadrilateral are supplementary.",
          zh: "圆内接四边形的对角互补。"
        }
      }
    ],
    Advanced: [
      {
        id: "cq_a_1",
        caption: {
          en: "Figure: In cyclic quadrilateral ABCD, ∠A = 72°.",
          zh: "图示：在圆内接四边形 ABCD 中，∠A = 72°。"
        },
        question: {
          en: "Find ∠C.",
          zh: "求 ∠C。"
        },
        options: { en: ["72°", "96°", "108°", "118°"], zh: ["72°", "96°", "108°", "118°"] },
        correctAnswer: { en: "108°", zh: "108°" },
        explanation: {
          en: "Opposite angles sum to 180°, so ∠C = 180° - 72° = 108°.",
          zh: "对角和为 180°，所以 ∠C = 180° - 72° = 108°。"
        }
      }
    ],
    Challenge: [
      {
        id: "cyq_c_1",
        type: "blank",
        caption: {
          en: "Figure: ABCD is a cyclic quadrilateral.",
          zh: "图示：ABCD 是圆内接四边形。"
        },
        question: {
          en: "If one angle is 112°, the opposite angle is ___.",
          zh: "若一个内角为 112°，则它的对角为___。"
        },
        correctAnswer: { en: "68°", zh: "68°" },
        acceptedAnswers: {
          en: ["68°", "68"],
          zh: ["68°", "68"]
        },
        explanation: {
          en: "Opposite angles in a cyclic quadrilateral sum to 180 degrees.",
          zh: "圆内接四边形的对角互补。"
        }
      }
    ]
  },

  equal_tangents: {
    Basic: [
      {
        id: "et_b_1",
        caption: {
          en: "Figure: PA and PB are tangents from the same external point P.",
          zh: "图示：PA、PB 是从同一外点 P 引出的切线。"
        },
        question: {
          en: "What can you say about PA and PB?",
          zh: "关于 PA 和 PB，可以得出什么结论？"
        },
        options: {
          en: ["PA > PB", "PA < PB", "PA = PB", "No relationship"],
          zh: ["PA > PB", "PA < PB", "PA = PB", "无法判断"]
        },
        correctAnswer: { en: "PA = PB", zh: "PA = PB" },
        explanation: {
          en: "Tangents from the same external point are equal in length.",
          zh: "从同一点引圆的两条切线长度相等。"
        }
      }
    ],
    Advanced: [
      {
        id: "et_a_1",
        caption: {
          en: "Figure: From external point P, tangents PA and PB are drawn. PA = 7 cm.",
          zh: "图示：从外点 P 引出两条切线 PA、PB，且 PA = 7 cm。"
        },
        question: {
          en: "Find PB.",
          zh: "求 PB。"
        },
        options: { en: ["5 cm", "7 cm", "9 cm", "14 cm"], zh: ["5 cm", "7 cm", "9 cm", "14 cm"] },
        correctAnswer: { en: "7 cm", zh: "7 cm" },
        explanation: {
          en: "Tangents from the same point are equal.",
          zh: "同一点引出的两条切线相等。"
        }
      }
    ],
    Challenge: [
      {
        id: "eqt_c_1",
        type: "blank",
        caption: {
          en: "Figure: Two tangents are drawn from the same external point P.",
          zh: "图示：从圆外同一点 P 引出两条切线。"
        },
        question: {
          en: "If PA and PB are tangents from P, then PA ___ PB.",
          zh: "若 PA 和 PB 是从 P 引出的两条切线，则 PA ___ PB。"
        },
        correctAnswer: { en: "=", zh: "=" },
        acceptedAnswers: {
          en: ["=", "equals"],
          zh: ["=", "等于"]
        },
        explanation: {
          en: "Tangents drawn from the same external point are equal in length.",
          zh: "从圆外同一点引出的两条切线长度相等。"
        }
      }
    ]
  },
  

  alternate_segment: {
    Basic: [
      {
        id: "as_b_1",
        caption: {
          en: "Figure: A tangent touches the circle at P and PQ is a chord.",
          zh: "图示：切线在 P 点接触圆，PQ 是弦。"
        },
        question: {
          en: "The angle between the tangent and chord equals:",
          zh: "切线与弦所成的角等于："
        },
        options: {
          en: ["the central angle", "the angle in the opposite segment", "90°", "180°"],
          zh: ["圆心角", "对弧所对的圆周角", "90°", "180°"]
        },
        correctAnswer: { en: "the angle in the opposite segment", zh: "对弧所对的圆周角" },
        explanation: {
          en: "This is the alternate segment theorem.",
          zh: "这就是弦切角定理。"
        }
      }
    ],
    Advanced: [
      {
        id: "as_a_1",
        caption: {
          en: "Figure: The angle between tangent at P and chord PQ is 38°.",
          zh: "图示：P 点处切线与弦 PQ 的夹角为 38°。"
        },
        question: {
          en: "Find the angle in the opposite segment subtended by PQ.",
          zh: "求弦 PQ 在对弧所对的圆周角。"
        },
        options: { en: ["19°", "38°", "76°", "142°"], zh: ["19°", "38°", "76°", "142°"] },
        correctAnswer: { en: "38°", zh: "38°" },
        explanation: {
          en: "By the alternate segment theorem, the two angles are equal.",
          zh: "根据弦切角定理，这两个角相等。"
        }
      }
    ],
    Challenge: [
      {
        id: "alt_c_1",
        type: "blank",
        caption: {
          en: "Figure: A tangent and a chord meet at the point of contact.",
          zh: "图示：切线与弦在切点处相交。"
        },
        question: {
          en: "The angle between a tangent and a chord equals the angle in the opposite ___.",
          zh: "切线与弦所成的角等于对侧___所对的圆周角。"
        },
        correctAnswer: { en: "segment", zh: "弧" },
        acceptedAnswers: {
          en: ["segment"],
          zh: ["弧", "弓形"]
        },
        explanation: {
          en: "This is the alternate segment theorem.",
          zh: "这就是弦切角定理。"
        }
      }
    ]
  },

  circle_area_circumference: {
    Basic: [
      {
        id: "cac_b_1",
        caption: {
          en: "Figure: A circle has radius 5.",
          zh: "图示：圆的半径为 5。"
        },
        question: {
          en: "Find the area of the circle.",
          zh: "求圆的面积。"
        },
        options: { en: ["10π", "20π", "25π", "50π"], zh: ["10π", "20π", "25π", "50π"] },
        correctAnswer: { en: "25π", zh: "25π" },
        explanation: {
          en: "Area = πr² = π × 5² = 25π.",
          zh: "面积 = πr² = π × 5² = 25π。"
        }
      }
    ],
    Advanced: [
      {
        id: "cac_a_1",
        caption: {
          en: "Figure: A circle has radius 4.",
          zh: "图示：圆的半径为 4。"
        },
        question: {
          en: "Find the circumference.",
          zh: "求圆周长。"
        },
        options: { en: ["4π", "8π", "12π", "16π"], zh: ["4π", "8π", "12π", "16π"] },
        correctAnswer: { en: "8π", zh: "8π" },
        explanation: {
          en: "Circumference = 2πr = 2π × 4 = 8π.",
          zh: "圆周长 = 2πr = 2π × 4 = 8π。"
        }
      }
    ],
    Challenge: [
      {
        id: "cac_c_1",
        type: "blank",
        caption: {
          en: "Figure: A circle has radius 7 cm.",
          zh: "图示：一个圆的半径为 7 cm。"
        },
        question: {
          en: "Find the circumference in terms of π.",
          zh: "求这个圆的周长，用 π 表示。"
        },
        correctAnswer: { en: "14π", zh: "14π" },
        acceptedAnswers: {
          en: ["14π", "14pi", "14*pi"],
          zh: ["14π", "14pi", "14*pi"]
        },
        explanation: {
          en: "Circumference = 2πr = 2π × 7 = 14π.",
          zh: "圆周长 = 2πr = 2π × 7 = 14π。"
        }
      }
    ]
  },

  sector_arc_segment: {
    Basic: [
      {
        id: "sas_b_1",
        caption: {
          en: "Figure: Radius = 6, central angle = 60°.",
          zh: "图示：半径 = 6，圆心角 = 60°。"
        },
        question: {
          en: "Which expression gives the sector area?",
          zh: "下列哪个式子表示扇形面积？"
        },
        options: {
          en: ["(60/360)π×6²", "2π×6", "π×6²", "60×6"],
          zh: ["(60/360)π×6²", "2π×6", "π×6²", "60×6"]
        },
        correctAnswer: { en: "(60/360)π×6²", zh: "(60/360)π×6²" },
        explanation: {
          en: "Sector area = (angle/360) × πr².",
          zh: "扇形面积 = (圆心角/360) × πr²。"
        }
      }
    ],
    Advanced: [
      {
        id: "sas_a_1",
        caption: {
          en: "Figure: Radius = 3, central angle = 120°.",
          zh: "图示：半径 = 3，圆心角 = 120°。"
        },
        question: {
          en: "Find the arc length.",
          zh: "求弧长。"
        },
        options: { en: ["π", "2π", "3π", "4π"], zh: ["π", "2π", "3π", "4π"] },
        correctAnswer: { en: "2π", zh: "2π" },
        explanation: {
          en: "Arc length = (120/360) × 2π × 3 = 2π.",
          zh: "弧长 = (120/360) × 2π × 3 = 2π。"
        }
      }
    ],
    Challenge: [
      {
        id: "sas_c_1",
        type: "blank",
        caption: {
          en: "Figure: Radius = 6 cm, central angle = 90°.",
          zh: "图示：半径 = 6 cm，圆心角 = 90°。"
        },
        question: {
          en: "Find the sector area in terms of π.",
          zh: "求扇形面积，用 π 表示。"
        },
        correctAnswer: { en: "9π", zh: "9π" },
        acceptedAnswers: {
          en: ["9π", "9pi", "9*pi"],
          zh: ["9π", "9pi", "9*pi"]
        },
        explanation: {
          en: "Sector area = (90/360) × π × 6² = 9π.",
          zh: "扇形面积 = (90/360) × π × 6² = 9π。"
        }
      }
    ]
  }
};


let currentLang = "en";
let currentTopicKey = null;
let currentMode = "Basic";
let currentMenuLevel = "Basic";
let activeAccordionTopicKey = null;
let questions = [];
let currentQuestionIndex = 0;
const LEVEL_ORDER = ["Basic", "Advanced", "Challenge"];

function syncLanguageTypography() {
  if (!document.body) return;
  document.body.classList.toggle("lang-cn", currentLang === "zh");
  document.body.classList.toggle("lang-en", currentLang !== "zh");
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
}

function getRotatedLevelOrder(startLevel) {
  const startIndex = LEVEL_ORDER.indexOf(startLevel);
  if (startIndex === -1) return [...LEVEL_ORDER];
  return [
    ...LEVEL_ORDER.slice(startIndex),
    ...LEVEL_ORDER.slice(0, startIndex)
  ];
}

function buildTopicQuestionSequence(topicKey, startLevel) {
  const levelOrder = getRotatedLevelOrder(startLevel);
  const topicSet = questionBank[topicKey] || {};

  return levelOrder.flatMap(level =>
    (topicSet[level] || []).map(q => ({
      ...q,
      __level: level
    }))
  );
}

let selectedAnswer = null;
let score = 0;
let correctCount = 0;
let secondsElapsed = 0;
let timerInterval = null;
let errorCollection = [];
let retryQuestionId = null;
let retrySelectedAnswer = null;
let stackCardStates = {};
let activeErrorQuestionId = null;
let correctAnswerAudio = null;
const progressStorageKey = "gc_quiz_progress_map";
let quizProgressMap = {};

// settings
const globalSettingsPanel = document.getElementById("globalSettingsPanel");
const settingsTitleText = document.getElementById("settingsTitleText");
const settingsLangLabel = document.getElementById("settingsLangLabel");
const settingsFontLabel = document.getElementById("settingsFontLabel");
const eyeModeLabel = document.getElementById("eyeModeLabel");
const accessibilityLabel = document.getElementById("accessibilityLabel");
const settingsLangBtn = document.getElementById("settingsLangBtn");
const eyeModeToggle = document.getElementById("eyeModeToggle");
const accessibilityToggle = document.getElementById("accessibilityToggle");
const fontSizeSlider = document.getElementById("fontSizeSlider");
const fontSizeValue = document.getElementById("fontSizeValue");
const darkModeLabel = document.getElementById("darkModeLabel");
const darkModeToggle = document.getElementById("darkModeToggle");

// pages
const quizEntryPage = document.getElementById("quizEntryPage");
const topicPage = document.getElementById("topicPage");
const quizPage = document.getElementById("quizPage");
const completePage = document.getElementById("completePage");
const errorPage = document.getElementById("errorPage");
const retryPage = document.getElementById("retryPage");

// quiz entry / topic
const homeQuizBtn = document.getElementById("homeQuizBtn");
const homeReviewBtn = document.getElementById("homeReviewBtn");
const homeTitleText = document.getElementById("homeTitleText");
const homeTitleAudioBtn = document.getElementById("homeTitleAudioBtn");
const levelFlyout = document.getElementById("levelFlyout");
const levelFlyoutOverlay = document.getElementById("levelFlyoutOverlay");
const homeProgressValue = document.getElementById("homeProgressValue");
const homeProgressLabel = document.getElementById("homeProgressLabel");
const homeProgressCardTitle = document.getElementById("homeProgressCardTitle");
const homeProgressCardText = document.getElementById("homeProgressCardText");
const topicAccordion = document.getElementById("topicAccordion");
const accordionKnowledge = document.getElementById("accordionKnowledge");
const topicLevelBadge = document.getElementById("topicLevelBadge");
const topicBackQuizEntryBtn = document.getElementById("topicBackQuizEntryBtn");

// quiz
const questionText = document.getElementById("questionText");
const questionCaption = document.getElementById("questionCaption");
const optionsList = document.getElementById("optionsList");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const scoreValue = document.getElementById("scoreValue");
const timerValue = document.getElementById("timerValue");
const submitBtn = document.getElementById("submitBtn");
const hintBtn = document.getElementById("hintBtn");
const hintPopup = document.getElementById("hintPopup");
const hintPopupContent = document.getElementById("hintPopupContent");
const hintCloseBtn = document.getElementById("hintCloseBtn");
const currentTopicChip = document.getElementById("currentTopicChip");
const quizLevelTitle = document.getElementById("quizLevelTitle");
const exitToTopicsBtn = document.getElementById("exitToTopicsBtn");
const blankAnswerWrap = document.getElementById("blankAnswerWrap");
const blankAnswerInput = document.getElementById("blankAnswerInput");

// modals
const correctModal = document.getElementById("correctModal");
const wrongModal = document.getElementById("wrongModal");
const correctNextBtn = document.getElementById("correctNextBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");
const wrongNextBtn = document.getElementById("wrongNextBtn");
const wrongTitle = document.getElementById("wrongTitle");
const wrongDesc = document.getElementById("wrongDesc");
const correctModalText = document.getElementById("correctModalText");

const noticeModal = document.getElementById("noticeModal");
const noticeText = document.getElementById("noticeText");
const noticeCloseBtn = document.getElementById("noticeCloseBtn");
const dangerConfirmModal = document.getElementById("dangerConfirmModal");
const dangerConfirmTitle = document.getElementById("dangerConfirmTitle");
const dangerConfirmDesc = document.getElementById("dangerConfirmDesc");
const dangerConfirmCancelBtn = document.getElementById("dangerConfirmCancelBtn");
const dangerConfirmActionBtn = document.getElementById("dangerConfirmActionBtn");

let activeDangerConfirm = null;

// complete
const finalCorrectCount = document.getElementById("finalCorrectCount");
const finalTimeValue = document.getElementById("finalTimeValue");
const returnHomeBtn = document.getElementById("returnHomeBtn");
const reviewErrorsBtn = document.getElementById("reviewErrorsBtn");

// error
const errorStackScene = document.getElementById("errorStackScene");
const emptyErrorState = document.getElementById("emptyErrorState");
const emptyErrorTitle = document.getElementById("emptyErrorTitle");
const emptyErrorSubtitle = document.getElementById("emptyErrorSubtitle");
const emptyErrorHomeBtn = document.getElementById("emptyErrorHomeBtn");
const emptyErrorQuizMenuBtn = document.getElementById("emptyErrorQuizMenuBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

// retry
const retryTopic = document.getElementById("retryTopic");
const retryLevel = document.getElementById("retryLevel");
const retryCaption = document.getElementById("retryCaption");
const retryQuestionText = document.getElementById("retryQuestionText");
const retryOptionsList = document.getElementById("retryOptionsList");
const retryHintBtn = document.getElementById("retryHintBtn");
const retrySubmitBtn = document.getElementById("retrySubmitBtn");
const retryHintPopup = document.getElementById("retryHintPopup");
const retryHintContent = document.getElementById("retryHintContent");
const retryHintCloseBtn = document.getElementById("retryHintCloseBtn");
const backToErrorsBtn = document.getElementById("backToErrorsBtn");
const retryBlankAnswerWrap = document.getElementById("retryBlankAnswerWrap");
const retryBlankAnswerInput = document.getElementById("retryBlankAnswerInput");

// retry result
const retryResultModal = document.getElementById("retryResultModal");
const retryResultTitle = document.getElementById("retryResultTitle");
const retryResultDesc = document.getElementById("retryResultDesc");
const retryBackErrorsBtn = document.getElementById("retryBackErrorsBtn");
const retryGoQuizBtn = document.getElementById("retryGoQuizBtn");

// explanation
const errorExplainOverlay = document.getElementById("errorExplainOverlay");
const errorExplainContent = document.getElementById("errorExplainContent");
const closeErrorExplainBtn = document.getElementById("closeErrorExplainBtn");

// nav
const navTabs = document.querySelectorAll(".nav-tab");

// figures
const questionFigureImage = document.getElementById("questionFigureImage");
const questionFigureFallback = document.getElementById("questionFigureFallback");
const retryFigureImage = document.getElementById("retryFigureImage");
const retryFigureFallback = document.getElementById("retryFigureFallback");
//change
const pageZoomTransition = document.getElementById("pageZoomTransition");

let feedbackAudioContext = null;

init();

function t(key) {
  return uiText[currentLang][key];
}

function pickText(value) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[currentLang] ?? "";
}

function launchCelebrationBurst(options = {}) {
  const colors = options.colors || ["#3a5795", "#6f88bf", "#b7d3ff", "#ffd166", "#ff7b72"];
  const count = options.count || 30;
  const overlay = document.createElement("div");
  overlay.className = "celebration-overlay";

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    const ribbon = i % 3 === 0;
    piece.className = `celebration-piece ${ribbon ? "ribbon" : "confetti"}`;
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${2.2 + Math.random() * 1.2}s`;
    piece.style.animationDelay = `${Math.random() * 0.18}s`;
    piece.style.setProperty("--drift-x", `${-140 + Math.random() * 280}px`);
    piece.style.setProperty("--spin", `${320 + Math.random() * 520}deg`);
    overlay.appendChild(piece);
  }

  document.body.appendChild(overlay);
  window.setTimeout(() => overlay.remove(), 3600);
}

function getFeedbackAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!feedbackAudioContext) {
    feedbackAudioContext = new AudioContextClass();
  }

  if (feedbackAudioContext.state === "suspended") {
    feedbackAudioContext.resume().catch(() => {});
  }

  return feedbackAudioContext;
}

function playToneSequence(tones) {
  const audioCtx = getFeedbackAudioContext();
  if (!audioCtx) return;

  const startAt = audioCtx.currentTime + 0.01;

  tones.forEach((tone, index) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const toneStart = startAt + (tone.offset || 0);
    const duration = tone.duration || 0.12;
    const attack = Math.min(0.02, duration / 3);
    const releaseStart = toneStart + Math.max(duration - 0.05, attack);

    osc.type = tone.type || "sine";
    osc.frequency.setValueAtTime(tone.frequency, toneStart);
    if (tone.endFrequency && tone.endFrequency !== tone.frequency) {
      osc.frequency.exponentialRampToValueAtTime(tone.endFrequency, toneStart + duration);
    }

    gain.gain.setValueAtTime(0.0001, toneStart);
    gain.gain.exponentialRampToValueAtTime(tone.volume || 0.12, toneStart + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, releaseStart + 0.05);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(toneStart);
    osc.stop(toneStart + duration + 0.06);
  });
}

function playCorrectAnswerAudio() {
  if (!correctAnswerAudio) {
    correctAnswerAudio = new Audio("../b/正确.mp3");
    correctAnswerAudio.preload = "auto";
  }

  correctAnswerAudio.currentTime = 0;
  return correctAnswerAudio.play();
}

function playAnswerFeedbackSound(isCorrect) {
  if (isCorrect) {
    playCorrectAnswerAudio().catch(() => {
      playToneSequence([
        { frequency: 740, endFrequency: 880, duration: 0.12, volume: 0.1, type: "triangle", offset: 0 },
        { frequency: 988, endFrequency: 1174, duration: 0.16, volume: 0.12, type: "triangle", offset: 0.11 }
      ]);
    });
    return;
  }

  playToneSequence([
    { frequency: 320, endFrequency: 260, duration: 0.15, volume: 0.11, type: "sawtooth", offset: 0 },
    { frequency: 240, endFrequency: 180, duration: 0.2, volume: 0.12, type: "sawtooth", offset: 0.1 }
  ]);
}

function currentTopicMeta() {
  return topicMeta.find(item => item.key === currentTopicKey);
}

function currentTopicTitle() {
  const meta = currentTopicMeta();
  return meta ? pickText(meta.title) : "";
}

function setFontScale(percent) {
  const value = Number(percent);
  const scale = value / 100;
  document.documentElement.style.setProperty("--font-scale", scale);
  fontSizeValue.textContent = `${value}%`;
}

function translateLevel(level) {
  if (currentLang === "en") return level;
  if (level === "Basic") return "基础";
  if (level === "Advanced") return "进阶";
  if (level === "Challenge") return "挑战";
  return level;
}

function getCorrectAnswer(q) {
  return pickText(q.correctAnswer);
}

function setFigureImage(topicKey, imgEl, fallbackEl) {
  const imagePath = topicImageMap[topicKey];

  if (!imagePath) {
    imgEl.classList.add("hidden");
    fallbackEl.classList.remove("hidden");
    return;
  }

  imgEl.onload = function () {
    imgEl.classList.remove("hidden");
    fallbackEl.classList.add("hidden");
  };

  imgEl.onerror = function () {
    imgEl.classList.add("hidden");
    fallbackEl.classList.remove("hidden");
  };

  imgEl.src = imagePath;
}

function init() {
  syncLanguageTypography();
  loadQuizProgress();
  bindEvents();
  setFontScale(100);
  fontSizeSlider.value = 100;
  startTimer();
  renderStaticTexts();
  renderTopicCards();
  renderBreadcrumb();
  renderHomeProgress();
  applyGlobalFontScale();
  blankAnswerLabel.textContent = t("blankAnswer");
  blankAnswerInput.placeholder = t("blankPlaceholder");
}

function bindEvents() {
  // settings

  document.querySelectorAll('[data-open-settings="true"]').forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      positionSettingsPanel(btn);
      globalSettingsPanel.classList.toggle("hidden");
    });
  });

  globalSettingsPanel.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  document.addEventListener("click", () => {
    globalSettingsPanel.classList.add("hidden");
    hideLevelFlyout();
  });

  settingsLangBtn.addEventListener("click", toggleLanguage);

  darkModeToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode", darkModeToggle.checked);
  });

  eyeModeToggle.addEventListener("change", () => {
    document.body.classList.toggle("eye-mode", eyeModeToggle.checked);
  });

  accessibilityToggle.addEventListener("change", () => {
    document.body.classList.toggle("accessibility-mode", accessibilityToggle.checked);
    applyGlobalFontScale();
  });

  fontSizeSlider.addEventListener("input", () => {
    applyGlobalFontScale();
  });

  // logos
  document.getElementById("logoBtnQuizEntry").addEventListener("click", () => { window.location.href = "../a/index.html"; });
  document.getElementById("logoBtnTopic").addEventListener("click", () => { window.location.href = "../a/index.html"; });
  document.getElementById("logoBtnQuiz").addEventListener("click", () => { window.location.href = "../a/index.html"; });
  document.getElementById("logoBtnComplete").addEventListener("click", () => { window.location.href = "../a/index.html"; });
  document.getElementById("logoBtnError").addEventListener("click", () => { window.location.href = "../a/index.html"; });
  document.getElementById("logoBtnRetry").addEventListener("click", () => { window.location.href = "../a/index.html"; });

  homeQuizBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!levelFlyoutOverlay || !levelFlyout) return;
    const willOpen = levelFlyoutOverlay.classList.contains("hidden");
    if (willOpen) showLevelFlyout();
    else hideLevelFlyout();
  });

  if (levelFlyoutOverlay) {
    levelFlyoutOverlay.addEventListener("click", () => {
      hideLevelFlyout();
    });
  }

  if (levelFlyout) {
    levelFlyout.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

  document.querySelectorAll("[data-level-entry]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLevelMenu(btn.dataset.levelEntry);
    });
  });

  homeReviewBtn.addEventListener("click", () => {
    showPage("error");
    renderErrorCollection();
  });

  if (topicBackQuizEntryBtn) {
    topicBackQuizEntryBtn.addEventListener("click", () => {
      showPage("quizEntry");
    });
  }

  if (exitToTopicsBtn) {
    exitToTopicsBtn.addEventListener("click", () => {
      showPage("topic");
    });
  }

  submitBtn.addEventListener("click", handleSubmit);
  hintBtn.addEventListener("click", toggleHintPopup);
  hintCloseBtn.addEventListener("click", () => hintPopup.classList.add("hidden"));
  if (homeTitleAudioBtn) homeTitleAudioBtn.addEventListener("click", speakHomeTitle);

  correctNextBtn.addEventListener("click", () => {
    closeModal(correctModal);
    setTimeout(() => {
      goNextQuestion();
    }, 180);
  });

  tryAgainBtn.addEventListener("click", () => {
    closeModal(wrongModal);
    setTimeout(() => {
      selectedAnswer = null;
      renderQuestion();
      showPage("quiz");
    }, 180);
  });

  wrongNextBtn.addEventListener("click", () => {
    closeModal(wrongModal);
    setTimeout(() => {
      goNextQuestion();
    }, 180);
  });

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (!currentTopicKey) return;
      startTopicQuiz(currentTopicKey, tab.dataset.level);
    });
  });

  noticeCloseBtn.addEventListener("click", () => closeModal(noticeModal));

  returnHomeBtn.addEventListener("click", () => showPage("quizEntry"));
  reviewErrorsBtn.addEventListener("click", () => {
    renderErrorCollection();
    showPage("error");
  });

  clearAllBtn.addEventListener("click", () => {
    showDangerConfirm({
      title: t("confirmClearAllTitle"),
      description: t("confirmClearAllDesc"),
      actionLabel: t("confirmClearAllAction"),
      onConfirm: () => {
        errorCollection = [];
        stackCardStates = {};
        renderErrorCollection();
      }
    });
  });

  if (emptyErrorHomeBtn) {
    emptyErrorHomeBtn.addEventListener("click", () => {
      window.location.href = "../a/index.html";
    });
  }

  if (emptyErrorQuizMenuBtn) {
    emptyErrorQuizMenuBtn.addEventListener("click", () => {
      openLevelMenu("Basic");
    });
  }

  retryHintBtn.addEventListener("click", () => retryHintPopup.classList.toggle("hidden"));
  retryHintCloseBtn.addEventListener("click", () => retryHintPopup.classList.add("hidden"));
  retrySubmitBtn.addEventListener("click", handleRetrySubmit);

  backToErrorsBtn.addEventListener("click", () => {
    renderErrorCollection();
    showPage("error");
  });

  retryBackErrorsBtn.addEventListener("click", () => {
    closeModal(retryResultModal);
    renderErrorCollection();
    showPage("error");
  });

  retryGoQuizBtn.addEventListener("click", () => {
    closeModal(retryResultModal);
    if (currentTopicKey && questionBank[currentTopicKey] && questionBank[currentTopicKey][currentMode]) {
      showPage("quiz");
      renderQuestion();
    } else {
      showPage("topic");
    }
  });

  fontSizeSlider.addEventListener("input", () => {
    setFontScale(fontSizeSlider.value);
  });   

  closeErrorExplainBtn.addEventListener("click", () => closeModal(errorExplainOverlay));

  if (dangerConfirmCancelBtn) {
    dangerConfirmCancelBtn.addEventListener("click", () => closeDangerConfirm(false));
  }

  if (dangerConfirmActionBtn) {
    dangerConfirmActionBtn.addEventListener("click", () => closeDangerConfirm(true));
  }

  if (dangerConfirmModal) {
    dangerConfirmModal.addEventListener("click", (event) => {
      if (event.target === dangerConfirmModal) {
        closeDangerConfirm(false);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeDangerConfirm) {
      closeDangerConfirm(false);
    }
  });

  window.addEventListener("gc:request-danger-confirm", (event) => {
    const detail = event.detail || {};
    showDangerConfirm(detail);
  });
}

function positionSettingsPanel(anchorBtn) {
  const rect = anchorBtn.getBoundingClientRect();

  globalSettingsPanel.style.position = "fixed";
  globalSettingsPanel.style.top = `${rect.bottom + 12}px`;
  globalSettingsPanel.style.right = `${window.innerWidth - rect.right}px`;
  globalSettingsPanel.style.left = "auto";
}


function showModal(el) {
  if (!el) return;
  el.classList.remove("hidden");
  requestAnimationFrame(() => {
    el.classList.add("show");
  });
}

function closeModal(el) {
  if (!el) return;
  el.classList.remove("show");
  setTimeout(() => {
    el.classList.add("hidden");
  }, 280);
}

function showDangerConfirm(options = {}) {
  if (!dangerConfirmModal) {
    if (typeof options.onConfirm === "function") options.onConfirm();
    return;
  }

  activeDangerConfirm = {
    onConfirm: typeof options.onConfirm === "function" ? options.onConfirm : null,
    onCancel: typeof options.onCancel === "function" ? options.onCancel : null,
    titleKey: options.titleKey || "",
    descriptionKey: options.descriptionKey || "",
    actionLabelKey: options.actionLabelKey || "",
    title: options.title || "",
    description: options.description || "",
    actionLabel: options.actionLabel || ""
  };

  renderDangerConfirmContent();
  showModal(dangerConfirmModal);
  setTimeout(() => {
    dangerConfirmActionBtn?.focus();
  }, 20);
}

window.showDangerConfirm = showDangerConfirm;

function closeDangerConfirm(confirmed) {
  if (!activeDangerConfirm) return;

  const pendingConfirm = activeDangerConfirm;
  activeDangerConfirm = null;
  closeModal(dangerConfirmModal);

  if (confirmed) {
    pendingConfirm.onConfirm?.();
  } else {
    pendingConfirm.onCancel?.();
  }
}

function renderDangerConfirmContent() {
  if (!activeDangerConfirm || !dangerConfirmTitle || !dangerConfirmDesc || !dangerConfirmCancelBtn || !dangerConfirmActionBtn) {
    return;
  }

  const title = activeDangerConfirm.titleKey ? t(activeDangerConfirm.titleKey) : activeDangerConfirm.title;
  const description = activeDangerConfirm.descriptionKey ? t(activeDangerConfirm.descriptionKey) : activeDangerConfirm.description;
  const actionLabel = activeDangerConfirm.actionLabelKey ? t(activeDangerConfirm.actionLabelKey) : activeDangerConfirm.actionLabel;

  dangerConfirmTitle.textContent = title;
  dangerConfirmDesc.textContent = description;
  dangerConfirmCancelBtn.textContent = t("cancel");
  dangerConfirmActionBtn.textContent = actionLabel;
}

function showPage(name) {
  [quizEntryPage, topicPage, quizPage, completePage, errorPage, retryPage].forEach(p => p.classList.remove("active"));
  if (name !== "quizEntry") hideLevelFlyout();

  if (name === "quizEntry") quizEntryPage.classList.add("active");
  if (name === "topic") topicPage.classList.add("active");
  if (name === "quiz") quizPage.classList.add("active");
  if (name === "complete") completePage.classList.add("active");
  if (name === "error") errorPage.classList.add("active");
  if (name === "retry") retryPage.classList.add("active");

  renderBreadcrumb();
  triggerPageTextFade(name);
}

function triggerPageTextFade(pageName) {
  const pageMap = {
    home: document.getElementById("quizEntryPage"),
    topic: document.getElementById("topicPage"),
    quiz: document.getElementById("quizPage"),
    complete: document.getElementById("completePage"),
    error: document.getElementById("errorPage"),
    retry: document.getElementById("retryPage")
  };

  const pageEl = pageMap[pageName];
  if (!pageEl) return;

  const targets = pageEl.querySelectorAll(
    ".brand-text, .breadcrumb, .topic-page-title, .topic-page-subtitle, .home-title, .home-subtitle, .retry-page-title, .error-title-center, .progress-text, .score-timer, .level-title, .question-text"
  );

  targets.forEach(el => {
    el.classList.remove("page-text-fade");
    void el.offsetWidth;
    el.classList.add("page-text-fade");
  });

  if (pageName === "error") {
    requestAnimationFrame(() => {
      const topCard = document.querySelector(".error-stack-card.is-top");
      triggerCardTextFade(topCard);
    });
  }
}
function toggleLanguage() {
  currentLang = currentLang === "en" ? "zh" : "en";
  syncLanguageTypography();
  renderStaticTexts();
  renderTopicCards();
  if (quizPage.classList.contains("active")) renderQuestion();
  if (retryPage.classList.contains("active") && retryQuestionId) openRetryPageByQuestionId(retryQuestionId);
  renderErrorCollection();
  refreshOpenModals();
  renderBreadcrumb();
}

function speakHomeTitle() {
  if (!("speechSynthesis" in window) || !homeTitleText) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(homeTitleText.textContent.trim());
  utterance.lang = currentLang === "zh" ? "zh-CN" : "en-GB";
  utterance.rate = currentLang === "zh" ? 0.95 : 0.92;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}


function renderStaticTexts() {
  if (homeTitleText) homeTitleText.textContent = t("homeTitle");
  document.getElementById("homeSubtitle").textContent = t("homeSubtitle");
  if (homeTitleAudioBtn) homeTitleAudioBtn.setAttribute("aria-label", t("playTitleAudio"));
  homeQuizBtn.textContent = t("startQuiz");
  homeReviewBtn.textContent = t("reviewErrors");

  const topicBackQuizEntryText = document.getElementById("topicBackQuizEntryText");
  if (topicBackQuizEntryText) topicBackQuizEntryText.textContent = t("backHome");
  renderTopicMenuHeader();
  if (topicLevelBadge) topicLevelBadge.textContent = translateLevel(currentMenuLevel);

  document.getElementById("flyoutBasicTag").textContent = t("basic");
  document.getElementById("flyoutAdvancedTag").textContent = t("advanced");
  document.getElementById("flyoutChallengeTag").textContent = t("challenge");
  document.getElementById("flyoutBasicDesc").textContent = currentLang === "en" ? "Fundamental concepts of radii, diameters, and circumferences. Perfect for building a solid base." : "聚焦半径、直径与圆周等基础概念，适合先打稳基础。";
  document.getElementById("flyoutAdvancedDesc").textContent = currentLang === "en" ? "In-depth exploration of chord theorems and tangent properties. For those ready to go deeper." : "深入探索弦相关定理与切线性质，适合准备进一步提升的你。";
  document.getElementById("flyoutChallengeDesc").textContent = currentLang === "en" ? "Complex multi-layer geometric proofs and obscure circle theorems. Test your ultimate limits." : "挑战更复杂的多层几何证明与更难的圆定理，测试你的极限。";
  document.getElementById("flyoutBasicMeta").textContent = currentLang === "en" ? "FOUNDATIONAL" : "基础入门";
  document.getElementById("flyoutAdvancedMeta").textContent = currentLang === "en" ? "INTERMEDIARY" : "进阶提升";
  document.getElementById("flyoutChallengeMeta").textContent = currentLang === "en" ? "EXPERT LEVEL" : "高阶挑战";

  navTabs.forEach(tab => {
    if (tab.dataset.level === "Basic") tab.textContent = t("basic");
    if (tab.dataset.level === "Advanced") tab.textContent = t("advanced");
    if (tab.dataset.level === "Challenge") tab.textContent = t("challenge");
  });

  document.getElementById("scoreLabel").textContent = t("score");
  const helpBoxText = document.getElementById("helpBoxText");
  if (helpBoxText) helpBoxText.textContent = t("helpText");
  hintBtn.textContent = t("hint");
  document.getElementById("hintPopupTitle").textContent = t("hintTitle");
  hintCloseBtn.textContent = t("close");
  submitBtn.textContent = t("submit");
  correctNextBtn.textContent = t("nextQuestion");
  tryAgainBtn.textContent = t("tryAgain");
  wrongNextBtn.textContent = t("nextQuestion");
  const exitToTopicsText = document.getElementById("exitToTopicsText");
  if (exitToTopicsText) exitToTopicsText.textContent = t("backToTopics");

  document.getElementById("completeTitle").textContent = t("quizComplete");
  document.getElementById("finalBadgeText").textContent = t("finalBadge");
  returnHomeBtn.textContent = t("returnHome");
  reviewErrorsBtn.textContent = t("reviewErrors");

  const completeSubtitle = document.getElementById("completeSubtitle");
  if (completeSubtitle) {
    completeSubtitle.textContent =
      currentLang === "en"
        ? "You finished all levels in this topic."
        : "你已完成该知识点下的全部难度题目。";
  }

  const errorPageTitle = document.getElementById("errorPageTitle");
  if (errorPageTitle) errorPageTitle.textContent = t("errorCollection");
  clearAllBtn.textContent = t("clearAll");
  if (emptyErrorTitle) emptyErrorTitle.textContent = t("emptyErrors");
  if (emptyErrorSubtitle) emptyErrorSubtitle.textContent = t("emptyErrorsSubtitle");
  if (emptyErrorHomeBtn) emptyErrorHomeBtn.textContent = t("emptyRetryHome");
  if (emptyErrorQuizMenuBtn) emptyErrorQuizMenuBtn.textContent = t("emptyRetryQuizMenu");

  const retryPageTitle = document.getElementById("retryPageTitle");
  if (retryPageTitle) retryPageTitle.textContent = t("retryQuestion");

  const retrySubbarLeft = document.getElementById("retrySubbarLeft");
  if (retrySubbarLeft) retrySubbarLeft.textContent = t("retryPractice");

  const retryModeText = document.getElementById("retryModeText");
  if (retryModeText) retryModeText.textContent = t("retryMode");

  const retryTopicLabel = document.getElementById("retryTopicLabel");
  if (retryTopicLabel) retryTopicLabel.textContent = t("topicLabel");

  if (retryHintBtn) retryHintBtn.textContent = t("hint");

  const retryHintTitle = document.getElementById("retryHintTitle");
  if (retryHintTitle) retryHintTitle.textContent = t("hintTitle");

  if (retryHintCloseBtn) retryHintCloseBtn.textContent = t("close");
  if (retrySubmitBtn) retrySubmitBtn.textContent = t("submitRetry");

  const retryHelpText = document.getElementById("retryHelpText");
  if (retryHelpText) retryHelpText.textContent = t("retryHelp");

  if (backToErrorsBtn) backToErrorsBtn.textContent = "← " + t("backToErrors");
  if (retryBackErrorsBtn) retryBackErrorsBtn.textContent = t("backToErrorCollection");
  if (retryGoQuizBtn) retryGoQuizBtn.textContent = t("backToQuiz");

  document.getElementById("errorExplainTitle").textContent = t("explanation");
  closeErrorExplainBtn.textContent = t("close");
  noticeCloseBtn.textContent = t("close");
  renderDangerConfirmContent();

  settingsTitleText.textContent = t("settings");
  settingsLangLabel.textContent = t("language");
  settingsFontLabel.textContent = t("fontSize");
  darkModeLabel.textContent = t("darkMode");
  eyeModeLabel.textContent = t("eyeComfort");
  accessibilityLabel.textContent = t("visualAssist");
  settingsLangBtn.textContent = t("langBtn");
  applyGlobalFontScale();
  renderHomeProgress();
  updateCompleteSummaryText();
}

function getAllQuestionIds() {
  return Object.values(questionBank).flatMap(topicSet =>
    Object.values(topicSet).flatMap(levelQuestions => levelQuestions.map(question => question.id))
  );
}

function loadQuizProgress() {
  try {
    const raw = localStorage.getItem(progressStorageKey);
    const parsed = raw ? JSON.parse(raw) : {};
    quizProgressMap = parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    quizProgressMap = {};
  }
}

function saveQuizProgress() {
  localStorage.setItem(progressStorageKey, JSON.stringify(quizProgressMap));
}

function updateQuestionProgress(questionId, mastered) {
  if (!questionId) return;
  const previous = quizProgressMap[questionId] || { attempted: false, mastered: false };
  quizProgressMap[questionId] = {
    attempted: true,
    mastered: Boolean(mastered || previous.mastered)
  };
  saveQuizProgress();
  renderHomeProgress();
}

function getHomeProgressStats() {
  const allIds = getAllQuestionIds();
  const total = allIds.length;
  const masteredCount = allIds.filter(id => quizProgressMap[id] && quizProgressMap[id].mastered).length;
  const attemptedCount = allIds.filter(id => quizProgressMap[id] && quizProgressMap[id].attempted).length;
  const percent = total ? Math.round((masteredCount / total) * 100) : 0;
  return { total, attemptedCount, masteredCount, percent };
}

function renderHomeProgress() {
  if (!homeProgressValue || !homeProgressLabel) return;

  const stats = getHomeProgressStats();
  homeProgressValue.textContent = `${stats.percent}%`;
  homeProgressLabel.textContent = currentLang === "en" ? "MASTERED" : "已掌握";
  if (homeProgressCardTitle) {
    homeProgressCardTitle.textContent = currentLang === "en" ? "CURRENT PROGRESS" : "当前进度";
  }
  if (homeProgressCardText) {
    homeProgressCardText.textContent = currentLang === "en"
      ? `${stats.masteredCount} of ${stats.total} questions mastered`
      : `已掌握 ${stats.total} 题中的 ${stats.masteredCount} 题`;
  }
}

function renderTopicMenuHeader() {
  const title = `${translateLevel(currentMenuLevel)} ${t("chooseTopic")}`;
  document.getElementById("topicPageTitle").textContent = title;
  document.getElementById("topicPageSubtitle").textContent = currentLang === "en"
    ? "Hover across the accordion pages and click a topic to enter this level."
    : "将鼠标划过风琴页并点击对应知识点，进入当前难度。";
}

function openLevelMenu(level) {
  currentMenuLevel = level;
  hideLevelFlyout();
  renderStaticTexts();
  renderTopicCards();
  showPage("topic");
}

function showLevelFlyout() {
  if (!levelFlyoutOverlay || !levelFlyout) return;
  levelFlyoutOverlay.classList.remove("hidden");
  levelFlyout.classList.remove("hidden");
}

function hideLevelFlyout() {
  if (levelFlyoutOverlay) levelFlyoutOverlay.classList.add("hidden");
  if (levelFlyout) levelFlyout.classList.add("hidden");
}

function getAccordionPlaceholderStyle(index) {
  const gradients = [
    "linear-gradient(160deg, #dbeafe 0%, #eff6ff 45%, #bfdbfe 100%)",
    "linear-gradient(160deg, #e2e8f0 0%, #f8fafc 45%, #cbd5e1 100%)",
    "linear-gradient(160deg, #f1f5f9 0%, #e0f2fe 50%, #bae6fd 100%)",
    "linear-gradient(160deg, #ede9fe 0%, #f5f3ff 45%, #ddd6fe 100%)",
    "linear-gradient(160deg, #ecfeff 0%, #f0fdfa 48%, #a5f3fc 100%)",
    "linear-gradient(160deg, #f8fafc 0%, #e2e8f0 52%, #cbd5e1 100%)"
  ];
  return gradients[index % gradients.length];
}

function setAccordionKnowledge(topicKey) {
  activeAccordionTopicKey = topicKey;
  const meta = topicMeta.find(item => item.key === topicKey) || topicMeta[0];
  accordionKnowledge.textContent = pickText(meta.title);

  document.querySelectorAll(".accordion-panel").forEach((panel) => {
    const isActive = panel.dataset.topic === topicKey;
    panel.classList.toggle("is-active", isActive);
    panel.classList.toggle("is-dim", !isActive);
  });
}

function renderTopicCards() {
  topicAccordion.innerHTML = "";
  renderTopicMenuHeader();
  if (topicLevelBadge) topicLevelBadge.textContent = translateLevel(currentMenuLevel);

  topicMeta.forEach((topic, index) => {
    const panel = document.createElement("button");
    panel.className = "accordion-panel";
    panel.dataset.topic = topic.key;
    panel.style.setProperty("--panel-image", getAccordionPlaceholderStyle(index));
    panel.innerHTML = `
      <div class="accordion-panel-content">
        <div class="accordion-panel-overlay"></div>
        <div class="accordion-panel-number">${String(index + 1).padStart(2, "0")}</div>
        <div class="accordion-panel-title">${pickText(topic.subtitle)}</div>
      </div>
    `;

    panel.addEventListener("mouseenter", () => {
      setAccordionKnowledge(topic.key);
    });

    panel.addEventListener("focus", () => {
      setAccordionKnowledge(topic.key);
    });

    panel.addEventListener("click", () => {
      animateAccordionToQuiz(panel, () => {
        startTopicQuiz(topic.key, currentMenuLevel);
      });
    });

    topicAccordion.appendChild(panel);
  });

  setAccordionKnowledge(activeAccordionTopicKey || topicMeta[0].key);
}

function startTopicQuiz(topicKey, level) {
  currentTopicKey = topicKey;
  currentMenuLevel = level;

  questions = buildTopicQuestionSequence(topicKey, level);

  currentQuestionIndex = 0;
  selectedAnswer = null;
  score = 0;
  correctCount = 0;
  secondsElapsed = 0;

  if (!questions.length) {
    showNotice(
      currentLang === "en"
        ? "No questions available for this topic yet."
        : "该知识点下暂时还没有题目。"
    );
    return;
  }

  currentMode = questions[0].__level || level;

  stopTimer();
  startTimer();
  updateTabActiveState();
  renderQuestion();
  showPage("quiz");
}

function updateTabActiveState() {
  navTabs.forEach(tab => {
    if (tab.dataset.level === currentMode) tab.classList.add("active-tab");
    else tab.classList.remove("active-tab");
  });
}

function startTimer() {
  timerInterval = setInterval(() => {
    secondsElapsed++;
    timerValue.textContent = formatTime(secondsElapsed);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function formatTime(totalSeconds) {
  const min = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const sec = String(totalSeconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function renderQuestion() {
  const q = questions[currentQuestionIndex];
  if (!q) return;

  currentMode = q.__level || currentMode;
  updateTabActiveState();

  hintPopup.classList.add("hidden");

  currentTopicChip.textContent = currentTopicTitle();
  quizLevelTitle.textContent = `${t("level")}: ${translateLevel(currentMode)}`;
  questionText.textContent = pickText(q.question);
  questionCaption.textContent = pickText(q.caption);
  setFigureImage(currentTopicKey, questionFigureImage, questionFigureFallback);

  progressText.textContent =
    currentLang === "en"
      ? `${t("question")} ${currentQuestionIndex + 1} ${t("of")} ${questions.length}`
      : `题目 ${currentQuestionIndex + 1}（共 ${questions.length} 题）`;

  progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
  scoreValue.textContent = score;

  optionsList.innerHTML = "";
  selectedAnswer = null;
  if (blankAnswerInput) blankAnswerInput.value = "";

  if (isBlankQuestion(q)) {
    optionsList.classList.add("hidden");
    blankAnswerWrap.classList.remove("hidden");
  } else {
    blankAnswerWrap.classList.add("hidden");
    optionsList.classList.remove("hidden");

    pickText(q.options).forEach((option, index) => {
      const optionId = `option-${q.id}-${index}`;
      const wrapper = document.createElement("label");
      wrapper.className = "option-item";
      wrapper.setAttribute("for", optionId);

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "quizOption";
      radio.id = optionId;
      radio.value = option;

      if (selectedAnswer === option) radio.checked = true;

      radio.addEventListener("change", () => {
        selectedAnswer = option;
      });

      const text = document.createElement("span");
      text.className = "option-text";
      text.textContent = option;

      wrapper.appendChild(radio);
      wrapper.appendChild(text);
      optionsList.appendChild(wrapper);
    });
  }
}

function toggleHintPopup() {
  const q = questions[currentQuestionIndex];
  if (!q) return;
  hintPopupContent.textContent = pickText(q.explanation);
  hintPopup.classList.toggle("hidden");
}

function handleSubmit() {
  const q = questions[currentQuestionIndex];
  if (!q) return;

  if (!hasAnswered(q)) {
    showNotice(t("pleaseSelect"));
    return;
  }

  const userAnswer = isBlankQuestion(q) ? blankAnswerInput.value.trim() : selectedAnswer;

  if (isQuestionCorrect(q)) {
    correctCount++;
    score += 100;
    markErrorAsMasteredIfExists(q.id);
    updateQuestionProgress(q.id, true);
    playAnswerFeedbackSound(true);

    correctModalText.textContent = t("correctPrefix") + pickText(q.explanation);
    launchCelebrationBurst({ count: 24 });
    showModal(correctModal);
  } else {
    addToErrorCollection(q, userAnswer);
    updateQuestionProgress(q.id, false);
    playAnswerFeedbackSound(false);

    wrongTitle.textContent = t("incorrectPrefix") + getCorrectAnswer(q);
    wrongDesc.textContent = pickText(q.explanation);
    showModal(wrongModal);
  }
}

function goNextQuestion() {
  selectedAnswer = null;

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  stopTimer();
  updateCompleteSummaryText();
  showPage("complete");
  launchCelebrationBurst({ count: 40 });
}

function updateCompleteSummaryText() {
  finalCorrectCount.textContent = `${correctCount}/${questions.length || 0} ${t("correct")}`;
  finalTimeValue.textContent = formatTime(secondsElapsed);
}

function addToErrorCollection(questionObj, userAnswer) {
  const exists = errorCollection.find(item => item.questionId === questionObj.id);

  const record = {
    questionId: questionObj.id,
    topicKey: currentTopicKey,
    topicTitle: currentTopicMeta().title,
    level: questionObj.__level || currentMode,
    type: questionObj.type || "",
    question: questionObj.question,
    caption: questionObj.caption,
    options: questionObj.options || null,
    correctAnswer: questionObj.correctAnswer,
    acceptedAnswers: questionObj.acceptedAnswers || null,
    explanation: questionObj.explanation,
    userAnswer,
    mastered: false
  };

  if (!exists) {
    errorCollection.push(record);
  } else {
    Object.assign(exists, record);
  }
}

function markErrorAsMasteredIfExists(questionId) {
  const item = errorCollection.find(i => i.questionId === questionId);
  if (item) item.mastered = true;
}


function bindErrorCollectionEvents() {
  document.querySelectorAll("[data-retry]").forEach(btn => {
    btn.addEventListener("click", () => {
      openRetryPageByQuestionId(btn.dataset.retry);
    });
  });

  document.querySelectorAll("[data-explain]").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = errorCollection.find(q => q.questionId === btn.dataset.explain);
      if (!item) return;
      errorExplainContent.textContent = pickText(item.explanation);
      showModal(errorExplainOverlay);
    });
  });

  document.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      errorCollection = errorCollection.filter(item => item.questionId !== btn.dataset.remove);
      renderErrorCollection();
    });
  });
}

function openRetryPageByQuestionId(questionId) {
  const item = errorCollection.find(q => q.questionId === questionId);
  if (!item) return;

  retryQuestionId = questionId;
  retrySelectedAnswer = null;
  retryTopic.textContent = pickText(item.topicTitle);
  retryLevel.textContent = `${t("level")}: ${translateLevel(item.level)}`;
  retryCaption.textContent = pickText(item.caption);
  retryQuestionText.textContent = pickText(item.question);
  retryHintContent.textContent = pickText(item.explanation);
  retryHintPopup.classList.add("hidden");

  setFigureImage(item.topicKey, retryFigureImage, retryFigureFallback);

  retryOptionsList.innerHTML = "";

  pickText(item.options).forEach((option, index) => {
    const optionId = `retry-option-${item.questionId}-${index}`;
    const wrapper = document.createElement("label");
    wrapper.className = "option-item";
    wrapper.setAttribute("for", optionId);

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "retryOption";
    radio.id = optionId;
    radio.value = option;
    radio.addEventListener("change", () => {
      retrySelectedAnswer = option;
    });

    const text = document.createElement("span");
    text.className = "option-text";
    text.textContent = option;

    wrapper.appendChild(radio);
    wrapper.appendChild(text);
    retryOptionsList.appendChild(wrapper);
  });

  showPage("retry");
}

function handleRetrySubmit() {
  const item = errorCollection.find(q => q.questionId === retryQuestionId);
  if (!item) return;

  if (!retrySelectedAnswer) {
    showNotice(t("pleaseSelect"));
    return;
  }

  if (retrySelectedAnswer === pickText(item.correctAnswer)) {
    item.mastered = true;
    item.userAnswer = retrySelectedAnswer;
    updateQuestionProgress(item.questionId, true);
    playAnswerFeedbackSound(true);
    retryResultTitle.textContent = t("greatRetry");
    retryResultDesc.textContent = t("retryMarked");
    launchCelebrationBurst({ count: 24 });
    showModal(retryResultModal);
  } else {
    item.mastered = false;
    item.userAnswer = retrySelectedAnswer;
    updateQuestionProgress(item.questionId, false);
    playAnswerFeedbackSound(false);
    retryResultTitle.textContent = t("stillIncorrect");
    retryResultDesc.textContent = t("retryCorrectAnswer") + pickText(item.correctAnswer) + t("retryReview");
    showModal(retryResultModal);
  }
}

function refreshOpenModals() {
  if (!correctModal.classList.contains("hidden") && questions[currentQuestionIndex]) {
    correctModalText.textContent = t("correctPrefix") + pickText(questions[currentQuestionIndex].explanation);
  }
  if (!wrongModal.classList.contains("hidden") && questions[currentQuestionIndex]) {
    wrongTitle.textContent = t("incorrectPrefix") + getCorrectAnswer(questions[currentQuestionIndex]);
    wrongDesc.textContent = pickText(questions[currentQuestionIndex].explanation);
  }
  if (dangerConfirmModal && !dangerConfirmModal.classList.contains("hidden")) {
    renderDangerConfirmContent();
  }
}

function renderBreadcrumb() {
  const crumbs = [];

  if (quizEntryPage.classList.contains("active")) {
    crumbs.push({
      label: t("quiz"),
      action: () => showPage("quizEntry"),
      current: true
    });
  }

  if (topicPage.classList.contains("active")) {
    crumbs.push({
      label: t("quiz"),
      action: () => showPage("quizEntry")
    });
    crumbs.push({
      label: `${translateLevel(currentMenuLevel)} ${t("topics")}`,
      action: () => showPage("topic"),
      current: true
    });
  }

  if (quizPage.classList.contains("active")) {
    crumbs.push({
      label: t("quiz"),
      action: () => showPage("quizEntry")
    });
    crumbs.push({
      label: `${translateLevel(currentMenuLevel)} ${t("topics")}`,
      action: () => showPage("topic")
    });
    crumbs.push({
      label: currentTopicTitle() || t("topics"),
      action: () => showPage("topic")
    });
    crumbs.push({
      label: translateLevel(currentMode),
      action: null,
      current: true
    });
  }

  if (completePage.classList.contains("active")) {
    crumbs.push({
      label: t("quiz"),
      action: () => showPage("quizEntry")
    });
    crumbs.push({
      label: `${translateLevel(currentMenuLevel)} ${t("topics")}`,
      action: () => showPage("topic")
    });
    crumbs.push({
      label: currentTopicTitle() || t("topics"),
      action: () => showPage("topic")
    });
    crumbs.push({
      label: t("quizComplete"),
      action: null,
      current: true
    });
  }

  if (errorPage.classList.contains("active")) {
    crumbs.push({
      label: t("quiz"),
      action: () => showPage("quizEntry")
    });
    crumbs.push({
      label: t("errorCollection"),
      action: null,
      current: true
    });
  }

  if (retryPage.classList.contains("active")) {
    crumbs.push({
      label: t("quiz"),
      action: () => showPage("quizEntry")
    });
    crumbs.push({
      label: t("errorCollection"),
      action: () => showPage("error")
    });
    crumbs.push({
      label: t("retryQuestion"),
      action: null,
      current: true
    });
  }

  document.querySelectorAll(".breadcrumb-nav").forEach((nav) => {
    nav.innerHTML = "";

    if (crumbs.length) {
      const leadSep = document.createElement("span");
      leadSep.className = "breadcrumb-sep";
      leadSep.textContent = ">";
      nav.appendChild(leadSep);
    }

    crumbs.forEach((crumb, index) => {
      if (index > 0) {
        const sep = document.createElement("span");
        sep.className = "breadcrumb-sep";
        sep.textContent = ">";
        nav.appendChild(sep);
      }

      if (crumb.current || !crumb.action) {
        const span = document.createElement("span");
        span.textContent = crumb.label;
        nav.appendChild(span);
      } else {
        const btn = document.createElement("button");
        btn.className = "breadcrumb-link";
        btn.textContent = crumb.label;
        btn.addEventListener("click", crumb.action);
        nav.appendChild(btn);
      }
    });
  });
}
//changing
function animateAccordionToQuiz(cardEl, onFinish) {
  if (!cardEl || !pageZoomTransition) {
    onFinish();
    return;
  }

  const rect = cardEl.getBoundingClientRect();
  pageZoomTransition.classList.remove("hidden");
  pageZoomTransition.innerHTML = "";

  const clone = cardEl.cloneNode(true);
  clone.classList.add("zoom-clone");

  clone.style.left = `${rect.left}px`;
  clone.style.top = `${rect.top}px`;
  clone.style.width = `${rect.width}px`;
  clone.style.height = `${rect.height}px`;

  pageZoomTransition.appendChild(clone);

  requestAnimationFrame(() => {
    clone.style.left = "24px";
    clone.style.top = "110px";
    clone.style.width = `${window.innerWidth - 48}px`;
    clone.style.height = `${window.innerHeight - 150}px`;
    clone.style.borderRadius = "32px";
    clone.style.opacity = "0.08";
    clone.style.transform = "scale(1.03)";
  });

  setTimeout(() => {
    pageZoomTransition.classList.add("hidden");
    pageZoomTransition.innerHTML = "";
    onFinish();
  }, 560);
}

function ensureStackState(questionId) {
  if (!stackCardStates[questionId]) {
    stackCardStates[questionId] = {
      selectedAnswer: null,
      failCount: 0,
      hintShown: false,
      explainShown: false
    };
  }
  return stackCardStates[questionId];
}

function getErrorItemById(questionId) {
  return errorCollection.find(item => item.questionId === questionId);
}

function renderErrorCollection() {
  const stackScene = errorStackScene;
  const emptyState = emptyErrorState;

  if (!stackScene || !emptyState) return;

  stackScene.innerHTML = "";

  if (!errorCollection.length) {
    emptyState.classList.remove("hidden");
    stackScene.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  stackScene.classList.remove("hidden");

  const visibleCards = errorCollection.slice(0, 4);

  visibleCards.forEach((item, index) => {
    const card = createErrorStackCard(item, index, visibleCards.length);
    stackScene.appendChild(card);
  });

  bindErrorStackEvents();
}

function createErrorStackCard(item, index, total) {
  const state = ensureStackState(item.questionId);
  const depth = index;
  const offsetY = depth * 18;
  const scale = 1 - depth * 0.04;
  const opacity = Math.max(0.28, 1 - depth * 0.16);
  const zIndex = 1000 - index;
  const blur = depth * 0.25;
  const isTop = index === 0;

  const card = document.createElement("div");
  card.className = `error-stack-card ${isTop ? "is-top" : ""}`;
  card.dataset.questionId = item.questionId;
  card.style.zIndex = zIndex;
  card.style.opacity = opacity;
  card.style.filter = "none";
  card.style.pointerEvents = isTop ? "auto" : "none";
  card.style.transform = `translate(-50%, calc(-50% + ${offsetY}px)) scale(${scale})`;

  const isBlank = item.type === "blank" || item.level === "Challenge";

  const optionsHtml = isBlank
    ? `
      <div class="error-stack-blank-wrap">
        <input
          type="text"
          class="error-stack-blank-input"
          data-stack-blank-input
          value="${(state.selectedAnswer || "").replace(/"/g, "&quot;")}"
          placeholder="${currentLang === "en" ? "Type your answer here" : "请在这里输入答案"}"
        >
      </div>
    `
    : pickText(item.options).map(option => `
        <label class="error-stack-option ${state.selectedAnswer === option ? "selected" : ""}" data-stack-option="${option.replace(/"/g, '&quot;')}">
          <input type="radio" name="stack-option-${item.questionId}" value="${option}" ${state.selectedAnswer === option ? "checked" : ""}>
          <span class="error-stack-option-text">${option}</span>
        </label>
      `).join("");

  const imgSrc = topicImageMap[item.topicKey] || "";
  const hintText = pickText(item.explanation);

  card.innerHTML = `
    <div class="error-stack-topbar">
      <div class="error-stack-tag">${pickText(item.topicTitle)}</div>
      <div class="error-stack-progress">${index + 1} / ${errorCollection.length}</div>
    </div>

    <div class="error-stack-body">
      <div class="error-stack-figure">
        <div class="error-stack-figure-frame">
          ${
            imgSrc
              ? `<img src="${imgSrc}" alt="${pickText(item.topicTitle)}">`
              : `<div class="figure-placeholder">
                   <div class="diag diag-1"></div>
                   <div class="diag diag-2"></div>
                 </div>`
          }
        </div>
        <div class="error-stack-caption">${pickText(item.caption)}</div>
      </div>

      <div class="error-stack-question-side">
        <div class="error-stack-level">${t("level")}: ${translateLevel(item.level)}</div>
        <div class="error-stack-question">${pickText(item.question)}</div>

        <div class="error-stack-options">
          ${optionsHtml}
        </div>

        <div class="error-stack-hint ${state.hintShown ? "show" : ""}" data-stack-hint>
          ${state.hintShown ? hintText : ""}
        </div>

        <div class="error-stack-actions">
          <button class="error-stack-btn secondary" data-stack-explain="${item.questionId}">
            ${t("showExplanation")}
          </button>
          <button class="error-stack-btn primary" data-stack-submit="${item.questionId}">
            ${state.failCount === 0 ? t("submitRetry") : t("submit")}
          </button>
          <div class="error-stack-feedback" data-stack-feedback>
            ${state.failCount === 0 ? "" : `Attempt ${state.failCount + 1}`}
          </div>
        </div>
      </div>
    </div>
  `;

  return card;
}

function triggerCardTextFade(cardEl) {
  if (!cardEl) return;

  cardEl.classList.remove("card-text-fade");
  void cardEl.offsetWidth;
  cardEl.classList.add("card-text-fade");

  setTimeout(() => {
    cardEl.classList.remove("card-text-fade");
  }, 420);
}

function promoteRemainingCards({ animateIncomingTop = false } = {}) {
  const cards = Array.from(document.querySelectorAll(".error-stack-card"));
  const remaining = cards.filter(
    card =>
      !card.classList.contains("slide-left") &&
      !card.classList.contains("slide-right-requeue")
  );

  remaining.forEach((card, idx) => {
    card.classList.add("promote");
    applyStackPose(card, idx, idx === 0);

    if (animateIncomingTop && idx === 0) {
      requestAnimationFrame(() => triggerCardTextFade(card));
    }
  });
}
function applyStackPose(card, depth, isTop) {
  const offsetY = depth * 18;
  const scale = 1 - depth * 0.04;
  const opacity = Math.max(0.28, 1 - depth * 0.16);
  const blur = depth * 0.25;

  card.classList.toggle("is-top", isTop);
  card.style.zIndex = 1000 - depth;
  card.style.pointerEvents = isTop ? "auto" : "none";
  card.style.opacity = opacity;
  card.style.filter = "none";
  card.style.transform = `translate(-50%, calc(-50% + ${offsetY}px)) scale(${scale})`;
}


function bindErrorStackEvents() {
  const topCard = document.querySelector(".error-stack-card.is-top");
  if (!topCard) return;

  const questionId = topCard.dataset.questionId;
  activeErrorQuestionId = questionId;
  const state = ensureStackState(questionId);

  topCard.querySelectorAll(".error-stack-option").forEach(optionEl => {
    optionEl.addEventListener("click", () => {
      const value = optionEl.querySelector("input").value;
      state.selectedAnswer = value;

      topCard.querySelectorAll(".error-stack-option").forEach(el => el.classList.remove("selected"));
      optionEl.classList.add("selected");

      const radio = optionEl.querySelector("input");
      if (radio) radio.checked = true;
    });
  });

  const blankInput = topCard.querySelector("[data-stack-blank-input]");
  if (blankInput) {
    blankInput.addEventListener("input", () => {
      state.selectedAnswer = blankInput.value.trim();
    });
  }

  const explainBtn = topCard.querySelector("[data-stack-explain]");
  if (explainBtn) {
    explainBtn.addEventListener("click", () => {
      const item = getErrorItemById(questionId);
      if (!item) return;

      const hintBox = topCard.querySelector("[data-stack-hint]");
      state.hintShown = !state.hintShown;

      if (hintBox) {
        hintBox.textContent = pickText(item.explanation);
        hintBox.classList.toggle("show", state.hintShown);
      }
    });
  }

    const submitBtn = topCard.querySelector("[data-stack-submit]");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        handleStackCardSubmit(questionId, topCard);
      });
    }
  }

function handleStackCardSubmit(questionId, cardEl) {
  const item = getErrorItemById(questionId);
  const state = ensureStackState(questionId);
  if (!item || !cardEl) return;

  if (!state.selectedAnswer) {
    showNotice(t("pleaseSelect"));
    return;
  }

  const isBlank = item.type === "blank" || item.level === "Challenge";

  const isCorrect = isBlank
    ? (item.acceptedAnswers ? pickText(item.acceptedAnswers) : [pickText(item.correctAnswer)])
        .some(ans => normalizeAnswer(ans) === normalizeAnswer(state.selectedAnswer))
    : state.selectedAnswer === pickText(item.correctAnswer);
  const hintBox = cardEl.querySelector("[data-stack-hint]");

  item.userAnswer = state.selectedAnswer;

  if (isCorrect) {
    item.mastered = true;
    updateQuestionProgress(questionId, true);
    playAnswerFeedbackSound(true);
    deleteStackCardSuccess(questionId, cardEl);
    return;
  }

  state.failCount += 1;
  updateQuestionProgress(questionId, false);
  playAnswerFeedbackSound(false);

  if (state.failCount === 1) {
    state.hintShown = true;
    if (hintBox) {
      hintBox.textContent = pickText(item.explanation);
      hintBox.classList.add("show");
    }
    const feedback = cardEl.querySelector("[data-stack-feedback]");
    if (feedback) {
      feedback.textContent = currentLang === "en"
        ? "Hint unlocked. Try again."
        : "已自动触发提示，请再试一次。";
    }
    return;
  }

  state.failCount = 0;
  state.hintShown = false;
  state.selectedAnswer = null;
  requeueStackCard(questionId, cardEl);
}

function deleteStackCardSuccess(questionId, cardEl) {
  if (!cardEl) return;

  cardEl.classList.add("slide-left");
  promoteRemainingCards({ animateIncomingTop: true });

  setTimeout(() => {
    errorCollection = errorCollection.filter(item => item.questionId !== questionId);
    delete stackCardStates[questionId];

    renderErrorCollection();
  }, 520);
}

function requeueStackCard(questionId, cardEl) {
  if (!cardEl) return;

  cardEl.classList.add("slide-right-requeue");
  promoteRemainingCards({ animateIncomingTop: true });

  setTimeout(() => {
    const idx = errorCollection.findIndex(item => item.questionId === questionId);
    if (idx === -1) return;

    const [item] = errorCollection.splice(idx, 1);
    errorCollection.push(item);

    renderErrorCollection();
  }, 520);
}

function getEffectiveFontScale() {
  const baseScale = Number(fontSizeSlider.value || 100) / 100;
  const assistBoost = accessibilityToggle.checked ? 0.12 : 0;
  return baseScale + assistBoost;
}

function applyGlobalFontScale() {
  const scale = getEffectiveFontScale();
  document.documentElement.style.setProperty("--font-scale", scale.toFixed(2));
  fontSizeValue.textContent = `${Math.round(scale * 100)}%`;
}

//填空题
function isBlankQuestion(q) {
  return q && (q.type === "blank" || q.__level === "Challenge");
}

function normalizeAnswer(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");
}

function getAcceptedAnswers(q) {
  if (q.acceptedAnswers) return pickText(q.acceptedAnswers);
  return [pickText(q.correctAnswer)];
}

function hasAnswered(q) {
  if (isBlankQuestion(q)) {
    return blankAnswerInput && blankAnswerInput.value.trim() !== "";
  }
  return !!selectedAnswer;
}

function isQuestionCorrect(q) {
  if (isBlankQuestion(q)) {
    const userValue = blankAnswerInput.value;
    return getAcceptedAnswers(q).some(ans => normalizeAnswer(ans) === normalizeAnswer(userValue));
  }
  return selectedAnswer === getCorrectAnswer(q);
}
