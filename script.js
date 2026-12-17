// key: [ka, en, ru]
const T = {
home:['მთავარი','Home','Главная'],
about:['შესახებ','About','О проблеме'],
types:['ფორმები','Types','Виды'],
quizNav:['ქვიზი','Quiz','Тест'],
helpNav:['დახმარება','Protection','Защита'],
res:['რესურსები','Resources','Ресурсы'],
menu:['მენიუ','Menu','Меню'],
language:['ენა','Language','Язык'],
hero:['ყოველი ეკრანის მიღმა ნამდვილი ადამიანია.','Behind every screen, there is a real person.','За каждым экраном — живой человек.'],
heroText:['კიბერბულინგი არ მთავრდება, როცა ინტერნეტიდან გამოდიხარ. გაიგე, როგორ ამოიცნო ის და დაეხმარო სხვებს.','Cyberbullying doesn’t end when you log off. Learn to recognize it and help make the online world safer.','Кибербуллинг не заканчивается, когда вы выходите из сети. Научитесь распознавать его и помогать другим.'],
explore:['გაიგე მეტი','Explore the issue','Разобраться в теме'],
getHelp:['როგორ მივიღო დახმარება','How to get help','Как получить помощь'],
b1:['არავის უნდიხარ','Nobody wants you here','Тебя здесь никто не ждёт'],
b2:['ნახეთ ეს ფოტო 😂','Look at this photo 😂','Гляньте на это фото 😂'],
b3:['მე შენ გვერდით ვარ','I’m on your side','Я на твоей стороне'],
whatT:['რა არის კიბერბულინგი?','What is cyberbullying?','Что такое кибербуллинг?'],
whatDef:['ეს არის ციფრული ტექნოლოგიებით განზრახ და განმეორებითი დაშინება, შეურაცხყოფა ან დამცირება.','It is bullying through digital technology: repeated behavior meant to scare, hurt or shame someone.','Это травля с помощью цифровых технологий: повторяющиеся действия, цель которых — запугать, обидеть или унизить.'],
whatWhere:['ის ხდება სოციალურ ქსელებში, ჩატებში, თამაშებსა და ტელეფონებზე. შედეგი შეიძლება იყოს შფოთვა, მარტოობა და თავდაჯერების დაკარგვა.','It happens on social media, in chats, games and on phones. It can cause anxiety, isolation and lost confidence.','Он происходит в соцсетях, чатах, играх и по телефону. Он может вызывать тревогу, изоляцию и неуверенность в себе.'],
whatDiff:['ჩვეულებრივი ბულინგისგან განსხვავებით, მას შეუძლია ნებისმიერ დროს მოგწვდეს, სწრაფად გავრცელდეს და კვალი დატოვოს.','Unlike face-to-face bullying, it can reach you at any hour, spread fast and leave a lasting trace.','В отличие от обычной травли, он настигает в любое время, быстро распространяется и оставляет след.'],
typesT:['რა ფორმები აქვს','The forms it takes','Какие формы он принимает'],
quizT:['ამოიცნობდი კიბერბულინგს?','Would you recognize cyberbullying?','Распознаете ли вы кибербуллинг?'],
alone:['შენ მარტო არ ხარ.','You are not alone.','Вы не одни.'],
aloneText:['ის, რომ ინტერნეტში დაგიმიზნეს, არ განსაზღვრავს, ვინ ხარ. იმსახურებ პატივისცემას, უსაფრთხოებასა და მხარდაჭერას.','Being targeted online does not define who you are. You deserve respect, safety and support.','То, что вас травят в сети, не определяет, кто вы. Вы заслуживаете уважения, безопасности и поддержки.'],
fault:['კიბერბულინგი არასდროს არის დაზარალებულის ბრალი.','Cyberbullying is never the victim’s fault.','В кибербуллинге никогда не виноват пострадавший.'],
resT:['სად ვისწავლო და ვის მივმართო','Learn more and find support','Где узнать больше и найти поддержку'],
danger:['თუ ვინმეს უშუალო საფრთხე ემუქრება, დარეკე 112-ზე (საქართველოში) ან ადგილობრივ სასწრაფო სამსახურში, ან მიმართე სანდო ზრდასრულს.','If someone is in immediate danger, call 112 (in Georgia) or your local emergency number, or tell a trusted adult.','Если кому-то грозит непосредственная опасность, звоните 112 (в Грузии) или в местную экстренную службу, либо обратитесь к взрослому, которому доверяете.'],
r1:['საგანმანათლებლო: პასუხები ხშირ კითხვებზე.','Education: answers to common questions.','Обучение: ответы на частые вопросы.'],
r2:['საგანმანათლებლო: პრევენცია და რეაგირება.','Education: prevention and response.','Обучение: профилактика и реагирование.'],
r3:['მხარდაჭერა: იპოვე ბავშვთა დახმარების ხაზი შენს ქვეყანაში.','Support: find a child helpline in your country.','Поддержка: найдите детскую линию помощи в своей стране.'],
closing:['ერთმა შეტყობინებამ შეიძლება გატკინოს, ერთმა კი დაგეხმაროს. აირჩიე, რას დაწერ.','One message can hurt. One message can also help. Choose what you put into the world.','Одно сообщение может ранить, а другое — помочь. Выбирайте, что отправлять в мир.'],
top:['↑ ზემოთ','↑ Back to top','↑ Наверх'],
close:['დახურვა','Close','Закрыть'],
next:['შემდეგი','Next','Дальше'],
again:['თავიდან დაწყება','Start again','Пройти снова'],
right:['✓ სწორია.','✓ Correct.','✓ Верно.'],
wrong:['✗ არა.','✗ Not quite.','✗ Не совсем.'],
score:['შენი შედეგი','Your score','Ваш результат']
};
// [icon, [title], [explanation], [example]]
const TYPES = [
['💬',['შევიწროება','Harassment','Домогательство'],['განმეორებითი შეურაცხმყოფელი შეტყობინებები.','Repeated abusive messages.','Повторяющиеся оскорбительные сообщения.'],['ვიღაც ყოველ საღამოს გწერს შეურაცხყოფას.','Someone sends insults every evening.','Кто-то каждый вечер присылает оскорбления.']],
['👁',['კიბერდევნა','Cyberstalking','Киберсталкинг'],['აკვიატებული თვალთვალი, რომელიც შიშს იწვევს.','Persistent monitoring that causes fear.','Навязчивая слежка, вызывающая страх.'],['უცნობი აკომენტარებს ყველა ადგილს, სადაც ხარ.','A stranger comments on every place you visit.','Незнакомец комментирует каждое место, где вы бываете.']],
['🎭',['სხვად გასაღება','Impersonation','Выдача себя за другого'],['ყალბი ანგარიში სხვისი სახელით.','A fake account in another person’s name.','Фальшивый аккаунт от чужого имени.'],['შენი ფოტოთი გახსნილი პროფილი უხეშ რამეებს წერს.','A profile with your photo posts rude things.','Профиль с вашим фото пишет грубости.']],
['🚪',['გარიყვა','Exclusion','Исключение'],['ვინმეს განზრახ ტოვებენ ჯგუფის მიღმა.','Deliberately leaving someone out.','Намеренное отстранение человека.'],['კლასი ქმნის ჩატს ერთი ბავშვის გარეშე მის დასაცინად.','A class makes a chat without one student to mock them.','Класс создаёт чат без одного ученика, чтобы высмеивать его.']],
['🔓',['პირადი ინფორმაციის გამჟღავნება','Outing and doxxing','Аутинг и доксинг'],['საიდუმლოს ან პირადი მონაცემების თანხმობის გარეშე გავრცელება.','Sharing secrets or private data without consent.','Раскрытие тайн или личных данных без согласия.'],['ვიღაც აქვეყნებს შენს მისამართს.','Someone posts your home address.','Кто-то публикует ваш домашний адрес.']],
['📢',['საჯარო დამცირება','Public humiliation','Публичное унижение'],['სამარცხვინო მასალის გავრცელება დასაცინად.','Spreading embarrassing content to mock.','Распространение неловких материалов ради насмешек.'],['ვარდნის ვიდეოს მთელ სკოლას უგზავნიან.','A video of a fall is sent around the school.','Видео чьего-то падения рассылают по школе.']],
['⚠',['მუქარა და დაშინება','Threats and intimidation','Угрозы и запугивание'],['ზიანის მიყენების მუქარა.','Messages threatening harm.','Сообщения с угрозами причинить вред.'],['„ხვალ სკოლაში ინანებ.“','“You’ll regret coming to school tomorrow.”','«Завтра в школе пожалеешь».']],
['🎯',['ტროლინგი','Trolling and targeted abuse','Троллинг и целенаправленная травля'],['პროვოცირება და ორგანიზებული თავდასხმა.','Provocation and coordinated attacks.','Провокации и организованные нападки.'],['ათობით ადამიანი ერთ პოსტს ლანძღვით ავსებს.','Dozens flood one post with abuse.','Десятки людей заваливают пост оскорблениями.']]
];
// [ka, en, ru] per field; answers: first is correct
const QUIZ = [
{q:['მეგობრის სამარცხვინო ფოტო გამოგიგზავნეს. რას იზამ?','You receive an embarrassing photo of a friend. What do you do?','Вам прислали неловкое фото друга. Что делать?'],a:[['არ გავავრცელებ და დაზარალებულს დავეხმარები','Don’t share it, and support the friend','Не пересылать и поддержать друга'],['გადავუგზავნი სხვებს','Forward it to others','Переслать другим']],e:['ყოველი გაზიარება ზიანს ზრდის.','Every share adds to the harm.','Каждая пересылка усиливает вред.']},
{q:['ვიღაც გიგზავნის მუქარას. პირველი ნაბიჯი?','Someone sends you threats. What comes first?','Вам присылают угрозы. С чего начать?'],a:[['შევინახავ მტკიცებულებას და ზრდასრულს ვეტყვი','Save evidence and tell a trusted adult','Сохранить доказательства и сказать взрослому'],['მუქარითვე ვუპასუხებ','Threaten them back','Угрожать в ответ']],e:['პასუხმა შეიძლება ვითარება გაამწვავოს.','Retaliating can escalate the danger.','Ответная агрессия может усилить опасность.']},
{q:['ნახე ყალბი ანგარიში თანაკლასელის სახელით. რას იზამ?','You find a fake account using a classmate’s name. What do you do?','Вы нашли фейковый аккаунт одноклассника. Что делать?'],a:[['ვეტყვი მას და დავარეპორტებ','Tell them and report it','Сообщить ему и пожаловаться'],['გამოვიწერ სანახავად','Follow it to watch','Подписаться и наблюдать']],e:['პლატფორმებს შეუძლიათ ყალბი ანგარიშების წაშლა.','Platforms can remove impersonating accounts.','Платформы могут удалять поддельные аккаунты.']},
{q:['ჯგუფში ერთ ბავშვს დასცინიან. რა დაეხმარება?','A group chat is mocking one student. What helps?','В чате высмеивают одного ученика. Что поможет?'],a:[['პირადად მივწერ მხარდასაჭერად და შევატყობინებ','Message them privately and report it','Написать ему лично и сообщить о травле'],['ჩუმად ვუყურებ','Watch silently','Молча наблюдать']],e:['მხარდაჭერა აჩვენებს, რომ ის მარტო არ არის.','Support shows them they are not alone.','Поддержка показывает, что он не один.']},
{q:['რომელი იცავს შენს ანგარიშს უკეთ?','Which protects your account better?','Что лучше защитит аккаунт?'],a:[['ძლიერი პაროლი და ორფაქტორიანი ავტორიზაცია','A strong password and two-factor authentication','Надёжный пароль и двухфакторная аутентификация'],['ერთი პაროლი ყველგან','One password everywhere','Один пароль везде']],e:['მეორე საფეხური აფერხებს უცხო შესვლას.','A second step blocks many break-ins.','Второй фактор мешает многим взломам.']}
];
const STEPS = [
['შეჩერდი და ნუ უპასუხებ იმავით.','Pause and do not retaliate.','Остановитесь и не отвечайте тем же.'],
['შეინახე ეკრანის ანაბეჭდები და ბმულები.','Save screenshots and links.','Сохраните скриншоты и ссылки.'],
['დაბლოკე ან შეზღუდე ანგარიში.','Block or restrict the account.','Заблокируйте или ограничьте аккаунт.'],
['შეატყობინე პლატფორმას.','Report it on the platform.','Пожалуйтесь администрации платформы.'],
['ესაუბრე ადამიანს, ვისაც ენდობი.','Talk to someone you trust.','Поговорите с тем, кому доверяете.'],
['თუ თავს დაუცველად ან გადატვირთულად გრძნობ, მიმართე სპეციალისტს.','If you feel unsafe or overwhelmed, seek professional support.','Если вам небезопасно или слишком тяжело, обратитесь к специалисту.']
];
const LANGS = ['ka','en','ru'];
const translations = Object.fromEntries(LANGS.map((l,i)=>[l,Object.fromEntries(Object.entries(T).map(([k,v])=>[k,v[i]]))]));
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const el = (tag, text, cls) => Object.assign(document.createElement(tag), {textContent:text, className:cls||''});
let lang = 'ka', qi = 0, score = 0, picked = null, openType = null;
try { const s = localStorage.getItem('lang'); if (LANGS.includes(s)) lang = s; } catch {}
const t = k => translations[lang][k], L = () => LANGS.indexOf(lang);

function renderCards() {
  $('#cards').replaceChildren(...TYPES.map((c,n) => {
    const b = el('button','','card'); b.style.setProperty('--d', n*60+'ms');
    b.append(el('i',c[0]), el('b',c[1][L()]), el('span',c[2][L()]));
    b.onclick = () => { openType = n; fillModal(); $('#modal').showModal(); };
    return b;
  }));
}
function fillModal() {
  if (openType === null) return;
  const c = TYPES[openType];
  $('#mTitle').textContent = c[1][L()]; $('#mText').textContent = c[2][L()]; $('#mEx').textContent = c[3][L()];
}
function renderQuiz() {
  const box = $('#quizBox'); box.replaceChildren();
  const btn = (text, fn) => { const b = el('button',text,'btn'); b.onclick = fn; return b; };
  if (qi >= QUIZ.length) {
    box.append(el('h3',`${t('score')}: ${score}/${QUIZ.length}`), btn(t('again'), () => { qi = score = 0; picked = null; renderQuiz(); }));
    return;
  }
  const q = QUIZ[qi], bar = el('progress'); bar.max = QUIZ.length; bar.value = qi+1;
  box.append(bar, el('small',`${qi+1}/${QUIZ.length}`), el('h3',q.q[L()]));
  (qi % 2 ? [1,0] : [0,1]).forEach(n => {
    const b = el('button',q.a[n][L()],'answer');
    if (picked !== null) { b.disabled = true; if (!n) b.classList.add('ok'); else if (picked === n) b.classList.add('no'); }
    b.onclick = () => { picked = n; if (!n) score++; renderQuiz(); };
    box.append(b);
  });
  if (picked !== null) box.append(el('p',`${t(picked ? 'wrong' : 'right')} ${q.e[L()]}`), btn(t('next'), () => { qi++; picked = null; renderQuiz(); }));
}
function setLanguage(l) {
  lang = l;
  try { localStorage.setItem('lang', l); } catch {}
  document.documentElement.lang = l;
  $$('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
  $$('[data-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.aria)));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  $('#steps').replaceChildren(...STEPS.map(s => el('li', s[L()])));
  renderCards(); renderQuiz(); fillModal();
}
const toggleMenu = open => { $('#nav').classList.toggle('open', open); $('#burger').setAttribute('aria-expanded', open); };
$('#burger').onclick = () => toggleMenu(!$('#nav').classList.contains('open'));
$$('#nav a').forEach(a => a.onclick = () => toggleMenu(false));
$$('[data-lang]').forEach(b => b.onclick = () => setLanguage(b.dataset.lang));

const reveal = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold:.08});
$$('.reveal').forEach(s => reveal.observe(s));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('#nav a').forEach(a => a.classList.toggle('active', a.hash === '#'+e.target.id));
}), {rootMargin:'-45% 0px -50%'});
$$('main section').forEach(s => spy.observe(s));
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY/max : 0})`;
  $('header').classList.toggle('solid', scrollY > 30);
}, {passive:true});
setLanguage(lang);
