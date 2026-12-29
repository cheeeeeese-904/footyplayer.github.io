const INCIDENTS = [
  {
    "comp": "Premier League",
    "minute": "98'",
    "score": "1-1",
    "title": "Last kick of the game",
    "desc": "A cross drops into the box. The defender goes for an acrobatic clearance but his boot catches the striker in the chest. High foot, studs showing. The ref waves play on.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Ref ruled it a natural follow-through. VAR checked and stuck with the on-field call.",
    "crowd": {
      "PENALTY": 54,
      "NO PENALTY": 38,
      "YELLOW": 8
    },
    "visual": "highboot"
  },
  {
    "comp": "Euro 2024",
    "minute": "107'",
    "score": "1-1",
    "title": "Handball in extra time",
    "desc": "A shot deflects up and strikes the defender's outstretched arm inside the box. His arm is away from his body but he is turning away from the ball. No penalty given.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Ref and VAR decided the arm was in a natural position for the turn. No penalty.",
    "crowd": {
      "PENALTY": 61,
      "NO PENALTY": 33,
      "YELLOW": 6
    },
    "visual": "handball"
  },
  {
    "comp": "Euro 2024",
    "minute": "15'",
    "score": "0-0",
    "title": "Early spot kick",
    "desc": "The striker cuts inside and his boot connects with the defender's trailing foot. He goes down. The ref points to the spot.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "PENALTY",
    "note": "Ref saw contact and gave the penalty. VAR did not overturn it.",
    "crowd": {
      "PENALTY": 41,
      "NO PENALTY": 55,
      "YELLOW": 4
    },
    "visual": "tackle"
  },
  {
    "comp": "Premier League",
    "minute": "6'",
    "score": "0-0",
    "title": "Derby collision",
    "desc": "The keeper races out and clatters into the defender, knee-high, nowhere near the ball. The defender is hurt. The ref gives nothing.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "NO CARD",
    "note": "Ref did not even book the keeper. VAR did not intervene.",
    "crowd": {
      "RED": 71,
      "YELLOW": 22,
      "NO CARD": 7
    },
    "visual": "keeper"
  },
  {
    "comp": "World Cup 2010",
    "minute": "120+1'",
    "score": "1-1",
    "title": "Handball on the line",
    "desc": "A header is going in. The defender on the line punches it away with his hand. The ref points to the spot.",
    "options": [
      "RED + PEN",
      "PEN ONLY",
      "NO PEN"
    ],
    "actual": "RED + PEN",
    "note": "Denying a goal with a handball on the line = red card + penalty.",
    "crowd": {
      "RED + PEN": 78,
      "PEN ONLY": 20,
      "NO PEN": 2
    },
    "visual": "line"
  },
  {
    "comp": "World Cup 2010",
    "minute": "90+3'",
    "score": "1-1",
    "title": "The decisive goal",
    "desc": "The attacker controls the ball with his hand, squares it, and his teammate taps in. The goal is given.",
    "options": [
      "FREE KICK",
      "GOAL"
    ],
    "actual": "GOAL",
    "note": "The ref missed the handball. The goal stood — no VAR in 2009.",
    "crowd": {
      "FREE KICK": 82,
      "GOAL": 18
    },
    "visual": "handball"
  },
  {
    "comp": "World Cup 1986",
    "minute": "51'",
    "score": "0-0",
    "title": "The Hand of God",
    "desc": "The attacker rises with the keeper and punches the ball into the net with his fist. The goal is given.",
    "options": [
      "HANDBALL",
      "GOAL"
    ],
    "actual": "GOAL",
    "note": "Goal stood. The ref never saw the handball.",
    "crowd": {
      "HANDBALL": 68,
      "GOAL": 32
    },
    "visual": "handball"
  },
  {
    "comp": "World Cup 2014",
    "minute": "90+4'",
    "score": "1-2",
    "title": "Late tumble",
    "desc": "The winger cuts into the box, there is minimal contact, and he goes down. The ref gives a penalty.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "PENALTY",
    "note": "Ref gave the penalty. VAR did not exist at the time.",
    "crowd": {
      "PENALTY": 44,
      "NO PENALTY": 52,
      "YELLOW": 4
    },
    "visual": "dive"
  },
  {
    "comp": "Champions League 2018",
    "minute": "26'",
    "score": "0-0",
    "title": "Tangle in the box",
    "desc": "Defender and striker tangle, the striker lands awkwardly on his shoulder. The ref gives a yellow card.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "YELLOW",
    "note": "Ref booked the defender. No red — the tangle was judged careless, not dangerous.",
    "crowd": {
      "RED": 48,
      "YELLOW": 42,
      "NO CARD": 10
    },
    "visual": "tackle"
  },
  {
    "comp": "World Cup 1998",
    "minute": "47'",
    "score": "0-0",
    "title": "Retaliation",
    "desc": "Off the ball, the player kicks out at an opponent's leg. The ref sends him off.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "RED",
    "note": "Off-the-ball kick out = red card. Clear.",
    "crowd": {
      "RED": 72,
      "YELLOW": 24,
      "NO CARD": 4
    },
    "visual": "stamp"
  },
  {
    "comp": "World Cup 2006",
    "minute": "62'",
    "score": "0-0",
    "title": "Stamp",
    "desc": "Off the ball, the player stands down on his opponent's groin. The ref sends him off.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "RED",
    "note": "Clear red card for violent conduct.",
    "crowd": {
      "RED": 61,
      "YELLOW": 35,
      "NO CARD": 4
    },
    "visual": "stamp"
  },
  {
    "comp": "Premier League",
    "minute": "34'",
    "score": "0-0",
    "title": "Shirt pull",
    "desc": "The defender grabs the attacker's shirt in the box and the attacker goes down. The ref waves it away.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Ref judged the pull not enough to bring him down. VAR agreed.",
    "crowd": {
      "PENALTY": 57,
      "NO PENALTY": 39,
      "YELLOW": 4
    },
    "visual": "pull"
  },
  {
    "comp": "Premier League",
    "minute": "78'",
    "score": "2-1",
    "title": "Elbow",
    "desc": "Jumping for a header, the attacker's elbow catches the defender in the face. The ref books him.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "YELLOW",
    "note": "Ref judged it careless, not deliberate. Yellow card.",
    "crowd": {
      "RED": 33,
      "YELLOW": 58,
      "NO CARD": 9
    },
    "visual": "header"
  },
  {
    "comp": "La Liga",
    "minute": "55'",
    "score": "1-0",
    "title": "Offside?",
    "desc": "The attacker times his run and looks level with the last defender. The goal is given.",
    "options": [
      "GOAL",
      "OFFSIDE",
      "FREE KICK"
    ],
    "actual": "GOAL",
    "note": "Onside. Goal stands.",
    "crowd": {
      "GOAL": 47,
      "OFFSIDE": 49,
      "FREE KICK": 4
    },
    "visual": "offside"
  },
  {
    "comp": "Serie A",
    "minute": "88'",
    "score": "1-1",
    "title": "Keeper clatters striker",
    "desc": "The keeper comes out, takes the striker's legs, no contact with the ball. The ref gives a penalty and a yellow card.",
    "options": [
      "PEN + RED",
      "PEN + YELLOW",
      "NO PEN"
    ],
    "actual": "PEN + YELLOW",
    "note": "Ref judged the keeper made a genuine attempt for the ball. Penalty + yellow.",
    "crowd": {
      "PEN + RED": 39,
      "PEN + YELLOW": 51,
      "NO PEN": 10
    },
    "visual": "keeper"
  },
  {
    "comp": "Bundesliga",
    "minute": "23'",
    "score": "0-0",
    "title": "Handball?",
    "desc": "A shot from point-blank range hits the defender's arm. His arm is by his side. No penalty given.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Arm by his side, no time to react. Play on.",
    "crowd": {
      "PENALTY": 44,
      "NO PENALTY": 52,
      "YELLOW": 4
    },
    "visual": "handball"
  },
  {
    "comp": "Champions League",
    "minute": "90+2'",
    "score": "2-2",
    "title": "Dive?",
    "desc": "The attacker goes down in the box with no contact. The ref gives a penalty.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "PENALTY",
    "note": "Ref saw contact. VAR did not overturn it.",
    "crowd": {
      "PENALTY": 31,
      "NO PENALTY": 63,
      "YELLOW": 6
    },
    "visual": "dive"
  },
  {
    "comp": "Premier League",
    "minute": "67'",
    "score": "0-1",
    "title": "Two-footed tackle",
    "desc": "The defender lunges in, both feet off the ground, wins the ball but follows through on the opponent's ankle. The ref sends him off.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "RED",
    "note": "Excessive force, both feet off the ground. Red card.",
    "crowd": {
      "RED": 68,
      "YELLOW": 28,
      "NO CARD": 4
    },
    "visual": "tackle"
  },
  {
    "comp": "Euro 2024",
    "minute": "78'",
    "score": "1-1",
    "title": "Offside or not?",
    "desc": "The attacker's shoulder appears just beyond the last defender as the ball is played. The goal is disallowed.",
    "options": [
      "GOAL",
      "OFFSIDE",
      "FREE KICK"
    ],
    "actual": "OFFSIDE",
    "note": "Semi-automated offside flagged the shoulder. Goal disallowed.",
    "crowd": {
      "GOAL": 38,
      "OFFSIDE": 57,
      "FREE KICK": 5
    },
    "visual": "offside"
  },
  {
    "comp": "World Cup",
    "minute": "84'",
    "score": "2-1",
    "title": "Penalty or dive?",
    "desc": "The attacker cuts inside, the defender's leg is out, and the attacker goes over it. The ref gives nothing.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Ref judged no contact. Play on.",
    "crowd": {
      "PENALTY": 48,
      "NO PENALTY": 47,
      "YELLOW": 5
    },
    "visual": "dive"
  },
  {
    "comp": "Premier League",
    "minute": "12'",
    "score": "0-0",
    "title": "Early red?",
    "desc": "The defender pulls back the attacker clean through on goal. The ref sends him off.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "RED",
    "note": "Denying an obvious goal-scoring opportunity = red card.",
    "crowd": {
      "RED": 64,
      "YELLOW": 32,
      "NO CARD": 4
    },
    "visual": "pull"
  },
  {
    "comp": "La Liga",
    "minute": "73'",
    "score": "1-0",
    "title": "Handball in the area",
    "desc": "The ball strikes the defender's arm as he turns away. His arm is not extended. No penalty given.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Arm not extended, turning away. No penalty.",
    "crowd": {
      "PENALTY": 41,
      "NO PENALTY": 55,
      "YELLOW": 4
    },
    "visual": "handball"
  },
  {
    "comp": "Champions League",
    "minute": "45+1'",
    "score": "0-0",
    "title": "Scissor tackle",
    "desc": "The defender goes through the back of the attacker, catching both legs. The ref gives a yellow card.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "YELLOW",
    "note": "Ref judged it reckless, not serious foul play. Yellow.",
    "crowd": {
      "RED": 44,
      "YELLOW": 50,
      "NO CARD": 6
    },
    "visual": "tackle"
  },
  {
    "comp": "Serie A",
    "minute": "90+5'",
    "score": "0-0",
    "title": "Last-second penalty",
    "desc": "The attacker heads the ball and the defender's arm blocks it in the box. The ref points to the spot.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "PENALTY",
    "note": "Arm in an unnatural position, blocked a goal-bound header. Penalty.",
    "crowd": {
      "PENALTY": 72,
      "NO PENALTY": 24,
      "YELLOW": 4
    },
    "visual": "handball"
  },
  {
    "comp": "Premier League",
    "minute": "38'",
    "score": "1-0",
    "title": "Keeper error",
    "desc": "The keeper fumbles the ball, the striker taps in, but the striker's boot is high. The goal is given.",
    "options": [
      "GOAL",
      "FOUL",
      "OFFSIDE"
    ],
    "actual": "GOAL",
    "note": "No foul — the keeper lost the ball. Goal stands.",
    "crowd": {
      "GOAL": 63,
      "FOUL": 33,
      "OFFSIDE": 4
    },
    "visual": "keeper"
  },
  {
    "comp": "World Cup",
    "minute": "70'",
    "score": "1-1",
    "title": "Arm in face",
    "desc": "The defender's arm catches the attacker in the face challenging for a header. No penalty given.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Ref judged it a natural jumping motion. Play on.",
    "crowd": {
      "PENALTY": 36,
      "NO PENALTY": 58,
      "YELLOW": 6
    },
    "visual": "header"
  },
  {
    "comp": "Euro 2024",
    "minute": "33'",
    "score": "0-0",
    "title": "Tactical foul",
    "desc": "The midfielder trips the attacker on the counter, no attempt at the ball. The ref gives a yellow card.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "YELLOW",
    "note": "Stopping a promising attack = yellow card.",
    "crowd": {
      "RED": 28,
      "YELLOW": 68,
      "NO CARD": 4
    },
    "visual": "tackle"
  },
  {
    "comp": "Bundesliga",
    "minute": "80'",
    "score": "2-0",
    "title": "Handball in the wall",
    "desc": "A free kick hits the defender's arm in the wall. His arm is above his shoulder. No penalty given.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Ref judged the arm was protecting the face. Play on.",
    "crowd": {
      "PENALTY": 47,
      "NO PENALTY": 49,
      "YELLOW": 4
    },
    "visual": "handball"
  },
  {
    "comp": "Premier League",
    "minute": "61'",
    "score": "0-0",
    "title": "Late lunge",
    "desc": "The defender slides in and catches the attacker's ankle after the ball is gone. The ref gives a yellow card.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "YELLOW",
    "note": "Late and reckless, but not excessive force. Yellow.",
    "crowd": {
      "RED": 41,
      "YELLOW": 53,
      "NO CARD": 6
    },
    "visual": "tackle"
  },
  {
    "comp": "Champions League",
    "minute": "88'",
    "score": "1-1",
    "title": "Push in the back",
    "desc": "The defender shoves the attacker in the back in the box and the attacker goes down. The ref gives a penalty.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "PENALTY",
    "note": "Clear push in the back. Penalty.",
    "crowd": {
      "PENALTY": 66,
      "NO PENALTY": 30,
      "YELLOW": 4
    },
    "visual": "shove"
  },
  {
    "comp": "World Cup 1986 · QF",
    "minute": "51",
    "score": "0-0",
    "title": "The Hand of God",
    "desc": "Maradona rises with the keeper and punches the ball into the net with his fist. The referee gives the goal. England players surround him — nothing changes.",
    "options": [
      "GOAL",
      "HANDBALL",
      "FREE KICK"
    ],
    "actual": "GOAL",
    "note": "The ref never saw the handball. Goal stood — no VAR in 1986.",
    "crowd": {
      "GOAL": 18,
      "HANDBALL": 78,
      "FREE KICK": 4
    },
    "visual": "handball",
    "search": "Maradona Hand of God 1986 Argentina England",
    "yt": "-ccNkksrfls"
  },
  {
    "comp": "World Cup 2006 · Final",
    "minute": "110",
    "score": "1-1",
    "title": "The headbutt",
    "desc": "Off the ball, Zidane turns and headbutts Materazzi in the chest. The referee does not see it — the fourth official does, and Zidane is sent off in his last ever match.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "RED",
    "note": "Off-the-ball violent conduct — red card, spotted by the fourth official.",
    "crowd": {
      "RED": 93,
      "YELLOW": 5,
      "NO CARD": 2
    },
    "visual": "stamp",
    "search": "Zidane headbutt Materazzi 2006 World Cup final red card",
    "yt": "KJiwzNDX3wI"
  },
  {
    "comp": "World Cup 2010 · QF",
    "minute": "120+1",
    "score": "1-1",
    "title": "Suarez on the line",
    "desc": "The Ghana header is going in. Suarez, on the line, punches it away with both hands. The ref sends him off and points to the spot.",
    "options": [
      "RED + PEN",
      "PEN ONLY",
      "NO PEN"
    ],
    "actual": "RED + PEN",
    "note": "Denying a goal with a deliberate handball = red card + penalty. Gyan missed the penalty.",
    "crowd": {
      "RED + PEN": 84,
      "PEN ONLY": 13,
      "NO PEN": 3
    },
    "visual": "line",
    "search": "Suarez handball Ghana 2010 World Cup red card",
    "yt": "1wRUHnXGa2g"
  },
  {
    "comp": "WC 2010 Playoff",
    "minute": "104",
    "score": "1-1",
    "title": "Henry handball",
    "desc": "Henry controls a free kick with his hand, then squares it for Gallas to head France into the World Cup. The ref gives the goal; Ireland are out.",
    "options": [
      "GOAL",
      "FREE KICK",
      "OFFSIDE"
    ],
    "actual": "GOAL",
    "note": "The ref and linesman missed the handball. Goal stood — no VAR in 2009.",
    "crowd": {
      "GOAL": 7,
      "FREE KICK": 89,
      "OFFSIDE": 4
    },
    "visual": "handball",
    "search": "Henry handball Ireland 2009 World Cup playoff",
    "yt": "xSZxik7CUg8"
  },
  {
    "comp": "World Cup 2010 · R16",
    "minute": "38",
    "score": "1-2",
    "title": "The ghost goal",
    "desc": "The lob from Lampard beats the keeper and drops over the line — clearly in. The ref waves play on. England go in 2-1 down and lose 4-1.",
    "options": [
      "GOAL",
      "NO GOAL"
    ],
    "actual": "NO GOAL",
    "note": "The ref and linesman did not see it cross. Goal not given — no goal-line technology in 2010.",
    "crowd": {
      "GOAL": 95,
      "NO GOAL": 5
    },
    "visual": "offside",
    "search": "Lampard ghost goal Germany 2010 World Cup",
    "yt": "gcAH4Qm5M84"
  },
  {
    "comp": "World Cup 1982 · SF",
    "minute": "57",
    "score": "1-1",
    "title": "Schumacher on Battiston",
    "desc": "Battiston is clean through. Schumacher charges out and smashes into him, knocking him out cold. The ref gives a goal kick — no foul, no card.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "NO CARD",
    "note": "The ref did not even give a foul. One of the most infamous non-decisions ever.",
    "crowd": {
      "RED": 82,
      "YELLOW": 14,
      "NO CARD": 4
    },
    "visual": "keeper",
    "search": "Schumacher Battiston 1982 World Cup foul",
    "yt": "lSnGCoFKKRA"
  },
  {
    "comp": "World Cup 2006 · QF",
    "minute": "62",
    "score": "0-0",
    "title": "Rooney stamp",
    "desc": "Rooney is tangled with Carvalho, loses the ball, and stamps down on him. Ronaldo protests. The ref sends Rooney off.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "RED",
    "note": "Stamp on an opponent = violent conduct. Red card.",
    "crowd": {
      "RED": 71,
      "YELLOW": 24,
      "NO CARD": 5
    },
    "visual": "stamp",
    "search": "Rooney red card Portugal 2006 World Cup Carvalho",
    "yt": "yGxtYsmcAlA"
  },
  {
    "comp": "World Cup 1998 · R16",
    "minute": "47",
    "score": "2-2",
    "title": "Beckham flick",
    "desc": "On the ground, Beckham flicks his leg up at Simeone, barely touching him. Simeone goes down. The ref shows Beckham a straight red.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "RED",
    "note": "Ref judged it a kick out. Red card — England go out on penalties.",
    "crowd": {
      "RED": 44,
      "YELLOW": 39,
      "NO CARD": 17
    },
    "visual": "stamp",
    "search": "Beckham red card Argentina 1998 World Cup",
    "yt": "zWsEuczNj48"
  },
  {
    "comp": "World Cup 2010 · Final",
    "minute": "28",
    "score": "0-0",
    "title": "De Jong kung-fu kick",
    "desc": "De Jong flies in with a high boot and plants it in the chest of Xabi Alonso. The ref gives a yellow card.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "YELLOW",
    "note": "Ref judged it reckless, not violent. Yellow card — widely argued it should have been red.",
    "crowd": {
      "RED": 68,
      "YELLOW": 28,
      "NO CARD": 4
    },
    "visual": "highboot",
    "search": "De Jong kung fu Alonso 2010 World Cup final",
    "yt": "AcIicsfW660"
  },
  {
    "comp": "Euro 2024 · QF",
    "minute": "90+",
    "score": "1-1",
    "title": "Cucurella handball",
    "desc": "The shot from Musiala strikes the outstretched arm of Cucurella in the box. The ref waves it away — no penalty. Germany are furious.",
    "options": [
      "PENALTY",
      "NO PENALTY",
      "YELLOW"
    ],
    "actual": "NO PENALTY",
    "note": "Ref and VAR judged the arm was not making him unnaturally bigger. No penalty.",
    "crowd": {
      "PENALTY": 58,
      "NO PENALTY": 37,
      "YELLOW": 5
    },
    "visual": "handball",
    "search": "Cucurella handball Germany Euro 2024 penalty",
    "yt": "qoSP-tXBEOY"
  },
  {
    "comp": "World Cup 2026 · QF",
    "minute": "72",
    "score": "1-1",
    "title": "Red for simulation",
    "desc": "Embolo goes down in the box under minimal contact. Under the new FIFA directive on flopping, the referee does not just wave it away — he sends Embolo off.",
    "options": [
      "RED",
      "YELLOW",
      "NO CARD"
    ],
    "actual": "RED",
    "note": "New FIFA directive: simulation in the box is a straight red, not a booking. Embolo off.",
    "crowd": {
      "RED": 46,
      "YELLOW": 38,
      "NO CARD": 16
    },
    "visual": "dive",
    "yt": "52Zkx3q7PNY",
    "ytStart": 6,
    "ytEnd": 13,
    "search": "Embolo red card Argentina 2026 World Cup simulation"
  }
];
