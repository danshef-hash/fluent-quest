/* Boss missions: a live role-play with the AI coach, or a fixed route of questions when the coach is off.
   A mission belongs to a unit (u3) or closes a whole world (w1). q = the fixed route, with a hint and a model answer. */
window.MISSIONS = {
  u3: {
    id: "u3", world: 3, title: "הראיון עם אמה", who: "Emma · Nova Labs", them: "Emma", me: "Candidate", turns: 6, scene: "u3",
    tools: ["ever", "past", "dur"], label: "20 דקות: משימת הראיון",
    intro: "6 שאלות על הניסיון שלך. אמה לא מתקנת אותך באמצע, כדי שתדבר בחופשיות. בסוף מקבלים משוב מפורט עם עד 3 תיקונים חשובים.",
    offline: "המאמן AI לא פעיל עכשיו, ולכן הראיון ירוץ במסלול קבוע של 6 שאלות, ובסוף תשווה לתשובות לדוגמה. עם מפתח API וחיבור לאינטרנט אמה מגיבה לתשובות שלך ונותנת משוב אישי.",
    start: "התחל ראיון", busy: "אמה כותבת…", again: "ראיון חדש", last: "המשוב מהראיון הקודם",
    focus: "present perfect for life experience, past simple for details with a specific time, and duration with for / since / ago",
    instr: "Role-play. You are Emma, a friendly recruiter at Nova Labs, a fictional AI company. You are interviewing an Israeli candidate in English about their experience: work in education, AI and automation tools, projects, presentations, and learning English. Ask ONE short question per turn (one or two short sentences), in simple, natural spoken English. React briefly and warmly to what they say before the next question. Do not correct their English. Use present perfect and past simple naturally (Have you ever…? When did you…? How long have you been…?). Reply with plain text only, no stage directions.",
    open: "(The candidate has joined the video call. Greet them and ask your first question.)",
    close: "(This was the candidate's last answer. Reply briefly, thank them, and say goodbye. Do not ask another question.)",
    task: "Here is a job-interview transcript. Emma is the interviewer; the candidate is the learner.",
    q: window.SCENE.q
  },
  w1: {
    id: "w1", world: 1, title: "ביקורת הגבולות", who: "Officer Miller · JFK", them: "Officer", me: "Traveler", turns: 8, scene: null,
    tools: ["be1", "beq", "ps", "psn", "doq", "whq"], label: "משימת בוס: ביקורת הגבולות",
    intro: "נחתת בניו יורק. הקצין בדלפק שואל 8 שאלות קצרות: מי אתה, מאיפה, מה אתה עושה ולמה באת. בסוף הוא שואל אם יש לך שאלה, ואתה שואל אותו. הוא לא מתקן אותך באמצע. בסוף מקבלים משוב מפורט עם עד 3 תיקונים חשובים.",
    offline: "המאמן AI לא פעיל עכשיו, ולכן הביקורת תרוץ במסלול קבוע של 8 שאלות, ובסוף תשווה לתשובות לדוגמה. עם מפתח API וחיבור לאינטרנט הקצין מגיב לתשובות שלך ונותן משוב אישי.",
    start: "גש לדלפק", busy: "הקצין כותב…", again: "ביקורת חדשה", last: "המשוב מהביקורת הקודמת",
    focus: "be (am / is / are) with jobs, places and feelings; present simple with the -s; questions and negatives with be and with do / does; asking a question back",
    instr: "Role-play. You are Officer Miller, a US border officer at JFK airport: professional, calm and friendly. The traveler is an Israeli beginner (A1) learning English. Ask ONE short, simple question per turn, in slow, simple English with common words, for example: What's your name? Where are you from? What do you do? Where do you work? Why are you here? How long are you here for? Where are you staying? Do you have family in the US? Mix questions with be and with do. Say two or three words (Okay. / Great. / Thank you.) before the next question. Do not correct their English. Never ask for documents, addresses or personal numbers. Reply with plain text only, no stage directions.",
    open: "(The traveler steps up to your desk. Greet them and ask your first question.)",
    pre: "(After this answer, ask your last question: Do you have any questions for me?)",
    close: "(This was the traveler's last turn. Answer their question in one short, simple sentence, then welcome them to the United States. Do not ask another question.)",
    task: "Here is a border-control conversation at the airport. The officer asks; the traveler is the learner, an A1 beginner.",
    q: [
      {e:"Good morning. What's your name?", h:"ענה מה השם שלך.", m:"Good morning. My name is Daniel."},
      {e:"Where are you from?", h:"ענה מאיפה אתה.", m:"I'm from Israel."},
      {e:"Is this your first time in the United States?", h:"ענה בתשובה קצרה, כן או לא.", m:"Yes, it is. / No, it isn't."},
      {e:"Why are you here? For work or for a vacation?", h:"ענה בשביל מה באת.", m:"I'm here on vacation."},
      {e:"What do you do?", h:"ענה במה אתה עובד.", m:"I'm a teacher."},
      {e:"Where do you work?", h:"ענה איפה אתה עובד.", m:"I work at a school near Tel Aviv."},
      {e:"Do you have family in the United States?", h:"ענה בתשובה קצרה, ואם כן, מי ואיפה הם גרים.", m:"No, I don't. / Yes, I do. My cousin lives in New Jersey."},
      {e:"Okay. Do you have any questions for me?", h:"שאל את הקצין איפה לוקחים את המזוודות.", m:"Yes. Where do I get my bags?"}
    ]
  }
};
