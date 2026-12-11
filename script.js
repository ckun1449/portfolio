const pages=[['home','Home'],['reporting','Reporting'],['photography','Photography'],['about','About'],['resume','Résumé'],['contact','Contact']];
const nav=document.querySelector('nav'),main=document.querySelector('main'),menu=document.querySelector('.menu');
nav.innerHTML=pages.map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('');
menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)};
const head=(tag,title,subtitle)=>'<div class="head"><div class="wrap"><div class="eyebrow">'+tag+'</div><h1>'+title+'</h1><p class="lead">'+subtitle+'</p></div></div>';
const section=html=>'<section class="content"><div class="wrap">'+html+'</div></section>';
const card=(tag,title,desc,visual,action='')=>'<article class="card"><div class="visual">'+visual+'</div><div class="cardbody"><div class="kicker">'+tag+'</div><h3>'+title+'</h3><p>'+desc+'</p>'+action+'</div></article>';
const pending=t=>'<span class="pending">'+t+' · placeholder</span>';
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
const additionalCoverage=[["Football","Cleveland.com / The Plain Dealer","Ohio high school football","Friday-night game coverage and player-focused reporting across Greater Cincinnati."],["College sports","The News Record","Nippert Stadium access","Reporting on the campus stadium and its open-use role."],["Features","The News Record","UC volleyball coaching","Coverage of the Bearcats volleyball program and coaching."]];
const storyAction=(s,label='Read on The News Record →')=>'<a class="link" href="'+s[4]+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const publishedCard=s=>'<article class="card published-story"><div class="cardbody"><div class="kicker">'+s[0]+' · '+s[3]+'</div><h3><a href="'+s[4]+'" target="_blank" rel="noopener noreferrer">'+s[2]+'</a></h3><p class="publication-name">'+s[1]+'</p>'+storyAction(s)+'</div></article>';
const storyCards=filter=>stories.filter(s=>filter==='All'||s[0]===filter).map(s=>s[4]==='growing-pains.html'?card(s[1],s[2],s[3],'<img class="story-thumbnail" src="assets/growing-pains/uc-entrance.webp" alt="University of Cincinnati entrance sign, photographed by Colin Kunz" width="1167" height="777" loading="lazy" decoding="async">','<a class="link" href="'+s[4]+'">Read full story →</a>'):publishedCard(s)).join('');
const experience=[['Cleveland.com / The Plain Dealer','Freelance high school football reporter','Game stories and player-focused reporting across Greater Cincinnati.'],['The News Record','Sports reporter','UC athletics reporting, features, game coverage and analysis.'],['WKRC Local 12','News intern · Summer 2026','TV newsroom experience, VO/VOSOT workflows and monitoring live feeds.'],['Bearcast Media','Play-by-play broadcaster','Live basketball commentary and game preparation.'],['UC Athletics / ESPN','Student production crew','Live collegiate sports production as part of student broadcast crews.']];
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
home:()=>'<div class="hero"><div class="wrap hero-grid"><div><div class="eyebrow">Multimedia journalist</div><h1>Beyond the<br>scoreboard.</h1><p class="lead">I’m Colin Kunz, a Cincinnati-based journalist covering sports, campus news and the stories behind them.</p><div class="actions"><a class="btn" href="#reporting">Explore my work</a><a class="btn alt" href="#resume">View résumé</a></div></div><div class="portrait"><img src="assets/colin-kunz-headshot.webp" alt="Portrait of Colin Kunz" width="900" height="963" decoding="async"></div></div></div><div class="credentials"><div class="wrap cred"><span class="eyebrow">Experience</span><span>Cleveland.com</span><span>LOCAL 12</span><span>The News Record</span><span>Bearcast Media</span><span>ESPN production</span></div></div>'+section('<div class="eyebrow">Selected work</div><h2>Reporting. Photography.</h2><p class="lead">Sports coverage, enterprise journalism and editorial photography.</p><div class="split" style="margin-top:28px">'+card('01 / Reporting','Stories that matter','From high school football to college athletics and enterprise reporting.','<span><span class="symbol">▤</span>Reporting samples</span>',link('reporting','View reporting'))+card('02 / Photography','Through the lens','Published photojournalism and editorial photography.','<img class="story-thumbnail" src="assets/photography/princeton-08.webp" alt="Princeton football team celebrating with a trophy" width="1440" height="960" loading="lazy" decoding="async">',link('photography','View photography'))+'</div>')+section('<div class="split"><div><div class="eyebrow">About me</div><h2>Curiosity, accuracy and a love of live sports.</h2></div><div><p>I study journalism at the University of Cincinnati with a minor in media production. My work spans digital reporting, live commentary and television production.</p>'+link('about','More about me')+'</div></div>'),
reporting:()=>head('Portfolio / Reporting','Selected reporting','Sports coverage, features and enterprise journalism.')+section('<div class="filters" aria-label="Filter stories">'+['All','Football','Basketball','Columns','Features','Enterprise'].map((f,i)=>'<button class="filter '+(!i?'selected':'')+'" data-filter="'+f+'" aria-pressed="'+(!i)+'">'+f+'</button>').join('')+'</div><div class="grid" id="stories">'+storyCards('All')+'</div><div class="additional-coverage"><div class="eyebrow">Additional coverage</div><p class="lead">Other reporting topics; article links to be added.</p><div class="grid">'+additionalCoverage.map(s=>'<article class="card"><div class="cardbody"><div class="kicker">'+s[1]+'</div><h3>'+s[2]+'</h3><p>'+s[3]+'</p></div></article>').join('')+'</div></div>'),
photography:()=>head('Portfolio / Photography','Through the lens.','Sports and editorial photography by Colin Kunz.')+section('<p class="lead">Select any photograph to view it larger.</p>'+sportsGalleryCards()+'<section class="photo-collection"><div class="eyebrow">Published photojournalism</div><div class="grid"><article class="card published-story"><div class="cardbody"><div class="kicker">The News Record · Photo gallery</div><h3><a href="'+photoGallery[4]+'" target="_blank" rel="noopener noreferrer">'+photoGallery[2]+'</a></h3><p>Coverage of the memorial stair run at Nippert Stadium.</p>'+storyAction(photoGallery,'View published gallery →')+'</div></article></div></section>'),
about:()=>head('About','Meet Colin Kunz.','Cincinnati-based multimedia journalist and broadcaster.')+section('<div class="split"><div><div class="portrait"><img src="assets/colin-kunz-headshot.webp" alt="Portrait of Colin Kunz" width="900" height="963" decoding="async"></div></div><div><h2>Journalism across platforms.</h2><p>I’m a journalism student at the University of Cincinnati, minoring in media production. I’m interested in sports journalism, live broadcasting and the craft of multimedia storytelling.</p><p>My experience spans professional high school football reporting, college athletics coverage, television news, live play-by-play and sports production. I aim to bring accuracy, curiosity and energy to every assignment.</p><div class="actions"><a class="btn" href="#resume">View résumé</a><a class="btn alt" href="#contact">Contact me</a></div></div></div><h2 style="margin-top:55px">Experience</h2>'+jobs()),
resume:()=>head('Professional background','Résumé','Experience, education and core media skills.')+section('<div class="resume"><div class="eyebrow">Résumé draft</div><h2 style="font-size:36px;margin-top:10px">Colin Kunz</h2><p>Cincinnati, Ohio · Multimedia journalist & broadcaster</p><div class="actions"><button class="btn" onclick="window.print()">Print / save as PDF</button></div><div class="note">Working résumé draft based on known experience. Confirm dates and contact information before submitting.</div><h2>Professional experience</h2>'+jobs()+'<h2>Education</h2><strong>University of Cincinnati</strong><p>Journalism major · Media Production minor</p><h2>Skills</h2><p>Sports reporting · Interviewing · Feature writing · Play-by-play · Live production · Television news workflows · Sports photography</p></div>'),
contact:()=>head('Contact','Let’s talk.','For reporting, photography opportunities and professional inquiries.')+section('<div class="split"><div><h2>Get in touch.</h2><p class="lead">Based in Cincinnati, Ohio.</p><p>Reach me through X while my professional email and LinkedIn details are being added.</p><a class="btn" style="margin-top:24px" href="https://x.com/k_colin2" target="_blank" rel="noopener">Visit X profile</a></div><div class="panel"><div class="contactline"><div><strong>Email</strong><small>Professional email to be supplied</small></div>'+pending('Email')+'</div><div class="contactline"><div><strong>LinkedIn</strong><small>Profile URL to be supplied</small></div>'+pending('Profile')+'</div><div class="contactline"><div><strong>X / Twitter</strong><small>@k_colin2</small></div><a class="link" href="https://x.com/k_colin2" target="_blank" rel="noopener">View profile</a></div></div></div>')
};
function render(){let id=location.hash.slice(1)||'home';if(!content[id])id='home';main.innerHTML=content[id]();document.title=pages.find(p=>p[0]===id)[1]+' | Colin Kunz';nav.querySelectorAll('a').forEach(a=>{let active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});nav.classList.remove('open');menu.setAttribute('aria-expanded','false');if(id==='reporting')document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',x===b)});document.querySelector('#stories').innerHTML=storyCards(b.dataset.filter)});window.scrollTo(0,0)}
window.addEventListener('hashchange',render);render();
