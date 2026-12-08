import React, { useMemo, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, BookOpen, GraduationCap, Globe2, Menu, X,
  Check, Clock3, Users, Laptop, Sparkles, CalendarDays, MessageCircle,
  PlayCircle, ChevronDown, ChevronUp, ShieldCheck, HeartHandshake,
  Languages, Calculator, CircleHelp, Mail, Instagram, Send, Star,
  MonitorPlay, BookMarked, Target, Zap, MapPin, LockKeyhole, LayoutDashboard
} from 'lucide-react'

const copy = {
  uk: {
    nav: ['Напрями', 'Як це працює', 'Ціни', 'Про EDUWAY', 'Контакти'],
    pill: 'ОНЛАЙН-ОСВІТА БЕЗ КОРДОНІВ',
    heroTitle: <>Навчання, яке <em>відкриває</em><br/>більше можливостей.</>,
    heroText: 'Персональний підхід, сильні викладачі та гнучкий формат навчання — для дітей, студентів і дорослих, де б ви не були.',
    cta: 'Обрати навчання',
    secondary: 'Як це працює',
    note: 'Україна та українці в усьому світі',
    eyebrow: 'ОСВІТА У ВАШОМУ РИТМІ',
    sectionTitle: <>Знання, що працюють<br/><em>на ваше майбутнє.</em></>,
    sectionText: 'Обирайте напрям, визначайте ціль і навчайтеся у комфортному темпі. Ми допоможемо побудувати зрозумілий маршрут до результату.',
    courses: 'Напрями навчання',
    coursesSub: 'Все необхідне для впевненого руху вперед',
    learnMore: 'Дізнатися більше',
    how: 'Простий шлях до результату',
    howSub: 'Від першої заявки до відчутного прогресу — без зайвих складнощів.',
    prices: 'Прозорі ціни — зрозумілий вибір',
    pricesSub: 'Оберіть формат, який відповідає вашим цілям і графіку.',
    about: 'Освіта, що адаптується до життя',
    aboutText: 'EDUWAY — онлайн-школа додаткової освіти, яка об’єднує учнів і викладачів у зручному цифровому просторі. Ми віримо, що якісне навчання має бути доступним незалежно від міста чи країни.',
    abroad: 'Українська освіта — де б ви не були',
    abroadText: 'Навчайтеся з України або з будь-якої точки світу. Узгоджуємо час занять з урахуванням вашого часового поясу.',
    faq: 'Часті запитання',
    contact: 'Почнімо ваш шлях до нових знань',
    contactText: 'Залиште заявку — ми допоможемо підібрати напрям і формат навчання.',
    formTitle: 'Заявка на навчання',
    name: 'Ваше ім’я',
    contactField: 'Telegram або номер телефону',
    subject: 'Що вас цікавить?',
    format: 'Формат навчання',
    comment: 'Коментар (необов’язково)',
    send: 'Надіслати заявку в Telegram',
    dashboard: 'Кабінет учня',
    dashboardNote: 'Демонстраційний режим',
    footerText: 'Навчання без кордонів. Можливості без обмежень.',
    rights: 'Усі права захищені.',
    author: '© Лесик Віра, 2026 · Designed & Developed by Lesyk Vira',
    allCourses: 'Переглянути напрями',
    selectSubject: 'Оберіть напрям',
    selectFormat: 'Оберіть формат',
    individual: 'Індивідуально',
    group: 'У групі',
    video: 'Відеокурс',
    faqItems: [
      ['Для кого підходить EDUWAY?', 'Для школярів, абітурієнтів, студентів і дорослих, які хочуть покращити знання або опанувати нові навички.'],
      ['Чи можна навчатися з-за кордону?', 'Так. Заняття проходять онлайн, а час узгоджується з урахуванням вашого часового поясу.'],
      ['Чи видає школа сертифікати?', 'Після проходження авторського курсу може видаватися сертифікат EDUWAY про участь. Він не є державним документом про освіту чи кваліфікацію.'],
      ['Як відбувається оплата?', 'Після консультації узгоджуються формат і пакет занять. Деталі оплати повідомляються перед початком навчання.']
    ]
  },
  en: {
    nav: ['Programs', 'How it works', 'Pricing', 'About EDUWAY', 'Contacts'],
    pill: 'ONLINE EDUCATION WITHOUT BORDERS',
    heroTitle: <>Learning that <em>opens</em><br/>more opportunities.</>,
    heroText: 'A personal approach, dedicated tutors and flexible learning formats — for school students, university students and adults, wherever you are.',
    cta: 'Explore programs',
    secondary: 'How it works',
    note: 'Ukraine and Ukrainians worldwide',
    eyebrow: 'EDUCATION AT YOUR PACE',
    sectionTitle: <>Knowledge that works<br/><em>for your future.</em></>,
    sectionText: 'Choose a subject, set your goal and learn at a comfortable pace. We help you build a clear path towards progress.',
    courses: 'Learning programs',
    coursesSub: 'Everything you need to move forward with confidence',
    learnMore: 'Learn more',
    how: 'A simple path to progress',
    howSub: 'From your first request to meaningful progress — without unnecessary complexity.',
    prices: 'Clear pricing. Confident choices.',
    pricesSub: 'Choose a format that fits your goals and schedule.',
    about: 'Education that adapts to life',
    aboutText: 'EDUWAY is an online supplementary education school connecting learners and tutors in a convenient digital space. We believe quality learning should be accessible regardless of your city or country.',
    abroad: 'Ukrainian education — wherever you are',
    abroadText: 'Learn from Ukraine or anywhere in the world. We coordinate lessons around your time zone.',
    faq: 'Frequently asked questions',
    contact: 'Let’s begin your learning journey',
    contactText: 'Send a request and we will help you choose the right subject and learning format.',
    formTitle: 'Learning request',
    name: 'Your name',
    contactField: 'Telegram or phone number',
    subject: 'What are you interested in?',
    format: 'Learning format',
    comment: 'Comment (optional)',
    send: 'Send request via Telegram',
    dashboard: 'Student portal',
    dashboardNote: 'Demo mode',
    footerText: 'Learning without borders. Opportunities without limits.',
    rights: 'All rights reserved.',
    author: '© Lesyk Vira, 2026 · Designed & Developed by Lesyk Vira',
    allCourses: 'Explore programs',
    selectSubject: 'Choose a program',
    selectFormat: 'Choose a format',
    individual: 'One-to-one',
    group: 'Group',
    video: 'Video course',
    faqItems: [
      ['Who is EDUWAY for?', 'For school students, applicants, university students and adults who want to improve their knowledge or gain new skills.'],
      ['Can I study from abroad?', 'Yes. Lessons are online and scheduled with your time zone in mind.'],
      ['Does the school provide certificates?', 'EDUWAY may issue its own certificate of course completion. It is not a state-recognized education or qualification document.'],
      ['How does payment work?', 'After a consultation, we agree on the learning format and lesson package. Payment details are shared before classes begin.']
    ]
  }
}

const programs = [
  { icon: BookOpen, key: 'school', title: {uk:'Шкільні предмети',en:'School subjects'}, desc:{uk:'Поглиблення знань, подолання прогалин і впевненість у навчанні.',en:'Build knowledge, close learning gaps and feel more confident at school.'}, tags:['Математика','Українська мова','Історія'] },
  { icon: Target, key: 'nmt', title:{uk:'Підготовка до НМТ',en:'NMT preparation'}, desc:{uk:'Системна підготовка, практика тестів і робота над помилками.',en:'Structured preparation, test practice and focused feedback.'}, tags:['Математика','Українська мова','Історія України'] },
  { icon: Languages, key: 'languages', title:{uk:'Іноземні мови',en:'Foreign languages'}, desc:{uk:'Розвивайте мовні навички для навчання, роботи та подорожей.',en:'Develop language skills for study, work and travel.'}, tags:['Англійська','Німецька','Інші мови'] },
  { icon: MonitorPlay, key: 'video', title:{uk:'Відеокурси',en:'Video courses'}, desc:{uk:'Навчайтеся самостійно у власному темпі з матеріалами та завданнями.',en:'Learn independently at your own pace with lessons and assignments.'}, tags:['Записані уроки','Матеріали','Практика'] }
]

const steps = [
  {icon: MessageCircle, n:'01', title:{uk:'Залиште заявку',en:'Send a request'}, text:{uk:'Розкажіть, чого хочете досягти та який предмет вас цікавить.',en:'Tell us about your goals and the subject you are interested in.'}},
  {icon: Target, n:'02', title:{uk:'Узгодьте план',en:'Agree on a plan'}, text:{uk:'Обговоримо формат, графік і підберемо відповідний пакет.',en:'We will discuss the format, schedule and a suitable package.'}},
  {icon: Laptop, n:'03', title:{uk:'Навчайтеся онлайн',en:'Learn online'}, text:{uk:'Займайтеся з викладачем або проходьте відеокурс з будь-якого місця.',en:'Study with a tutor or take a video course from anywhere.'}},
  {icon: Sparkles, n:'04', title:{uk:'Відстежуйте прогрес',en:'Track your progress'}, text:{uk:'Отримуйте зворотний зв’язок і рухайтеся до наступної цілі.',en:'Get feedback and keep moving towards your next goal.'}}
]

const plans = [
  {title:{uk:'Індивідуальне заняття',en:'One-to-one lesson'}, price:'430', unit:{uk:'/ 60 хв',en:'/ 60 min'}, detail:{uk:'Персональна увага та темп навчання.',en:'Personal attention and a pace that suits you.'}},
  {title:{uk:'Пакет 8 занять',en:'8-lesson package'}, price:'3 280', unit:{uk:'/ пакет',en:'/ package'}, detail:{uk:'Зручний формат для регулярного навчання.',en:'A convenient option for regular learning.'}, popular:true},
  {title:{uk:'Пакет 12 занять',en:'12-lesson package'}, price:'4 800', unit:{uk:'/ пакет',en:'/ package'}, detail:{uk:'Більше практики та послідовний прогрес.',en:'More practice and consistent progress.'}},
  {title:{uk:'Групове заняття',en:'Group lesson'}, price:'200', unit:{uk:'/ учасник',en:'/ participant'}, detail:{uk:'Навчання разом із мотивацією групи.',en:'Learn together and stay motivated.'}},
  {title:{uk:'Груповий курс',en:'Group course'}, price:'1 440', unit:{uk:'/ 8 занять',en:'/ 8 lessons'}, detail:{uk:'Структурована програма у невеликій групі.',en:'A structured program in a small group.'}},
  {title:{uk:'Відеокурс базовий',en:'Basic video course'}, price:'990', unit:{uk:'/ доступ',en:'/ access'}, detail:{uk:'Самостійне навчання у власному темпі.',en:'Self-paced learning on your own schedule.'}},
  {title:{uk:'Відеокурс розширений',en:'Extended video course'}, price:'1 490', unit:{uk:'/ доступ',en:'/ access'}, detail:{uk:'Відеоуроки та додаткові навчальні матеріали.',en:'Video lessons and additional learning materials.'}}
]

function Logo({light=false}) {
  return <a className={`brand ${light?'brand-light':''}`} href="#home" aria-label="EDUWAY home">
    <span className="brand-mark"><svg viewBox="0 0 42 42" aria-hidden="true"><path d="M8 9h25v6H15v5h16v6H15v6h18v6H8z" fill="currentColor"/><path d="M27 4l8 8-8 8" fill="none" stroke="#b9d8c7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
    <span className="brand-word">EDUWAY<span>ONLINE SCHOOL</span></span>
  </a>
}

function Header({lang,setLang,t,onDashboard}) {
  const [open,setOpen] = useState(false)
  return <header className="header">
    <div className="container nav-wrap">
      <Logo/>
      <nav className={open?'nav nav-open':'nav'}>
        {t.nav.map((n,i)=><a key={n} href={['#programs','#how','#pricing','#about','#contact'][i]} onClick={()=>setOpen(false)}>{n}</a>)}
        <button className="portal-link" onClick={()=>{onDashboard();setOpen(false)}}><LayoutDashboard size={16}/>{t.dashboard}</button>
      </nav>
      <div className="nav-actions">
        <div className="lang-switch"><button className={lang==='uk'?'active':''} onClick={()=>setLang('uk')}>UA</button><span>/</span><button className={lang==='en'?'active':''} onClick={()=>setLang('en')}>EN</button></div>
        <a className="button button-small" href="#contact">{t.cta}<ArrowUpRight size={15}/></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>
}

function Dashboard({lang,onClose}) {
  const en=lang==='en'
  const [tab,setTab]=useState('overview')
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="dashboard-modal" onMouseDown={e=>e.stopPropagation()}>
      <div className="dash-top"><div><span className="eyebrow">EDUWAY · {en?'STUDENT SPACE':'КАБІНЕТ УЧНЯ'}</span><h2>{en?'Your learning space':'Ваш навчальний простір'}</h2><p>{en?'Preview of the student portal interface':'Попередній перегляд інтерфейсу особистого кабінету'}</p></div><button className="icon-button" onClick={onClose}><X/></button></div>
      <div className="demo-warning"><LockKeyhole size={16}/>{en?'Demo preview — no personal data is stored. Sign-in and backend are not connected.':'Демонстраційний режим — персональні дані не зберігаються. Авторизація та серверна частина не підключені.'}</div>
      <div className="dash-tabs"><button className={tab==='overview'?'selected':''} onClick={()=>setTab('overview')}>{en?'Overview':'Огляд'}</button><button className={tab==='schedule'?'selected':''} onClick={()=>setTab('schedule')}>{en?'Schedule':'Розклад'}</button><button className={tab==='progress'?'selected':''} onClick={()=>setTab('progress')}>{en?'Progress':'Прогрес'}</button></div>
      {tab==='overview'&&<div className="dash-grid"><div className="dash-card"><span>{en?'Active courses':'Активні курси'}</span><strong>02</strong><small>{en?'Sample dashboard data':'Приклад даних кабінету'}</small></div><div className="dash-card"><span>{en?'Lessons completed':'Пройдено занять'}</span><strong>08</strong><small>{en?'Demo value':'Демонстраційне значення'}</small></div><div className="dash-card wide"><span>{en?'Next lesson':'Наступне заняття'}</span><strong>{en?'Mathematics · 16:00':'Математика · 16:00'}</strong><small>{en?'Example only — not a real booking':'Лише приклад — не реальний запис'}</small></div></div>}
      {tab==='schedule'&&<div className="empty-state"><CalendarDays/><h3>{en?'Your schedule will appear here':'Тут відображатиметься ваш розклад'}</h3><p>{en?'The real schedule is not connected in this demo.':'Реальний розклад не підключений у демонстраційній версії.'}</p></div>}
      {tab==='progress'&&<div className="empty-state"><Target/><h3>{en?'Your learning progress':'Ваш навчальний прогрес'}</h3><p>{en?'Progress tracking will be available after the platform backend is connected.':'Відстеження прогресу стане доступним після підключення серверної частини.'}</p></div>}
    </div>
  </div>
}

function App() {
  const [lang,setLang]=useState('uk')
  const [dashboard,setDashboard]=useState(false)
  const [faqOpen,setFaqOpen]=useState(0)
  const [form,setForm]=useState({name:'',contact:'',subject:'',format:'',comment:''})
  const [notice,setNotice]=useState('')
  const [calc,setCalc]=useState({type:'individual',count:8})
  const t=copy[lang]
  const currency = lang==='uk'?'грн':'UAH'
  const calcPrice = useMemo(()=>{
    if(calc.type==='individual') return calc.count*430
    if(calc.type==='group') return calc.count*200
    return calc.count===1?990:1490
  },[calc])
  const update=(key,value)=>setForm(prev=>({...prev,[key]:value}))
  const submit=(e)=>{
    e.preventDefault()
    if(!form.name.trim()||!form.contact.trim()||!form.subject||!form.format){setNotice(lang==='uk'?'Будь ласка, заповніть обов’язкові поля.':'Please complete the required fields.');return}
    const message = lang==='uk'
      ? `Заявка EDUWAY%0AІм’я: ${form.name}%0AКонтакт: ${form.contact}%0AНапрям: ${form.subject}%0AФормат: ${form.format}%0AКоментар: ${form.comment}`
      : `EDUWAY request%0AName: ${form.name}%0AContact: ${form.contact}%0AProgram: ${form.subject}%0AFormat: ${form.format}%0AComment: ${form.comment}`
    window.open(`https://t.me/share/url?url=${encodeURIComponent('https://eduway.example')}&text=${encodeURIComponent(decodeURIComponent(message))}`,'_blank','noopener,noreferrer')
    setNotice(lang==='uk'?'Відкрито Telegram для надсилання заявки. Перевірте повідомлення та оберіть чат.':'Telegram opened. Review the message and choose a chat.')
  }

  return <>
    <Header lang={lang} setLang={setLang} t={t} onDashboard={()=>setDashboard(true)}/>
    <main>
      <section className="hero" id="home">
        <div className="hero-shape shape-one"></div><div className="hero-shape shape-two"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="pill"><span></span>{t.pill}</div>
            <h1>{t.heroTitle}</h1>
            <p className="hero-lead">{t.heroText}</p>
            <div className="hero-actions"><a className="button" href="#programs">{t.cta}<ArrowUpRight size={17}/></a><a className="text-link" href="#how"><span className="play"><PlayCircle size={18}/></span>{t.secondary}</a></div>
            <div className="hero-note"><Globe2 size={16}/>{t.note}</div>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-a"></div><div className="art-orbit orbit-b"></div>
            <div className="art-card main-art-card">
              <div className="art-top"><span className="art-dot"></span><span className="art-dot"></span><span className="art-dot"></span><span className="art-label">LEARN · GROW · ACHIEVE</span></div>
              <div className="art-illustration"><div className="book book-back"></div><div className="book book-front"><div className="book-line"></div><div className="book-line short"></div><div className="book-line"></div></div><div className="sun-disc"></div><div className="plant"><i></i><i></i><i></i></div></div>
              <div className="art-bottom"><div><small>{lang==='uk'?'ВАШ НАСТУПНИЙ КРОК':'YOUR NEXT STEP'}</small><strong>{lang==='uk'?'Починається тут':'Starts here'}</strong></div><span className="arrow-round"><ArrowUpRight/></span></div>
            </div>
            <div className="float-card float-card-top"><span className="float-icon"><GraduationCap/></span><div><strong>EDUWAY</strong><small>{lang==='uk'?'Твій простір розвитку':'Your space to grow'}</small></div></div>
            <div className="float-card float-card-bottom"><div className="avatar-stack"><i>U</i><i>E</i><i>+</i></div><div><strong>{lang==='uk'?'Без кордонів':'No borders'}</strong><small>{lang==='uk'?'Навчайся звідусіль':'Learn from anywhere'}</small></div></div>
            <div className="sparkle sparkle-one">✳</div><div className="sparkle sparkle-two">✦</div>
          </div>
        </div>
        <div className="container hero-bottom"><span>01 / 04</span><div className="hero-progress"><i></i></div><span>{lang==='uk'?'ОСВІТА ДЛЯ ЖИТТЯ':'EDUCATION FOR LIFE'}</span></div>
      </section>

      <section className="intro section-pad">
        <div className="container intro-grid"><div><span className="eyebrow">{t.eyebrow}</span><h2>{t.sectionTitle}</h2></div><div className="intro-side"><p>{t.sectionText}</p><a className="under-link" href="#programs">{t.allCourses}<ArrowUpRight size={16}/></a></div></div>
        <div className="container stat-row"><div className="stat"><strong>100<span>%</span></strong><small>{lang==='uk'?'Онлайн-формат':'Online format'}</small></div><div className="stat"><strong>1:1</strong><small>{lang==='uk'?'Персональний підхід':'Personal approach'}</small></div><div className="stat"><strong>24/7</strong><small>{lang==='uk'?'Доступ до відеокурсів':'Video course access'}</small></div><div className="stat stat-note"><span><Globe2/></span><small>{lang==='uk'?'Навчання з будь-якої точки світу':'Learn from anywhere in the world'}</small></div></div>
      </section>

      <section className="program-section section-pad" id="programs">
        <div className="container"><div className="section-heading"><div><span className="eyebrow">{lang==='uk'?'ЗНАЙДІТЬ СВІЙ НАПРЯМ':'FIND YOUR PATH'}</span><h2>{t.courses}</h2></div><p>{t.coursesSub}</p></div>
          <div className="program-grid">{programs.map((p,i)=>{const Icon=p.icon;return <article className={`program-card card-${i}`} key={p.key}><div className="program-card-top"><span className="program-icon"><Icon size={23}/></span><span className="card-index">0{i+1}</span></div><h3>{p.title[lang]}</h3><p>{p.desc[lang]}</p><div className="tag-row">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div><a href="#contact" className="card-link">{t.learnMore}<ArrowUpRight size={16}/></a></article>})}</div>
        </div>
      </section>

      <section className="how-section section-pad" id="how">
        <div className="container"><div className="section-heading"><div><span className="eyebrow">{lang==='uk'?'ЧОТИРИ КРОКИ':'FOUR SIMPLE STEPS'}</span><h2>{t.how}</h2></div><p>{t.howSub}</p></div>
          <div className="steps-grid">{steps.map((s,i)=>{const Icon=s.icon;return <div className="step" key={s.n}><div className="step-head"><span className="step-icon"><Icon/></span><span>{s.n}</span></div><h3>{s.title[lang]}</h3><p>{s.text[lang]}</p>{i!==3&&<div className="step-connector"></div>}</div>})}</div>
        </div>
      </section>

      <section className="pricing-section section-pad" id="pricing">
        <div className="container"><div className="section-heading"><div><span className="eyebrow">{lang==='uk'?'ІНВЕСТИЦІЯ У СЕБЕ':'INVEST IN YOURSELF'}</span><h2>{t.prices}</h2></div><p>{t.pricesSub}</p></div>
          <div className="pricing-grid">{plans.map((p,i)=><article className={`price-card ${p.popular?'featured':''}`} key={i}>{p.popular&&<span className="popular-label">{lang==='uk'?'ПОПУЛЯРНИЙ ВИБІР':'POPULAR CHOICE'}</span>}<span className="price-index">0{i+1}</span><h3>{p.title[lang]}</h3><p>{p.detail[lang]}</p><div className="price-value"><strong>{p.price}</strong><span>{currency} {p.unit[lang]}</span></div><a href="#contact" className="price-link">{lang==='uk'?'Записатися':'Enquire'}<ArrowUpRight size={16}/></a></article>)}</div>
          <p className="price-footnote">{lang==='uk'?'Ціни наведені згідно з плановою моделлю EDUWAY та можуть уточнюватися перед початком навчання.':'Prices are based on the EDUWAY business plan and may be confirmed before lessons begin.'}</p>
        </div>
      </section>

      <section className="calculator-section section-pad">
        <div className="container calculator-wrap"><div className="calc-copy"><span className="eyebrow">{lang==='uk'?'ПЛАНУЙТЕ НАВЧАННЯ':'PLAN YOUR LEARNING'}</span><h2>{lang==='uk'?'Розрахуйте орієнтовну вартість':'Estimate your learning cost'}</h2><p>{lang==='uk'?'Оберіть формат і кількість занять, щоб побачити орієнтовну суму.':'Choose a format and number of lessons to see an estimated price.'}</p></div><div className="calc-panel"><label>{lang==='uk'?'Формат':'Format'}<select value={calc.type} onChange={e=>setCalc({...calc,type:e.target.value,count:e.target.value==='video'?1:8})}><option value="individual">{lang==='uk'?'Індивідуальне заняття':'One-to-one'}</option><option value="group">{lang==='uk'?'Групове заняття':'Group lesson'}</option><option value="video">{lang==='uk'?'Відеокурс':'Video course'}</option></select></label><label>{lang==='uk'?'Кількість занять / пакет':'Number of lessons / package'}<div className="range-row"><input type="range" min="1" max={calc.type==='video'?2:24} step="1" value={calc.count} onChange={e=>setCalc({...calc,count:Number(e.target.value)})}/><strong>{calc.type==='video'?(calc.count===1?(lang==='uk'?'Базовий':'Basic'):(lang==='uk'?'Розширений':'Extended')):calc.count}</strong></div></label><div className="calc-result"><span>{lang==='uk'?'Орієнтовна вартість':'Estimated cost'}</span><strong>{calcPrice.toLocaleString('uk-UA')} <small>{currency}</small></strong><a href="#contact">{lang==='uk'?'Залишити заявку':'Send a request'}<ArrowUpRight size={16}/></a></div></div></div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="container about-grid"><div className="about-visual"><div className="about-blob"></div><div className="about-note note-a"><BookMarked/><span>{lang==='uk'?'Знання на все життя':'Knowledge for life'}</span></div><div className="about-note note-b"><HeartHandshake/><span>{lang==='uk'?'Підтримка на кожному етапі':'Support at every step'}</span></div><div className="about-monogram">E<span>.</span></div><div className="about-caption">EDUWAY / EST. 2026</div></div><div className="about-copy"><span className="eyebrow">{lang==='uk'?'НАША ФІЛОСОФІЯ':'OUR PHILOSOPHY'}</span><h2>{t.about}</h2><p>{t.aboutText}</p><div className="about-points"><div><Check/><span>{lang==='uk'?'Гнучкий графік і дистанційний формат':'Flexible schedule and online format'}</span></div><div><Check/><span>{lang==='uk'?'Навчання відповідно до ваших цілей':'Learning tailored to your goals'}</span></div><div><Check/><span>{lang==='uk'?'Підтримка та зворотний зв’язок':'Support and constructive feedback'}</span></div></div><a className="button" href="#contact">{t.cta}<ArrowUpRight size={16}/></a></div></div>
      </section>

      <section className="global-section"><div className="container global-wrap"><div className="global-icon"><Globe2/></div><div><span className="eyebrow">{lang==='uk'?'НАВЧАННЯ БЕЗ МЕЖ':'LEARNING WITHOUT LIMITS'}</span><h2>{t.abroad}</h2><p>{t.abroadText}</p></div><div className="timezone-pill"><span></span>{lang==='uk'?'Різні часові пояси':'Different time zones'}</div></div></section>

      <section className="faq-section section-pad"><div className="container faq-grid"><div><span className="eyebrow">{lang==='uk'?'МАЄТЕ ЗАПИТАННЯ?':'NEED TO KNOW MORE?'}</span><h2>{t.faq}</h2><p>{lang==='uk'?'Зібрали відповіді на найпоширеніші запитання про навчання в EDUWAY.':'Here are answers to common questions about learning at EDUWAY.'}</p><a className="under-link" href="#contact">{lang==='uk'?'Поставити своє запитання':'Ask your question'}<ArrowUpRight size={16}/></a></div><div className="faq-list">{t.faqItems.map((item,i)=><div className={`faq-item ${faqOpen===i?'open':''}`} key={i}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{item[0]}</span>{faqOpen===i?<ChevronUp/>:<ChevronDown/>}</button>{faqOpen===i&&<p>{item[1]}</p>}</div>)}</div></div></section>

      <section className="contact-section section-pad" id="contact"><div className="container contact-grid"><div className="contact-copy"><span className="eyebrow">{lang==='uk'?'ВАШ НАСТУПНИЙ КРОК':'YOUR NEXT STEP'}</span><h2>{t.contact}</h2><p>{t.contactText}</p><div className="contact-detail"><span><Send/></span><div><small>TELEGRAM</small><strong>{lang==='uk'?'Заявки через Telegram':'Requests via Telegram'}</strong></div></div><div className="contact-detail"><span><Globe2/></span><div><small>EDUWAY ONLINE</small><strong>{lang==='uk'?'Україна та весь світ':'Ukraine and worldwide'}</strong></div></div></div>
        <form className="contact-form" onSubmit={submit}><div className="form-heading"><h3>{t.formTitle}</h3><span>01 — 05</span></div><div className="form-row"><label>{t.name} *<input value={form.name} onChange={e=>update('name',e.target.value)} placeholder={lang==='uk'?'Як до вас звертатися?':'Your name'} required/></label><label>{t.contactField} *<input value={form.contact} onChange={e=>update('contact',e.target.value)} placeholder="@username / +380..." required/></label></div><div className="form-row"><label>{t.subject} *<select value={form.subject} onChange={e=>update('subject',e.target.value)} required><option value="">{t.selectSubject}</option>{programs.map(p=><option key={p.key} value={p.title[lang]}>{p.title[lang]}</option>)}</select></label><label>{t.format} *<select value={form.format} onChange={e=>update('format',e.target.value)} required><option value="">{t.selectFormat}</option><option>{t.individual}</option><option>{t.group}</option><option>{t.video}</option></select></label></div><label>{t.comment}<textarea rows="3" value={form.comment} onChange={e=>update('comment',e.target.value)} placeholder={lang==='uk'?'Ваші цілі, побажання або зручний час...':'Your goals, preferences or suitable time...'}/></label><button className="button form-submit" type="submit">{t.send}<ArrowUpRight size={17}/></button>{notice&&<p className="form-notice" role="status">{notice}</p>}<small className="form-privacy"><ShieldCheck size={14}/>{lang==='uk'?'Натискаючи кнопку, ви погоджуєтеся на обробку даних для відповіді на заявку.':'By submitting, you agree to the use of your details to respond to your request.'}</small></form>
      </div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-main"><div><Logo light/><p>{t.footerText}</p></div><div className="footer-links"><div><strong>{lang==='uk'?'НАВІГАЦІЯ':'NAVIGATION'}</strong><a href="#programs">{t.nav[0]}</a><a href="#how">{t.nav[1]}</a><a href="#pricing">{t.nav[2]}</a></div><div><strong>{lang==='uk'?'НАВЧАННЯ':'LEARNING'}</strong><a href="#programs">{lang==='uk'?'Шкільні предмети':'School subjects'}</a><a href="#programs">{lang==='uk'?'Підготовка до НМТ':'NMT preparation'}</a><a href="#programs">{lang==='uk'?'Іноземні мови':'Foreign languages'}</a></div><div><strong>{lang==='uk'?'ЗВ’ЯЗОК':'CONNECT'}</strong><a href="#contact">Telegram <ArrowUpRight size={13}/></a><a href="#contact">{lang==='uk'?'Залишити заявку':'Send a request'} <ArrowUpRight size={13}/></a><button onClick={()=>setDashboard(true)}>{t.dashboard}</button></div></div></div><div className="footer-bottom"><span>© 2026 EDUWAY ONLINE SCHOOL. {t.rights}</span><span>{t.author}</span></div></div></footer>
    {dashboard&&<Dashboard lang={lang} onClose={()=>setDashboard(false)}/>}
  </>
}

export default App
