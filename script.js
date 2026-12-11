const pages=[['home','Home'],['reporting','Reporting'],['photography','Photography'],['about','About'],['resume','Résumé'],['contact','Contact']];
const nav=document.querySelector('nav'),main=document.querySelector('main'),menu=document.querySelector('.menu');
nav.innerHTML=pages.map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('');
menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)};
const head=(tag,title,subtitle)=>'<div class="head"><div class="wrap"><div class="eyebrow">'+tag+'</div><h1>'+title+'</h1><p class="lead">'+subtitle+'</p></div></div>';
const section=html=>'<section class="content"><div class="wrap">'+html+'</div></section>';
const card=(tag,title,desc,visual,action='')=>'<article class="card"><div class="visual">'+visual+'</div><div class="cardbody"><div class="kicker">'+tag+'</div><h3>'+title+'</h3><p>'+desc+'</p>'+action+'</div></article>';
const link=(id,label)=>'<a class="link" href="#'+id+'">'+label+'</a>';
const stories=[
  [
    "Enterprise",
    "Journalism capstone · December 2026",
    "Growing Pains: The difficulties of expansion for the University of Cincinnati",
    "An in-depth look at UC’s record enrollment, new housing, academic facilities, athletics and the students navigating years of construction.",
    "growing-pains.html"
  ],
  [
    "Football",
    "The News Record",
    "Former Michigan defensive coordinator Jay Hill hired as UC head football coach",
    "Coaching news",
    "https://www.newsrecord.org/sports/former-michigan-defensive-coordinator-jay-hill-hired-as-uc-head-football-coach/article_b19b0151-650f-49ae-9308-3ef7613ed3d0.html"
  ],
  [
    "Football",
    "The News Record",
    "UC football coaching search: Cunningham reportedly visits two candidates",
    "Coaching news",
    "https://www.newsrecord.org/sports/uc-football-coaching-search-cunningham-reportedly-visits-two-candidates/article_d74a7672-dbbd-4eba-8441-bf05a09d4f53.html"
  ],
  [
    "Football",
    "The News Record",
    "University of Cincinnati fires football coach Scott Satterfield",
    "Coaching news",
    "https://www.newsrecord.org/sports/university-of-cincinnati-fires-football-coach-scott-satterfield/article_9c0dac5b-a7bb-4c3a-abf9-c954b0981fe7.html"
  ],
  [
    "Columns",
    "The News Record",
    "Weekly sports column: UC football has a November problem",
    "Football opinion",
    "https://www.newsrecord.org/sports/weekly-sports-column-uc-football-has-a-november-problem/article_998edf85-0369-4742-a9ce-370f33bb2668.html"
  ],
  [
    "Basketball",
    "The News Record",
    "Five takeaways from UC’s first win of the Jerrod Calhoun era",
    "Game analysis",
    "https://www.newsrecord.org/sports/five-takeaways-from-ucs-first-win-of-the-jerrod-calhoun-era/article_88027baf-2b6d-4377-b337-56d138f8cd64.html"
  ],
  [
    "Columns",
    "The News Record",
    "Weekly sports column: It’s time for football expectations to change",
    "Football opinion",
    "https://www.newsrecord.org/sports/weekly-sports-column-its-time-for-football-expectations-to-change/article_f35730a8-3bdc-484a-94f4-d89152bdf696.html"
  ],
  [
    "Columns",
    "The News Record",
    "Weekly sports column: Ohio basketball teams should play in a yearly regular-season tournament",
    "Basketball opinion",
    "https://www.newsrecord.org/sports/weekly-sports-column-ohio-basketball-teams-should-play-in-a-yearly-regular-season-tournament/article_8498ef75-6b4a-476b-b77e-93094c7aae78.html"
  ],
  [
    "Basketball",
    "The News Record",
    "UC basketball secures four-star recruit Josh Tyson for the 2027 season",
    "Recruiting",
    "https://www.newsrecord.org/sports/uc-basketball-secures-four-star-recruit-josh-tyson-for-the-2027-season/article_e8e1a9eb-0456-4a1f-8cac-d4a6ffd769fe.html"
  ],
  [
    "Columns",
    "The News Record",
    "Weekly sports column: Advertising in college football has gone too far",
    "Football opinion",
    "https://www.newsrecord.org/sports/weekly-sports-column-advertising-in-college-football-has-gone-too-far/article_9a182a80-140f-4056-856f-6094ac3ec469.html"
  ],
  [
    "Features",
    "The News Record",
    "Ready to ruck: UC’s women’s club rugby team",
    "Club sports feature",
    "https://www.newsrecord.org/sports/ready-to-ruck-uc-s-women-s-club-rugby-team/article_b153f2c5-6940-4517-acb4-631684f92bb1.html"
  ],
  [
    "Enterprise",
    "The News Record",
    "NCAA clears UC of wrongdoing in Brendan Sorsby investigation",
    "NCAA investigation",
    "https://www.newsrecord.org/sports/ncaa-clears-uc-of-wrongdoing-in-brendan-sorsby-investigation/article_af557b12-a7c2-4627-921e-e0b8d4b09def.html"
  ],
  [
    "Enterprise",
    "The News Record",
    "The Sorsby saga: A timeline of the legal dispute and NCAA case",
    "Legal and NCAA explainer",
    "https://www.newsrecord.org/news/the-sorsby-saga-a-timeline-of-the-legal-dispute-and-ncaa-case/article_1fc8ca00-f42a-48b9-bd04-7c4cf3d492f1.html"
  ],
  [
    "Basketball",
    "The News Record",
    "The ins and outs of the UC men’s basketball transfer portal",
    "Roster analysis",
    "https://www.newsrecord.org/sports/the-ins-and-outs-of-the-uc-men-s-basketball-transfer-portal/article_e605e29d-d410-4a9c-b35e-6c37b2c867d8.html"
  ],
  [
    "Features",
    "The News Record",
    "Best female athlete: Coley Sidloski",
    "Athlete profile",
    "https://www.newsrecord.org/bestofuc/best-female-athlete-coley-sidloski/article_be29cd05-9553-41e5-a2ca-7d34f6243569.html"
  ],
  [
    "Basketball",
    "The News Record",
    "Jerrod Calhoun introductory presser: The highlights",
    "Press conference",
    "https://www.newsrecord.org/sports/jerrod-calhoun-introductory-presser-the-highlights/article_f7727cce-f4d0-4615-8958-85061c37477b.html"
  ],
  [
    "Basketball",
    "The News Record",
    "UC fires men’s basketball coach Wes Miller after five seasons",
    "Coaching news",
    "https://www.newsrecord.org/sports/uc-fires-mens-basketball-coach-wes-miller-after-five-seasons/article_90db8c4a-3c79-4319-b4c1-1e45ad6afd65.html"
  ],
  [
    "Basketball",
    "The News Record",
    "Jerrod Calhoun returns to alma mater as Cincinnati men’s basketball coach",
    "Coaching news",
    "https://www.newsrecord.org/sports/jerrod-calhoun-returns-to-alma-mater-as-cincinnati-men-s-basketball-coach/article_84eb3b8f-3fb4-4d8b-a519-886795b2a4a4.html"
  ],
  [
    "Enterprise",
    "The News Record",
    "UC files lawsuit against former quarterback Brendan Sorsby",
    "Legal reporting",
    "https://www.newsrecord.org/sports/uc-files-lawsuit-against-former-quarterback-brendan-sorsby/article_f5a5fce3-5fb0-443f-b130-9b7dd1610274.html"
  ],
  [
    "Features",
    "The News Record",
    "The punter from across the world: Max Fletcher",
    "Athlete profile",
    "https://www.newsrecord.org/sports/the-punter-from-across-the-world-max-fletcher/article_131886f8-ccb7-403f-8178-4e6f5e60c364.html"
  ],
  [
    "Basketball",
    "The News Record",
    "UC men’s basketball falls to Xavier in Crosstown Shootout, 79-74",
    "Game coverage",
    "https://www.newsrecord.org/sports/uc-men-s-basketball-falls-to-xavier-in-crosstown-shootout-79-74/article_7e3ec600-0af9-4d64-a892-94bf464a9207.html"
  ]
];
const photoGallery=["Photography","The News Record","PHOTOS: 9/11 memorial stair run at Nippert Stadium","Photo gallery","https://www.newsrecord.org/gallery/photos-9-11-memorial-stair-run-at-nippert-stadium/collection_17d9abd0-148d-4ced-b4d5-43a21058fc02.html#1"];
const storyAction=(s,label='Read on The News Record →')=>'<a class="link" href="'+s[4]+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const publishedCard=s=>'<article class="card published-story"><div class="cardbody"><div class="kicker">'+s[0]+' · '+s[3]+'</div><h3><a href="'+s[4]+'" target="_blank" rel="noopener noreferrer">'+s[2]+'</a></h3><p class="publication-name">'+s[1]+'</p>'+storyAction(s)+'</div></article>';
const storyCards=filter=>stories.filter(s=>filter==='All'||s[0]===filter).map(s=>s[4]==='growing-pains.html'?card(s[1],s[2],s[3],'<img class="story-thumbnail" src="assets/growing-pains/uc-entrance.webp" alt="University of Cincinnati entrance sign, photographed by Colin Kunz" width="1167" height="777" loading="lazy" decoding="async">','<a class="link" href="'+s[4]+'">Read full story →</a>'):publishedCard(s)).join('');
const experience=[['The News Record','Sports editor · Current position','Oversee sports coverage, generate story ideas, and edit and coach reporters. At The News Record since August 2024; previously sports reporter and staff writer.'],['Cleveland.com / The Plain Dealer','Freelance reporter · August 2026–present','Cover high school football across Southwest Ohio through game stories, interviews, photography and live updates.'],['WKRC Local 12','News intern · May–August 2026','Wrote news scripts, assisted with the 10 p.m. newscast and created multimedia graphics.'],['Lakota East Spark','Editor-in-chief · August 2023–May 2024','Led the student publication, managed its staff and edited stories for publication.']];
const jobs=()=>experience.map(e=>'<div class="job"><div class="kicker">'+e[0]+'</div><h3>'+e[1]+'</h3><p>'+e[2]+'</p></div>').join('');
const sportsGalleries=[
  [
    "Princeton vs. Elder",
    "High school football at Paycor Stadium",
    [
      [
        "assets/photography/princeton-01.webp",
        1440,
        921,
        "Princeton player and coach exchange a handshake"
      ],
      [
        "assets/photography/princeton-02.webp",
        1440,
        969,
        "Princeton player and coach embrace"
      ],
      [
        "assets/photography/princeton-03.webp",
        960,
        1440,
        "A Princeton player smiles on the field"
      ],
      [
        "assets/photography/princeton-04.webp",
        1440,
        960,
        "Princeton supporters cheer in the stands"
      ],
      [
        "assets/photography/princeton-05.webp",
        1440,
        960,
        "Princeton No. 88 raises both arms"
      ],
      [
        "assets/photography/princeton-06.webp",
        960,
        1440,
        "Princeton No. 75 embraces a coach"
      ],
      [
        "assets/photography/princeton-07.webp",
        1440,
        960,
        "Princeton players celebrate with their trophy"
      ],
      [
        "assets/photography/princeton-08.webp",
        1440,
        960,
        "Princeton team poses with the trophy"
      ],
      [
        "assets/photography/princeton-09.webp",
        960,
        1440,
        "Princeton coach watches from the field"
      ],
      [
        "assets/photography/princeton-10.webp",
        960,
        1440,
        "Close-up of a Princeton player"
      ],
      [
        "assets/photography/princeton-11.webp",
        1440,
        960,
        "Elder supporters cheer in the stands"
      ],
      [
        "assets/photography/princeton-12.webp",
        1440,
        960,
        "A Princeton player gestures toward the camera"
      ],
      [
        "assets/photography/princeton-13.webp",
        1440,
        960,
        "Princeton coach raises both arms"
      ]
    ]
  ],
  [
    "Elder vs. La Salle",
    "High school football",
    [
      [
        "assets/photography/elder-01.webp",
        1440,
        919,
        "Elder coach on the field"
      ],
      [
        "assets/photography/elder-02.webp",
        960,
        1440,
        "Elder No. 10 holds the football"
      ],
      [
        "assets/photography/elder-03.webp",
        1440,
        960,
        "Elder Nos. 4 and 10 on the field"
      ],
      [
        "assets/photography/elder-04.webp",
        1440,
        960,
        "Elder players walk alongside an official"
      ],
      [
        "assets/photography/elder-05.webp",
        1440,
        960,
        "Elder and La Salle players exchange handshakes"
      ],
      [
        "assets/photography/elder-06.webp",
        1440,
        960,
        "Elder No. 10 prepares to pass"
      ],
      [
        "assets/photography/elder-07.webp",
        1440,
        960,
        "Elder No. 10 winds up for a pass"
      ],
      [
        "assets/photography/elder-08.webp",
        1440,
        960,
        "Elder No. 10 delivers a pass"
      ]
    ]
  ]
];
const sportsGalleryCards=()=>sportsGalleries.map(([title,subtitle,photos])=>'<section class="photo-collection"><div class="kicker">Sports photography · '+photos.length+' photographs</div><h2>'+title+'</h2><p class="photo-gallery-credit">'+subtitle+' · Photos by Colin Kunz</p><div class="photo-masonry">'+photos.map(([src,w,h,alt])=>'<figure class="portfolio-photo"><a href="'+src+'" target="_blank" rel="noopener" aria-label="View larger: '+alt+'"><img src="'+src+'" width="'+w+'" height="'+h+'" alt="'+alt+'" loading="lazy" decoding="async"></a><figcaption>'+alt+'</figcaption></figure>').join('')+'</div></section>').join('');
const content={
home:()=>'<div class="hero"><div class="wrap hero-grid"><div><div class="eyebrow">Cincinnati, Ohio · Journalist & photographer</div><h1>Colin Kunz<span class="hero-dot">.</span></h1><p class="hero-subtitle">Beyond the scoreboard.</p><p class="lead">Sports editor at The News Record, freelance reporter for Cleveland.com and journalism student at the University of Cincinnati.</p><div class="actions"><a class="btn" href="#reporting">Explore my reporting</a><a class="btn alt" href="#resume">View résumé</a></div></div><div class="portrait"><img src="assets/colin-kunz-headshot.webp" alt="Portrait of Colin Kunz" width="900" height="963" decoding="async"></div></div></div><div class="credentials"><div class="wrap cred"><span class="eyebrow">Experience</span><span>The News Record</span><span>Cleveland.com</span><span>WKRC Local 12</span></div></div>'+section('<div class="eyebrow">Selected work</div><h2>Reporting &amp; photography</h2><p class="lead">Sports coverage, enterprise journalism and photojournalism from Cincinnati.</p><div class="split featured-grid">'+card('Enterprise · Journalism capstone','Growing Pains','An in-depth look at how UC’s expansion is affecting students.', '<img class="story-thumbnail" src="assets/growing-pains/uc-entrance.webp" alt="University of Cincinnati entrance sign" width="1167" height="777" loading="lazy" decoding="async">', '<a class="link" href="growing-pains.html">Read the story →</a>')+card('Sports photography','High school football','Game-day action, emotion and celebration from Greater Cincinnati.','<img class="story-thumbnail" src="assets/photography/princeton-08.webp" alt="Princeton football team celebrating with a trophy" width="1440" height="960" loading="lazy" decoding="async">',link('photography','View photography →'))+'</div><div class="actions"><a class="btn alt" href="#reporting">View all reporting</a></div>')+section('<div class="split"><div><div class="eyebrow">About me</div><h2>Curiosity, accuracy and a love of live sports.</h2></div><div><p>I study journalism at the University of Cincinnati and cover stories on and off the field. My work includes breaking news, game coverage, features, enterprise reporting and photography.</p>'+link('about','More about me →')+'</div></div>'),
reporting:()=>head('Portfolio / Reporting','Selected reporting','Sports coverage, features and enterprise journalism.')+section('<div class="collection-heading"><span class="eyebrow">Published work &amp; capstone</span><span class="collection-count">'+stories.length+' stories</span></div><div class="filters" aria-label="Filter stories">'+['All','Football','Basketball','Columns','Features','Enterprise'].map((f,i)=>'<button class="filter '+(!i?'selected':'')+'" data-filter="'+f+'" aria-pressed="'+(!i)+'">'+f+'</button>').join('')+'</div><div class="grid" id="stories">'+storyCards('All')+'</div>'),
photography:()=>head('Portfolio / Photography','Through the lens.','Sports and editorial photography by Colin Kunz.')+section('<p class="lead">Select any photograph to view it larger.</p>'+sportsGalleryCards()+'<section class="photo-collection"><div class="eyebrow">Published photojournalism</div><div class="grid"><article class="card published-story"><div class="cardbody"><div class="kicker">The News Record · Photo gallery</div><h3><a href="'+photoGallery[4]+'" target="_blank" rel="noopener noreferrer">'+photoGallery[2]+'</a></h3><p>Coverage of the memorial stair run at Nippert Stadium.</p>'+storyAction(photoGallery,'View published gallery →')+'</div></article></div></section>'),
about:()=>head('About','Meet Colin Kunz.','Cincinnati-based journalist and photographer.')+section('<div class="split about-grid"><div><div class="portrait"><img src="assets/colin-kunz-headshot.webp" alt="Portrait of Colin Kunz" width="900" height="963" decoding="async"></div></div><div><h2>Journalism on and off the field.</h2><p>I’m a journalism student at the University of Cincinnati, pursuing a minor in media production and a certificate in sports media and promotion. I expect to graduate in May 2027.</p><p>As sports editor at The News Record, I lead the sports department and work with reporters to develop and edit coverage. I also cover Southwest Ohio high school football as a Cleveland.com freelancer.</p><p>My experience in television news and student media informs my approach to accurate, engaging multimedia storytelling.</p><div class="actions"><a class="btn" href="#resume">View résumé</a><a class="btn alt" href="#contact">Contact me</a></div></div></div><h2 class="experience-title">Experience</h2>'+jobs()),
resume:()=>head('Professional background','Résumé','Colin Kunz · Cincinnati, Ohio')+section('<div class="resume-panel"><div class="resume-toolbar"><div><div class="eyebrow">Current résumé</div><h2>Colin Kunz</h2><p>Sports editor · Freelance reporter · Journalism student</p></div><div class="actions"><a class="btn" href="assets/colin-kunz-resume.pdf" download="Colin-Kunz-Resume.pdf">Download PDF</a><a class="btn alt" href="assets/colin-kunz-resume.pdf" target="_blank" rel="noopener">Open PDF ↗</a></div></div><a class="resume-preview" href="assets/colin-kunz-resume.pdf" target="_blank" rel="noopener" aria-label="Open full résumé PDF"><img src="assets/colin-kunz-resume-preview.webp" width="1391" height="1800" alt="Preview of Colin Kunz’s one-page résumé, including education, work experience, leadership and skills." decoding="async"></a></div>'),
contact:()=>head('Contact','Let’s talk.','For reporting, photography opportunities and professional inquiries.')+section('<div class="split about-grid"><div><h2>Get in touch.</h2><p class="lead">Based in Cincinnati, Ohio.</p><p>For assignments, career opportunities or questions about my work, send me an email or connect with me on LinkedIn.</p><div class="actions"><a class="btn" href="mailto:colinskunz@gmail.com">Email me</a><a class="btn alt" href="https://www.linkedin.com/in/colin-kunz-a7891b259/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</a></div></div><div class="panel contact-panel"><div class="contactline"><div><strong>Personal email</strong><a href="mailto:colinskunz@gmail.com">colinskunz@gmail.com</a></div></div><div class="contactline"><div><strong>University email</strong><a href="mailto:kunzcn@mail.uc.edu">kunzcn@mail.uc.edu</a></div></div><div class="contactline"><div><strong>LinkedIn</strong><a href="https://www.linkedin.com/in/colin-kunz-a7891b259/" target="_blank" rel="noopener noreferrer">Colin Kunz ↗</a></div></div><div class="contactline"><div><strong>X / Twitter</strong><a href="https://x.com/k_colin2" target="_blank" rel="noopener noreferrer">@k_colin2 ↗</a></div></div></div></div>')
};
function render(){let id=location.hash.slice(1)||'home';if(!content[id])id='home';main.innerHTML=content[id]();document.title=pages.find(p=>p[0]===id)[1]+' | Colin Kunz';nav.querySelectorAll('a').forEach(a=>{let active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});nav.classList.remove('open');menu.setAttribute('aria-expanded','false');if(id==='reporting')document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',x===b)});document.querySelector('#stories').innerHTML=storyCards(b.dataset.filter)});window.scrollTo(0,0)}
window.addEventListener('hashchange',render);render();
