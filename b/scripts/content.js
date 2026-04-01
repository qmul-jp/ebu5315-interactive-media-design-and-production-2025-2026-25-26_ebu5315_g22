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
        ask: "?"
      },
      lobby: {
        speech: "Hi! I am Circle, your little circle monster guide. Choose a game card in the center and I will guide you.",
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
          "I am the castle guard, and I am responsible for checking whether this gate lock is still working properly.",
          "Something feels wrong with the lock core, so I need your help to inspect it step by step.",
          "Please help me check the touch point, the radii, and the moving chord so we can confirm the lock is safe."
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
          "The circle engine under the tower has started slipping, and every gear depends on the next one.",
          "I need you to repair the machine step by step by checking the circle theorems hidden in each mechanism.",
          "Wake each gear in order so the whole engine can run smoothly again."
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
          "The lab is open, but the potion orders are piling up and every formula must go into the cauldron correctly.",
          "We need to match each order with the right circle formula before the mixture turns unstable.",
          "Follow the recipe list carefully so all three potion orders are completed in the right sequence."
        ],
        rules: [
          "Circle area: A = πr².",
          "Circumference: C = πD = 2πr.",
          "Sector area: (x/360) × πr².",
          "Arc length: (x/360) × 2πr.",
          "Segment area: Sector area - Triangle area.",
          "Triangle area in a segment setup: 1/2 r² sin x."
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
        ask: "?"
      },
      lobby: {
        speech: "嗨！我是小怪兽 Circle。点击中间任意游戏卡片，我会马上带你开始。",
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
          "我是这座城堡的守卫，平时负责检查这道门的锁是不是完好。",
          "我总觉得这颗锁芯现在有点不稳定，所以想请你和我一起按步骤检查一下。",
          "请帮我确认切点、半径和弦的位置关系都没有问题，这样我才能放心守好这道门。"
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
          "塔楼下方的圆形引擎开始打滑了，每一个齿轮都会牵动下一组结构。",
          "我需要你按顺序检查藏在机关里的圆定理，把这台机器一点点修好。",
          "依次唤醒每个齿轮，这样整台引擎才能重新稳定运转。"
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
          "实验室已经开工了，但药剂订单越来越多，每一个公式材料都不能放错。",
          "我们要把对应的圆公式准确投入坩埚，否则整锅药水都会变得不稳定。",
          "仔细按照配方顺序完成三份订单，今天的炼制任务才能顺利结束。"
        ],
        rules: [
          "圆面积：A = πr²。",
          "圆周长：C = πD = 2πr。",
          "扇形面积：(x/360) × πr²。",
          "弧长：(x/360) × 2πr。",
          "弓形面积：扇形面积 - 三角形面积。",
          "弓形相关三角形面积：1/2 r² sin x。"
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
