/* The Blue Suitcase: one story along the whole course, an episode for every unit. The learner is the hero, and the story
   moves only when he speaks. An episode: t = its name, c = what happened before, b = the script, line by line:
     > narration, in Hebrew                     Name: English|Hebrew       someone speaks
     * tool|Hebrew|English|also right / also    what the learner says
     + the same, as one of two things to say (two lines that start with +), and after each of them:
     ~ Name: English|Hebrew                     how they react to that choice
     ! the last line                            R: the episode in a few sentences, to tell aloud|Hebrew
   A sentence uses only tools that were taught up to its unit. New turns go only at the end of an episode
   (a mistake is remembered by its place). */
window.STORY={
u0c:{t:'המזוודה הכחולה',c:'',b:`
> ערב. אתה יורד מהרכבת בתחנה קטנה, בעיר שאתה לא מכיר. יש שם בית קפה אחד.
Ruby: Hi! What do you want?|היי! מה אתה רוצה?
* svo|אני רוצה קפה.|I want coffee.|I want a coffee.
Ruby: Big or small?|גדול או קטן?
+ adjn|אני רוצה קפה גדול.|I want a big coffee.
~ Ruby: A big coffee. Good!|קפה גדול. יופי!
+ adjn|אני רוצה קפה קטן.|I want a small coffee.
~ Ruby: A small coffee. Okay!|קפה קטן. בסדר!
Ruby: Nice suitcase! I like blue.|מזוודה יפה! אני אוהבת כחול.
* svo|אני אוהב שחור.|I like black.
> רגע. המזוודה שלך שחורה. מה זאת?
* adjn|המזוודה הזאת כחולה.|This suitcase is blue.
Ruby: Yes, it is blue. So?|כן, היא כחולה. אז?
* adjn|יש לי מזוודה שחורה.|I have a black suitcase.
Ruby: Oh no. The train is gone!|אוי לא. הרכבת כבר נסעה!
* svo|אני צריך עזרה.|I need help.
Ruby: You need Leo. He works here.|אתה צריך את ליאו. הוא עובד פה.
! אתה מרים את המזוודה הכחולה. משהו כבד זז בתוכה.`},
u1a:{t:'אבדות ומציאות',c:'לקחת מהרכבת מזוודה כחולה, והיא לא שלך. רובי מבית הקפה שלחה אותך לליאו.',b:`
> מאחורי דלת קטנה יושב איש עם תג ועיניים עייפות.
Leo: Good evening. Are you lost?|ערב טוב. הלכת לאיבוד?
* be1|אני בסדר, אבל אני חדש פה.|I'm okay, but I'm new here.|I'm fine, but I'm new here. / I'm OK, but I'm new here.
Leo: Is this your suitcase?|זאת המזוודה שלך?
* beq|לא, זאת לא המזוודה שלי.|No, this isn't my suitcase.|No, it isn't my suitcase. / No, it's not my suitcase. / No, that isn't my suitcase.
Leo: And where is your suitcase?|ואיפה המזוודה שלך?
* be1|היא ברכבת.|It's on the train.|My suitcase is on the train. / It's in the train.
Leo: What color is it?|באיזה צבע היא?
* be1|היא קטנה ושחורה.|It's small and black.|It's black and small.
+ beq|אתה המנהל פה?|Are you the manager here?|Are you the manager?
~ Leo: I'm the manager, the cleaner and the night guard.|אני המנהל, המנקה ושומר הלילה.
+ beq|אתה עייף?|Are you tired?
~ Leo: I'm always tired. It's a night job.|אני תמיד עייף. זאת עבודת לילה.
> ליאו פותח את המזוודה הכחולה. בפנים מחברת ישנה, ומפתח עם המספר 17.
* beq|איפה השם?|Where is the name?
Leo: No name. No address. That's strange.|אין שם. אין כתובת. זה מוזר.
! במחברת אין אף מילה. רק קווים ונקודות, עמוד אחרי עמוד.`},
u1b:{t:'כל יום שישי',c:'במזוודה הכחולה היו מפתח עם המספר 17 ומחברת מלאה בקווים ובנקודות. בלי שם.',b:`
> בבוקר אתה חוזר לבית הקפה, עם המזוודה הכחולה ביד.
Ruby: I know this suitcase! A woman brings it here.|אני מכירה את המזוודה הזאת! אישה אחת מביאה אותה לפה.
* psn|אני לא מכיר אותה.|I don't know her.
Ruby: She comes every Friday. She sits by the window.|היא באה בכל יום שישי. היא יושבת ליד החלון.
* ps|אז היא גרה קרוב לפה.|So she lives near here.|So she lives close to here. / So she lives nearby.
Ruby: Maybe. She drinks tea. She doesn't talk.|אולי. היא שותה תה. היא לא מדברת.
* ps|היא כותבת במחברת הזאת.|She writes in this notebook.
Ruby: Then sell the suitcase! It looks expensive.|אז תמכור את המזוודה! היא נראית יקרה.
+ psn|אני לא לוקח דברים של אחרים.|I don't take other people's things.
~ Ruby: Good. I like you.|יפה. אתה מוצא חן בעיניי.
+ psn|אני לא צריך את הכסף.|I don't need the money.
~ Ruby: Everybody needs money! But okay, I like you.|כולם צריכים כסף! אבל בסדר, אתה מוצא חן בעיניי.
Ruby: Come on Friday. She always sits here at six.|תבוא ביום שישי. היא תמיד יושבת פה בשש.
* ps|אני תמיד מסיים לעבוד בחמש.|I always finish work at five.|I always finish working at five.
Ruby: Perfect! And the suitcase?|מושלם! והמזוודה?
* psn|אני לא רוצה למכור אותה.|I don't want to sell it.
! יום שישי. שש. שבע. שמונה. הכיסא ליד החלון ריק.`},
u1c:{t:'הרבה שאלות',c:'בכל יום שישי אישה אחת יושבת בבית הקפה, עם המזוודה הכחולה. הפעם היא לא באה.',b:`
> עובר עוד שבוע, והאישה לא באה. אתה מתחיל לשאול שאלות.
Ruby: She never misses a Friday. I'm worried.|היא אף פעם לא מפספסת יום שישי. אני דואגת.
* whq|איפה היא גרה?|Where does she live?
Ruby: I don't know. Not far, I think.|אני לא יודעת. לא רחוק, נדמה לי.
* doq|את יודעת מה השם שלה?|Do you know her name?
Ruby: No! Eight years, and I don't know her name.|לא! שמונה שנים, ואני לא יודעת איך קוראים לה.
* whq|עם מי היא מדברת?|Who does she talk to?|Who does she talk with? / Who does she speak to?
Ruby: Only Leo. They talk at night.|רק עם ליאו. הם מדברים בלילה.
> ליאו עומד בדלת. הוא שמע הכול.
+ doq|אתה מכיר אותה?|Do you know her?
~ Leo: Me? No. Well, a little.|אני? לא. טוב, קצת.
+ whq|על מה אתם מדברים?|What do you talk about?
~ Leo: Trains. The weather. Old songs.|רכבות. מזג האוויר. שירים ישנים.
Leo: Why do you want to know?|למה אתה רוצה לדעת?
* ps|אני רוצה לעזור לה.|I want to help her.
* whq|מה המפתח הזה פותח?|What does this key open?
Leo: Seventeen? Maybe the old lockers, behind the station.|שבע־עשרה? אולי את הלוקרים הישנים, מאחורי התחנה.
! ליאו מסתכל על המפתח רגע אחד יותר מדי.`},
u1d:{t:'לוקר 17',c:'ליאו מכיר את האישה, ולא רוצה לדבר על זה. המפתח שייך אולי ללוקרים הישנים שמאחורי התחנה.',b:`
> מסדרון חשוך מאחורי התחנה. אתה שם לבד, ורובי בטלפון.
Ruby: What do you see?|מה אתה רואה?
* thr|יש דלת גדולה.|There's a big door.
Ruby: And the key?|והמפתח?
* hv|יש לי את המפתח.|I have the key.
> הדלת נפתחת לאט.
* thr|יש פה הרבה לוקרים.|There are a lot of lockers here.|There are many lockers here.
Ruby: Can you see the numbers?|אתה רואה את המספרים?
+ thr|אין פה אור.|There's no light here.|There isn't any light here. / There isn't light here.
~ Ruby: Use your phone!|תשתמש בטלפון!
+ hv|אין לי אור.|I don't have a light.|I don't have any light. / I have no light.
~ Ruby: You have a phone. Use it!|יש לך טלפון. תשתמש בו!
* thr|יש מספר על הקיר.|There's a number on the wall.
Ruby: Is it seventeen? Are you alone there?|זה שבע־עשרה? אתה לבד שם?
* thr|יש פה מישהו.|There's someone here.|There's somebody here.
! צעדים. הם נעצרים ממש מאחוריך.`},
u1e:{t:'מה יש בפנים',c:'מצאת את לוקר 17 במסדרון חשוך. ואז שמעת צעדים מאחוריך.',b:`
> אור נדלק. זה ליאו, עם פנס ביד.
Leo: Relax, it's only me. Can you open it?|תירגע, זה רק אני. אתה יכול לפתוח את זה?
* can|אני לא יכול לפתוח אותו.|I can't open it.
* canr|אתה יכול לעזור לי?|Can you help me?|Could you help me?
Leo: Sure. Old doors need two people.|בטח. דלתות ישנות צריכות שני אנשים.
> אתם מושכים יחד. הלוקר נפתח. בפנים יש קופסה.
+ canr|אפשר לפתוח אותה?|Can I open it?|Could I open it? / Can we open it?
~ Leo: You have the key. Not me.|המפתח אצלך. לא אצלי.
+ canr|תוכל להחזיק את האור?|Could you hold the light?|Can you hold the light?
~ Leo: Here. Now open it.|הנה. עכשיו תפתח אותה.
* can|אני רואה תמונה ישנה.|I can see an old photo.|I see an old photo.
Leo: Is there a name on it?|יש עליה שם?
* can|אני יכול לקרוא מילה אחת.|I can read one word.
> על הגב של התמונה כתוב בעט כחול: Grace.
* canr|אפשר לקחת אותה?|Can I take it?|Could I take it? / Can I have it? / Could I have it?
Leo: Take it. But please don't show it to everyone.|קח אותה. אבל בבקשה אל תראה אותה לכולם.
! בתמונה אישה צעירה יושבת ליד פסנתר. על הרציף של התחנה הזאת.`},
u1f:{t:'האיש עם הכובע',c:'בלוקר 17 הייתה תמונה ישנה: גרייס, אישה צעירה ליד פסנתר, על הרציף של התחנה.',b:`
> בוקר. אתה מניח את התמונה על השולחן, מול רובי.
Ruby: Wait. I know this face!|רגע. אני מכירה את הפנים האלה!
* the|זאת האישה מהחלון.|It's the woman from the window.|She's the woman from the window. / This is the woman from the window.
Ruby: She's so young here!|היא כל כך צעירה פה!
* art|היא מוזיקאית.|She's a musician.
* the|הפסנתר נמצא בתחנה.|The piano is at the station.|The piano is in the station.
> איש עם כובע אפור מתיישב לידכם, בלי לשאול.
Victor: Excuse me. Is that an old photo?|סליחה. זאת תמונה ישנה?
+ art|כן. אתה אספן?|Yes. Are you a collector?
~ Victor: I'm a man who likes music.|אני אדם שאוהב מוזיקה.
+ the|כן. אתה מכיר את האישה?|Yes. Do you know the woman?
~ Victor: The woman? No. I like the piano.|את האישה? לא. אני אוהב את הפסנתר.
Victor: I can pay for the photo. And for the blue suitcase.|אני יכול לשלם על התמונה. וגם על המזוודה הכחולה.
* the|המזוודה לא למכירה.|The suitcase isn't for sale.
* art|יש לי שאלה.|I have a question.
Victor: No questions. Here is my card.|בלי שאלות. הנה הכרטיס שלי.
! הוא הולך. ורק אז אתה נזכר: לא אמרת לו שום דבר על מזוודה.`},
u2a:{t:'שלוש לפנות בוקר',c:'איש עם כובע אפור, ויקטור, רצה לקנות את המזוודה. אף אחד לא סיפר לו שהיא אצלך.',b:`
> בלילה העיר אותך רעש. בבוקר אתה מתקשר לליאו.
Leo: You sound terrible. What happened?|אתה נשמע נורא. מה קרה?
* pst|מישהו היה בדירה שלי.|Someone was in my apartment.|Somebody was in my apartment.
Leo: What? Did you see his face?|מה? ראית את הפנים שלו?
* pstq|לא, לא ראיתי אותו.|No, I didn't see him.
* pst|שמעתי רעש והתעוררתי.|I heard a noise and woke up.|I heard a noise and I woke up.
Leo: Did he take the suitcase?|הוא לקח את המזוודה?
* pstq|הוא לא לקח כלום.|He didn't take anything.|He took nothing.
Leo: So where was it?|אז איפה היא הייתה?
+ pst|שמתי אותה מתחת למיטה.|I put it under the bed.|I put it under my bed.
~ Leo: Smart. Nobody looks under a bed.|חכם. אף אחד לא מחפש מתחת למיטה.
+ pst|השארתי אותה אצל רובי.|I left it with Ruby.|I left it at Ruby's.
~ Leo: Good. Ruby never sleeps.|טוב. רובי אף פעם לא ישנה.
* pstq|סיפרת למישהו על המפתח?|Did you tell anyone about the key?|Did you tell anybody about the key? / Did you tell someone about the key?
Leo: Me? No. I didn't tell anyone.|אני? לא. לא סיפרתי לאף אחד.
! אתה סוגר את הטלפון. ליד הדלת, על הרצפה, מונח כובע אפור.
R: Someone was in my apartment last night. I heard a noise and woke up. He didn't take the suitcase, but he left his hat.|מישהו היה בדירה שלי אתמול בלילה. שמעתי רעש והתעוררתי. הוא לא לקח את המזוודה, אבל הוא השאיר את הכובע שלו.`},
u2b:{t:'מעקב',c:'מישהו נכנס לדירה שלך בלילה. הוא לא מצא את המזוודה, ושכח אצלך כובע אפור.',b:`
> אתה רואה את ויקטור ברחוב, בלי כובע. אתה הולך אחריו, ורובי בטלפון.
Ruby: Where are you? Why are you whispering?|איפה אתה? למה אתה לוחש?
* pc|אני הולך אחרי ויקטור.|I'm following Victor.|I'm walking behind Victor.
Ruby: What is he doing?|מה הוא עושה?
* pc|הוא מדבר בטלפון.|He's talking on the phone.|He's speaking on the phone.
* pcs|בדרך כלל הוא נוהג, אבל היום הוא הולך.|He usually drives, but today he's walking.
Ruby: Is he looking at you?|הוא מסתכל עליך?
+ pc|לא. אני עומד מאחורי עץ.|No. I'm standing behind a tree.
~ Ruby: A tree. Very professional.|עץ. מקצועי מאוד.
+ pc|כן! אני קונה עיתון.|Yes! I'm buying a newspaper.
~ Ruby: Nobody buys newspapers anymore!|אף אחד כבר לא קונה עיתונים!
* pc|רגע. הוא נכנס לתחנה.|Wait. He's going into the station.|Wait. He's entering the station.
Ruby: My station? I'm looking for him now.|לתחנה שלי? אני מחפשת אותו עכשיו.
* pcs|אני לא מאמין. הוא מכיר את ליאו.|I don't believe it. He knows Leo.|I can't believe it. He knows Leo.
! ויקטור נותן לליאו מעטפה עבה. הם לוחצים ידיים.
R: I followed Victor in the street. He usually drives, but he walked to the station. He knows Leo! He gave him an envelope.|הלכתי אחרי ויקטור ברחוב. בדרך כלל הוא נוהג, אבל הוא הלך ברגל לתחנה. הוא מכיר את ליאו! הוא נתן לו מעטפה.`},
u2c:{t:'התוכנית',c:'הלכת אחרי ויקטור וראית אותו נותן לליאו מעטפה. למי עוד אפשר להאמין?',b:`
> רובי סוגרת את בית הקפה מוקדם. על השולחן: מזוודה, מפתח ותמונה.
Ruby: So what's the plan?|אז מה התוכנית?
* gt|אני הולך לדבר עם ליאו.|I'm going to talk to Leo.|I'm going to speak to Leo. / I'm going to talk with Leo.
Ruby: He won't tell you the truth.|הוא לא יגיד לך את האמת.
* wil|אז אשאל אותו שוב.|Then I'll ask him again.|So I'll ask him again.
Ruby: And the suitcase?|והמזוודה?
+ wil|אקח אותה הביתה.|I'll take it home.
~ Ruby: No! I'll hide it behind the coffee.|לא! אני אחביא אותה מאחורי הקפה.
+ wil|תשמרי עליה בשבילי?|Will you keep it for me?
~ Ruby: Of course. I'll hide it behind the coffee.|ברור. אני אחביא אותה מאחורי הקפה.
* gt|ביום שישי אנחנו הולכים לחכות לה.|On Friday we're going to wait for her.|We're going to wait for her on Friday.
Ruby: Do you really think she'll come?|אתה באמת חושב שהיא תבוא?
* wil|אני חושב שהיא תבוא.|I think she'll come.
> בין דפי המחברת אתה מוצא פתק קטן: Mr. Bell, 10:00.
* gt|אני נפגש עם מישהו מחר בעשר.|I'm meeting someone tomorrow at ten.|I'm meeting somebody tomorrow at ten. / I'm meeting someone at ten tomorrow.
Ruby: Who?|עם מי?
* wil|אספר לך מחר.|I'll tell you tomorrow.
! בלילה מתחיל לרדת גשם. מישהו עומד מול בית הקפה, ולא זז.
R: We have a plan. I'm going to talk to Leo, and Ruby will hide the suitcase. On Friday we're going to wait for Grace.|יש לנו תוכנית. אני הולך לדבר עם ליאו, ורובי תחביא את המזוודה. ביום שישי אנחנו הולכים לחכות לגרייס.`},
u2d:{t:'הבית הכי קטן',c:'רובי מחביאה את המזוודה. במחברת מצאת פתק עם שם: מר בל, בעשר.',b:`
> מר בל היה נהג קטר. הוא בן שמונים ושש, וזוכר הכול. רק לאט.
Mr. Bell: Grace? She was the best pianist in the city.|גרייס? היא הייתה הפסנתרנית הכי טובה בעיר.
* cmp|התחנה יותר ישנה ממך?|Is the station older than you?
Mr. Bell: Ha! Yes. But I'm in better shape.|חה! כן. אבל אני במצב יותר טוב.
* cmp|גרייס יותר צעירה ממך?|Is Grace younger than you?
Mr. Bell: Younger, faster and much smarter.|יותר צעירה, יותר מהירה והרבה יותר חכמה.
> הוא פותח שתי מפות של העיר, אחת חדשה ואחת ישנה.
+ sup|איזו מפה הכי טובה?|Which map is the best?|Which map is best?
~ Mr. Bell: The old one. New maps forget things.|הישנה. מפות חדשות שוכחות דברים.
+ cmp|המפה הזאת יותר ברורה.|This map is clearer.|This map is more clear.
~ Mr. Bell: Clearer, yes. But the old one is more honest.|יותר ברורה, כן. אבל הישנה יותר כנה.
* cmp|הרחוב הזה יותר ארוך במפה הישנה.|This street is longer on the old map.|This street is longer in the old map.
Mr. Bell: Exactly. She lives at the end of it.|בדיוק. היא גרה בסוף שלו.
* sup|זה הבית הכי קטן ברחוב.|It's the smallest house on the street.|It's the smallest house in the street. / This is the smallest house on the street.
* cmp|זה יותר קל ממה שחשבתי.|It's easier than I thought.|This is easier than I thought.
! על הדלת של הבית הכי קטן תלוי שלט: ״למכירה״.
R: Mr. Bell is older than Grace. He has two maps, and the old one is better. Grace's house is the smallest one on the street.|מר בל יותר מבוגר מגרייס. יש לו שתי מפות, והישנה יותר טובה. הבית של גרייס הוא הכי קטן ברחוב.`},
u2e:{t:'תה חם',c:'מר בל עזר לך למצוא את הבית של גרייס. הוא הכי קטן ברחוב, ויש עליו שלט ״למכירה״.',b:`
> הדלת לא נעולה. אתה ורובי נכנסים. שקט, ואבק על הכול.
Ruby: Hello? Is there anyone here?|הלו? יש פה מישהו?
* qty|אין פה אף אחד.|There isn't anyone here.|There's nobody here. / There's no one here. / There isn't anybody here.
Ruby: How many rooms are there?|כמה חדרים יש?
* mm|רק כמה חדרים.|Only a few rooms.|Just a few rooms.
* mm|אין פה הרבה אור.|There isn't much light here.|There's not much light here.
Ruby: Look, there's some tea. It's still hot!|תראה, יש פה תה. הוא עדיין חם!
* qty|מישהו היה פה היום.|Someone was here today.|Somebody was here today.
+ qty|יש משהו מתחת לשולחן.|There's something under the table.
~ Ruby: Letters! They're all from the city.|מכתבים! כולם מהעירייה.
+ mm|יש פה יותר מדי מכתבים.|There are too many letters here.
~ Ruby: And they're all from the city.|וכולם מהעירייה.
Ruby: How much time do we have?|כמה זמן יש לנו?
* mm|לא הרבה. אני שומע מכונית.|Not much. I can hear a car.|Not much. I hear a car.
* mm|יש לנו מספיק זמן למכתב אחד.|We have enough time for one letter.
! אתה קורא את המכתב, ואז קורא שוב. ב־1 ביוני העירייה הורסת את התחנה.
R: There wasn't anyone in the house, but the tea was hot. There were a lot of letters. The city is going to destroy the station.|לא היה אף אחד בבית, אבל התה היה חם. היו הרבה מכתבים. העירייה הולכת להרוס את התחנה.`},
u2f:{t:'שבוע אחד',c:'בבית של גרייס לא היה אף אחד, אבל התה היה חם. ובמכתב מהעירייה כתוב שהתחנה תיהרס ביוני.',b:`
> אתה ורובי בבית הקפה. המכתב על השולחן ביניכם.
Ruby: June first! That's in three months.|ה־1 ביוני! זה עוד שלושה חודשים.
* must|אנחנו חייבים למצוא את גרייס.|We have to find Grace.|We must find Grace. / We need to find Grace.
Ruby: What about the police?|מה עם המשטרה?
+ shd|כדאי לנו להתקשר למשטרה.|We should call the police.
~ Ruby: And say what? That we have a suitcase?|ולהגיד מה? שיש לנו מזוודה?
+ shd|לא כדאי לנו להתקשר למשטרה.|We shouldn't call the police.
~ Ruby: I agree. Not yet.|אני מסכימה. עוד לא.
* must|אסור לנו לאבד את המחברת.|We mustn't lose the notebook.|We can't lose the notebook.
Ruby: You look awful. Go home and sleep.|אתה נראה נורא. לך הביתה לישון.
* must|אני לא חייב לעבוד מחר.|I don't have to work tomorrow.|I don't need to work tomorrow.
Ruby: And what about Leo?|ומה עם ליאו?
* shd|כדאי לנו לשאול אותו ישר.|We should ask him directly.
> הטלפון שלך מצלצל. מספר חסום.
Voice: Put the suitcase back. You have one week.|תחזיר את המזוודה. יש לך שבוע.
* shd|מה כדאי לי לעשות?|What should I do?
! רובי מסתכלת עליך. ״קודם כול״, היא אומרת, ״קפה״.
R: The city is going to destroy the station in three months. We have to find Grace. Someone called and said that I should put the suitcase back.|העירייה הולכת להרוס את התחנה בעוד שלושה חודשים. אנחנו חייבים למצוא את גרייס. מישהו התקשר ואמר שכדאי לי להחזיר את המזוודה.`},
u3:{t:'קווים ונקודות',c:'קול בטלפון נתן לך שבוע להחזיר את המזוודה. והתחנה עומדת להיהרס.',b:`
> אתה מחייג למספר שעל הכרטיס. ויקטור עונה אחרי צלצול אחד.
Victor: I've been expecting your call.|חיכיתי לשיחה שלך.
* past|היית בדירה שלי בשבוע שעבר.|You were in my apartment last week.
Victor: That's a serious thing to say.|זה דבר רציני להגיד.
* dur|כמה זמן אתה מחפש את המחברת?|How long have you been looking for the notebook?
Victor: For twenty years. I've never wanted anything so much.|עשרים שנה. אף פעם לא רציתי משהו כל כך.
+ ever|אף פעם לא פתחתי אותה.|I've never opened it.
~ Victor: You're a bad liar. Everyone opens a notebook.|אתה שקרן גרוע. כולם פותחים מחברת.
+ past|פתחתי אותה לפני חודש.|I opened it a month ago.
~ Victor: Then you've seen the lines. And the dots.|אז ראית את הקווים. ואת הנקודות.
* ever|אף פעם לא ראיתי דבר כזה.|I've never seen anything like it.|I've never seen anything like that. / I've never seen anything like this.
Victor: How long have you lived in this city?|כמה זמן אתה גר בעיר הזאת?
* dur|אני גר פה כבר שלושה חודשים.|I've lived here for three months.|I've been living here for three months.
Victor: Then nobody has told you. It's music, my friend.|אז אף אחד לא סיפר לך. זאת מוזיקה, ידידי.
* ever|שמעת פעם את השירים?|Have you ever heard the songs?
Victor: Nobody has ever heard them. That's the point.|אף אחד לא שמע אותם מעולם. זה כל העניין.
! קווים ונקודות. אלה תווים. המחברת מלאה בשירים.
R: I called Victor. He's been looking for the notebook for twenty years. It's full of songs, and nobody has ever heard them.|התקשרתי לוויקטור. הוא מחפש את המחברת כבר עשרים שנה. היא מלאה בשירים, ואף אחד לא שמע אותם מעולם.`},
u3b:{t:'המעטפה',c:'הקווים והנקודות במחברת הם תווים: שירים שגרייס כתבה, ואף אחד לא שמע.',b:`
> אתה נכנס בריצה לבית הקפה.
Ruby: What's wrong? You're all red.|מה קרה? אתה כולך אדום.
* just|הרגע דיברתי עם ויקטור.|I've just talked to Victor.|I've just spoken to Victor. / I just talked to Victor. / I've just talked with Victor.
* just|אני כבר יודע מה יש במחברת.|I already know what's in the notebook.
Ruby: Songs? Have you told Mr. Bell yet?|שירים? כבר סיפרת למר בל?
* yet|עוד לא התקשרתי אליו.|I haven't called him yet.
+ yet|כבר דיברת עם ליאו?|Have you talked to Leo yet?|Have you spoken to Leo yet? / Have you already talked to Leo?
~ Ruby: I've tried. He still hasn't answered.|ניסיתי. הוא עדיין לא ענה.
+ yet|ליאו כבר הגיע?|Has Leo arrived yet?|Has Leo come yet? / Has Leo already arrived?
~ Ruby: No. He still hasn't come to work.|לא. הוא עדיין לא הגיע לעבודה.
Ruby: But he has left something for you.|אבל הוא השאיר לך משהו.
* just|כבר ראיתי את המעטפה הזאת.|I've already seen this envelope.|I've seen this envelope already.
Ruby: It's heavy. I haven't opened it.|היא כבדה. לא פתחתי אותה.
* yet|הוא עדיין לא הסביר כלום.|He still hasn't explained anything.
! זאת המעטפה של ויקטור. כל הכסף עוד בפנים, ולידו מפתח שני.
R: I've just talked to Victor. Leo has left an envelope for me. I've already seen it: it's from Victor. The money is still there, and there's a second key.|הרגע דיברתי עם ויקטור. ליאו השאיר לי מעטפה. כבר ראיתי אותה: היא מוויקטור. הכסף עוד שם, ויש מפתח שני.`},
u3c:{t:'מה שהיה פעם',c:'ליאו לא לקח את הכסף של ויקטור. הוא השאיר לך את המעטפה, ובתוכה מפתח שני.',b:`
> מר בל מחזיק את המפתח השני, ושותק הרבה זמן.
Mr. Bell: I haven't seen this key for forty years.|לא ראיתי את המפתח הזה ארבעים שנה.
* usd|מה הוא היה פותח פעם?|What did it use to open?
Mr. Bell: The hall. There used to be a piano there.|את האולם. פעם היה שם פסנתר.
* usd|גרייס הייתה מנגנת שם?|Did Grace use to play there?
Mr. Bell: Every night. People used to miss their trains.|כל לילה. אנשים היו מפספסים את הרכבת.
+ usd|פעם לא אהבתי פסנתר.|I didn't use to like the piano.|I didn't use to like piano.
~ Mr. Bell: Then you never heard her.|אז אף פעם לא שמעת אותה.
+ usd|פעם גם אני ניגנתי.|I used to play too.|I used to play, too.
~ Mr. Bell: Really? Then you'll understand.|באמת? אז אתה תבין.
Mr. Bell: They closed the hall in 1984. She never played again.|סגרו את האולם ב־1984. היא לא ניגנה יותר.
* beus|היא התרגלה לשקט.|She got used to the silence.|She got used to the quiet.
Mr. Bell: Maybe. And you? Do you like it here?|אולי. ואתה? טוב לך פה?
* beus|אני עוד לא רגיל לעיר הזאת.|I'm not used to this city yet.|I'm still not used to this city.
* beus|אבל אני מתרגל אליה.|But I'm getting used to it.
! מתחת לתחנה יש אולם סגור. אף אחד לא ירד לשם ארבעים שנה.
R: There used to be a piano under the station. Grace used to play there every night. They closed the hall in 1984, and she never played again.|פעם היה פסנתר מתחת לתחנה. גרייס הייתה מנגנת שם כל לילה. סגרו את האולם ב־1984, והיא לא ניגנה יותר.`},
u3d:{t:'חמישים אלף דולר',c:'גרייס הייתה מנגנת כל לילה באולם שמתחת לתחנה. ב־1984 סגרו אותו, והיא הפסיקה.',b:`
> מכונית שחורה עוצרת לידך. החלון יורד.
Victor: Fifty thousand dollars for the notebook. Think about it.|חמישים אלף דולר על המחברת. תחשוב על זה.
* if1|אם אמכור אותה, גרייס תפסיד הכול.|If I sell it, Grace will lose everything.
Victor: If you don't, nobody will ever hear those songs.|אם לא, אף אחד לא ישמע את השירים האלה לעולם.
* if2|אם היא הייתה שלי, אולי הייתי מסכים.|If it were mine, maybe I'd agree.|If it was mine, maybe I'd agree. / If it were mine, I might agree.
+ if2|מה היית עושה עם השירים?|What would you do with the songs?
~ Victor: I'd put my name on them, of course.|הייתי שם עליהם את השם שלי, כמובן.
+ if2|במקומך הייתי מבקש יפה.|If I were you, I'd ask nicely.
~ Victor: If I asked nicely, people would say no.|אם הייתי מבקש יפה, אנשים היו אומרים לא.
Victor: The station will close anyway. Take the money.|התחנה תיסגר בכל מקרה. קח את הכסף.
* if1|אם נמצא את גרייס, היא תחליט.|If we find Grace, she'll decide.
* if1|אתקשר אליך כשאהיה מוכן.|I'll call you when I'm ready.|When I'm ready, I'll call you.
> המכונית נוסעת. אתה מתקשר לרובי.
* if2|הלוואי שידעתי איפה היא.|I wish I knew where she was.|I wish I knew where she is.
! רובי לוחשת: ״תחזור מהר. מישהי יושבת ליד החלון״.
R: Victor offered me fifty thousand dollars. If the notebook were mine, maybe I'd agree. But if I sell it, Grace will lose everything.|ויקטור הציע לי חמישים אלף דולר. אם המחברת הייתה שלי, אולי הייתי מסכים. אבל אם אמכור אותה, גרייס תפסיד הכול.`},
u3e:{t:'נינה',c:'ויקטור הציע לך חמישים אלף דולר. ובדיוק אז, מישהי התיישבה ליד החלון של רובי.',b:`
> ליד החלון יושבת אישה צעירה. זאת לא גרייס.
Nina: I'm Nina. Grace is my grandmother. She asked me to come.|אני נינה. גרייס היא סבתא שלי. היא ביקשה ממני לבוא.
* wantto|מה היא רוצה שאעשה?|What does she want me to do?
Nina: She wants you to keep the notebook safe.|היא רוצה שתשמור על המחברת.
* letmake|תני לי לדבר איתה.|Let me talk to her.|Let me speak to her. / Let me talk with her.
Nina: I can't. She made me promise.|אני לא יכולה. היא הכריחה אותי להבטיח.
+ wantto|תגידי לה לא לדאוג.|Tell her not to worry.
~ Nina: I'll tell her. She worries about everything.|אני אגיד לה. היא דואגת מכל דבר.
+ wantto|תבקשי ממנה להתקשר אליי.|Ask her to call me.
~ Nina: She hates phones. But I'll ask.|היא שונאת טלפונים. אבל אני אבקש.
Nina: And Victor? Has he talked to you?|ומה עם ויקטור? הוא דיבר איתך?
* wantto|הוא רוצה שאמכור אותה.|He wants me to sell it.
Nina: Don't let him see it! Please.|אל תיתן לו לראות אותה! בבקשה.
* letmake|לא אתן לו לקחת אותה.|I won't let him take it.
* wantto|אני רוצה שתפגשי את רובי.|I want you to meet Ruby.
! נינה מדפדפת במחברת, ופתאום עוצרת. ״חסר פה עמוד״.
R: Nina is Grace's granddaughter. Grace wants me to keep the notebook safe. Victor wants me to sell it, but I won't let him take it.|נינה היא הנכדה של גרייס. גרייס רוצה שאשמור על המחברת. ויקטור רוצה שאמכור אותה, אבל לא אתן לו לקחת אותה.`},
u3f:{t:'האולם',c:'נינה, הנכדה של גרייס, גילתה שחסר עמוד במחברת. והמפתח השני פותח את האולם הסגור.',b:`
> אתם יורדים במדרגות. המפתח השני מסתובב, והדלת נפתחת.
Nina: This hall was built in 1921.|האולם הזה נבנה ב־1921.
* pas|הוא נסגר לפני ארבעים שנה.|It was closed forty years ago.|It was closed 40 years ago.
Nina: Look, the piano! It's covered with dust.|תראה, הפסנתר! הוא מכוסה באבק.
* pas|הוא נבנה בשביל גרייס?|Was it made for Grace?|Was it built for Grace?
Nina: Yes. Her name is written inside.|כן. השם שלה כתוב בפנים.
+ pasm|צריך לתקן אותו.|It has to be fixed.|It needs to be fixed. / It must be fixed. / It should be fixed.
~ Nina: It can be fixed. Mr. Bell knows someone.|אפשר לתקן אותו. מר בל מכיר מישהו.
+ pasm|אפשר לתקן אותו?|Can it be fixed?|Can it be repaired?
~ Nina: I think so. Mr. Bell knows someone.|נראה לי שכן. מר בל מכיר מישהו.
* pas|השירים הוקלטו פעם?|Were the songs ever recorded?
Nina: Never. They have never been played for anyone.|אף פעם. הם מעולם לא נוגנו בשביל אף אחד.
* pasm|הכול ייהרס ביוני.|Everything will be destroyed in June.|It will all be destroyed in June.
Nina: And the missing page?|והעמוד החסר?
* pas|הוא נתלש מהמחברת.|It was torn out of the notebook.|It was torn from the notebook. / It has been torn out of the notebook.
! מאחורי הפסנתר כתובה מילה אחת, בגיר לבן: WAIT.
R: The hall was built in 1921, and it was closed forty years ago. The piano can be fixed. But everything will be destroyed in June.|האולם נבנה ב־1921, ונסגר לפני ארבעים שנה. אפשר לתקן את הפסנתר. אבל הכול ייהרס ביוני.`},
u3g:{t:'מי שכתבה את השירים',c:'מצאתם את האולם ואת הפסנתר. על הקיר מאחוריו הייתה כתובה מילה אחת: לחכות.',b:`
> בערב אתם רושמים על מפית את כל מה שאתם יודעים.
Nina: Start with my grandmother. Who is she?|תתחיל מסבתא שלי. מי היא?
* rel|היא האישה שכתבה את השירים.|She's the woman who wrote the songs.|She's the woman that wrote the songs.
Ruby: And Victor?|ומה עם ויקטור?
* rel|הוא האיש שרוצה אותם.|He's the man who wants them.|He's the man that wants them.
Nina: So why did she leave the suitcase on a train?|אז למה היא השאירה את המזוודה ברכבת?
+ conn|אולי כי היא פחדה.|Maybe because she was afraid.|Maybe because she was scared.
~ Nina: My grandmother isn't afraid of anything.|סבתא שלי לא מפחדת מכלום.
+ conn|אולי כדי שמישהו ימצא אותה.|Maybe so that someone would find it.|Maybe so someone would find it.
~ Nina: Huh. That sounds like her.|אה. זה נשמע כמוה.
* conn|סגרו את האולם, אז היא הפסיקה לנגן.|They closed the hall, so she stopped playing.
* rel|זה המקום שבו היא ניגנה.|This is the place where she played.|This is where she played. / It's the place where she played.
Ruby: It's too late. We have two months.|מאוחר מדי. יש לנו חודשיים.
* conn|למרות שזה קשה, אנחנו לא עוצרים.|Although it's hard, we're not stopping.|Although it's difficult, we're not stopping. / Even though it's hard, we're not stopping. / Although it's hard, we aren't stopping.
Nina: Then let's do a concert. In the hall.|אז בואו נעשה קונצרט. באולם.
! בלילה אתה חוזר הביתה, שמח. ואז אתה רואה: המזוודה איננה.
R: Grace is the woman who wrote the songs. She stopped playing because they closed the hall. It's the place where she used to play, so we want to do a concert there.|גרייס היא האישה שכתבה את השירים. היא הפסיקה לנגן כי סגרו את האולם. זה המקום שבו היא הייתה מנגנת, אז אנחנו רוצים לעשות שם קונצרט.`},
u4a:{t:'נעלמה',c:'החלטתם לעשות קונצרט באולם הישן. ובאותו לילה המזוודה נעלמה מהדירה שלך.',b:`
> נינה עומדת בסלון שלך, ומסתכלת על המקום הריק.
Nina: Tell me it isn't true.|תגיד לי שזה לא נכון.
* shh|הייתי צריך להשאיר אותה אצל רובי.|I should have left it with Ruby.|I should've left it with Ruby.
Nina: You couldn't have known.|לא יכולת לדעת.
* shh|לא הייתי צריך להשאיר אותה לבד.|I shouldn't have left it alone.
* if3|אם הייתי נועל את הדלת, זה לא היה קורה.|If I had locked the door, this wouldn't have happened.|If I'd locked the door, it wouldn't have happened.
Nina: You did lock it. Look. Someone had a key.|אתה כן נעלת. תראה. למישהו היה מפתח.
+ if3|הלוואי שהייתי מצלם את העמודים.|I wish I had taken photos of the pages.|I wish I'd photographed the pages.
~ Nina: I took a photo of one page. Only one.|אני צילמתי עמוד אחד. רק אחד.
+ shh|היינו צריכים לצלם את העמודים.|We should have taken photos of the pages.|We should've taken photos of the pages. / We should have photographed the pages.
~ Nina: I took a photo of one page. Only one.|אני צילמתי עמוד אחד. רק אחד.
Nina: Who knew that the suitcase was here?|מי ידע שהמזוודה פה?
* shh|מישהו היה יכול להזהיר אותי.|Someone could have warned me.|Someone could've warned me. / Somebody could have warned me.
* if3|אם ליאו היה מדבר, היינו יודעים.|If Leo had talked, we would have known.|If Leo had spoken, we would have known. / If Leo had talked, we'd have known.
! במקום שבו עמדה המזוודה מונח כרטיס רכבת. מחר, שמונה בבוקר.
R: The suitcase is gone. I should have left it with Ruby. If I had taken photos of the pages, we would have had a copy.|המזוודה נעלמה. הייתי צריך להשאיר אותה אצל רובי. אם הייתי מצלם את העמודים, היה לנו עותק.`},
u4b:{t:'בלשים',c:'מישהו עם מפתח לקח את המזוודה, והשאיר במקומה כרטיס רכבת לשמונה בבוקר.',b:`
> שש בבוקר. שלוש כוסות קפה ושאלה אחת.
Ruby: So who did it?|אז מי עשה את זה?
* mh|זה בטח היה ויקטור.|It must have been Victor.
Nina: Victor was at the theater last night. I saw him.|ויקטור היה אתמול בתיאטרון. ראיתי אותו.
* mh|אז לא יכול להיות שהוא לקח אותה.|Then he can't have taken it.|So he can't have taken it. / Then he couldn't have taken it.
Ruby: Who else had a key to your place?|למי עוד היה מפתח אליך?
* mgh|אולי ליאו הכין עותק.|Leo might have made a copy.|Leo may have made a copy. / Leo could have made a copy.
+ mgh|אולי הוא ניסה לעזור לנו.|He might have tried to help us.|He may have tried to help us. / He could have tried to help us.
~ Ruby: By taking the suitcase?|בזה שהוא לקח את המזוודה?
+ mgh|אולי ויקטור שילם לו.|Victor might have paid him.|Victor may have paid him. / Victor could have paid him.
~ Nina: But he gave the money back. Remember?|אבל הוא החזיר את הכסף. זוכר?
Nina: And why did he leave a ticket?|ולמה הוא השאיר כרטיס?
* mh|הוא בטח השאיר אותו בכוונה.|He must have left it on purpose.
* mgh|אולי טעיתי לגביו.|I might have been wrong about him.|I may have been wrong about him. / I could have been wrong about him.
Ruby: Eight o'clock. That's in twenty minutes!|שמונה. זה עוד עשרים דקות!
* mh|הוא בטח כבר הגיע.|He must have arrived already.|He must have already arrived. / He must have arrived by now.
! ברציף, עם המזוודה הכחולה ביד, עומד ליאו.
R: Victor can't have taken the suitcase, because he was at the theater. Leo might have made a copy of the key. He must have left the ticket on purpose.|לא יכול להיות שוויקטור לקח את המזוודה, כי הוא היה בתיאטרון. אולי ליאו הכין עותק של המפתח. הוא בטח השאיר את הכרטיס בכוונה.`},
u4c:{t:'מה ליאו אמר',c:'ליאו חיכה לך ברציף, עם המזוודה ביד. דיברתם שעה.',b:`
> רובי ונינה מחכות לך. הן רוצות לשמוע כל מילה.
Ruby: What did he say? Tell us everything!|מה הוא אמר? תספר לנו הכול!
* rep|הוא אמר שהמזוודה בטוחה.|He said the suitcase was safe.|He said that the suitcase was safe. / He said the suitcase is safe.
Nina: Did you ask him about the key?|שאלת אותו על המפתח?
* repq|שאלתי אותו מאיפה המפתח.|I asked him where the key was from.|I asked him where the key came from.
* rep|הוא אמר לי שגרייס נתנה לו אותו.|He told me Grace had given it to him.|He told me that Grace had given it to him. / He told me Grace gave it to him.
Ruby: So he knows where she is!|אז הוא יודע איפה היא!
+ repq|שאלתי אותו אם היא בסדר.|I asked him if she was okay.|I asked him if she was OK. / I asked him whether she was okay.
~ Nina: And? Is she?|נו? היא בסדר?
+ repq|שאלתי אותו איפה היא.|I asked him where she was.
~ Nina: And? Where is she?|נו? איפה היא?
* rep|הוא אמר שהיא מחכה לנו.|He said she was waiting for us.|He said that she was waiting for us.
Ruby: Do you believe him?|אתה מאמין לו?
* repq|אני לא יודע למה הוא חיכה כל כך הרבה זמן.|I don't know why he waited so long.
* rep|הוא אמר שהוא יעזור לנו.|He said he would help us.|He said that he would help us. / He said he'd help us.
! ליאו נתן לך דף מקופל. זה העמוד החסר. למעלה כתוב: ״לתחנה״.
R: Leo told me that Grace had given him the key. I asked him if she was okay. He said she was waiting for us, and that he would help.|ליאו סיפר לי שגרייס נתנה לו את המפתח. שאלתי אותו אם היא בסדר. הוא אמר שהיא מחכה לנו, ושהוא יעזור.`},
u4d:{t:'קיר של כובעים',c:'ליאו בצד שלכם, והעמוד החסר אצלך. עכשיו ויקטור מזמין אתכם לפגישה.',b:`
> המשרד של ויקטור. קיר שלם של כובעים, ומקום אחד ריק.
Victor: Sell me the notebook, and I'll build you a new hall.|תמכרו לי את המחברת, ואני אבנה לכם אולם חדש.
* pol|אני מבין אותך, אבל היא לא שלנו.|I see your point, but it isn't ours.|I see your point, but it's not ours. / I understand your point, but it isn't ours.
Victor: The station is old, cold and empty.|התחנה ישנה, קרה וריקה.
* pol|אני לא בטוח שאני מסכים.|I'm not sure I agree.|I'm not sure that I agree.
* pol|מה אם נעשה שם קונצרט אחד?|What if we did one concert there?|What if we do one concert there? / What if we had one concert there?
Victor: A concert? Nobody would come.|קונצרט? אף אחד לא יבוא.
+ sft|אכפת לך לחכות חודש?|Would you mind waiting a month?|Would you mind waiting for a month? / Would you mind waiting one month?
~ Victor: A month? That's a lot to ask.|חודש? זה הרבה לבקש.
+ sft|רציתי לשאול אם תוכל לעזור לנו.|I was wondering if you could help us.
~ Victor: Help you? That's a new one.|לעזור לכם? את זה עוד לא שמעתי.
* sft|לצערי, אנחנו לא יכולים למכור אותה.|I'm afraid we can't sell it.
Victor: You're very polite for a thief.|אתה מנומס מאוד בשביל גנב.
* pol|אולי זאת קצת אי־הבנה.|Maybe it's a bit of a misunderstanding.|Maybe this is a bit of a misunderstanding.
! ביציאה אתה רואה תמונה קטנה על הקיר. ילד בן עשר ליד פסנתר, ולידו גרייס.
R: Victor wanted to buy the notebook. I said I wasn't sure I agreed. I asked him if he would mind waiting a month.|ויקטור רצה לקנות את המחברת. אמרתי שאני לא בטוח שאני מסכים. שאלתי אותו אם אכפת לו לחכות חודש.`},
u4e:{t:'המייל לעירייה',c:'ויקטור היה פעם הילד שישב ליד גרייס בפסנתר. ובשביל הקונצרט צריך אישור מהעירייה.',b:`
> נינה מקלידה. אתה מכתיב.
Nina: Dear Ms. Ortiz. And now?|גברת אורטיז היקרה. ועכשיו?
* eml|אני כותב בנוגע לתחנה הישנה.|I'm writing about the old station.|I'm writing regarding the old station.
Nina: Good. What do we want?|יפה. מה אנחנו רוצים?
* eml|היינו רוצים לערוך שם קונצרט.|We would like to hold a concert there.|We'd like to have a concert there. / We would like to do a concert there.
* eml|מצורפת התוכנית שלנו.|Please find attached our plan.|Please find our plan attached. / I've attached our plan. / Our plan is attached.
> עובר שבוע. אין תשובה.
Nina: Nothing. Should we call them?|כלום. להתקשר אליהם?
+ emf|אני רק חוזר לגבי המייל שלי.|I'm just following up on my email.
~ Nina: Polite. I like it.|מנומס. אני אוהבת את זה.
+ emf|רק תזכורת קטנה לגבי הקונצרט.|Just a quick reminder about the concert.|Just a small reminder about the concert.
~ Nina: Short. They might even read it.|קצר. אולי הם אפילו יקראו את זה.
Nina: Let's give them a date.|בוא ניתן להם תאריך.
* emf|נעריך תשובה עד יום שישי.|We'd appreciate a reply by Friday.|We'd appreciate an answer by Friday.
* eml|תודה מראש על העזרה.|Thank you in advance for your help.|Thanks in advance for your help.
! התשובה מגיעה אחרי שעה: ״יום שלישי. עשר דקות, לא יותר״.
R: We wrote to the city about the old station. We would like to hold a concert there. They didn't answer, so I followed up. Now we have ten minutes on Tuesday.|כתבנו לעירייה בנוגע לתחנה הישנה. היינו רוצים לערוך שם קונצרט. הם לא ענו, אז שלחתי תזכורת. עכשיו יש לנו עשר דקות ביום שלישי.`},
u4f:{t:'עשר דקות',c:'העירייה הסכימה לשמוע אתכם. עשר דקות, לא יותר.',b:`
> אולם הישיבות. חמישה אנשים ושעון אחד על הקיר.
Ms. Ortiz: You have ten minutes. Please begin.|יש לכם עשר דקות. בבקשה תתחילו.
* sig|היום אני הולך לדבר על התחנה שלנו.|Today I'm going to talk about our station.|Today, I'm going to speak about our station.
* sig|בואו נתחיל מהמספרים.|Let's start with the numbers.|Let's begin with the numbers.
Ms. Ortiz: Nobody uses that station.|אף אחד לא משתמש בתחנה הזאת.
* data|מספר הנוסעים עלה בעשרים אחוז.|The number of passengers rose by twenty percent.|The number of passengers rose by 20 percent. / The number of passengers increased by twenty percent. / The number of passengers went up by twenty percent.
+ data|הוא עלה בחדות בשנה שעברה.|It rose sharply last year.|It increased sharply last year. / It went up sharply last year.
~ Ms. Ortiz: Interesting. I didn't know that.|מעניין. לא ידעתי את זה.
+ sig|כמו שאתם רואים, זה קרה בשנה שעברה.|As you can see, it happened last year.|As you can see, this happened last year.
~ Ms. Ortiz: Interesting. I didn't know that.|מעניין. לא ידעתי את זה.
Ms. Ortiz: And the costs?|והעלויות?
* data|העלויות ירדו לאט.|The costs fell slowly.|Costs fell slowly. / The costs fell gradually. / The costs went down slowly.
* sig|בואו נעבור לתוכנית שלנו.|Let's move on to our plan.
Ms. Ortiz: You have one minute.|יש לכם דקה אחת.
* sig|לסיכום, אנחנו מבקשים ערב אחד.|To sum up, we're asking for one evening.|In short, we're asking for one evening.
! גברת אורטיז מסתכלת בשעון. ״ערב אחד״, היא אומרת. ״ואחריו נצביע״.
R: I talked to the city about the station. The number of passengers rose by twenty percent, and costs fell slowly. They gave us one evening.|דיברתי עם העירייה על התחנה. מספר הנוסעים עלה בעשרים אחוז, והעלויות ירדו לאט. הם נתנו לנו ערב אחד.`},
u5a:{t:'ערב אחד',c:'העירייה נתנה לכם ערב אחד לקונצרט. אחריו היא תצביע על גורל התחנה.',b:`
> בית הקפה מלא ברשימות, כוסות ריקות ואנשים עייפים.
Ruby: One evening! What do we need?|ערב אחד! מה אנחנו צריכים?
* cleft|מה שאנחנו צריכים זה פסנתרנית.|What we need is a pianist.|What we need is a piano player.
Nina: My grandmother hasn't played for forty years.|סבתא שלי לא ניגנה ארבעים שנה.
* cleft|גרייס היא זאת שצריכה לנגן.|It's Grace who needs to play.|It's Grace who has to play. / It's Grace that needs to play.
Nina: She thinks that everyone has forgotten her.|היא חושבת שכולם שכחו אותה.
* cleft|אבל אנשים כן זוכרים אותה.|But people do remember her.
+ inv|אף פעם לא ראיתי עיר כזאת.|Never have I seen a city like this.
~ Ruby: Very dramatic. Say that on the radio.|דרמטי מאוד. תגיד את זה ברדיו.
+ inv|לא רק שהיא ניגנה, היא גם כתבה.|Not only did she play, but she also wrote.|Not only did she play, she also wrote.
~ Ruby: Very dramatic. Say that on the radio.|דרמטי מאוד. תגיד את זה ברדיו.
Nina: So why doesn't she come?|אז למה היא לא באה?
* cleft|העניין הוא שהיא מחכה למשהו.|The thing is, she's waiting for something.
* inv|רק עכשיו אני מבין את זה.|Only now do I understand it.|Only now do I understand that.
! ליאו נכנס. ״היא רוצה לראות אותך״, הוא אומר. ״רק אותך״.
R: What we need is a pianist, and it's Grace who needs to play. She thinks that everyone has forgotten her, but people do remember her. The thing is, she's waiting for something.|מה שאנחנו צריכים זה פסנתרנית, וגרייס היא זאת שצריכה לנגן. היא חושבת שכולם שכחו אותה, אבל אנשים כן זוכרים אותה. העניין הוא שהיא מחכה למשהו.`},
u5b:{t:'שתי חתימות',c:'גרייס ביקשה לפגוש אותך. אבל לפני זה נינה מצאה חוזה ישן, ובו השם של ויקטור.',b:`
> עורכת הדין קוראת את החוזה פעמיים, ומורידה את המשקפיים.
Lawyer: Victor says that the songs are his.|ויקטור אומר שהשירים שלו.
* hedge|נראה שיש פה טעות.|It seems that there's a mistake here.|It seems there's a mistake here.
Lawyer: Possibly. The date looks strange.|ייתכן. התאריך נראה מוזר.
* polite|התאריך לא לגמרי מדויק.|The date isn't entirely accurate.|The date is not entirely accurate. / The date isn't completely accurate.
* hedge|אנשים נוטים לשכוח תאריכים.|People tend to forget dates.
Lawyer: So what do you want to do?|אז מה אתם רוצים לעשות?
+ polite|לא כדאי שנשאל אותו קודם?|Shouldn't we ask him first?
~ Lawyer: Good idea. Ask before you accuse.|רעיון טוב. תשאלו לפני שאתם מאשימים.
+ polite|נעשתה טעות, וזה הכול.|A mistake was made, that's all.
~ Lawyer: Nicely said. No names, no blame.|נאמר יפה. בלי שמות ובלי אשמה.
Lawyer: And who owns the songs?|ושל מי השירים?
* hedge|סביר שהם של גרייס.|They're likely to be Grace's.|They are likely to belong to Grace. / They're likely to belong to Grace. / It's likely that they're Grace's.
Lawyer: And Victor? Are you angry with him?|ומה עם ויקטור? אתה כועס עליו?
* hedge|במידה מסוימת, אני מבין אותו.|To some extent, I understand him.
! בתחתית החוזה יש שתי חתימות. אחת של גרייס. השנייה, בכתב של ילד: ויקטור.
R: It seems that there's a mistake in the contract, and the date isn't entirely accurate. The songs are likely to be Grace's. To some extent, I understand Victor.|נראה שיש טעות בחוזה, והתאריך לא לגמרי מדויק. סביר שהשירים של גרייס. במידה מסוימת, אני מבין את ויקטור.`},
u5c:{t:'שתי שפות',c:'ויקטור חתם על החוזה כשהיה ילד. השירים כנראה של גרייס. והקונצרט מתקרב.',b:`
> אתה כותב לעירייה במילים גבוהות, ומדבר עם רובי כרגיל.
Ruby: You write the letter. I'll make the cake.|אתה תכתוב את המכתב. אני אכין את העוגה.
* frm|אנחנו זקוקים לזמן נוסף.|We require additional time.
Ruby: Who talks like that?|מי מדבר ככה?
* phr|אל תדאגי, אנחנו נסתדר.|Don't worry, we'll figure it out.
Ruby: The piano man can't come on Monday.|מתקן הפסנתרים לא יכול לבוא ביום שני.
+ phr|אז נדחה את זה ליום שלישי.|Then we'll put it off until Tuesday.|So we'll put it off until Tuesday. / Then let's put it off until Tuesday.
~ Ruby: Tuesday. I'll call him.|יום שלישי. אני אתקשר אליו.
+ phr|אז נמצא רעיון אחר.|Then we'll come up with another idea.|So we'll come up with another idea. / Then we'll come up with something else.
~ Ruby: You always do.|אתה תמיד מוצא.
* phr|הזמן הולך ונגמר לנו.|We're running out of time.
Ruby: Then ask the city for help. Nicely.|אז תבקש עזרה מהעירייה. יפה.
* frm|נהיה אסירי תודה על עזרתכם.|We would be grateful for your assistance.|We would be grateful for your help.
Ruby: Beautiful. And in normal English?|יפהפה. ובאנגלית רגילה?
* phr|תעזרו לנו להתמודד עם זה.|Help us deal with this.|Help us deal with it.
! המכתב שחוזר קצר מאוד: ויקטור מתנגד לקונצרט.
R: In the letter I wrote: we require additional time. To Ruby I said: we're running out of time, but we'll figure it out. Then Victor said no to the concert.|במכתב כתבתי: אנחנו זקוקים לזמן נוסף. לרובי אמרתי: הזמן הולך ונגמר לנו, אבל נסתדר. ואז ויקטור אמר לא לקונצרט.`},
u5d:{t:'גרייס',c:'ויקטור מתנגד לקונצרט. וליאו לוקח אותך, סוף סוף, אל גרייס.',b:`
> בית קטן ליד הים. האישה מהתמונה פותחת את הדלת.
Grace: You're late. Forty years late. Tea?|איחרת. בארבעים שנה. תה?
* col|אנחנו צריכים לקבל החלטה היום.|We need to make a decision today.|We have to make a decision today.
Grace: And if I say no?|ואם אגיד לא?
* idm|אז חזרנו לנקודת ההתחלה.|Then we're back to square one.|So we're back to square one.
Grace: My hands are old. I don't play anymore.|הידיים שלי זקנות. אני כבר לא מנגנת.
+ idm|השיר הראשון הוא קלי קלות.|The first song is a piece of cake.
~ Grace: Ha! You have never tried to play it.|חה! אף פעם לא ניסית לנגן אותו.
+ col|לפעמים צריך לקחת סיכון.|Sometimes you have to take a risk.|Sometimes you need to take a risk.
~ Grace: I took risks before you were born.|אני לקחתי סיכונים לפני שנולדת.
Grace: Does anyone really care about these songs?|למישהו באמת אכפת מהשירים האלה?
* col|אנשים התחילו לשים לב.|People have started to pay attention.|People started to pay attention. / People have started paying attention.
Grace: And Victor?|ומה עם ויקטור?
* idm|אנחנו עוד לא באותו ראש.|We're not on the same page yet.|We aren't on the same page yet.
* idm|עכשיו הכדור אצלך.|Now the ball is in your court.|The ball is in your court now.
! גרייס שותקת. ואז היא מחייכת: ״אז תביא לי את ויקטור״.
R: I met Grace. She needs to make a decision. If she says no, we're back to square one. Now the ball is in her court.|פגשתי את גרייס. היא צריכה לקבל החלטה. אם היא תגיד לא, חזרנו לנקודת ההתחלה. עכשיו הכדור אצלה.`},
u5e:{t:'העיתונאי',c:'פגשת את גרייס. היא תנגן רק אם ויקטור יבוא. ובינתיים הסיפור יצא החוצה.',b:`
> עיתונאי מחכה לך ליד התחנה, עם מצלמה ומיקרופון.
Reporter: Is it true that you stole the suitcase?|נכון שגנבת את המזוודה?
* qa|אני שמח ששאלת את זה.|I'm glad you asked that.|I'm glad you asked.
* brg|מה שאני יכול להגיד זה שהיא בטוחה.|What I can tell you is that it's safe.
Reporter: How much money are you going to make?|כמה כסף אתם הולכים להרוויח?
+ qa|אם הבנתי נכון, אתה שואל על הרווח.|If I understand correctly, you're asking about the profit.|If I understand correctly, you're asking about profit.
~ Reporter: Exactly. Who gets the money?|בדיוק. מי מקבל את הכסף?
+ qa|זאת שאלה טובה. תן לי לחשוב רגע.|That's a good question. Let me think for a moment.|That's a good question. Let me think for a second. / That's a great question. Let me think for a moment.
~ Reporter: Take your time.|קח את הזמן.
* brg|תן לי לשים את זה בהקשר.|Let me put that in context.|Let me put this in context. / Let me put it in context.
* qa|אחזור אליך עם המספרים.|I'll get back to you with the numbers.|I'll get back to you on the numbers.
Reporter: People say that the station is dangerous.|אנשים אומרים שהתחנה מסוכנת.
* brg|זה חשש מוצדק, ובדקנו את זה.|That's a fair concern, and we checked it.|That's a fair concern, and we've checked it.
* qa|זה עונה על השאלה שלך?|Does that answer your question?
! מאחורי העיתונאי עומד ויקטור, בלי כובע. הוא שמע כל מילה.
R: A reporter asked me some hard questions. I told him that the suitcase was safe. I said it was a fair concern, and that I'd get back to him with the numbers.|עיתונאי שאל אותי כמה שאלות קשות. אמרתי לו שהמזוודה בטוחה. אמרתי שזה חשש מוצדק, ושאחזור אליו עם המספרים.`},
u6a:{t:'תשכנע אותי',c:'גרייס תנגן רק אם ויקטור יבוא. והוא עומד עכשיו מולך, בתחנה.',b:`
> ויקטור מתיישב על הספסל ברציף.
Victor: You have until the next train. Convince me.|יש לך עד הרכבת הבאה. תשכנע אותי.
* prs|דמיין תחנה מלאה באנשים.|Imagine a station full of people.|Imagine a station that is full of people.
Victor: I stopped imagining things a long time ago.|הפסקתי לדמיין דברים לפני הרבה זמן.
* prs|זה לא עניין של כסף, זה עניין של זיכרון.|It's not about money, it's about memory.|It isn't about money, it's about memory.
Victor: Do people even want this?|אנשים בכלל רוצים את זה?
* evd|לפי הסקר, הם רוצים.|According to the survey, they do.
* evd|אחד מכל שלושה אנשים זוכר אותה.|One in three people remembers her.|One in three people remember her.
+ evd|למעשה, כל הכרטיסים נמכרו.|In fact, all the tickets are sold.|In fact, all the tickets have been sold. / In fact, all the tickets were sold.
~ Victor: All of them? In this city?|כולם? בעיר הזאת?
+ prs|מה אם תנגנו יחד?|What if you played together?|What if you play together?
~ Victor: Together? She won't even look at me.|יחד? היא אפילו לא תסתכל עליי.
* prs|הגיע הזמן לחזור הביתה.|It's time to come home.|It's time to go home. / It's time to come back home.
! ויקטור מוציא מהכיס דף ישן, מקופל לארבע. ״היא כתבה לי את זה כשהייתי בן עשר״.
R: I asked Victor to imagine a station full of people. According to the survey, one in three people remembers Grace. It's not about money, it's about memory.|ביקשתי מוויקטור לדמיין תחנה מלאה באנשים. לפי הסקר, אחד מכל שלושה אנשים זוכר את גרייס. זה לא עניין של כסף, זה עניין של זיכרון.`},
u6b:{t:'שידור חי',c:'ויקטור היה התלמיד של גרייס, והוא שמר את השיר שלה כל השנים. עכשיו כל העיר רוצה לשמוע.',b:`
> אולפן רדיו. נורה אדומה נדלקת: שידור חי.
Kim: So, how did it all begin?|אז איך הכול התחיל?
* stry|חיכיתי לקפה כשראיתי את המזוודה.|I was waiting for coffee when I saw the suitcase.|I was waiting for my coffee when I saw the suitcase.
* hook|פתאום הבנתי שהיא לא שלי.|Suddenly, I realized it wasn't mine.|Suddenly, I realized that it wasn't mine.
Kim: And what was inside?|ומה היה בפנים?
* stry|מישהי כתבה שם שירים, שנים קודם.|Someone had written songs there, years before.|Someone had written songs in it, years before. / Somebody had written songs there, years before.
+ hook|אז הייתי שם, לבד, עם מפתח אחד.|So there I was, alone, with one key.
~ Kim: Don't stop now!|אל תפסיק עכשיו!
+ hook|ואז שמעתי צעדים.|And that's when I heard footsteps.|That's when I heard footsteps.
~ Kim: Stop it, I'm scared!|די, אני מפחדת!
Kim: And the man with the hat?|והאיש עם הכובע?
* hook|התברר שהוא היה התלמיד שלה.|It turned out that he had been her student.|It turned out that he was her student. / It turned out he was her student. / It turned out he had been her student.
* stry|כל ערב היא הייתה מלמדת אותו.|Every evening she would teach him.|She would teach him every evening.
Kim: What did you learn from all this?|מה למדת מכל זה?
* hook|במבט לאחור, רק שאלתי שאלות.|Looking back, I just asked questions.|Looking back, I only asked questions.
! הטלפונים באולפן לא מפסיקים לצלצל.
R: I was waiting for coffee when I saw the blue suitcase. Someone had written songs in the notebook, years before. It turned out that the man with the hat had been her student.|חיכיתי לקפה כשראיתי את המזוודה הכחולה. מישהי כתבה שירים במחברת, שנים קודם. התברר שהאיש עם הכובע היה התלמיד שלה.`},
u6c:{t:'מאחורי הקלעים',c:'סיפרת את הסיפור ברדיו. כל הכרטיסים נמכרו. ועכשיו, שעה לקונצרט.',b:`
> העוגה נפלה. האור כבה פעמיים. חתול ישן על הפסנתר.
Ruby: The cake is on the floor.|העוגה על הרצפה.
* iron|נו, זה הלך מצוין.|Well, that went well.
Ruby: And we still have an hour.|ויש לנו עוד שעה.
* wit|מה כבר יכול להשתבש?|What could possibly go wrong?
Leo: The mayor is sitting in the first row.|ראש העיר יושב בשורה הראשונה.
+ wit|בלי לחץ.|No pressure.
~ Leo: I'm sweating. Is that normal?|אני מזיע. זה נורמלי?
+ iron|נהדר. בדיוק מה שהיה חסר לי.|Great. Just what I needed.|Great. Exactly what I needed.
~ Leo: I know. I'm sweating too.|אני יודע. גם אני מזיע.
* iron|בוא נגיד שזאת לא השעה היפה שלנו.|Let's just say it's not our finest hour.|Let's just say this isn't our finest hour. / Let's just say it isn't our finest hour.
> ויקטור נכנס. בלי כובע, עם חליפה ישנה.
Victor: You look terrible in that tie.|אתה נראה נורא בעניבה הזאת.
* wit|אקח את זה כמחמאה.|I'll take that as a compliment.|I'll take it as a compliment.
* wit|בלי בדיחות, אני שמח שבאת.|Jokes aside, I'm glad you came.|All jokes aside, I'm glad you came.
! גברת אורטיז עולה לבמה עם תיק שחור. ״לפני המוזיקה״, היא אומרת, ״יש דיון״.
R: The cake fell and the lights went out twice. Well, that went well. Jokes aside, I'm glad that everyone came, even Victor.|העוגה נפלה והאור כבה פעמיים. נו, זה הלך מצוין. בלי בדיחות, אני שמח שכולם באו, אפילו ויקטור.`},
u6d:{t:'הדיון',c:'האולם מלא. לפני הקונצרט, גברת אורטיז רוצה דיון פתוח על התחנה. מולך.',b:`
> שני מיקרופונים. מאות אנשים. גברת אורטיז פותחת.
Ms. Ortiz: This station costs the city too much.|התחנה הזאת עולה לעיר יותר מדי.
* reb|ייתכן שזה נכון, אבל היא שווה יותר.|That may be true, but it's worth more.
* arg|יש שלוש סיבות להשאיר אותה.|There are three reasons to keep it.
Ms. Ortiz: I'm listening.|אני מקשיבה.
+ arg|אמנם היא ישנה, אבל היא בטוחה.|Admittedly, it's old, but it's safe.
~ Ms. Ortiz: Safe, yes. I have read the report.|בטוחה, כן. קראתי את הדוח.
+ arg|אנשים באו, וכתוצאה מכך נפתחו חנויות.|People came, and as a result, shops opened.|People came, and as a result, stores opened.
~ Ms. Ortiz: The shops are a fair point.|החנויות הן נקודה הוגנת.
Ms. Ortiz: A parking lot would help more people.|חניון יעזור ליותר אנשים.
* reb|את מניחה שכולם נוהגים.|You're assuming that everyone drives.|You're assuming everyone drives. / You're assuming that everybody drives.
* reb|גם אם זה היה נכון, חניונים לא שרים.|Even if that were true, parking lots don't sing.|Even if that was true, parking lots don't sing.
Ms. Ortiz: Your last word?|מילה אחרונה?
* arg|בסך הכול, כדאי לנו להשאיר אותה.|On balance, we should keep it.
! שקט באולם. ואז, מאחורי המסך, מישהו מנגן צליל אחד.
R: Ms. Ortiz said that the station cost too much. I said that might be true, but it was worth more. There are three reasons to keep it, and on balance, we should.|גברת אורטיז אמרה שהתחנה עולה יותר מדי. אמרתי שייתכן שזה נכון, אבל היא שווה יותר. יש שלוש סיבות להשאיר אותה, ובסך הכול, כדאי לנו.`},
u6e:{t:'הקונצרט',c:'ניצחת בדיון. עכשיו הבמה שלך, לפני שהמוזיקה מתחילה.',b:`
> אלף איש. זרקור אחד. הוא עליך.
* open|ערב טוב, ותודה שהזמנתם אותי.|Good evening, and thank you for having me.|Good evening and thank you for inviting me.
* open|הרימו יד אם פספסתם פעם רכבת.|Raise your hand if you've ever missed a train.
> כל האולם מרים יד. מישהו צוחק.
+ open|עד סוף הערב תכירו אישה מיוחדת.|By the end of the evening, you'll know a special woman.|By the end of this evening, you'll know a special woman.
~ Crowd: Who is she?|מי היא?
+ open|הגעתי לפה עם המזוודה הלא נכונה.|I came here with the wrong suitcase.|I arrived here with the wrong suitcase.
~ Crowd: Tell us!|תספר לנו!
> אתה מספר את כל הסיפור. אף אחד לא זז.
* clos|אם תזכרו דבר אחד, תזכרו לשאול.|If you remember one thing, remember to ask.
* clos|לסיום, אני רוצה להזמין את גרייס.|To wrap up, I'd like to invite Grace.|To wrap up, I want to invite Grace.
> גרייס עולה לבמה. ויקטור מתיישב לידה. ארבע ידיים על פסנתר אחד.
Grace: You know that I left the suitcase on purpose, right?|אתה יודע שהשארתי את המזוודה בכוונה, נכון?
* stry|אז כל הזמן הזה חיכית לי?|So you were waiting for me all this time?|So all this time you were waiting for me?
Grace: I was waiting for someone who asks questions.|חיכיתי למישהו ששואל שאלות.
* clos|תודה רבה שהקשבתם.|Thank you so much for listening.|Thank you very much for listening.
! התחנה נשארת. ובבית הקפה של רובי, ליד החלון, יש תמיד כיסא אחד פנוי.
R: I came to this city with the wrong suitcase. I asked questions, I made friends, and I found Grace. We saved the station. And I told the whole story in English.|הגעתי לעיר הזאת עם המזוודה הלא נכונה. שאלתי שאלות, הכרתי חברים, ומצאתי את גרייס. הצלנו את התחנה. וסיפרתי את כל הסיפור באנגלית.`}
};
