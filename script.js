// key: [ka, en, ru]
const T = {
  home: ["მთავარი", "Home", "Главная"],
  about: ["შესახებ", "About", "О проблеме"],
  effectsNav: ["გავლენა", "Impact", "Последствия"],
  types: ["ფორმები", "Types", "Виды"],
  recognizeNav: ["ამოიცნობა", "Recognize", "Распознать"],
  quizNav: ["ქვიზი", "Quiz", "Тест"],
  helpNav: ["დახმარება", "Help", "Помощь"],
  preventionNav: ["პრევენცია", "Prevention", "Профилактика"],
  res: ["რესურსები", "Resources", "Ресурсы"],
  menu: ["მენიუ", "Menu", "Меню"],
  language: ["ენა", "Language", "Язык"],
  eyebrow: [
    "სკოლის პროექტი · კიბერუსაფრთხეობა",
    "School project · online safety",
    "Школьный проект · безопасность в сети",
  ],
  hero: [
    "ყოველი ეკრანის მიღმა ნამდვილი ადამიანია.",
    "Behind every screen, there is a real person.",
    "За каждым экраном — живой человек.",
  ],
  heroText: [
    "კიბერბულინგი — ინტერნეტით ან ციფრული მოწყობილობებით განზრახ და განმეორებითი ძალადობა, რომელიც ამატკივებს, აშინებს ან აუპატიურებს. ის არ მთავრდება, როცა აპს ხურავ: შეტყობინებები, ფოტოები და ცილისმყველი კომენტარები შეიძლება ჩანდეს დღეებით და კვირებით.",
    "Cyberbullying is deliberate, repeated harm online or through digital devices. It does not stop when you close the app: insults and images can stay visible for days or weeks.",
    "Кибербуллинг — намеренная повторяющаяся травля в сети. Она не заканчивается, когда вы закрываете приложение.",
  ],
  heroText2: [
    "ეს პროექტი გეხმარება გაიგო, როგორ მუშაობს კიბერბულინგი, რა ზიანი მოაქვს, როგორ დაეხმარო თავს და სხვებს და რა ნაბიჯები შეგიძლია უსაფრთხოებისთვის.",
    "This site explains how cyberbullying works, how it hurts people, and how to protect yourself and others.",
    "Этот сайт объясняет, как устроен кибербуллинг и как защитить себя и других.",
  ],
  explore: ["გაიგე მეტი", "Explore the issue", "Разобраться в теме"],
  getHelp: ["როგორ მივიღო დახმარება", "How to get help", "Как получить помощь"],
  b1: ["არავის უნდიხარ", "Nobody wants you here", "Тебя здесь никто не ждёт"],
  b2: ["ნახეთ ეს ფოტო 😂", "Look at this photo 😂", "Гляньте на это фото 😂"],
  b3: ["მე შენ გვერდით ვარ", "I’m on your side", "Я на твоей стороне"],
  b4: ["შენი ბრალია", "It’s your fault", "Всё твоя вина"],
  whatT: [
    "რა არის კიბერბულინგი?",
    "What is cyberbullying?",
    "Что такое кибербуллинг?",
  ],
  aboutTag: [
    "ციფრული სამყარო იგივე სკოლის დარბაზია — პასუხისმგებლობაც იგივეა.",
    "The digital world is like a school hallway — responsibility is the same.",
    "Цифровой мир как школьный коридор — ответственность та же.",
  ],
  whatDef: [
    "კიბერბულინგი არის ძალადობა ტელეფონით, კომპიუტერით ან პლატფორმით: განმეორებითი შეურაცხყოფა, მუქარა, გავრცელება, გამორიცხვა ან ყალბი ინფორმაცია, რომელიც ემსახურება ვინმის დაუპატიურებას ან დაშინებას.",
    "Cyberbullying is harm through phones or platforms: repeated insults, threats, sharing private material, exclusion, or lies meant to shame or frighten someone.",
    "Кибербуллинг — вред через телефон или платформы: оскорбления, угрозы, разглашение, исключение или ложь.",
  ],
  whatWhere: [
    "ის ხდება Instagram-ზე, TikTok-ზე, Discord-ზე, თამაშის ჩატებში, მესენჯერებში და ჯგუფურ საუბრებში. ხშირად ბულინგი იწყება სკოლიდან და გადადის ონლაინში, სადაც ასობით ადამიანი ხედავს ერთ წამში.",
    "It happens on Instagram, TikTok, Discord, game chats, and group conversations. Bullying often moves from school online where hundreds can see it in seconds.",
    "Это происходит в соцсетях, играх и чатах. Травля часто переходит из школы в сеть.",
  ],
  whatDiff: [
    "ჩვეულებრივ ბულინგისგან განსხვავებით, კიბერბულინგი 24/7-ს გრძელდება, შეიძლება ანონიმურად მოხდეს, სწრაფად გავრცელდეს და „ციფრული კვალი“ დატოვოს — სკრინშოტები და რეპოსტები ხშირად რთულად იშლება.",
    "Unlike face-to-face bullying, it can run 24/7, happen anonymously, spread quickly, and leave a digital trail that is hard to erase.",
    "В отличие от очной травли, кибербуллинг может длиться круглосуточно и оставлять цифровой след.",
  ],
  whatLegal: [
    "მრავალ ქვეყანაში მუქარა, პირადი მონაცემების გამჟღავნება და დევნა სამართლებრივად დასაბრალებელია. ახალგაზრდებიც პასუხისმგებელნი არიან იმაზე, თუ რას აქვეყნებენ — „ყველას ხუმრობდნენ“ არ ამართლებს ზიანს.",
    "In many countries threats, doxxing, and stalking can have legal consequences. Young people are responsible for what they post — “everyone was joking” does not excuse harm.",
    "Во многих странах угрозы и доксинг могут иметь правовые последствия.",
  ],
  whatRepeat: [
    "განასხვავე ერთჯერადი კონფლიქტი და კიბერბულინგი: ერთი უხეშად დაწერილი შეტყობინება ყოველთვის არ არის ბულინგი, მაგრამ განმეორებადი პატერნი ან ერთობლივი თავდასხმა სერიოზული საფრთხეა.",
    "One rude message is not always bullying, but a repeated pattern or coordinated attacks are serious and need action.",
    "Разовое грубое сообщение — не всегда травля, но повторяющийся паттерн — серьёзная проблема.",
  ],
  effectsT: [
    "რა ზიანი მოაქვს კიბერბულინგი?",
    "How cyberbullying harms people",
    "Чем вреден кибербуллинг",
  ],
  effectsIntro: [
    "ზიანი არ ჩანს მხოლოდ ეკრანზე. ის გავლენას ახდენს ძილზე, სკოლაზე, მეგობრობაზე და იმაზე, როგორ ხედავ საკუთარ თავს.",
    "Harm is not only on the screen. It affects sleep, school, friendships, and self-image.",
    "Вред не только на экране: страдают сон, учёба и самооценка.",
  ],
  effectsQuote: [
    "„ინტერნეტში დაწერილი სიტყვა იგივე ნამდვილია, როგორც პირადად თქმული — და ზოგჯერ უფრო მძიმე, რადგან ყველას უჩინარს.“",
    "“A word online is as real as one spoken face to face — and sometimes heavier, because so many can see it.”",
    "«Слово в сети так же реально, как сказанное вслух — а иногда тяжелее».",
  ],
  typesT: [
    "რა ფორმები აქვს კიბერბულინგს?",
    "Forms cyberbullying can take",
    "Формы кибербуллинга",
  ],
  typesIntro: [
    "კიბერბულინგი ერთ მხოლოდ შეურაცხმყოფელ შეტყობინებას არ ნიშნავს. დააჭირე ბარათს დეტალური ახსნისა და მაგალითისთვის.",
    "Cyberbullying is more than one rude message. Click a card for details and an example.",
    "Кибербуллинг — не одно грубое сообщение. Нажмите на карточку.",
  ],
  quizT: [
    "ამოიცნობდი კიბერბულინგს?",
    "Would you recognize cyberbullying?",
    "Распознаете ли вы кибербуллинг?",
  ],
  quizIntro: [
    "8 მოკლე სიტუაცია — აირჩიე საუკეთესო ნაბიჯი. ეს სწავლებაა, არა გამოცდა.",
    "Eight short scenarios — choose the best step. This is learning, not a test.",
    "Восемь ситуаций — выберите лучший шаг. Это обучение.",
  ],
  signsT: ["როგორ ამოიცნობ?", "Warning signs", "Признаки"],
  signsIntro: [
    "თუ შენ ან შენი მეგობარი განიცდის ამას, შეიძლება საუბარი იყოს კიბერბულინგზე — დახმარება არსებობს.",
    "If you or a friend experience these signs, support exists.",
    "Если вы или друг замечаете это — помощь есть.",
  ],
  mythsT: ["მითები და ფაქტები", "Myths and facts", "Мифы и факты"],
  mythsIntro: [
    "ბევრი ადამიანი ეშინება ესაუბროთ არასწორი ინფორმაციის გამო. გახსენი თითოეული ბლოკი.",
    "Many stay silent because of false beliefs. Open each block.",
    "Многие молчат из‑за ложных убеждений.",
  ],
  alone: ["შენ მარტო არ ხარ.", "You are not alone.", "Вы не одни."],
  aloneText: [
    "ის, რომ ინტერნეტში დაგიმიზნეს, არ განსაზღვრავს, ვინ ხარ. შენს ღირსეულებას არავინ უნდა შეგიკათოს ციფრული ძალადობით.",
    "Being targeted online does not define who you are. No one may steal your dignity with digital abuse.",
    "То, что вас травят в сети, не определяет, кто вы.",
  ],
  aloneText2: [
    "დახმარება არ ნიშნავს სუსტობას — ეს ნიშნავს, რომ გინდა უსაფრთხო და სამართლიანი გარემო.",
    "Asking for help is not weakness — it means you want a fair, safe environment.",
    "Просить помощи — не слабость.",
  ],
  fault: [
    "კიბერბულინგი არასდროს არის დაზარალებულის ბრალი — არა ტანსაცმლის, არა ფოტოს, არა მეგობრების გამო.",
    "Cyberbullying is never the victim’s fault — not clothes, photos, or friends.",
    "В кибербуллинге никогда не виноват пострадавший.",
  ],
  bystanderT: [
    "რა უნდა გააკეთო მოწმემ?",
    "What bystanders can do",
    "Что могут сделать свидетели",
  ],
  bystanderIntro: [
    "მოსმელები ხშირად უფრო მეტნი არიან, ვიდრე ბულინგის მოწმეები. შენი ქმედება შეიძლება შეცვალოს ყველაფერი.",
    "Bystanders often outnumber bullies. Your action can change everything.",
    "Свидетелей часто больше, чем обидчиков.",
  ],
  stepsT: ["ნაბიჯ-ნაბიჯ დაცვა", "Step-by-step protection", "Пошаговая защита"],
  preventionT: [
    "როგორ შევამციროთ კიბერბულინგი?",
    "How to reduce cyberbullying",
    "Как снизить кибербуллинг",
  ],
  preventionIntro: [
    "პრევენცია იწყება ციფრული ჰიგიენით, ემპათიით და პასუხისმგებლობით.",
    "Prevention starts with digital hygiene, empathy, and responsibility.",
    "Профилактика начинается с цифровой гигиены и эмпатии.",
  ],
  pledge: [
    "დღეს ერთი შეტყობინებით შემიძლია დავაზიანო — ან ერთითვე დავაძლიერო მეგობარი. მე ავირჩევ მხარდაჭერას.",
    "Today I can hurt with one message — or strengthen a friend with one. I choose support.",
    "Сегодня одним сообщением можно ранить — или поддержать.",
  ],
  resT: [
    "სად ვისწავლო და ვის მივმართო",
    "Learn more and find support",
    "Где узнать больше",
  ],
  resIntro: [
    "გამოიყენე სანდო წყაროები მშობლებთან, მასწავლებლებთან ან სპეციალისტებთან ერთად.",
    "Use trusted sources with parents, teachers, or counselors.",
    "Используйте надёжные источники со взрослыми.",
  ],
  danger: [
    "თუ ვინმეს უშუალო საფრთხე ემუქრება, დარეკე 112-ზე (საქართველოში) ან მიმართე სანდო ზრდასრულს.",
    "If someone is in immediate danger, call 112 (in Georgia) or tell a trusted adult.",
    "Если угроза жизни — 112 (в Грузии) или взрослый, которому доверяете.",
  ],
  r1: [
    "საერთაშორისო გზამკვლევი: პრევენცია და მხარდაჭერა.",
    "International guide: prevention and support.",
    "Международное руководство.",
  ],
  r2: [
    "ოფიციალური საგანმანათლებლო მასალა ახალგაზრდებისთვის.",
    "Official educational material for young people.",
    "Официальные материалы для молодёжи.",
  ],
  r3: [
    "იპოვე ბავშვთა დახმარების ხაზი შენს ქვეყანაში.",
    "Find a child helpline in your country.",
    "Найдите детскую линию помощи.",
  ],
  closing: [
    "ერთმა შეტყობინებამ შეიძლება გატკინოს, ერთმა კი დაგეხმაროს. აირჩიე, რას დაწერ.",
    "One message can hurt. One message can also help. Choose what you put into the world.",
    "Одно сообщение может ранить, другое — помочь.",
  ],
  closing2: [
    "კიბერბულინგი — საზოგადოებრივი პრობლემაა; ერთად უფრო უსაფრთხო ონლაინ სივრცეს ვაშენებთ.",
    "Cyberbullying is a community problem; together we build a safer online space.",
    "Кибербуллинг — общая проблема; вместе мы строим безопаснее сеть.",
  ],
  top: ["↑ ზემოთ", "↑ Back to top", "↑ Наверх"],
  close: ["დახურვა", "Close", "Закрыть"],
  next: ["შემდეგი", "Next", "Дальше"],
  again: ["თავიდან დაწყება", "Start again", "Пройти снова"],
  right: ["✓ სწორია.", "✓ Correct.", "✓ Верно."],
  wrong: ["✗ არა.", "✗ Not quite.", "✗ Не совсем."],
  score: ["შენი შედეგი", "Your score", "Ваш результат"],
  stat1n: ["24/7", "24/7", "24/7"],
  stat1d: [
    "ონლაინ ძალადობა არ „იხურება“ სკოლის ზანგთან",
    "Online abuse does not end at the school gate",
    "Онлайн-травля не кончается у школьных ворот",
  ],
  stat2n: ["მილიონები", "Millions", "Миллионы"],
  stat2d: [
    "მსოფლიო მასშტაბით ახალგაზრდები აწესებენ ციფრულ ტრავლას ყოველწლიურად",
    "Young people worldwide report digital harassment each year",
    "Молодёжь по всему миру сталкивается с цифровой травлей",
  ],
  stat3n: ["1 ადამიანი", "1 person", "1 человек"],
  stat3d: [
    "შენს მხარდაჭერასაც შეუძლია შეცვალოს ვითარება",
    "Your support can change someone’s situation",
    "Ваша поддержка может изменить ситуацию",
  ],
};

const STATS = [
  ["stat1n", "stat1d"],
  ["stat2n", "stat2d"],
  ["stat3n", "stat3d"],
];

const EFFECTS = [
  [
    "🧠",
    ["ემოციური", "Emotional", "Эмоциональное"],
    [
      "შფოთვა, სირცხვილი, თავის დაკარგვა და დეპრესიული აზრები. ზოგი ბავშვი წავიდება სოციალური ქსელებიდან ან უარყოფს სკოლაში სიარულს.",
      "Anxiety, shame, low self-worth. Some quit social media or avoid school.",
      "Тревога, стыд. Некоторые уходят из сетей или избегают школы.",
    ],
  ],
  [
    "😴",
    ["ძილი და ჯანმრთელობა", "Sleep and health", "Сон и здоровье"],
    [
      "დაღლილობა, თავის ტკივილი, ძილის უკმარისობა — ღამით შეტყობინებების შემოწმება ხშირად ხდება ჩვევად.",
      "Poor sleep from checking messages at night.",
      "Недосып из‑за ночных сообщений.",
    ],
  ],
  [
    "📚",
    ["სკოლა", "School", "Учёба"],
    [
      "კონცენტრაციის დაკარგვა, ნიშნების დაცემა, გაკვეთილზე ჩუმობა ან გამოტოვებები.",
      "Lost focus, falling grades, absences.",
      "Потеря концентрации и оценок.",
    ],
  ],
  [
    "👥",
    ["იზოლაცია", "Isolation", "Изоляция"],
    [
      "მეგობრებისგან დაშორება, ჯგუფებიდან გამორიცხვა, რწმენა რომ „არავინ მიგვერდის“.",
      "Exclusion and believing no one will stand by you.",
      "Исключение и ощущение, что некому помочь.",
    ],
  ],
  [
    "📱",
    ["ონლაინ ჩვევები", "Online habits", "Привычки в сети"],
    [
      "ანგარიშების წაშლა, გადაღლა, ან ზედმეტი აქტიურობა მტკიცებულების მისაღებად.",
      "Deleting accounts, exhaustion, or oversharing for proof.",
      "Удаление аккаунтов или чрезмерная активность.",
    ],
  ],
  [
    "⚖",
    ["გრძელვადიანი რისკი", "Long-term risks", "Долгосрочные риски"],
    [
      "უნდომა უსაფრთხო ურთიერთობაში; სერიოზულ შემთხვევებში სპეციალისტის დახმარება აუცილებელია.",
      "Trust issues later; serious cases need professional help.",
      "Трудности с доверием; в тяжёлых случаях нужен специалист.",
    ],
  ],
];

const TYPES = [
  [
    "💬",
    ["შევიწროება", "Harassment", "Домогательство"],
    [
      "განმეორებითი შეურაცხმყოფელი შეტყობინებები.",
      "Repeated abusive messages.",
      "Повторяющиеся оскорбления.",
    ],
    [
      "ვიღაც ყოველ საღამოს გწერს შეურაცხყოფას.",
      "Someone sends insults every evening.",
      "Кто-то каждый вечер оскорбляет.",
    ],
    [
      "შევიწროება შეიძლება იყოს პირადი ან საჯარო. მნიშვნელოვანია განმეორება და ძალის ასიმეტრია.",
      "Harassment can be private or public. Repetition and power imbalance matter.",
      "Важны повторение и дисбаланс сил.",
    ],
  ],
  [
    "👁",
    ["კიბერდევნა", "Cyberstalking", "Киберсталкинг"],
    [
      "აკვიატებული თვალთვალი, რომელიც შიშს იწვევს.",
      "Persistent monitoring that causes fear.",
      "Навязчивая слежка.",
    ],
    [
      "უცნობი აკომენტარებს ყველა ადგილს, სადაც ხარ.",
      "A stranger comments on every place you visit.",
      "Незнакомец комментирует каждое место.",
    ],
    [
      "დევნა მოიცავს ყოველდღიურ კომენტარებს, ყალბ ანგარიშებს და პირადი ინფორმაციის ძიებას.",
      "Stalking includes daily comments, fake accounts, and hunting private data.",
      "Сталкинг включает фейки и поиск данных.",
    ],
  ],
  [
    "🎭",
    ["სხვად გასაღება", "Impersonation", "Выдача себя за другого"],
    [
      "ყალბი ანგარიში სხვისი სახელით.",
      "A fake account in another person’s name.",
      "Фальшивый аккаунт.",
    ],
    [
      "შენი ფოტოთი პროფილი უხეშ რამეებს წერს.",
      "A profile with your photo posts rude things.",
      "Профиль с вашим фото пишет грубости.",
    ],
    [
      "მიზანია სახელის დაზიანება. გამოიყენე „ყალბი პროფილი“ რეპორტი მტკიცებულებით.",
      "Goal: damage reputation. Report impersonation with evidence.",
      "Цель — репутация. Жалуйтесь с доказательствами.",
    ],
  ],
  [
    "🚪",
    ["გამორიცხვა", "Exclusion", "Исключение"],
    [
      "ვინმეს განზრახ ტოვებენ ჯგუფის მიღმა.",
      "Deliberately leaving someone out.",
      "Намеренное исключение.",
    ],
    [
      "კლასი ქმნის ჩატს ერთი ბავშვის გარეშე.",
      "A class makes a chat without one student.",
      "Чат без одного ученика.",
    ],
    [
      "ეს ხშირად „ჩუმი“ ბულინგია და იწვევს მარტოობას.",
      "Often silent bullying that causes deep loneliness.",
      "Тихая травля и одиночество.",
    ],
  ],
  [
    "🔓",
    ["დოქსინგი", "Doxxing", "Доксинг"],
    [
      "საიდუმლოს გავრცელება თანხმობის გარეშე.",
      "Sharing secrets without consent.",
      "Разглашение без согласия.",
    ],
    [
      "ვიღაც აქვეყნებს შენს მისამართს.",
      "Someone posts your home address.",
      "Публикуют ваш адрес.",
    ],
    [
      "პირადი ჩათის სკრინი ან ტელეფონი შეიძლება გახდეს იარაღი.",
      "Private chats or phone numbers can be weaponized.",
      "Доверенное может стать оружием.",
    ],
  ],
  [
    "📢",
    ["საჯარო დამცირება", "Public humiliation", "Публичное унижение"],
    [
      "სამარცხვინო მასალის გავრცელება.",
      "Spreading embarrassing content.",
      "Распространение неловкого.",
    ],
    [
      "ვარდნის ვიდეოს მთელ სკოლას უგზავნიან.",
      "A fall video is sent around the school.",
      "Видео по школе.",
    ],
    [
      "არ გააზიარო და არ დააკომენტარო მსხვერპლის წინააღმდეგ.",
      "Do not share or pile on — break the chain.",
      "Не пересылайте и не подхватывайте.",
    ],
  ],
  [
    "⚠",
    ["მუქარა", "Threats", "Угрозы"],
    ["ზიანის მიყენების მუქარა.", "Messages threatening harm.", "Угрозы."],
    [
      "„ხვალ სკოლაში ინანებ.“",
      "“You’ll regret school tomorrow.”",
      "«Завтра пожалеешь».",
    ],
    [
      "შეინახე მტკიცებულება და მიმართე ზრდასრულს.",
      "Save evidence and tell an adult.",
      "Сохраняйте доказательства.",
    ],
  ],
  [
    "🎯",
    ["ტროლინგი", "Trolling", "Троллинг"],
    [
      "ორგანიზებული თავდასხმა.",
      "Coordinated attacks.",
      "Организованные атаки.",
    ],
    [
      "ათობით ადამიანი ერთ პოსტს ლანძღვით ავსებს.",
      "Dozens flood one post with abuse.",
      "Десятки оскорбляют пост.",
    ],
    [
      "დაბლოკვა და რეპორტი უკეთესია, ვიდრე ბრძოლა ჩატში.",
      "Block and report rather than fight in the thread.",
      "Блокируйте и жалуйтесь.",
    ],
  ],
  [
    "🎮",
    ["თამაშებში ბულინგი", "In-game bullying", "Травля в играх"],
    [
      "შეურაცხყოფა ხმოვან ან ტექსტურ ჩატში.",
      "Abuse in voice or text chat.",
      "Оскорбления в чате.",
    ],
    [
      "გუნდი გირეკავს შეცდომებზე და გაგდებს.",
      "Team mocks mistakes and kicks you out.",
      "Команда высмеивает и выгоняет.",
    ],
    [
      "გამორთე ხმოვანი ჩატი, დაარეპორტე და ესაუბრე მშობელს.",
      "Mute, report, tell a parent.",
      "Отключите чат и пожалуйтесь.",
    ],
  ],
];

const SIGNS = [
  [
    "უეცრად ხარ გახსნილი, ანგუშიანი ან ემოციური ტელეფონის შემდეგ.",
    "Suddenly sad or anxious after using the phone.",
    "Грусть или тревога после телефона.",
  ],
  [
    "ფარავ ეკრანს, როცა ვიღაც ახლოვდება.",
    "Hides the screen when someone comes near.",
    "Прячет экран.",
  ],
  [
    "ინტერნეტში ნაკლებად საუბრობს ან სრულიად ქრება.",
    "Talks less online or disappears.",
    "Перестаёт писать в сети.",
  ],
  [
    "არ სურს სკოლაში წასვლა ან კონკრეტული ჯგუფი.",
    "Avoids school or a specific group.",
    "Не хочет в школу или в компанию.",
  ],
  [
    "საღამოს ძალიან გვიან იღვძებს შეტყობინებების გამო.",
    "Stays up late checking messages.",
    "Долго не спит из‑за сообщений.",
  ],
  [
    "თავის ზედმეტად კრიტიკული აღქმა ან „ყველა მიჩუმარებს“.",
    "Harsh self-criticism or “everyone hates me”.",
    "«Все ненавидят».",
  ],
  [
    "უცნობი ან ყალბი პროფილები მის სახელზე.",
    "Fake profiles in their name.",
    "Фейковые профили на их имя.",
  ],
];

const MYTHS = [
  [
    "თუ უპასუხებ, თავს დაიცავ.",
    [
      "მეორე მხარის აგრესია ხშირად უფრო ამძიმებს ვითარებას.",
      "Fighting back online often makes things worse.",
      "Ответная агрессия ухудшает ситуацию.",
    ],
  ],
  [
    "„უბრალოდ ინტერნეტია — არაფერი მოგივა.“",
    [
      "ციფრული ტრავლა რეალურ ტკივილს იწვევს და შეიძლება გავლენა მოახდინოს სწავლაზე.",
      "Digital abuse causes real pain and affects school.",
      "Цифровая травля причиняет реальную боль.",
    ],
  ],
  [
    "თუ არ გააზიარებ, არავინ გაიგებს.",
    [
      "დახმარება იწყება ერთი სანდო ადამიანით.",
      "Help starts with one trusted person.",
      "Помощь начинается с одного доверенного человека.",
    ],
  ],
  [
    "ბულინგის მსხვერპლი „რაღაც სწორად არ იქცევა“.",
    [
      "დაზარალებული არასდროს არის ბრალიანი.",
      "Victims are never to blame.",
      "Виноваты те, кто травит.",
    ],
  ],
];

const BYSTANDER = [
  [
    "არ გააზიარო და არ დაამატო ლანძღვს.",
    "Do not share or add insults.",
    "Не пересылайте оскорбления.",
  ],
  [
    "მიუწერე დაზარალებულს: „მე შენს გვერდით ვარ.“",
    "Message: “I’m on your side.”",
    "«Я на твоей стороне».",
  ],
  [
    "შესთავაზე ერთად რეპორტი ან მშობლის ჩართულობა.",
    "Offer to report together or involve a parent.",
    "Пожалуйтесь вместе или вовлеките взрослого.",
  ],
  [
    "თუ უსაფრთხოა, დაწერე მხარდამჭერი კომენტარი.",
    "If safe, post a supportive comment.",
    "Если безопасно, поддержите публично.",
  ],
  [
    "„ჩუმი მოწმე“ ხშირად ეხმარება ბულინგს გრძელდეს.",
    "Silent bystanders let bullying continue.",
    "Молчаливые свидетели позволяют травле продолжаться.",
  ],
];

const PREVENTION = [
  [
    "🔐",
    ["ძლიერი პაროლი", "Strong passwords", "Пароли"],
    [
      "უნიკალური პაროლი და ორფაქტორიანი ავტორიზაცია.",
      "Unique passwords and two-factor auth.",
      "Уникальные пароли и 2FA.",
    ],
  ],
  [
    "🕵",
    ["პრივატულობა", "Privacy", "Приватность"],
    [
      "შეამოწმე ვინ ხედავს სტორებს და პოსტებს.",
      "Check who sees stories and posts.",
      "Кто видит сторис и посты.",
    ],
  ],
  [
    "🤔",
    ["დაფიქრდი წინ", "Think before post", "Думайте"],
    [
      "ერთი სკრინშოტი შეიძლება მუდამ დარჩეს.",
      "A screenshot can last forever.",
      "Скриншот может остаться навсегда.",
    ],
  ],
  [
    "💬",
    ["თავაზიანი ენა", "Kind language", "Доброта"],
    [
      "დაწერე ისე, როგორც პირადად ესაუბრებოდი.",
      "Write as you would speak in person.",
      "Пишите как вживую.",
    ],
  ],
  [
    "🚫",
    ["ბლოკი და რეპორტი", "Block & report", "Жалоба"],
    [
      "გამოიყენე პლატფორმის უსაფრთხოების ღილაკები.",
      "Use platform safety tools.",
      "Инструменты безопасности.",
    ],
  ],
  [
    "👨‍👩‍👧",
    ["საუბარი სახლში", "Talk at home", "Дома"],
    [
      "გახსნილი კომუნიკაცია მშობლებთან ამცირებს რისკს.",
      "Open talk with parents reduces risk.",
      "Разговор со взрослыми снижает риск.",
    ],
  ],
];

const QUIZ = [
  {
    q: [
      "მეგობრის სამარცხვინო ფოტო გამოგიგზავნეს. რას იზამ?",
      "Embarrassing photo of a friend. What do you do?",
      "Неловкое фото друга. Что делать?",
    ],
    a: [
      [
        "არ გავავრცელებ და დავეხმარები",
        "Don’t share; support friend",
        "Не пересылать; поддержать",
      ],
      ["გადავუგზავნი სხვებს", "Forward to others", "Переслать"],
    ],
    e: [
      "ყოველი გაზიარება ზიანს ზრდის.",
      "Every share adds harm.",
      "Каждая пересылка вредит.",
    ],
  },
  {
    q: [
      "ვიღაც გიგზავნის მუქარას. პირველი ნაბიჯი?",
      "You get threats. First step?",
      "Угрозы. Первый шаг?",
    ],
    a: [
      [
        "შევინახავ მტკიცებულებას და ზრდასრულს ვეტყვი",
        "Save evidence; tell adult",
        "Сохранить; сказать взрослому",
      ],
      ["მუქარითვე ვუპასუხებ", "Threaten back", "Угрожать в ответ"],
    ],
    e: [
      "პასუხმა ხშირად ამძიმებს.",
      "Retaliation often worsens things.",
      "Ответ усугубляет.",
    ],
  },
  {
    q: [
      "ყალბი ანგარიში თანაკლასელის სახელით. რას იზამ?",
      "Fake account of classmate. Action?",
      "Фейк одноклассника?",
    ],
    a: [
      ["ვეტყვი და დავარეპორტებ", "Tell them; report", "Сообщить; пожаловаться"],
      ["გამოვიწერ სანახავად", "Follow to watch", "Подписаться"],
    ],
    e: [
      "პლატფორმა შეიძლება წაშალოს ყალბ ანგარიშს.",
      "Platform may remove fake account.",
      "Платформа может удалить фейк.",
    ],
  },
  {
    q: [
      "ჯგუფში ერთ ბავშვს დასცინიან. რა დაეხმარება?",
      "Group mocks one student. What helps?",
      "В чате высмеивают одного?",
    ],
    a: [
      [
        "პირადად მივწერ და შევატყობინებ",
        "Private message; report",
        "Написать; пожаловаться",
      ],
      ["ჩუმად ვუყურებ", "Watch silently", "Молча смотреть"],
    ],
    e: [
      "მხარდაჭერა აჩვენებს, რომ მარტო არ არის.",
      "Support shows they’re not alone.",
      "Поддержка важна.",
    ],
  },
  {
    q: [
      "რა იცავს ანგარიშს უკეთ?",
      "What protects account better?",
      "Что защитит аккаунт?",
    ],
    a: [
      ["ძლიერი პაროლი და 2FA", "Strong password + 2FA", "Пароль + 2FA"],
      ["ერთი პაროლი ყველგან", "One password everywhere", "Один пароль везде"],
    ],
    e: [
      "მეორე საფეხური აფერხებს შესვლას.",
      "Second factor blocks break-ins.",
      "2FA мешает взлому.",
    ],
  },
  {
    q: [
      "სტორიები: ვიღაც შენს ფოტოებს აგროვებს.",
      "Stories: someone collects your photos.",
      "В сторис собирают ваши фото.",
    ],
    a: [
      [
        "შევინახავ, დავბლოკავ, დავარეპორტებ",
        "Save; block; report",
        "Сохранить; блок; жалоба",
      ],
      ["ვუპასუხებ იმავე ტონით", "Reply same tone", "Ответить тем же"],
    ],
    e: [
      "საჯარო დამცირება სწრაფად ვირუსდება.",
      "Public humiliation spreads fast.",
      "Унижение распространяется быстро.",
    ],
  },
  {
    q: [
      "უცნობი ითხოვს სკოლის მისამართს „პრიზისთვის“.",
      "Stranger wants school address for “prize”.",
      "Незнакомец просит адрес школы.",
    ],
    a: [
      [
        "არ გავუზიარებ; მშობელს ვეტყვი",
        "Won’t share; tell parent",
        "Не скажу; родителю",
      ],
      ["მივწერ მისამართის ნაწილს", "Send part of address", "Часть адреса"],
    ],
    e: [
      "პირადი მონაცემები = დოქსინგი.",
      "Personal data enables doxxing.",
      "Данные → доксинг.",
    ],
  },
  {
    q: [
      "თამაშის ჩატში გიგმუქრებიან.",
      "Threats in game chat.",
      "Угрозы в игре.",
    ],
    a: [
      ["დავარეპორტებ და დავბლოკავ", "Report and block", "Жалоба и блок"],
      ["ვიბრძვი, რომ სუსტი არ ჩანდე", "Fight to not look weak", "Спорить"],
    ],
    e: [
      "შენი უსაფრთხოება უფრო მნიშვნელოვანია.",
      "Your safety comes first.",
      "Безопасность важнее.",
    ],
  },
];

const STEPS = [
  [
    "შეჩერდი და ნუ უპასუხებ იმავე ტონით.",
    "Pause; don’t reply in the same tone.",
    "Не отвечайте тем же.",
  ],
  [
    "შეინახე ეკრანის ანაბეჭდები, ბმულები და თარიღები.",
    "Save screenshots, links, dates.",
    "Сохраните скриншоты.",
  ],
  [
    "დაბლოკე ან შეზღუდე; გამორთე ნოტიფიკაციები საჭიროების შემთხვევაში.",
    "Block; mute notifications if needed.",
    "Заблокируйте; отключите уведомления.",
  ],
  [
    "შეატყობინე პლატფორმას.",
    "Report on the platform.",
    "Пожалуйтесь платформе.",
  ],
  [
    "ესაუბრე მშობელს, მასწავლებელს ან ფსიქოლოგს.",
    "Talk to parent, teacher, or counselor.",
    "Поговорите со взрослым.",
  ],
  [
    "თუ უსაფრთხოება ან გადატვირთვა გაგიჭირს, მიმართე სპეციალისტს.",
    "Seek professional help if unsafe or overwhelmed.",
    "Обратитесь к специалисту при необходимости.",
  ],
];

const LANGS = ["ka", "en", "ru"];
const translations = Object.fromEntries(
  LANGS.map((l, i) => [
    l,
    Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v[i]])),
  ]),
);
const $ = (s) => document.querySelector(s),
  $$ = (s) => document.querySelectorAll(s);
const el = (tag, text, cls) =>
  Object.assign(document.createElement(tag), {
    textContent: text,
    className: cls || "",
  });
let lang = "ka",
  qi = 0,
  score = 0,
  picked = null,
  openType = null;
try {
  const s = localStorage.getItem("lang");
  if (LANGS.includes(s)) lang = s;
} catch {}
const t = (k) => translations[lang][k],
  L = () => LANGS.indexOf(lang);

function renderStats() {
  const root = $("#stats");
  if (!root) return;
  root.replaceChildren(
    ...STATS.map(([nk, dk]) => {
      const d = el("div", "", "stat");
      d.append(el("b", t(nk)), el("span", t(dk)));
      return d;
    }),
  );
}

function renderEffects() {
  $("#effectsGrid").replaceChildren(
    ...EFFECTS.map((c, n) => {
      const card = el("article", "", "card effect-card");
      card.style.setProperty("--d", n * 70 + "ms");
      card.append(el("i", c[0]), el("b", c[1][L()]), el("p", c[2][L()]));
      return card;
    }),
  );
}

function renderCards() {
  $("#cards").replaceChildren(
    ...TYPES.map((c, n) => {
      const b = el("button", "", "card");
      b.style.setProperty("--d", n * 55 + "ms");
      b.append(el("i", c[0]), el("b", c[1][L()]), el("span", c[2][L()]));
      b.onclick = () => {
        openType = n;
        fillModal();
        $("#modal").showModal();
      };
      return b;
    }),
  );
}

function fillModal() {
  if (openType === null) return;
  const c = TYPES[openType];
  $("#mTitle").textContent = c[1][L()];
  $("#mText").textContent = c[2][L()];
  $("#mDetail").textContent = c[4][L()];
  $("#mEx").textContent = c[3][L()];
}

function renderSigns() {
  $("#signsList").replaceChildren(...SIGNS.map((s) => el("li", s[L()])));
}

function renderMyths() {
  $("#myths").replaceChildren(
    ...MYTHS.map(([myth, fact]) => {
      const d = el("details", "", "myth");
      d.append(Object.assign(el("summary"), { textContent: myth[L()] }));
      d.append(el("p", fact[L()], "fact"));
      return d;
    }),
  );
}

function renderBystander() {
  $("#bystanderList").replaceChildren(
    ...BYSTANDER.map((s) => el("li", s[L()])),
  );
}

function renderPrevention() {
  $("#preventionGrid").replaceChildren(
    ...PREVENTION.map((c, n) => {
      const card = el("article", "", "card effect-card");
      card.style.setProperty("--d", n * 60 + "ms");
      card.append(el("i", c[0]), el("b", c[1][L()]), el("p", c[2][L()]));
      return card;
    }),
  );
}

function renderQuiz() {
  const box = $("#quizBox");
  box.replaceChildren();
  const btn = (text, fn) => {
    const b = el("button", text, "btn");
    b.onclick = fn;
    return b;
  };
  if (qi >= QUIZ.length) {
    box.append(
      el("h3", `${t("score")}: ${score}/${QUIZ.length}`),
      btn(t("again"), () => {
        qi = score = 0;
        picked = null;
        renderQuiz();
      }),
    );
    return;
  }
  const q = QUIZ[qi],
    bar = el("progress");
  bar.max = QUIZ.length;
  bar.value = qi + 1;
  box.append(bar, el("small", `${qi + 1}/${QUIZ.length}`), el("h3", q.q[L()]));
  (qi % 2 ? [1, 0] : [0, 1]).forEach((n) => {
    const b = el("button", q.a[n][L()], "answer");
    if (picked !== null) {
      b.disabled = true;
      if (!n) b.classList.add("ok");
      else if (picked === n) b.classList.add("no");
    }
    b.onclick = () => {
      picked = n;
      if (!n) score++;
      renderQuiz();
    };
    box.append(b);
  });
  if (picked !== null)
    box.append(
      el("p", `${t(picked ? "wrong" : "right")} ${q.e[L()]}`),
      btn(t("next"), () => {
        qi++;
        picked = null;
        renderQuiz();
      }),
    );
}

function setLanguage(l) {
  lang = l;
  try {
    localStorage.setItem("lang", l);
  } catch {}
  document.documentElement.lang = l;
  $$("[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
  $$("[data-aria]").forEach((e) =>
    e.setAttribute("aria-label", t(e.dataset.aria)),
  );
  $$("[data-lang]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.lang === l),
  );
  $("#steps").replaceChildren(...STEPS.map((s) => el("li", s[L()])));
  renderStats();
  renderEffects();
  renderCards();
  renderSigns();
  renderMyths();
  renderBystander();
  renderPrevention();
  renderQuiz();
  fillModal();
}

const toggleMenu = (open) => {
  $("#nav").classList.toggle("open", open);
  $("#burger").setAttribute("aria-expanded", open);
};
$("#burger").onclick = () => toggleMenu(!$("#nav").classList.contains("open"));
$$("#nav a").forEach((a) => (a.onclick = () => toggleMenu(false)));
$$("[data-lang]").forEach(
  (b) => (b.onclick = () => setLanguage(b.dataset.lang)),
);

const reveal = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.06 },
);
$$(".reveal").forEach((s) => reveal.observe(s));
const spy = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        $$("#nav a").forEach((a) =>
          a.classList.toggle("active", a.hash === "#" + e.target.id),
        );
    }),
  { rootMargin: "-40% 0px -50%" },
);
$$("main section").forEach((s) => spy.observe(s));
addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
    $("header").classList.toggle("solid", scrollY > 30);
  },
  { passive: true },
);
setLanguage(lang);
