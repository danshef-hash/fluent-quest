/* The journey of a sentence: one idea that goes through five stations, and changes at each one (who, not, a question,
   another time, another style). One journey for every unit. A station, one line:
     label|tool|Hebrew|English, with *the part that changes*|why it is this one|wrong / wrong
   Without wrong answers, they are taken from the other stations of the same journey.
   In the first half the learner chooses the part, and in the second half he says all five aloud. */
window.TRIPS={
u0c:{t:'קפה',s:`
אני|svo|אני שותה קפה.|*I drink* coffee.|מי, ואז הפועל. בלי שום מילה באמצע.|I am drink / Drink I
איזה|adjn|אני שותה קפה חם.|I drink *hot coffee*.|התיאור בא לפני הדבר.|coffee hot / hot the coffee
איך הוא|adjn|הקפה טוב.|The coffee *is good*.|כשאומרים איך משהו, צריך is.|good / good is
אנחנו|svo|אנחנו אוהבים את הקפה הזה.|*We like* this coffee.|מי, ואז הפועל. עם we הפועל לא משתנה.|We are like / Like we
איפה|svo|אני שותה קפה בבית.|I *drink coffee at home*.|קודם מה עושים ומה, והמקום בסוף.|at home drink coffee / coffee drink at home`},
u1a:{t:'עייף',s:`
אני|be1|אני עייף.|*I'm* tired.|תיאור צריך am. בעברית אין כאן מילה.|I / I have
היא|be1|היא עייפה.|*She's* tired.|עם she אומרים is.|She / She are
לא|beq|אני לא עייף.|*I'm not* tired.|not בא מיד אחרי am.|I don't / I no
שאלה|beq|אתה עייף?|*Are you* tired?|בשאלה are קופץ להתחלה.|Do you / You
למה|beq|למה אתה עייף?|Why *are you* tired?|מילת השאלה ראשונה, ואחריה are.|you are / do you`},
u1b:{t:'לעבוד',s:`
אני|ps|אני עובד מהבית.|*I work* from home.|הרגל: הפועל לבד, בלי am.|I'm work / I works
היא|ps|היא עובדת מהבית.|*She works* from home.|עם she הפועל מקבל s.|She work / She is work
אני לא|psn|אני לא עובד בשבת.|*I don't work* on Saturday.|פעולה, ולכן don't לפני הפועל.|I not work / I'm not work
היא לא|psn|היא לא עובדת בשבת.|*She doesn't work* on Saturday.|ה־s עברה ל־doesn't, והפועל נשאר נקי.|She doesn't works / She don't work
בדרך כלל|ps|אני בדרך כלל עובד עד חמש.|*I usually work* until five.|כמה פעמים? המילה באה לפני הפועל.|I work usually / I'm usually work`},
u1c:{t:'לגור',s:`
אני|ps|אני גר פה.|*I live* here.|נכון תמיד: הפועל לבד.|I'm live / I lives
אתה?|doq|אתה גר פה?|*Do you live* here?|שואלים על פעולה, ולכן Do בהתחלה.|Are you live / Does you live
היא?|doq|היא גרה פה?|*Does she live* here?|עם she אומרים Does, והפועל בלי s.|Do she live / Does she lives
איפה|whq|איפה אתה גר?|*Where do you live*?|מילת שאלה, אחריה do, אחריו מי.|Where you live / Where are you live
מי|whq|מי גר פה?|*Who lives* here?|שואלים מי עושה, ולכן בלי do.|Who does live / Who live`},
u1d:{t:'בעיה',s:`
יש|thr|יש בעיה.|*There's* a problem.|״יש״ במקום מסוים: There is.|It has / Is
יש לי|hv|יש לי בעיה.|*I have* a problem.|״יש לי״: באנגלית אני מחזיק.|There's me / To me is
אין|thr|אין בעיות.|*There aren't* any problems.|״אין״, ובעיות הן כמה: aren't.|There isn't / It isn't
אין לי|hv|אין לי בעיה.|*I don't have* a problem.|״אין לי״ הוא ״אני לא מחזיק״.|There isn't me / I not have
יש לך?|hv|יש לך בעיה?|*Do you have* a problem?|have הוא פועל, ולכן Do בהתחלה.|Is there you / Does you have`},
u1e:{t:'לעזור',s:`
יכול|can|אני יכול לעזור.|*I can help*.|אחרי can הפועל נקי, בלי to.|I can to help / I'm can help
לא יכולה|can|היא לא יכולה לעזור.|*She can't help*.|can't זהה לכולם, גם עם she.|She doesn't can help / She can't helps
רשות|canr|אפשר לעזור לך?|*Can I help* you?|מבקשים רשות: Can I.|Can I helping / Do I can help
בקשה|canr|אתה יכול לעזור לי?|*Can you help* me?|מבקשים שמישהו יעשה: Can you.|Can you helps / Do you can help
בנימוס|canr|תוכל לעזור לי, בבקשה?|*Could you help* me, please?|Could יותר מנומס. הפועל אחריו נקי.|Could you to help / Do you could help`},
u1f:{t:'מכונית',s:`
אחת|art|אני צריך מכונית.|I need *a car*.|מכונית אחת, לא מסוימת: a.|car / the car
הזאת|the|המכונית בחוץ.|*The car* is outside.|שנינו יודעים איזו מכונית: the.|A car / Car
ישנה|art|זאת מכונית ישנה.|It's *an old car*.|old מתחיל בצליל של o, ולכן an.|a old car / old car
בכלל|the|אני אוהב מכוניות.|I like *cars*.|מכוניות באופן כללי: בלי שום מילה.|the cars / a cars
איפה הן|the|איפה המפתחות?|Where are *the keys*?|המפתחות שלנו, אלה ששנינו מכירים: the.|a keys / keys`},
u2a:{t:'סרט',s:`
כל שבוע|ps|אני רואה סרט כל שבוע.|*I watch* a movie every week.|חוזר כל שבוע: הפועל לבד.
אתמול|pst|ראיתי סרט אתמול.|*I watched* a movie yesterday.|קרה ונגמר אתמול: הפועל בעבר.
לא|pstq|לא ראיתי את הסוף.|*I didn't watch* the end.|didn't כבר אומר עבר, והפועל חוזר לבסיס.|I didn't watched / I not watched
שאלה|pstq|ראית את הסרט אתמול?|*Did you watch* the movie yesterday?|Did בהתחלה, והפועל בבסיס.|Did you watched / Do you watched
איך היה|pst|הסרט היה ארוך.|The movie *was* long.|תיאור בעבר: was.|were / did`},
u2b:{t:'לבשל',s:`
בדרך כלל|pcs|אני בדרך כלל מבשל בערב.|*I usually cook* in the evening.|בדרך כלל: הפועל לבד.
עכשיו|pc|אני מבשל עכשיו.|*I'm cooking* now.|קורה ממש עכשיו: am ועוד ing.
שאלה|pc|מה אתה מבשל?|What *are you cooking*?|שואלים על עכשיו: are קופץ לפני you.|you cooking / do you cooking
אתמול|pst|בישלתי אתמול.|*I cooked* yesterday.|נגמר אתמול: הפועל בעבר.
צריך|pcs|אני צריך מלח עכשיו.|*I need* salt now.|need הוא מצב, ולא פעולה. לכן בלי ing.|I'm needing / I needing`},
u2c:{t:'להתקשר',s:`
כל יום|ps|אני מתקשר לאימא כל יום.|*I call* my mom every day.|הרגל: הפועל לבד.
עכשיו|pc|אני מתקשר לאימא עכשיו.|*I'm calling* my mom now.|קורה עכשיו: am ועוד ing.|I call / I called
אתמול|pst|התקשרתי לאימא אתמול.|*I called* my mom yesterday.|קרה ונגמר.
תוכנית|gt|אני מתכנן להתקשר לאימא הערב.|*I'm going to call* my mom tonight.|יש תוכנית מראש: going to.|I call / I called
החלטה|wil|רעיון טוב. אתקשר אליה.|Good idea. *I'll call* her.|החלטת ברגע זה: will.|I call / I called`},
u2d:{t:'דירה',s:`
איך היא|adjn|הדירה הזאת גדולה.|This apartment is *big*.|רק תיאור, בלי השוואה.|bigger / the biggest
יותר|cmp|הדירה הזאת יותר גדולה.|This apartment is *bigger*.|מילה קצרה מקבלת er.|more big / biggest
ממה|cmp|היא יותר גדולה מהדירה שלי.|It's *bigger than* my apartment.|ה־״מ״ של ההשוואה היא than.|bigger from / more big than
אותו דבר|cmp|היא גדולה כמו הדירה שלי.|It's *as big as* my apartment.|שוות: as משני הצדדים.|big like / as bigger as
הכי|sup|היא הכי גדולה ברחוב.|It's *the biggest* on the street.|״הכי״: the ועוד est.|the most big / the bigger`},
u2e:{t:'זמן',s:`
יש קצת|qty|יש לי קצת זמן.|I have *some time*.|קצת, ובמשפט חיובי: some.|a time / any time
אין|qty|אין לי זמן.|I don't have *any time*.|אחרי don't בא any.|some time / no time
כמה|mm|כמה זמן יש לך?|*How much time* do you have?|זמן לא סופרים: much.|How many time / How time
הרבה|mm|יש לי הרבה זמן.|I have *a lot of time*.|במשפט רגיל: a lot of.|many time / a lot time
מספיק|mm|אין לנו מספיק זמן.|We don't have *enough time*.|enough בא לפני שם של דבר.|time enough / too time`},
u2f:{t:'לשלם',s:`
חייב|must|אתה חייב לשלם.|*You have to pay*.|חובה: have to.
לא חייב|must|אתה לא חייב לשלם.|*You don't have to pay*.|אין חובה, אבל מותר.
אסור|must|אסור לך לשלם במזומן.|*You mustn't pay* in cash.|אסור: mustn't.
כדאי|shd|כדאי לך לשלם עכשיו.|*You should pay* now.|עצה: should.
שאלה|shd|כדאי לי לשלם עכשיו?|*Should I pay* now?|בשאלה Should קופץ להתחלה.|Do I should pay / Should I to pay`},
u3:{t:'העבודה',s:`
תמיד|ps|אני עובד פה.|*I work* here.|עובדה על היום: הפועל לבד.
מתי|past|עבדתי שם לפני שנתיים.|*I worked* there two years ago.|אמרת מתי, ולכן עבר פשוט.
אף פעם|ever|אף פעם לא עבדתי עם ילדים.|*I've never worked* with children.|ניסיון בחיים, בלי לומר מתי: have.
כבר שנתיים|dur|אני עובד פה כבר שנתיים.|*I've been working* here for two years.|התחיל בעבר ועדיין נמשך: have been ועוד ing.|I'm working / I work
כמה זמן|dur|כמה זמן אתה עובד פה?|How long *have you been working* here?|שואלים על משהו שעדיין נמשך.|do you work / are you working`},
u3b:{t:'הדוח',s:`
הרגע|just|הרגע שלחתי את הדוח.|*I've just sent* the report.|קרה לפני רגע: just בין have לפועל.
כבר|just|כבר שלחתי את הדוח.|*I've already sent* the report.|״כבר״ הוא already, באותו מקום.
עוד לא|yet|עוד לא שלחתי את הדוח.|*I haven't sent* the report yet.|״עוד לא״: haven't, ו־yet בסוף.
שאלה|yet|כבר שלחת את הדוח?|*Have you sent* the report yet?|Have בהתחלה, ו־yet בסוף.|Have you send / Do you have sent
מתי|past|שלחתי את הדוח אתמול.|*I sent* the report yesterday.|אמרת מתי, ולכן עבר פשוט.`},
u3c:{t:'קפה, פעם והיום',s:`
פעם|usd|פעם שתיתי הרבה קפה.|*I used to drink* a lot of coffee.|הרגל של פעם, שכבר לא קיים.
פעם לא|usd|פעם לא שתיתי קפה.|*I didn't use to drink* coffee.|did לוקח את העבר, ולכן use בלי d.|I didn't used to drink / I don't used to drink
רגיל|beus|אני רגיל לשתות קפה בלי סוכר.|*I'm used to drinking* coffee without sugar.|״רגיל ל…״: am used to ועוד ing.|I used to drink / I'm used to drink
מתרגל|beus|אני מתרגל לשתות פחות קפה.|*I'm getting used to drinking* less coffee.|עוד בדרך להתרגל: getting used to.|I used to drink / I'm getting used to drink
פעם אחת|past|אתמול שתיתי חמש כוסות קפה.|*I drank* five cups of coffee yesterday.|קרה פעם אחת, ולא הרגל.`},
u3d:{t:'אם',s:`
אמיתי|if1|אם יהיה לי זמן, אבוא.|*If I have* time, I'll come.|זה יכול לקרות: אחרי if הווה, בלי will.|If I will have / If I had
כש…|if1|אבוא כשאסיים.|I'll come *when I finish*.|גם אחרי when אין will.|when I will finish / when I finished
דמיון|if2|אם היה לי זמן, הייתי בא.|*If I had* time, I'd come.|אין לך זמן. הדמיון מסומן בעבר.|If I have / If I would have
במקומך|if2|במקומך הייתי בא.|*If I were you*, I'd come.|״במקומך״ הוא If I were you.|If I am you / If I would be you
הלוואי|if2|הלוואי שהיה לי זמן.|*I wish I had* time.|אחרי I wish בא עבר.|I wish I have / I wish I would have`},
u3e:{t:'לחכות',s:`
אני|ps|אני רוצה לחכות.|*I want to wait*.|אתה רוצה, ואתה מחכה: want to.|I want wait / I want that I wait
שהוא|wantto|אני רוצה שהוא יחכה.|*I want him to wait*.|want, אחריו מי, אחריו to ופועל.|I want that he waits / I want he to wait
לבקש|wantto|ביקשתי ממנו לחכות.|*I asked him to wait*.|asked, אחריו מי, אחריו to ופועל.|I asked from him to wait / I asked him wait
לתת|letmake|תן לו לחכות בפנים.|*Let him wait* inside.|אחרי let בא מי, ופועל נקי בלי to.|Let him to wait / Give him to wait
לגרום|letmake|הוא גרם לי לחכות שעה.|*He made me wait* for an hour.|אחרי make בא מי, ופועל נקי בלי to.|He made me to wait / He did me wait`},
u3f:{t:'החבילה',s:`
מי עשה|pst|דנה שלחה את החבילה.|Dana *sent* the package.|חשוב מי עשה, ולכן משפט רגיל.|was sent / is sent
מה קרה לה|pas|החבילה נשלחה אתמול.|The package *was sent* yesterday.|חשוב מה קרה לחבילה: was ועוד הצורה השלישית.|sent / was send
מחר|pasm|החבילה תישלח מחר.|The package *will be sent* tomorrow.|אותו דבר בעתיד: will be.|will send / will sent
כבר|pasm|החבילה כבר נשלחה.|The package *has already been sent*.|כבר קרה: has been, ו־already באמצע.|has already sent / already was send
אפשר|pasm|אפשר לשלוח את החבילה היום.|The package *can be sent* today.|אחרי can שמים be.|can sent / can to be sent`},
u3g:{t:'הספר',s:`
הדבר ש…|rel|זה הספר שקניתי.|This is *the book that I bought*.|that מחבר. בלי it בסוף.|the book that I bought it / the book what I bought
האדם ש…|rel|זאת האישה שכתבה אותו.|This is *the woman who wrote it*.|על אדם אומרים who.|the woman which wrote it / the woman wrote it
כי|conn|קניתי אותו כי הוא היה זול.|I bought it *because it was cheap*.|because אומר למה.|so it was cheap / because of it was cheap
אז|conn|הוא היה זול, אז קניתי אותו.|It was cheap, *so I bought it*.|so אומר מה יצא מזה.|because I bought it / although I bought it
למרות|conn|למרות שהוא ארוך, סיימתי אותו.|*Although it's long*, I finished it.|״למרות ש״ הוא although.|But it's long / Because it's long`},
u4a:{t:'היה צריך',s:`
צריך היה|shh|הייתי צריך להתקשר.|*I should have called*.|לא עשית, וחבל: should have.
לא היה צריך|shh|לא הייתי צריך להתקשר.|*I shouldn't have called*.|עשית, וחבל: shouldn't have.
יכולתי|shh|יכולתי להתקשר.|*I could have called*.|הייתה אפשרות, ולא השתמשת בה.
אם|if3|אם הייתי יודע, הייתי מתקשר.|If I had known, *I would have called*.|עבר שלא קרה: would have.|I will have called / I would had called
הלוואי|if3|הלוואי שהייתי מתקשר.|*I wish I had called*.|חרטה על העבר: I wish I had.|I wish I have called / I wish I would call`},
u4b:{t:'מה קרה לו?',s:`
בטוח|mh|הוא בטח שכח.|*He must have forgotten*.|כמעט בטוח: must have.
לא יכול להיות|mh|לא יכול להיות שהוא שכח.|*He can't have forgotten*.|בטוח שלא: can't have.
אולי|mgh|אולי הוא שכח.|*He might have forgotten*.|רק אפשרות: might have.
אולי לא|mgh|אולי הוא לא שמע.|*He might not have heard*.|not בא אחרי might.|He might have not hear / He doesn't might have heard
ידוע|pst|הוא שכח. הוא אמר לי.|*He forgot*. He told me.|זה ידוע, אז לא מנחשים: עבר פשוט.`},
u4c:{t:'מה היא אמרה',s:`
אמרה|rep|היא אמרה שהיא עייפה.|*She said she was* tired.|say לבד, בלי מי. הזמן זז אחורה.|She told she was / She said me she was
אמרה לי|rep|היא אמרה לי שהיא עייפה.|*She told me she was* tired.|tell תמיד עם מי.|She said me she was / She told to me she was
תבוא|rep|היא אמרה שהיא תבוא.|She said *she would come*.|will הופך ל־would.|she will came / she would came
אם|repq|היא שאלה אם אני עייף.|She asked *if I was tired*.|שאלת כן או לא: if, וסדר רגיל.|if was I tired / am I tired
איפה|repq|היא שאלה איפה אני גר.|She asked *where I lived*.|שאלה בתוך משפט: סדר רגיל, בלי do.|where did I live / where do I live`},
u4d:{t:'לא מסכים',s:`
ישר|psn|אני לא מסכים.|*I don't agree*.|agree הוא פועל, ולכן don't.|I'm not agree / I not agree
רך|pol|אני לא בטוח שאני מסכים.|*I'm not sure I agree*.|״לא בטוח״ מרכך את ה״לא״.|I don't sure I agree / I'm not sure to agree
קודם להבין|pol|אני מבין אותך, אבל זה יקר.|*I see your point, but* it's expensive.|קודם מכירים בנקודה, ואז but.|I see your point, because / I'm seeing your point, but
להציע|pol|מה אם נחכה?|*What if we waited*?|במקום להתנגד, מציעים.|What if we to wait / What we wait
לבקש|sft|אכפת לך לחכות?|*Would you mind waiting*?|אחרי mind בא ing.|Would you mind to wait / Do you mind wait`},
u4e:{t:'הדוח, במייל',s:`
פתיחה|eml|אני כותב בנוגע לדוח.|*I'm writing about* the report.|המשפט הראשון אומר למה אתה כותב.|I write you for / I'm writing on about
קובץ|eml|מצורף הדוח.|*Please find attached* the report.|ביטוי שלם. לא משנים בו כלום.|Please find attach / Attached you find
תזכורת|emf|אני רק חוזר לגבי הדוח.|*I'm just following up on* the report.|תזכורת עדינה, בלי להאשים.|I just follow after / I'm just returning on
בקשה|emf|אעריך אם תוכל לשלוח את הדוח.|*I'd appreciate it if you could* send the report.|ה־it באמצע הוא חובה.|I'd appreciate if you / I will appreciate you to
מועד|emf|אני צריך את הדוח עד יום שני.|I need the report *by Monday*.|תאריך אחרון הוא by.|until Monday / to Monday`},
u4f:{t:'המכירות',s:`
עלו|data|המכירות עלו.|Sales *rose*.|העבר של rise הוא rose.|raised / rised
בכמה|data|המכירות עלו בעשרה אחוזים.|Sales rose *by ten percent*.|בכמה עלו? by.|in ten percent / with ten percent
לכמה|data|המכירות ירדו ל־50.|Sales fell *to fifty*.|לאן הגיעו? to.|by fifty / in fifty
יש עלייה|data|יש עלייה חדה במכירות.|There's *a sharp increase in* sales.|לפני שם של דבר: sharp, בלי ly.|a sharply increase in / a sharp increase of
בשקף|sig|כמו שאתם רואים, המכירות עלו.|*As you can see*, sales rose.|ביטוי קבוע שמפנה לשקף.|How you can see / Like you see can`},
u5a:{t:'אנחנו צריכים זמן',s:`
רגיל|svo|אנחנו צריכים זמן.|*We need* time.|משפט רגיל, בלי הדגשה.|We are need / We needs
זרקור|cleft|מה שאנחנו צריכים זה זמן.|*What we need is* time.|הזרקור על הדבר שצריך.|What we need it's / That we need is
מי|cleft|דנה היא זאת שביקשה זמן.|*It was Dana who* asked for time.|הזרקור על מי שעשתה.|Was Dana that / It was Dana which
באמת|cleft|אנחנו באמת צריכים זמן.|*We do need* time.|do לפני הפועל מחזק אותו.|We are need / We does need
אף פעם|inv|אף פעם לא היה לנו פחות זמן.|*Never have we had* less time.|Never בהתחלה, ולכן הסדר מתהפך.|Never we have had / Never had have we`},
u5b:{t:'יש טעות',s:`
ישר|be1|המספר לא נכון.|The number *is wrong*.|משפט ישר, בלי ריכוך.|wrong / does wrong
בזהירות|hedge|נראה שהמספר לא נכון.|*It seems that* the number is wrong.|משאירים מקום לטעות שלך.|It's seem that / It seems like is
בעדינות|polite|המספר לא לגמרי מדויק.|The number *isn't entirely accurate*.|במקום ״לא נכון״: לא לגמרי מדויק.|isn't entire accurate / entirely isn't accurate
נוטה|hedge|מספרים נוטים להשתנות.|Numbers *tend to change*.|בדרך כלל, לא תמיד.|tend changing / are tend to change
להציע|polite|לא כדאי שנבדוק את המספר?|*Shouldn't we check* the number?|ביקורת שנשמעת כמו שאלה.|Don't we should check / Shouldn't we to check`},
u5c:{t:'לדחות ולעזור',s:`
בשיחה|phr|בוא נדחה את זה.|Let's *put it off*.|it נכנס באמצע.|put off it / put it away
רשמי|frm|אנחנו צריכים לדחות את הפגישה.|We have to *postpone* the meeting.|המילה הרשמית ל־put off.|put away / late
בשיחה|phr|אני אבדוק את זה.|I'll *look into it*.|look into לא נפרד. it בא אחריו.|look it into / look it
רשמי|frm|נהיה אסירי תודה על תשובה.|*We would be grateful for* a reply.|בקשה רשמית.|We will grateful for / We would be thanks for
בשיחה|phr|הזמן הולך ונגמר לנו.|We're *running out of time*.|run out of: משהו הולך ונגמר.|finishing the time / running from time`},
u5d:{t:'מילים שהולכות יחד',s:`
החלטה|col|צריך לקבל החלטה.|We need to *make a decision*.|החלטה הולכת עם make.|do a decision / put a decision
סיכון|col|אני מוכן לקחת סיכון.|I'm ready to *take a risk*.|סיכון הולך עם take.|make a risk / do a risk
מחקר|col|עשיתי קצת מחקר.|I *did some research*.|מחקר הולך עם do.|made some research / took some research
מסכימים|idm|אנחנו באותו ראש.|We're *on the same page*.|ניב שלם. לא משנים בו מילה.|in the same page / on the same paper
מחדש|idm|חזרנו לנקודת ההתחלה.|We're *back to square one*.|ניב שלם: חזרה למשבצת הראשונה.|back to place one / again in square one`},
u5e:{t:'שאלה על המחיר',s:`
לוודא|qa|אם הבנתי נכון, אתה שואל על המחיר.|*If I understand correctly*, you're asking about the price.|קודם מוודאים מה נשאל.|If I understand right you / If I'm understand correctly
להכיר|brg|זה חשש מוצדק.|*That's a fair concern*.|מכירים בחשש לפני שעונים.|That's a justice concern / It's fair concern
לגשר|brg|מה שאני יכול להגיד זה שהמחיר לא השתנה.|*What I can tell you is that* the price hasn't changed.|עוברים למה שאתה כן יכול להגיד.|What I can tell you it's / That I can tell you is
לדחות|qa|אחזור אליך לגבי המחיר.|*I'll get back to you on* the price.|לא יודעים? מבטיחים לחזור.|I'll return you on / I'll get you back on
לבדוק|qa|זה עונה על השאלה שלך?|*Does that answer* your question?|answer הוא פועל, ולכן Does.|Is that answer / Does that answers`},
u6a:{t:'בית ספר',s:`
תמונה|prs|דמיינו בית ספר בלי מבחנים.|*Imagine a school* without tests.|פותחים בתמונה. בלי to אחרי imagine.|Imagine to a school / Imagining a school
מה אם|prs|מה אם כל ילד היה אוהב ללמוד?|*What if* every child loved learning?|שאלה שלא מחכה לתשובה.|What would / If what
לא זה|prs|זה לא עניין של ציונים, זה עניין של סקרנות.|*It's not about* grades, it's about curiosity.|לא זה, אלא זה: שני חצאים.|It's not on / It doesn't about
מקור|evd|לפי המחקר, זה עובד.|*According to the study*, it works.|אומרים מאיפה הנתון. בלי לוותר על to.|By the study / According the study
מספר|evd|אחד מכל חמישה תלמידים מסכים.|*One in five students* agrees.|״אחד מכל חמישה״ הוא one in five.|One from five students / One of five student`},
u6b:{t:'באמצע הסיפור',s:`
הרקע|stry|נהגתי הביתה כשהטלפון צלצל.|*I was driving home* when the phone rang.|היית באמצע נסיעה: was ועוד ing.|I have driven home / I drive home
עוד קודם|stry|הרכבת כבר יצאה כשהגעתי.|The train *had already left* when I arrived.|קרה לפני שהגעת: had.|has already left / already leaves
הרגל|stry|כל ערב היינו הולכים לים.|Every evening *we would walk* to the beach.|הרגל בתוך סיפור: would.|we will walk / we have walked
מתח|hook|אז הייתי שם, לבד.|*So there I was*, alone.|מכניסים את השומע לרגע עצמו.|So I there was / So there was I
הגילוי|hook|התברר שהוא צדק.|*It turned out that* he was right.|מגלים את האמת.|It was turned that / It turned that`},
u6c:{t:'לצחוק על זה',s:`
הפוך|iron|נו, זה הלך מצוין.|*Well, that went well*.|אומרים הפוך, והטון עושה את הבדיחה.|Well, that gone well / Good, that goes good
להקטין|iron|זאת לא הייתה השעה היפה שלי.|It wasn't *my finest hour*.|מקטינים משהו שהלך רע מאוד.|my beautiful hour / my most fine hour
לרמוז|iron|בוא נגיד שזה היה ארוך.|*Let's just say* it was long.|רומזים, ולא מפרטים.|Let's say only that / Let just say
לעקיצה|wit|אקח את זה כמחמאה.|*I'll take that as* a compliment.|לוקחים עקיצה והופכים אותה.|I'll take that for / I'll get that like
ברצינות|wit|בלי בדיחות, זה חשוב.|*Jokes aside*, it's important.|חוזרים לרצינות.|Without joke / Jokes beside`},
u6d:{t:'לנצח בוויכוח',s:`
סיבות|arg|יש שלוש סיבות לזה.|*There are three reasons* for that.|מכריזים כמה, והשומע עוקב.|There is three reasons / Are three reasons
להודות|arg|אמנם זה יקר, אבל זה עובד.|*Admittedly*, it's expensive, but it works.|מודים בנקודה חלשה, וממשיכים.|Although / Admitting
תוצאה|arg|כתוצאה מכך, המחיר ירד.|*As a result*, the price fell.|סיבה ותוצאה. עם a באמצע.|As result / In a result
להפריך|reb|ייתכן שזה נכון, אבל זה לא מספיק.|*That may be true, but* it's not enough.|קודם ״ייתכן״, ואז ״אבל״.|That maybe true, but / That can true, but
ההנחה|reb|אתה מניח שכולם מסכימים.|*You're assuming that* everyone agrees.|מצביעים על מה שהוא לקח כמובן מאליו.|You assuming that / You're assume that`},
u6e:{t:'על הבמה',s:`
תודה|open|תודה שהזמנתם אותי.|*Thank you for having me*.|ביטוי קבוע לפתיחה.|Thank you that you had me / Thanks to have me
הקהל|open|הרימו יד אם אתם עייפים.|*Raise your hand if* you're tired.|raise: להרים משהו.|Rise your hand if / Up your hand if
הבטחה|open|עד סוף ההרצאה תדעו איך.|*By the end of this talk*, you'll know how.|״עד הסוף״ הוא by.|Until the end of this talk / In the end of this talk
לסיום|clos|לסיום, תתחילו בקטן.|*To wrap up*, start small.|מסמנים שזה הסוף.|To close it / For wrap up
מסר אחד|clos|אם תזכרו דבר אחד, תזכרו את זה.|*If you remember one thing*, remember this.|משאירים מסר אחד. בלי will אחרי if.|If you will remember one thing / If you remember in one thing`},
u1g:{t:'הטלפון',s:`
שלי|own|זה הטלפון שלי.|This is *my phone*.|יש דבר אחרי המילה, ולכן my.|mine phone / the my phone
לבד|own|הטלפון הזה שלי.|This phone is *mine*.|המילה עומדת לבד, ולכן mine.|my / me
אותו|obj|אני משתמש בו כל יום.|I use *it* every day.|טלפון הוא דבר, ולכן it.|him / its
לי|obj|הטלפון הזה עוזר לי.|This phone helps *me*.|הפעולה פוגשת אותי, ולכן me.|I / my
כמה|ths|הטלפונים האלה חדשים.|*These phones* are new.|כמה, ולכן these ו־s.|This phones / These phone`},
u1h:{t:'הפגישה',s:`
היום|tim|הפגישה ביום שלישי.|The meeting is *on Tuesday*.|לפני יום אומרים on.|in Tuesday / at Tuesday
השעה|tim|הפגישה בעשר.|The meeting is *at ten*.|שעה היא נקודה, ולכן at.|in ten / on ten
העיר|plc|הפגישה בחיפה.|The meeting is *in Haifa*.|נמצאים בתוך העיר, ולכן in.|at Haifa / on Haifa
הקומה|plc|הפגישה בקומה השנייה.|The meeting is *on the second floor*.|קומה היא משטח, ולכן on.|in the second floor / at second floor
עד מתי|tim|אני צריך תשובה עד יום שני.|I need an answer *by Monday*.|מועד אחרון, ולכן by.|until Monday / to Monday`},
u2g:{t:'לבשל',s:`
רוצה|vto|אני רוצה לבשל.|I want *to cook*.|אחרי want בא to, והפועל נקי.|cook / to cooking
היא|vto|היא רוצה לבשל.|*She wants to cook*.|ה־s רק על הפועל הראשון.|She want to cook / She wants to cooks
נהנה|ving|אני נהנה לבשל.|I enjoy *cooking*.|אחרי enjoy בא ing.|to cook / cook
טוב ב|ving|אני טוב בבישול.|I'm good at *cooking*.|אחרי at, מילה קטנה, בא ing.|to cook / cook
לא|vto|החלטתי לא לבשל.|I decided *not to cook*.|השלילה באה לפני to.|to don't cook / no cook`},
u2h:{t:'הטלפון צלצל',s:`
הרקע|psc|בישלתי. (הייתי באמצע)|*I was cooking*.|הפעולה נמשכה, ולכן was ועוד ing.|I was cook / I cooking
אנחנו|psc|בישלנו. (היינו באמצע)|*We were cooking*.|עם we אומרים were.|We was cooking / We were cook
שאלה|psc|בישלת? (כשהתקשרתי)|*Were you cooking*?|were קופצת קדימה, בלי did.|Did you cooking / Was you cooking
האירוע|whn|בישלתי כשהטלפון צלצל.|I was cooking when *the phone rang*.|הצלצול קטע את הבישול: עבר פשוט.|the phone was ring / the phone rings
במהלך|whn|הטלפון צלצל במהלך הארוחה.|The phone rang *during dinner*.|שם של דבר, בלי פועל: during.|while dinner / when dinner`},
u2i:{t:'הזמר',s:`
הזמר|sos|הוא כל כך טוב.|He's *so good*.|רק תיאור, בלי דבר אחריו: so.|such good / such a good
זמר|sos|הוא זמר כל כך טוב.|He's *such a good singer*.|יש דבר אחרי התיאור: such a.|so good singer / a so good singer
איך|adv|הוא שר טוב.|He sings *well*.|מתארים את השירה, ולכן well.|good / goodly
לאט|adv|הוא שר לאט.|He sings *slowly*.|slow ועוד ly, כי מתארים פעולה.|more slow / with slow
מדי|sos|הוא שר חזק מדי.|He sings *too loudly*.|too היא ״מדי״, והיא באה קודם.|too much loud / loudly too`},
u3h:{t:'הקפה',s:`
אומרים|tag|הקפה טוב, נכון?|The coffee is good, *isn't it*?|is במשפט, ולכן isn't בזנב.|is it / doesn't it
גם אני|sod|“I love it.” – גם אני.|*So do I.*|love הוא פועל רגיל: do.|So am I / So I do
אתה שותה|tag|אתה שותה קפה, נכון?|You drink coffee, *don't you*?|אין be במשפט, ולכן don't.|isn't it / aren't you
לא|tag|אתה לא שותה קפה, נכון?|You don't drink coffee, *do you*?|המשפט שלילי, ולכן הזנב חיובי.|don't you / isn't it
גם אני לא|sod|“I don't drink coffee.” – גם אני לא.|*Neither do I.*|אחרי שלילה: Neither.|So do I / Neither I do`},
u3i:{t:'בבית',s:`
אולי|mby|אולי היא בבית.|*She might be* at home.|״אולי״ ליד הפועל: might be.|She might to be / She maybe
אולי, בהתחלה|mby|אולי היא בבית.|*Maybe she's* at home.|maybe לפני משפט שלם, עם is.|Maybe she / Might she's
אולי לא|mby|אולי היא לא בבית.|She *might not be* at home.|not אחרי might.|don't might be / might don't be
בטח|bet|היא בטח בבית.|She *must be* at home.|יש סימן, ולכן must.|must to be / must is
לא יכול|bet|לא יכול להיות שהיא בבית.|She *can't be* at home.|פוסלים אפשרות: can't.|mustn't be / can't to be`},
u3j:{t:'הרכבת',s:`
כבר נסעה|hdd|כשהגענו, הרכבת כבר נסעה.|When we arrived, the train *had left*.|הנסיעה קרתה לפני שהגענו.|has left / had leave
סיבה|hdd|איחרנו כי לא ישנו.|We were late because we *hadn't slept*.|הסיבה קדמה לאיחור.|haven't slept / hadn't sleep
כמה זמן|hbn|חיכינו כבר שעה.|We *had been waiting* for an hour.|נמשך עד רגע בסיפור.|have been waiting / had been wait
באמצע|psc|חיכינו כשהרכבת הגיעה.|We *were waiting* when the train came.|רק באמצע, בלי כמה זמן.|was waiting / were wait
לפי הסדר|pst|הרכבת הגיעה, ועלינו.|The train came, and we *got on*.|לפי הסדר: עבר פשוט מספיק.|had got on / get on`},
u3k:{t:'הרכב',s:`
בעצמי|slf|תיקנתי את הרכב בעצמי.|I fixed the car *myself*.|אני עשיתי, ולא המוסך.|me / my self
דרך מישהו|hsd|תיקנו לי את הרכב.|I *had the car fixed*.|המוסך עשה, והדבר באמצע.|had the car fix / made the car fixed
שאלה|hsd|איפה תיקנו לך את הרכב?|Where *did you have* the car fixed?|have היא פועל רגיל: did.|have you have / were you have
ביחד|slf|עזרנו אחד לשני עם הרכב.|We helped *each other* with the car.|אחד לשני: each other.|us / one the other
על הרכב|pas|הרכב תוקן אתמול.|The car *was fixed* yesterday.|הרכב פותח את המשפט, ומי שתיקן לא חשוב.|had fixed / was fix`},
u4g:{t:'ארוחת הערב',s:`
באמצע|fcn|בשבע נהיה באמצע ארוחת הערב.|At seven we'*ll be having* dinner.|בתוך הפעולה, ולכן be ואז ing.|ll having / ll be have
כבר אחרי|fpf|עד תשע כבר נאכל.|By nine we'*ll have eaten*.|הפעולה מאחור: have והצורה השלישית.|ll have ate / ll be eaten
בנימוס|fcn|תצטרפו אלינו לארוחת הערב?|*Will you be joining* us for dinner?|שאלה עדינה על תוכניות.|Do you will join / Will you joining
אתמול|psc|אתמול בשבע היינו באמצע האוכל.|At seven yesterday we *were having* dinner.|אותה תמונה בעבר: were.|will be having / was having
לפני כן|hdd|אתמול עד תשע כבר אכלנו.|By nine yesterday we *had eaten*.|אותו מבט אחורה בעבר: had.|will have eaten / had ate`},
u4h:{t:'נועה',s:`
איזו|rel|האישה שהתקשרה היא נועה.|The woman *who called* is Noa.|הפרט אומר איזו אישה: בלי פסיקים.|which called / who she called
פרט|nrl|נועה, שגרה בחיפה, התקשרה.|Noa, *who lives in Haifa*, called.|ברור מי זו, ולכן בין פסיקים.|that lives in Haifa / which lives in Haifa
תגובה|nrl|נועה התקשרה, וזה היה נחמד.|Noa called, *which was nice*.|תגובה על כל המשפט: which.|what was nice / which it was nice
תוך כדי|ptc|נועה התקשרה אליי כשהלכה הביתה.|*Walking home*, Noa called me.|נועה עשתה את שתי הפעולות.|Walk home / Walked home
אחרי|ptc|אחרי שסיימה לעבוד, נועה התקשרה.|*Having finished* work, Noa called.|העבודה הסתיימה קודם.|Having finish / Have finished`},
u5f:{t:'הדירה',s:`
עכשיו|if2|אילו היה לי כסף, הייתי קונה את הדירה.|If I had money, *I would buy* the flat.|הכול עכשיו: צורת עבר ואז would.|I will buy / I would bought
אז|if3|אילו היה לי כסף אז, הייתי קונה אותה.|If I'd had money then, *I would have bought* it.|הכול בעבר: would have.|I would bought / I will have bought
אז ועכשיו|mix|אילו קנינו אותה, היינו גרים פה היום.|If we had bought it, *we would live* here today.|תנאי בעבר ותוצאה היום.|we will live / we would lived
מעדיף|rth|אני מעדיף לשכור דירה.|*I'd rather rent* a flat.|rather, ואז פועל נקי.|I'd rather to rent / I rather renting
הגיע הזמן|rth|הגיע הזמן שנחליט.|*It's time we decided*.|אדם אחרי time: צורת עבר.|It's time we will decide / It's time we to decide`}
};
