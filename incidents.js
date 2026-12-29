// VAR Check — incident bank
// crowd = pre-set fan-poll percentages (sum to 100). Swap for real votes later with a backend.
const INCIDENTS = [
  {
    comp: "Premier League", minute: "98'", score: "1-1",
    title: "Last kick of the game",
    desc: "A cross drops into the box. The defender goes for an acrobatic clearance but his boot catches the striker in the chest. High foot, studs showing. The ref waves play on.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "NO PENALTY",
    note: "Ref ruled it a natural follow-through. VAR checked and stuck with the on-field call.",
    crowd: { "PENALTY": 54, "NO PENALTY": 38, "YELLOW": 8 },
    visual: "highboot"
  },
  {
    comp: "Euro 2024", minute: "107'", score: "1-1",
    title: "Handball in extra time",
    desc: "A shot deflects up and strikes the defender's outstretched arm inside the box. His arm is away from his body but he is turning away from the ball. No penalty given.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "NO PENALTY",
    note: "Ref and VAR decided the arm was in a natural position for the turn. No penalty.",
    crowd: { "PENALTY": 61, "NO PENALTY": 33, "YELLOW": 6 },
    visual: "handball"
  },
  {
    comp: "Euro 2024", minute: "15'", score: "0-0",
    title: "Early spot kick",
    desc: "The striker cuts inside and his boot connects with the defender's trailing foot. He goes down. The ref points to the spot.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "PENALTY",
    note: "Ref saw contact and gave the penalty. VAR did not overturn it.",
    crowd: { "PENALTY": 41, "NO PENALTY": 55, "YELLOW": 4 },
    visual: "tackle"
  },
  {
    comp: "Premier League", minute: "6'", score: "0-0",
    title: "Derby collision",
    desc: "The keeper races out and clatters into the defender, knee-high, nowhere near the ball. The defender is hurt. The ref gives nothing.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "NO CARD",
    note: "Ref did not even book the keeper. VAR did not intervene.",
    crowd: { "RED": 71, "YELLOW": 22, "NO CARD": 7 },
    visual: "keeper"
  },
  {
    comp: "World Cup 2010", minute: "120+1'", score: "1-1",
    title: "Handball on the line",
    desc: "A header is going in. The defender on the line punches it away with his hand. The ref points to the spot.",
    options: ["RED + PEN", "PEN ONLY", "NO PEN"],
    actual: "RED + PEN",
    note: "Denying a goal with a handball on the line = red card + penalty.",
    crowd: { "RED + PEN": 78, "PEN ONLY": 20, "NO PEN": 2 },
    visual: "line"
  },
  {
    comp: "World Cup 2010", minute: "90+3'", score: "1-1",
    title: "The decisive goal",
    desc: "The attacker controls the ball with his hand, squares it, and his teammate taps in. The goal is given.",
    options: ["FREE KICK", "GOAL"],
    actual: "GOAL",
    note: "The ref missed the handball. The goal stood — no VAR in 2009.",
    crowd: { "FREE KICK": 82, "GOAL": 18 },
    visual: "handball"
  },
  {
    comp: "World Cup 1986", minute: "51'", score: "0-0",
    title: "The Hand of God",
    desc: "The attacker rises with the keeper and punches the ball into the net with his fist. The goal is given.",
    options: ["HANDBALL", "GOAL"],
    actual: "GOAL",
    note: "Goal stood. The ref never saw the handball.",
    crowd: { "HANDBALL": 68, "GOAL": 32 },
    visual: "handball"
  },
  {
    comp: "World Cup 2014", minute: "90+4'", score: "1-2",
    title: "Late tumble",
    desc: "The winger cuts into the box, there is minimal contact, and he goes down. The ref gives a penalty.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "PENALTY",
    note: "Ref gave the penalty. VAR did not exist at the time.",
    crowd: { "PENALTY": 44, "NO PENALTY": 52, "YELLOW": 4 },
    visual: "dive"
  },
  {
    comp: "Champions League 2018", minute: "26'", score: "0-0",
    title: "Tangle in the box",
    desc: "Defender and striker tangle, the striker lands awkwardly on his shoulder. The ref gives a yellow card.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "YELLOW",
    note: "Ref booked the defender. No red — the tangle was judged careless, not dangerous.",
    crowd: { "RED": 48, "YELLOW": 42, "NO CARD": 10 },
    visual: "tackle"
  },
  {
    comp: "World Cup 1998", minute: "47'", score: "0-0",
    title: "Retaliation",
    desc: "Off the ball, the player kicks out at an opponent's leg. The ref sends him off.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "RED",
    note: "Off-the-ball kick out = red card. Clear.",
    crowd: { "RED": 72, "YELLOW": 24, "NO CARD": 4 },
    visual: "stamp"
  },
  {
    comp: "World Cup 2006", minute: "62'", score: "0-0",
    title: "Stamp",
    desc: "Off the ball, the player stands down on his opponent's groin. The ref sends him off.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "RED",
    note: "Clear red card for violent conduct.",
    crowd: { "RED": 61, "YELLOW": 35, "NO CARD": 4 },
    visual: "stamp"
  },
  {
    comp: "Premier League", minute: "34'", score: "0-0",
    title: "Shirt pull",
    desc: "The defender grabs the attacker's shirt in the box and the attacker goes down. The ref waves it away.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "NO PENALTY",
    note: "Ref judged the pull not enough to bring him down. VAR agreed.",
    crowd: { "PENALTY": 57, "NO PENALTY": 39, "YELLOW": 4 },
    visual: "pull"
  },
  {
    comp: "Premier League", minute: "78'", score: "2-1",
    title: "Elbow",
    desc: "Jumping for a header, the attacker's elbow catches the defender in the face. The ref books him.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "YELLOW",
    note: "Ref judged it careless, not deliberate. Yellow card.",
    crowd: { "RED": 33, "YELLOW": 58, "NO CARD": 9 },
    visual: "header"
  },
  {
    comp: "La Liga", minute: "55'", score: "1-0",
    title: "Offside?",
    desc: "The attacker times his run and looks level with the last defender. The goal is given.",
    options: ["GOAL", "OFFSIDE", "FREE KICK"],
    actual: "GOAL",
    note: "Onside. Goal stands.",
    crowd: { "GOAL": 47, "OFFSIDE": 49, "FREE KICK": 4 },
    visual: "offside"
  },
  {
    comp: "Serie A", minute: "88'", score: "1-1",
    title: "Keeper clatters striker",
    desc: "The keeper comes out, takes the striker's legs, no contact with the ball. The ref gives a penalty and a yellow card.",
    options: ["PEN + RED", "PEN + YELLOW", "NO PEN"],
    actual: "PEN + YELLOW",
    note: "Ref judged the keeper made a genuine attempt for the ball. Penalty + yellow.",
    crowd: { "PEN + RED": 39, "PEN + YELLOW": 51, "NO PEN": 10 },
    visual: "keeper"
  },
  {
    comp: "Bundesliga", minute: "23'", score: "0-0",
    title: "Handball?",
    desc: "A shot from point-blank range hits the defender's arm. His arm is by his side. No penalty given.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "NO PENALTY",
    note: "Arm by his side, no time to react. Play on.",
    crowd: { "PENALTY": 44, "NO PENALTY": 52, "YELLOW": 4 },
    visual: "handball"
  },
  {
    comp: "Champions League", minute: "90+2'", score: "2-2",
    title: "Dive?",
    desc: "The attacker goes down in the box with no contact. The ref gives a penalty.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "PENALTY",
    note: "Ref saw contact. VAR did not overturn it.",
    crowd: { "PENALTY": 31, "NO PENALTY": 63, "YELLOW": 6 },
    visual: "dive"
  },
  {
    comp: "Premier League", minute: "67'", score: "0-1",
    title: "Two-footed tackle",
    desc: "The defender lunges in, both feet off the ground, wins the ball but follows through on the opponent's ankle. The ref sends him off.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "RED",
    note: "Excessive force, both feet off the ground. Red card.",
    crowd: { "RED": 68, "YELLOW": 28, "NO CARD": 4 },
    visual: "tackle"
  },
  {
    comp: "Euro 2024", minute: "78'", score: "1-1",
    title: "Offside or not?",
    desc: "The attacker's shoulder appears just beyond the last defender as the ball is played. The goal is disallowed.",
    options: ["GOAL", "OFFSIDE", "FREE KICK"],
    actual: "OFFSIDE",
    note: "Semi-automated offside flagged the shoulder. Goal disallowed.",
    crowd: { "GOAL": 38, "OFFSIDE": 57, "FREE KICK": 5 },
    visual: "offside"
  },
  {
    comp: "World Cup", minute: "84'", score: "2-1",
    title: "Penalty or dive?",
    desc: "The attacker cuts inside, the defender's leg is out, and the attacker goes over it. The ref gives nothing.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "NO PENALTY",
    note: "Ref judged no contact. Play on.",
    crowd: { "PENALTY": 48, "NO PENALTY": 47, "YELLOW": 5 },
    visual: "dive"
  },
  {
    comp: "Premier League", minute: "12'", score: "0-0",
    title: "Early red?",
    desc: "The defender pulls back the attacker clean through on goal. The ref sends him off.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "RED",
    note: "Denying an obvious goal-scoring opportunity = red card.",
    crowd: { "RED": 64, "YELLOW": 32, "NO CARD": 4 },
    visual: "pull"
  },
  {
    comp: "La Liga", minute: "73'", score: "1-0",
    title: "Handball in the area",
    desc: "The ball strikes the defender's arm as he turns away. His arm is not extended. No penalty given.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "NO PENALTY",
    note: "Arm not extended, turning away. No penalty.",
    crowd: { "PENALTY": 41, "NO PENALTY": 55, "YELLOW": 4 },
    visual: "handball"
  },
  {
    comp: "Champions League", minute: "45+1'", score: "0-0",
    title: "Scissor tackle",
    desc: "The defender goes through the back of the attacker, catching both legs. The ref gives a yellow card.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "YELLOW",
    note: "Ref judged it reckless, not serious foul play. Yellow.",
    crowd: { "RED": 44, "YELLOW": 50, "NO CARD": 6 },
    visual: "tackle"
  },
  {
    comp: "Serie A", minute: "90+5'", score: "0-0",
    title: "Last-second penalty",
    desc: "The attacker heads the ball and the defender's arm blocks it in the box. The ref points to the spot.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "PENALTY",
    note: "Arm in an unnatural position, blocked a goal-bound header. Penalty.",
    crowd: { "PENALTY": 72, "NO PENALTY": 24, "YELLOW": 4 },
    visual: "handball"
  },
  {
    comp: "Premier League", minute: "38'", score: "1-0",
    title: "Keeper error",
    desc: "The keeper fumbles the ball, the striker taps in, but the striker's boot is high. The goal is given.",
    options: ["GOAL", "FOUL", "OFFSIDE"],
    actual: "GOAL",
    note: "No foul — the keeper lost the ball. Goal stands.",
    crowd: { "GOAL": 63, "FOUL": 33, "OFFSIDE": 4 },
    visual: "keeper"
  },
  {
    comp: "World Cup", minute: "70'", score: "1-1",
    title: "Arm in face",
    desc: "The defender's arm catches the attacker in the face challenging for a header. No penalty given.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "NO PENALTY",
    note: "Ref judged it a natural jumping motion. Play on.",
    crowd: { "PENALTY": 36, "NO PENALTY": 58, "YELLOW": 6 },
    visual: "header"
  },
  {
    comp: "Euro 2024", minute: "33'", score: "0-0",
    title: "Tactical foul",
    desc: "The midfielder trips the attacker on the counter, no attempt at the ball. The ref gives a yellow card.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "YELLOW",
    note: "Stopping a promising attack = yellow card.",
    crowd: { "RED": 28, "YELLOW": 68, "NO CARD": 4 },
    visual: "tackle"
  },
  {
    comp: "Bundesliga", minute: "80'", score: "2-0",
    title: "Handball in the wall",
    desc: "A free kick hits the defender's arm in the wall. His arm is above his shoulder. No penalty given.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "NO PENALTY",
    note: "Ref judged the arm was protecting the face. Play on.",
    crowd: { "PENALTY": 47, "NO PENALTY": 49, "YELLOW": 4 },
    visual: "handball"
  },
  {
    comp: "Premier League", minute: "61'", score: "0-0",
    title: "Late lunge",
    desc: "The defender slides in and catches the attacker's ankle after the ball is gone. The ref gives a yellow card.",
    options: ["RED", "YELLOW", "NO CARD"],
    actual: "YELLOW",
    note: "Late and reckless, but not excessive force. Yellow.",
    crowd: { "RED": 41, "YELLOW": 53, "NO CARD": 6 },
    visual: "tackle"
  },
  {
    comp: "Champions League", minute: "88'", score: "1-1",
    title: "Push in the back",
    desc: "The defender shoves the attacker in the back in the box and the attacker goes down. The ref gives a penalty.",
    options: ["PENALTY", "NO PENALTY", "YELLOW"],
    actual: "PENALTY",
    note: "Clear push in the back. Penalty.",
    crowd: { "PENALTY": 66, "NO PENALTY": 30, "YELLOW": 4 },
    visual: "shove"
  }
];
