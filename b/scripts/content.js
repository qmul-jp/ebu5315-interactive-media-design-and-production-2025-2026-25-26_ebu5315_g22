window.GAME_CONTENT = {
  homeHref: "../home.html",
  languages: {
    en: {
      shell: {
        site: "GeomCircle GCSE",
        pageNames: { lobby: "Game Hall", tangent: "Tangent Lock", engine: "Circle Engine", potion: "Formula Potion Lab" },
        homeLabel: "Home",
        rulesLabel: "Rules",
        settingItems: ["Output Language", "Device Mode", "Voice Mode", "Font Size"],
        deviceModes: ["Day", "Night", "Eye Care"],
        fontSizes: ["Small", "Medium", "Large"],
        voiceOn: "On",
        voiceOff: "Off",
        contactTitle: "Contact Team",
        contactSend: "Send",
        ask: "?",
        auth: {
          title: "Create Your Account",
          subtitle: "Register or log in to save your progress.",
          username: "Username",
          usernamePlaceholder: "Enter your username",
          phone: "Phone",
          country: "Country",
          code: "Verification Code",
          codePlaceholder: "Enter the code",
          getCode: "Get Code",
          password: "Password",
          passwordPlaceholder: "Enter your password",
          usePassword: "Use password login",
          useCode: "Use verification code",
          register: "Register",
          login: "Log In",
          agreePrefix: "I have read and agree to the ",
          privacyLink: "Privacy Policy",
          agreeSuffix: ".",
          privacyTitle: "Privacy Policy",
          privacyBody: "We only use your registration details to verify your account, support sign-in, and protect your learning progress. Your information will not be shared outside the teaching service without permission.",
          countries: [
            { value: "+86", label: "China +86" },
            { value: "+44", label: "UK +44" },
            { value: "+1", label: "USA +1" }
          ]
        }
      },
      lobby: {
        speech: "Hi! I am Circle, your little circle monster guide. Choose a game card in the center and I will guide you.",
        speechNext: "Quick, click a circle to start the game!",
        cards: [
          { id: "tangent", title: "Tangent\nLock", stars: "★★★★★", desc: "Unlock the gate by tangent logic.", cta: "Start" },
          { id: "engine", title: "Circle\nEngine", stars: "★★★★★", desc: "Repair gears by circle theorems.", cta: "Start" },
          { id: "potion", title: "Formula\nPotion Lab", stars: "★★★★★", desc: "Brew potions with circle formulas.", cta: "Start" }
        ],
        rules: [
          "Left: monster guidance and hint.",
          "Center: one main playable area.",
          "Right: complete theorem notes for this page.",
          "No vertical scrolling on desktop."
        ],
        hint: "Hint"
      },
      tangent: {
        speech: "Use tangent operations in order. I will tell you what to do next in the message bar.",
        rulesTitle: "Lock Notes",
        introTitle: "The Locked Gate",
        introOk: "OK",
        introStory: [
          "Hi, welcome. I am Circle, the guardian of the city gate and your guide in this unlocking game.",
          "If you want to open the gate before you, luck alone will not be enough. You will need a little observation, a little patience, and the courage to try.",
          "Follow the clues and move forward slowly. Look around, notice the details, and perhaps in an unexpected moment, the closed gate will quietly open for you."
        ],
        guideByStep: {
          start: [
            "Rotate the tangent until it sits at a right angle to the radius. Watch for the right-angle mark near the touch point.",
            "Rotate the two radii around the centre and watch them with the chord. They always make an isosceles triangle.",
            "Move the chord position with X and Y, then rotate its angle. Watch the perpendicular bisector update from the chord's true midpoint."
          ],
          fail: [
            "This contact is still unstable. Slide the tangent and try another position.",
            "Spread the two radii apart a little more and observe the triangle they make with the chord.",
            "Move the chord farther and adjust the angle more clearly, then keep watching the perpendicular bisector."
          ],
          success: [
            "Great. Tangent contact is stable at a right angle with the radius.",
            "Good. No matter how the two radii turn, they stay equal, so the triangle is isosceles.",
            "Verified. As the chord moves, its perpendicular bisector still passes through the centre. The lock is open."
          ]
        },
        controlLabels: {
          tangentAngle: "Tangent angle",
          leftArm: "Radius A angle",
          rightArm: "Radius B angle",
          chordY: "Chord Y",
          chordX: "Chord X",
          chordAngle: "Chord angle"
        },
        rules: [
          "A TANGENT and a RADIUS meet at 90°. A tangent just touches one point on a circle and is exactly perpendicular to the radius at that point.",
          "TWO RADII form an ISOSCELES TRIANGLE because both sides are radii and therefore equal.",
          "The PERPENDICULAR BISECTOR of a CHORD passes through the CENTRE of the circle, no matter where the chord is drawn."
        ],
        doneTitle: "Tangent Lock",
        doneButtons: ["PLAY AGAIN", "GO BACK HOME", "NEXT GAME"],
        hint: "Hint",
        verify: "Verify",
        finish: "Finish"
      },
      engine: {
        speech: "Repair the gears one by one. Each successful theorem check powers the machine further.",
        rulesTitle: "Repair Notes",
        introTitle: "The Engine Room",
        introOk: "OK",
        introStory: [
          "Hi, I’m Circle. Here, I’m the mechanic of the engine room.",
          "The circle engine beyond the gate has been quiet for too long. Some gears have grown hesitant, and some parts no longer move in harmony.",
          "If you want to set it running again, you will need to understand how each mechanism connects, find the right pattern, and awaken them one by one. Don’t chase speed too quickly. What matters most is bringing every turn back to its proper place."
        ],
        controlLabels: {
          selectNodes: "Select 2 nodes:",
          rodAngle: "Rod angle",
          rodOffset: "Rod offset",
          inscribed: "Inscribed",
          central: "Central",
          oppositeA: "Opposite A",
          oppositeC: "Opposite C"
        },
        rules: [
          "The angle at the CENTRE is TWICE the angle at the CIRCUMFERENCE from the same chord endpoints.",
          "The ANGLE in a SEMICIRCLE is 90°.",
          "Angles in the SAME SEGMENT are EQUAL, and the two angles on opposite sides of a chord add to 180°.",
          "OPPOSITE ANGLES in a CYCLIC QUADRILATERAL add up to 180°.",
          "TANGENTS from the SAME external POINT are the SAME LENGTH.",
          "ALTERNATE SEGMENT THEOREM: the angle between a tangent and a chord equals the angle in the opposite segment."
        ],
        doneTitle: "Circle Engine",
        doneButtons: ["PLAY AGAIN", "GO BACK HOME", "NEXT GAME"],
        hint: "Hint",
        verify: "Verify",
        finish: "Finish"
      },
      potion: {
        speech: "Add formulas as potion ingredients. Order matters in the final order.",
        rulesTitle: "Formula Shelf",
        introTitle: "Potion Orders",
        introOk: "OK",
        introStory: [
          "Hi, I’m Circle, and this time I’m the formula keeper of the potion lab.",
          "The cauldrons, bottles, and recipe scrolls are all ready, but the true result depends on each formula you choose to place inside.",
          "This is not a room of force, and it is not a game of luck. It is a place for finding the most fitting answer within the confusion. Choose slowly, place carefully, and the next glow rising from the potion may be the sign that you found the right formula."
        ],
        rules: [
          'Circle area:<br>A = &pi;r<sup>2</sup>.',
          'Circumference:<br>C = &pi;D = 2&pi;r.',
          'Sector area:<br><span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">&pi;r<sup>2</sup></span>.',
          'Arc length:<br><span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">2&pi;r</span>.',
          'Segment area:<br><span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">&pi;r<sup>2</sup></span> - <span class="formula-frac"><span class="formula-frac-top">1</span><span class="formula-frac-bottom">2</span></span><span class="formula-term">r<sup>2</sup> sin x</span>.',
          'Triangle area in a segment setup:<br><span class="formula-frac"><span class="formula-frac-top">1</span><span class="formula-frac-bottom">2</span></span> r<sup>2</sup> sin x.'
        ],
        doneTitle: "Formula Potion Lab",
        doneButtons: ["PLAY AGAIN", "GO BACK HOME", "NEXT GAME"],
        hint: "Hint",
        verify: "Hint",
        finish: "Finish",
        orders: [
          "Order 1: Add A = πr².",
          "Order 2: Add Sector area = (x/360) × πr².",
          "Order 3: Add in order: Sector -> Triangle -> Segment."
        ]
      }
    },
    zh: {
      shell: {
        site: "GeomCircle GCSE",
        pageNames: { lobby: "游戏大厅", tangent: "切线开锁", engine: "圆形引擎", potion: "配方炼金实验室" },
        homeLabel: "首页",
        rulesLabel: "知识点",
        settingItems: ["输出语言", "设备模式", "语音模式", "字体大小"],
        deviceModes: ["日间", "夜间", "护眼"],
        fontSizes: ["小", "中", "大"],
        voiceOn: "开",
        voiceOff: "关",
        contactTitle: "联系团队",
        contactSend: "发送",
        ask: "?",
        auth: {
          title: "创建你的账号",
          subtitle: "注册或登录后可保存你的游戏进度。",
          username: "用户名",
          usernamePlaceholder: "请输入用户名",
          phone: "电话",
          country: "国家/地区",
          code: "验证码",
          codePlaceholder: "请输入验证码",
          getCode: "获取验证码",
          password: "密码",
          passwordPlaceholder: "请输入密码",
          usePassword: "切换为密码登录",
          useCode: "切换为验证码登录",
          register: "注册",
          login: "登录",
          agreePrefix: "我已阅读并同意",
          privacyLink: "《隐私条款》",
          agreeSuffix: "",
          privacyTitle: "隐私条款",
          privacyBody: "我们仅会使用你的注册信息进行账号验证、登录支持与学习进度保护，未经允许不会将信息分享至教学服务范围之外。",
          countries: [
            { value: "+86", label: "中国 +86" },
            { value: "+44", label: "英国 +44" },
            { value: "+1", label: "美国 +1" }
          ]
        }
      },
      lobby: {
        speech: "嗨！我是小怪兽 Circle。点击中间任意游戏卡片，我会马上带你开始。",
        speechNext: "快快点击圆圈开始游戏吧！",
        cards: [
          { id: "tangent", title: "切线\n之锁", stars: "★★★★★", desc: "用切线逻辑解开圆门锁。", cta: "进入" },
          { id: "engine", title: "圆形\n引擎", stars: "★★★★★", desc: "用圆的定理修复齿轮。", cta: "进入" },
          { id: "potion", title: "炼金\n实验室", stars: "★★★★★", desc: "用圆公式调配药剂。", cta: "进入" }
        ],
        rules: [
          "左侧：小怪兽引导与提示。",
          "中间：主要游戏操作区。",
          "右侧：本页完整定理与知识说明。",
          "桌面端不出现纵向滚动。"
        ],
        hint: "提示"
      },
      tangent: {
        speech: "按顺序完成切线相关操作，我会在消息栏告诉你下一步。",
        rulesTitle: "开锁手册",
        introTitle: "锁门前的校准",
        introOk: "OK",
        introStory: [
          "嗨，欢迎来到这里。我是 Circle，城门的守卫者，也是这场解锁游戏的引路人。",
          "想要打开眼前这扇门，你不能只靠运气，还需要一点观察力、一点耐心，还有一点敢于尝试的勇气。",
          "跟着线索慢慢前进吧，看看四周，想想细节，也许就在某个不经意的瞬间，紧闭的门就会为你悄悄打开。"
        ],
        guideByStep: {
          start: [
            "先旋转切线，让它和半径形成直角。接近正确位置时，切点旁会出现直角标记。",
            "再转动从圆心出发的两条半径，观察它们和弦组成的三角形始终是等腰三角形。",
            "最后用 X 和 Y 移动弦的位置，再调整弦的角度，观察它的垂直平分线如何变化。"
          ],
          fail: [
            "这个接触点还不稳定，再调整切线位置试试。",
            "把两条半径再拉开一点，继续观察它们和弦组成的三角形。",
            "把弦的位置和角度调得更明显一点，继续观察它的垂直平分线。"
          ],
          success: [
            "很好，切线与半径形成垂直，第一层稳定了。",
            "很好，无论两条半径怎么转，它们长度始终相等，所以这是等腰三角形。",
            "校验通过，弦在移动，但它的垂直平分线始终经过圆心，锁门已经解开。"
          ]
        },
        controlLabels: {
          tangentAngle: "切线角度",
          leftArm: "半径 A 角度",
          rightArm: "半径 B 角度",
          chordY: "弦位置 Y",
          chordX: "弦位置 X",
          chordAngle: "弦的角度"
        },
        rules: [
          "切线和半径在切点处相交成 90°。切线只接触圆上的一个点，并且与经过该点的半径垂直。",
          "两条半径组成等腰三角形，因为它们都是半径，长度相等。",
          "弦的垂直平分线一定经过圆心，不论这条弦画在圆的哪个位置。"
        ],
        doneTitle: "切线开锁",
        doneButtons: ["再玩一次", "返回大厅", "下一关"],
        hint: "提示",
        verify: "验证",
        finish: "完成"
      },
      engine: {
        speech: "一个一个修好齿轮。每次验证成功，机器都会更稳定一些。",
        rulesTitle: "修理手册",
        introTitle: "引擎室的修复",
        introOk: "OK",
        introStory: [
          "嗨，我是 Circle，这一层里，我是引擎室的维修员。",
          "城门之后的这台圆形引擎已经安静太久了，有些齿轮开始迟疑，有些结构也失去了原本的配合。",
          "想让它重新运转，你需要读懂每一个机关之间的联系，找到正确的规律，再把它们一一唤醒。别急着追求速度，真正重要的，是让每一次转动都回到正确的位置。"
        ],
        controlLabels: {
          selectNodes: "选择 2 个圆周节点：",
          rodAngle: "校准杆角度",
          rodOffset: "校准杆偏移",
          inscribed: "圆周角",
          central: "圆心角",
          oppositeA: "对角 A",
          oppositeC: "对角 C"
        },
        rules: [
          "同弦所对的圆心角是圆周角的两倍。",
          "半圆上的圆周角恒为 90°。",
          "同弧所对的圆周角相等，并且弦两侧对应角之和为 180°。",
          "圆内接四边形的对角和为 180°。",
          "从同一个圆外点引出的两条切线长度相等。",
          "弦切角定理：切线与弦的夹角，等于对侧弧上的圆周角。"
        ],
        doneTitle: "圆形引擎",
        doneButtons: ["再玩一次", "返回大厅", "下一关"],
        hint: "提示",
        verify: "验证",
        finish: "完成"
      },
      potion: {
        speech: "把公式当成药水材料加入，第三单必须严格按顺序。",
        rulesTitle: "炼金配方",
        introTitle: "药剂订单",
        introOk: "OK",
        introStory: [
          "嗨，我是 Circle，这一次我是药剂实验室的配方管理员。",
          "桌上的坩埚、药瓶和记录卷轴都已经准备好了，但真正决定结果的，是你放进去的每一道公式。",
          "这里不靠蛮力，也不靠运气，而是要在混乱里分辨出最合适的答案。慢慢选，认真放，说不定下一次药水泛起的光，就正好证明你找对了配方。"
        ],
        rules: [
          '圆面积：<br>A = &pi;r<sup>2</sup>。',
          '圆周长：<br>C = &pi;D = 2&pi;r。',
          '扇形面积：<br><span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">&pi;r<sup>2</sup></span>。',
          '弧长：<br><span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">2&pi;r</span>。',
          '弓形面积：<br><span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">&pi;r<sup>2</sup></span> - <span class="formula-frac"><span class="formula-frac-top">1</span><span class="formula-frac-bottom">2</span></span><span class="formula-term">r<sup>2</sup> sin x</span>。',
          '弓形相关三角形面积：<br><span class="formula-frac"><span class="formula-frac-top">1</span><span class="formula-frac-bottom">2</span></span> r<sup>2</sup> sin x。'
        ],
        doneTitle: "配方炼金实验室",
        doneButtons: ["再玩一次", "返回大厅", "下一关"],
        hint: "提示",
        verify: "提示",
        finish: "完成",
        orders: [
          "订单 1：加入 A = πr²。",
          "订单 2：加入 扇形面积 = (x/360) × πr²。",
          "订单 3：按顺序加入：扇形 -> 三角形 -> 弓形。"
        ]
      }
    }
  }
};
