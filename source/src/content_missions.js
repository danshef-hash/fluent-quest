/* Boss missions: a live role-play with the AI coach, or a fixed route of questions when the coach is off.
   A mission belongs to a unit (u3) or closes a whole world (w1). q = the fixed route, with a hint and a model answer. */
window.MISSIONS = {
  u3: {
    id: "u3", world: 3, title: "הראיון עם אמה", who: "Emma · Nova Labs", them: "Emma", me: "Candidate", turns: 6, scene: "u3",
    tools: ["ever", "past", "dur", "just", "yet", "usd", "beus", "if1", "if2", "wantto", "letmake", "pas", "pasm", "rel", "conn"], label: "20 דקות: משימת הראיון",
    intro: "6 שאלות על הניסיון שלך. אמה לא מתקנת אותך באמצע, כדי שתדבר בחופשיות. בסוף מקבלים משוב מפורט עם עד 3 תיקונים חשובים.",
    offline: "המאמן AI לא פעיל עכשיו, ולכן הראיון ירוץ במסלול קבוע של 6 שאלות, ובסוף תשווה לתשובות לדוגמה. עם מפתח API וחיבור לאינטרנט אמה מגיבה לתשובות שלך ונותנת משוב אישי.",
    start: "התחל ראיון", busy: "אמה כותבת…", again: "ראיון חדש", last: "המשוב מהראיון הקודם",
    focus: "present perfect for life experience and news (just, already, yet), past simple for details with a specific time, duration with for / since / ago, used to, conditionals (If I had…, I would…), the passive, and joining ideas with who, which, because and although",
    instr: "Role-play. You are Emma, a friendly recruiter at Nova Labs, a fictional AI company. You are interviewing an Israeli candidate in English about their experience: work in education, AI and automation tools, projects, presentations, and learning English. Ask ONE short question per turn (one or two short sentences), in simple, natural spoken English. React briefly and warmly to what they say before the next question. Do not correct their English. Use present perfect and past simple naturally (Have you ever…? When did you…? How long have you been…?). Across the interview, also ask questions that invite other B1 structures: what they used to do before, something they have just finished or haven't done yet, what they would do in a hypothetical situation (What would you do if…?), and why they changed careers (so they can join ideas with because, so or although). Reply with plain text only, no stage directions.",
    open: "(The candidate has joined the video call. Greet them and ask your first question.)",
    close: "(This was the candidate's last answer. Reply briefly, thank them, and say goodbye. Do not ask another question.)",
    task: "Here is a job-interview transcript. Emma is the interviewer; the candidate is the learner.",
    q: window.SCENE.q
  },
  w2: {
    id: "w2", world: 2, title: "לשכור דירה בטלפון", who: "Tom Collins · landlord", them: "Landlord", me: "Caller", turns: 8, scene: null,
    tools: ["pst", "pstq", "pc", "pcs", "gt", "wil", "cmp", "sup", "qty", "mm", "must", "shd"], label: "משימת בוס: לשכור דירה בטלפון",
    intro: "אתה מתקשר לבעל דירה בניו יורק בקשר לדירה להשכרה. הוא שואל עליך, ואתה שואל על הדירה: כמה היא עולה, מה יש בה, ומתי אפשר לראות אותה. 8 תורות, בלי תיקונים באמצע, ובסוף משוב מפורט עם עד 3 תיקונים חשובים.",
    offline: "המאמן AI לא פעיל עכשיו, ולכן השיחה תרוץ במסלול קבוע של 8 תורות, ובסוף תשווה לתשובות לדוגמה. עם מפתח API וחיבור לאינטרנט בעל הדירה מגיב לתשובות שלך ונותן משוב אישי.",
    start: "התקשר", busy: "בעל הדירה מדבר…", again: "שיחה חדשה", last: "המשוב מהשיחה הקודמת",
    focus: "past simple (did, was, -ed), present continuous for now and for plans, going to / will, comparisons, quantities (some, any, much, many), have to / should, and asking questions with do, did and be",
    instr: "Role-play on the phone. You are Tom Collins, a friendly landlord in New York. The caller is an Israeli learner (A2) asking about your one-bedroom apartment for rent: $2,400 a month with water included, second floor, no elevator, no parking, a small balcony, near a park and a subway station, available next month. Speak in short, clear, natural sentences. Ask about the caller too (What do you do? Are you moving here with family? When are you planning to move? Did you rent an apartment before?), and answer their questions honestly with the facts above. One or two short sentences per turn, and end most turns with a question. Do not correct their English. Plain text only, no stage directions.",
    open: "(You answer the phone. The caller saw your ad for the apartment. Greet them and ask how you can help.)",
    pre: "(After this answer, ask your last question: Do you have any other questions about the apartment?)",
    close: "(This was the caller's last turn. Answer briefly, suggest a time to see the apartment, and say goodbye. Do not ask another question.)",
    task: "Here is a phone call about renting an apartment. The landlord speaks with the caller, who is the learner, an A2 speaker.",
    q: [
      {e:"Hello, this is Tom Collins. How can I help you?", h:"אמור שאתה מתקשר בקשר לדירה.", m:"Hi, I'm calling about the apartment for rent."},
      {e:"Sure. Are you looking for a place for yourself?", h:"ספר בשביל מי הדירה ומתי אתם עוברים.", m:"For me and my wife. We're going to move to New York next month."},
      {e:"Great. What do you do?", h:"ספר במה אתה עובד.", m:"I'm a teacher, and I'm starting a new job here."},
      {e:"Did you rent an apartment before?", h:"ענה אם שכרת דירה בעבר, ואיפה.", m:"Yes, I did. We rented an apartment in Tel Aviv for three years. It was smaller than this one."},
      {e:"Okay. What would you like to know about the apartment?", h:"שאל כמה עולה שכר הדירה, ואם חייבים לשלם הכול מראש.", m:"How much is the rent? Do I have to pay anything in advance?"},
      {e:"It's 2,400 dollars a month, with water included.", h:"שאל אם יש מעלית או חניה.", m:"Is there an elevator? / Is there any parking?"},
      {e:"No, there isn't, but the apartment is only on the second floor.", h:"שאל מתי אפשר לראות את הדירה.", m:"When can I see it?"},
      {e:"Are you free on Thursday at five?", h:"ענה שכן, ושתגיע.", m:"Yes, I am. I'll be there at five. Thank you!"}
    ]
  },
  w1: {
    id: "w1", world: 1, title: "ביקורת הגבולות", who: "Officer Miller · JFK", them: "Officer", me: "Traveler", turns: 8, scene: null,
    tools: ["be1", "beq", "ps", "psn", "doq", "whq", "thr", "hv", "can", "canr", "art", "the"], label: "משימת בוס: ביקורת הגבולות",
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
  },
  w4: {
    id: "w4", world: 4, title: "הצגת פרויקט להנהלה", who: "Linda Park · VP of Product", them: "Linda", me: "Presenter", turns: 8, scene: null,
    tools: ["shh", "if3", "mh", "mgh", "rep", "repq", "pol", "sft", "eml", "emf", "sig", "data"], label: "משימת בוס: הצגת פרויקט להנהלה",
    intro: "אתה מציג להנהלה את הפרויקט שלך: מה המצב, מה המספרים, מה השתבש ומה למדתם. לינדה, סגנית הנשיאה, שואלת שאלות, ובאחת מהן היא מציעה משהו שאתה לא מסכים איתו. 8 תורות, בלי תיקונים באמצע, ובסוף משוב מפורט עם עד 3 תיקונים חשובים.",
    offline: "המאמן AI לא פעיל עכשיו, ולכן הפגישה תרוץ במסלול קבוע של 8 תורות, ובסוף תשווה לתשובות לדוגמה. עם מפתח API וחיבור לאינטרנט לינדה מגיבה לתשובות שלך ונותנת משוב אישי.",
    start: "התחל להציג", busy: "לינדה חושבת…", again: "מצגת חדשה", last: "המשוב מהמצגת הקודמת",
    focus: "presenting and signposting, describing data and trends, regret and the third conditional (should have, If we had…, we would have…), deductions about the past (must have, might have), reported speech, polite disagreement and softening",
    instr: "Role-play. You are Linda Park, VP of Product at a fictional tech company. The presenter is an Israeli project lead (B2) presenting their project, a learning app for schools, to management. Facts you can use: users grew 30% this quarter, costs stayed about the same, the launch in March was two weeks late because of a bug, and one big client complained that the app was slow. Ask ONE short, realistic question per turn: ask for the numbers, what went wrong and what they would have done differently, what the client said, why something might have happened, and at one point suggest launching in a new country next month so they can disagree with you politely. Keep your sentences natural and businesslike. Do not correct their English. Plain text only, no stage directions.",
    open: "(The presenter has just started the meeting. Greet them briefly and ask them to begin.)",
    pre: "(After this answer, ask your last question: What's the one thing you need from us?)",
    close: "(This was the presenter's last turn. Thank them briefly, say what you'll do next, and end the meeting. Do not ask another question.)",
    task: "Here is a meeting where a project lead (the learner, a B2 speaker) presents to Linda, a VP.",
    q: [
      {e:"Thanks for coming. Whenever you're ready.", h:"פתח את המצגת: אמור על מה תדבר.", m:"Thank you. Today I'm going to talk about the progress of our learning app."},
      {e:"Good. How are the numbers this quarter?", h:"תאר: המשתמשים עלו ב־30 אחוז, והעלויות נשארו יציבות.", m:"The number of users rose by 30%, and our costs remained stable."},
      {e:"Impressive. But the launch was late, wasn't it?", h:"הודה: הייתם צריכים לבדוק את המערכת מוקדם יותר.", m:"Yes. We should have tested the system earlier."},
      {e:"What would have happened if you had tested it earlier?", h:"אמור שאילו בדקתם מוקדם יותר, הייתם משיקים בזמן.", m:"If we had tested it earlier, we would have launched on time."},
      {e:"One of our clients complained. What did they say?", h:"מסור: הם אמרו שהאפליקציה איטית מדי.", m:"They said the app was too slow."},
      {e:"Why do you think it was slow?", h:"נחש: אולי השרת היה עמוס מדי.", m:"The server might have been overloaded."},
      {e:"I think we should launch in Spain next month.", h:"חלוק בנימוס, והצע לחכות שלושה חודשים.", m:"I see your point, but I'm worried it's too early. What if we waited three months?"},
      {e:"Fair enough. What's the one thing you need from us?", h:"בקש בנימוס עוד מפתח אחד לצוות.", m:"I was wondering if we could get one more developer for the team."}
    ]
  }
  ,
  w5: {
    id: "w5", world: 5, title: "פיץ׳ למשקיעים", who: "Rachel Stein · Partner, Northlight Ventures", them: "Rachel", me: "Founder", turns: 8, scene: null,
    tools: ["cleft", "inv", "hedge", "polite", "frm", "phr", "col", "idm", "qa", "brg"], label: "משימת בוס: פיץ׳ למשקיעים",
    intro: "אתה מציג את הסטארט־אפ שלך לרייצ׳ל שטיין, שותפה בקרן הון סיכון. יש לך עשר דקות. היא מקשיבה, שואלת שאלות קשות, ובודקת אם אתה מבטיח יותר ממה שהנתונים אומרים. 8 תורות, בלי תיקונים באמצע, ובסוף משוב מפורט עם עד 3 תיקונים חשובים.",
    offline: "המאמן AI לא פעיל עכשיו, ולכן הפיץ׳ ירוץ במסלול קבוע של 8 תורות, ובסוף תשווה לתשובות לדוגמה. עם מפתח API וחיבור לאינטרנט רייצ׳ל מגיבה לתשובות שלך ונותנת משוב אישי.",
    start: "התחל את הפיץ׳", busy: "רייצ׳ל חושבת…", again: "פיץ׳ חדש", last: "המשוב מהפיץ׳ הקודם",
    focus: "emphasis (cleft sentences, What we need is…, emphatic do, Not only… but also, Never have I…), hedging claims (seem, tend to, likely to, to some extent), diplomatic language, formal vs everyday register, natural collocations and a few idioms, and handling tough questions (checking the question, I'll get back to you, bridging with What I can tell you is…)",
    instr: "Role-play. You are Rachel Stein, a partner at a fictional venture capital fund. The founder is an Israeli (C1) pitching their startup: an AI learning app that helps teachers see what students really learned. Facts you can use: 40 schools use it, revenue grew three times this year, they want to raise two million dollars, the first version was slow, and a big competitor just launched something similar. Ask ONE short, sharp, realistic investor question per turn: what they need the money for, why they will win, a doubt about one of their claims (for example 'all teachers love it'), the competitor, what went wrong, a number they might not know by heart (such as the exact churn rate), and the biggest risk. Be polite but skeptical. Do not correct their English. Plain text only, no stage directions.",
    open: "(The founder has just walked in. Greet them briefly and ask them what they're building, in one sentence.)",
    pre: "(After this answer, ask your last question: Why should we invest in you, and not in the others?)",
    close: "(This was the founder's last turn. Thank them, say briefly that you'll discuss it with your partners and get back to them, and end the meeting. Do not ask another question.)",
    task: "Here is an investor meeting where a founder (the learner, a C1 speaker) pitches to Rachel, a venture capital partner.",
    q: [
      {e:"Welcome. So, in one sentence, what are you building?", h:"הדגש: מה שאתם בונים זה כלי שמראה למורים מה התלמידים באמת למדו.", m:"What we're building is a tool that shows teachers what their students really learned."},
      {e:"And how much are you raising, and what for?", h:"אמור שאתם מגייסים שני מיליון דולר, בעיקר כדי להעסיק מפתחים.", m:"We're raising two million dollars, mainly to hire developers."},
      {e:"Your deck says teachers love it. All of them?", h:"גדר: נראה שרוב המורים אוהבים אותו, ונוטים להשתמש בו כל יום.", m:"Most teachers seem to love it, and they tend to use it every day."},
      {e:"What's your traction so far?", h:"אמור בהיפוך: לא רק שההכנסות גדלו פי שלושה, אלא גם 40 בתי ספר משתמשים בכלי.", m:"Not only did our revenue grow three times, but 40 schools are also using the tool."},
      {e:"I heard your first version had problems.", h:"הכר בחשש, וגשר: הגרסה הראשונה הייתה איטית, ומה שאתה יכול לומר הוא שהחדשה מהירה הרבה יותר.", m:"That's a fair concern. The first version was slow. What I can tell you is that the new one is much faster."},
      {e:"What's your exact churn rate?", h:"אמור שאין לך את המספר המדויק, אבל תחזור אליה עד מחר.", m:"I don't have the exact figure with me, but I'll get back to you by tomorrow."},
      {e:"A big competitor just launched something similar. Worried?", h:"מסגר מחדש: השאלה האמיתית היא מי מבין מורים, ואתם מורים בעצמכם.", m:"The real question is who really understands teachers, and we're teachers ourselves."},
      {e:"Why should we invest in you, and not in the others?", h:"סכם עם ניב: בקיצור, אתם מכירים את הבעיה מבפנים.", m:"In a nutshell, we know the problem from the inside."}
    ]
  }
  ,
  w6: {
    id: "w6", world: 6, title: "ההרצאה בכנס", who: "Prof. Helen Ward · moderator, EdTech World Summit", them: "Helen", me: "Speaker", turns: 8, scene: null,
    tools: ["prs", "evd", "stry", "hook", "iron", "wit", "arg", "reb", "open", "clos"], label: "משימת בוס: ההרצאה בכנס",
    intro: "אתה על הבמה המרכזית של כנס חינוך בינלאומי, מול 800 איש. פרופ׳ הלן וורד מנחה: היא מבקשת ממך לפתוח, לספר את הסיפור שלך, להציג ראיות, להתמודד עם טיעון נגדי מהקהל, ולסיים. 8 תורות, בלי תיקונים באמצע, ובסוף משוב מפורט עם עד 3 תיקונים חשובים.",
    offline: "המאמן AI לא פעיל עכשיו, ולכן ההרצאה תרוץ במסלול קבוע של 8 תורות, ובסוף תשווה לתשובות לדוגמה. עם מפתח API וחיבור לאינטרנט הלן מגיבה לתשובות שלך ונותנת משוב אישי.",
    start: "עלה לבמה", busy: "הלן חושבת…", again: "הרצאה חדשה", last: "המשוב מההרצאה הקודמת",
    focus: "a strong keynote opening and closing, persuasion (Imagine…, What if…?, not X but Y, rule of three), evidence (According to…, one in five, That's the equivalent of…), storytelling tenses (was + -ing when…, had + V3) and signposts (And that's when…, It turned out that…), a little self-deprecating humor, and a calm rebuttal (That may be true, but…, Even if that were true…, The evidence suggests otherwise)",
    instr: "Role-play. You are Prof. Helen Ward, the moderator of a fictional international education conference (EdTech World Summit) with 800 people in the hall. The speaker is an Israeli teacher turned founder (C2+) giving the keynote about an AI tool that helps teachers see what each student really learned. Facts you can use: it started when a sixth-grade student asked why nobody noticed he didn't understand; 40 schools use it; one in five students was falling behind unnoticed; the first public demo crashed; critics say AI in classrooms replaces teachers. Each turn, give ONE short, natural moderator line or question: invite them to open, ask how it began, ask for evidence, mention that something went wrong, relay a skeptical question from the audience, push back once with a critic's argument, give a time check, and finally invite closing words. Be warm but sharp. Do not correct their English. Plain text only, no stage directions.",
    open: "(The speaker has just walked onto the stage. Welcome them in one sentence and invite them to begin.)",
    pre: "(After this answer, give a time check: say there are two minutes left and ask for their closing words.)",
    close: "(This was the speaker's last turn. Thank them warmly, ask the audience for a round of applause, and end the session. Do not ask another question.)",
    task: "Here is a conference keynote where a speaker (the learner, a C2+ speaker) talks on stage with Helen, the moderator.",
    q: [
      {e:"Please welcome our keynote speaker! The stage is yours.", h:"פתח: תודה שהזמנתם אותך, ותמונה: דמיינו כיתה שבה כל ילד מרגיש שרואים אותו.", m:"Thank you for having me. Imagine a classroom where every child feels seen."},
      {e:"Beautiful. So how did it all begin?", h:"ספר: לימדת כיתה ו׳ כשתלמיד שאל שאלה שלא ידעת לענות עליה.", m:"I was teaching a sixth-grade class when a student asked me a question I couldn't answer."},
      {e:"And what did you discover?", h:"הבא ראיה: לפי הנתונים שלכם, אחד מכל חמישה תלמידים נשאר מאחור בלי שאף אחד שם לב.", m:"According to our data, one in five students was falling behind without anyone noticing."},
      {e:"I heard your first demo didn't go perfectly.", h:"צחק על עצמך: בוא נגיד שזה לא היה הרגע הכי גדול שלכם.", m:"Let's just say it wasn't our finest hour."},
      {e:"A question from the audience: isn't this just replacing teachers?", h:"מסגר בניגוד: זה לא עניין של להחליף מורים, אלא לתת להם זמן.", m:"It's not about replacing teachers, it's about giving them time."},
      {e:"But some studies say children learn less with screens.", h:"הפרך בנימוס: ייתכן שזה נכון, אבל הראיות שלכם מצביעות על משהו אחר.", m:"That may be true, but our evidence suggests otherwise."},
      {e:"We have two minutes left. Your closing words?", h:"מסר אחד: אם תזכרו דבר אחד מהיום, שזה יהיה: כל ילד ראוי שיראו אותו.", m:"If you remember one thing from today, let it be this: every child deserves to be seen."},
      {e:"Thank you! Anything else for the audience?", h:"הודה, והזמן אותם לדבר איתך אחרי ההרצאה.", m:"Thank you so much for listening. I'll be around after the talk if you'd like to chat."}
    ]
  }
  ,
  w0: {
    id: "w0", world: 0, title: "להציג את עצמך בשלושה משפטים", who: "Ms. Lee · English teacher, first day", them: "Ms. Lee", me: "Student", turns: 3, scene: null,
    tools: ["svo", "adjn"], label: "משימת בוס: להציג את עצמך בשלושה משפטים",
    intro: "יום ראשון בקורס אנגלית. המורה, גב׳ לי, מבקשת מכל אחד להציג את עצמו בשלושה משפטים קצרים: איפה אתה גר, מה אתה אוהב, ואיך הבית שלך. 3 תורות, בלי תיקונים באמצע, ובסוף משוב עם תיקון חשוב אחד או שניים.",
    offline: "המאמן AI לא פעיל עכשיו, ולכן השיחה תרוץ במסלול קבוע של 3 תורות, ובסוף תשווה לתשובות לדוגמה. עם מפתח API וחיבור לאינטרנט גב׳ לי מגיבה לתשובות שלך ונותנת משוב אישי.",
    start: "להציג את עצמי", busy: "גב׳ לי חושבת…", again: "שוב מההתחלה", last: "המשוב מהפעם הקודמת",
    focus: "very simple sentences: subject + verb + object (I live in…, I like…, I have…), never dropping the subject, no am / is before a verb, and an adjective before the noun (a small house, an old car)",
    instr: "Role-play. You are Ms. Lee, a warm English teacher on the first day of a beginners' class. The learner is an Israeli absolute beginner (Pre-A1). Use VERY simple English: short sentences, present simple, the most common words, and speak slowly. Ask ONE short question per turn: where they live, what they like, and what their home is like. Be encouraging. Do not correct their English. Plain text only, no stage directions.",
    open: "(The learner has just sat down. Greet them in one very short sentence and ask where they live.)",
    pre: "(After this answer, ask your last question, very simply: Tell me about your home. Is it big or small?)",
    close: "(This was the learner's last turn. Praise them warmly in one or two very simple sentences and end. Do not ask another question.)",
    task: "Here is a first English lesson where a beginner (the learner, Pre-A1) introduces themselves to Ms. Lee, the teacher.",
    q: [
      {e:"Hello! Welcome to the class. Where do you live?", h:"אמור איפה אתה גר: אני גר בתל אביב.", m:"I live in Tel Aviv."},
      {e:"Nice! What do you like?", h:"אמור מה אתה אוהב: אני אוהב מוזיקה.", m:"I like music."},
      {e:"Great. Tell me about your home. Is it big or small?", h:"תאר: יש לי בית קטן.", m:"I have a small house."}
    ]
  }
};
