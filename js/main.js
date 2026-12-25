/* ==========================================================================
   Akula Praveen Yadav · Portfolio
   Plain JavaScript. No build step and no libraries.
   ========================================================================== */
(function () {
  'use strict';

  var ICONS = window.ICONS || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }
  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* ---------- Content (edit here) ---------- */
  var socials = {
    linkedin: 'https://www.linkedin.com/in/akula-praveen-yadav-524a54400',
    // No GitHub URL was provided. Add your GitHub profile URL here to show GitHub buttons.
    github: '',
  };

  var contact = {
    email: 'akulapraveenkumar439@gmail.com',
    phone: '+91 7981779432',
    phoneHref: '+917981779432',
    location: 'Hyderabad, Telangana, India',
  };

  var navLinks = [
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Journey' },
    { id: 'projects', label: 'Work' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  var marqueeItems = [
    'PYTHON',
    'REACT.JS',
    'AI ENGINEERING',
    'JAVASCRIPT',
    'SQL · MYSQL',
    'WEB DEVELOPMENT',
    'SEO',
    'GIT · GITHUB',
    'UI DESIGN',
  ];

  var aboutHighlights = [
    { title: 'AI Engineering', icon: 'brain-circuit' },
    { title: 'Python Development', icon: 'terminal' },
    { title: 'React.js', icon: 'code-2' },
    { title: 'Web Development', icon: 'monitor-smartphone' },
    { title: 'Digital Marketing', icon: 'trending-up' },
  ];

  var services = [
    {
      title: 'AI & Intelligent Solutions',
      icon: 'brain-circuit',
      description: 'Practical AI features and smart tools that turn ideas into useful, working solutions.',
    },
    {
      title: 'Frontend Web Development',
      icon: 'code-2',
      description: 'Fast, modern interfaces built with React.js and clean, reusable components.',
    },
    {
      title: 'Python Development',
      icon: 'terminal',
      description: 'Clear Python code for scripts, logic, and backend fundamentals.',
    },
    {
      title: 'Responsive Website Design',
      icon: 'layout-template',
      description: 'Layouts that stay sharp and easy to use on phones, tablets, and desktops.',
    },
    {
      title: 'Digital Marketing & SEO',
      icon: 'trending-up',
      description: 'Search-friendly structure and campaigns that help the right people find you.',
    },
    {
      title: 'Google Business Profile Optimization',
      icon: 'store',
      description: 'Complete, clear business profiles that build local trust and visibility.',
    },
  ];

  var skillGroups = [
    { title: 'Programming', icon: 'cpu', size: 'half', items: ['Python', 'JavaScript', 'C', 'C++'] },
    { title: 'Frontend', icon: 'code-2', size: 'half', items: ['HTML5', 'CSS3', 'React.js'] },
    { title: 'AI & Agentic AI', icon: 'bot', size: 'half', items: ['Agentic AI', 'AI Agents', 'Prompt Engineering', 'Chatbot Development'] },
    { title: 'Generative AI', icon: 'sparkles', size: 'half', items: ['Generative AI', 'LLMs', 'AI Chatbots', 'Content Generation'] },
    { title: 'Database', icon: 'database', size: 'third', items: ['SQL', 'MySQL'] },
    { title: 'Tools', icon: 'git-branch', size: 'third', items: ['Git', 'GitHub'] },
    { title: 'Digital Marketing', icon: 'trending-up', size: 'third', items: ['SEO', 'Google Ads', 'Google Business Profile'] },
  ];

  var floatingTech = ['Python', 'React.js', 'SQL', 'SEO', 'Git', 'MySQL', 'CSS3'];

  var experiencePoints = [
    'Practiced Python programming.',
    'Worked with Git and GitHub.',
    'Explored React.js components, state, and effects.',
    'Learned backend architecture concepts.',
    'Participated in practical development exercises and project presentations.',
  ];

  var projects = [
    {
      index: '01',
      slug: 'voxweb',
      name: 'VoxWeb',
      title: 'VoxWeb – Intelligent Voice Website Assistant',
      category: 'Voice · AI · Web',
      description:
        'A voice-enabled web assistant concept with speech input, spoken responses, React.js, Python, and AI API integration.',
      tech: ['React.js', 'Python', 'AI API'],
      links: { github: '', demo: '' },
    },
    {
      index: '02',
      slug: 'courses',
      name: 'Online Course',
      title: 'Online Course Registration System',
      category: 'Web App · Database',
      description:
        'A course registration platform concept featuring course browsing, student and teacher workflows, React.js, Python, and MySQL.',
      tech: ['React.js', 'Python', 'MySQL'],
      links: { github: '', demo: '' },
    },
    {
      index: '03',
      slug: 'chatbot',
      name: 'Chatbot',
      title: 'Chatbot – AI Conversation Assistant',
      category: 'Generative AI · Chatbot',
      description:
        'A chat assistant that answers user questions in a simple chat window with clear, helpful replies.',
      tech: ['Python', 'Generative AI'],
      links: { github: '', demo: '' },
    },
    {
      index: '04',
      slug: 'lostfound',
      name: 'Smart Campus',
      title: 'Smart Campus Lost &amp; Found Management System',
      category: 'Web App · Database',
      description:
        'A campus portal to report lost items, post found items, search listings, and claim items safely.',
      tech: ['Python', 'MySQL'],
      links: { github: '', demo: '' },
    },
    {
      index: '05',
      slug: 'calc',
      name: 'Simple Python Calculator',
      title: 'Simple Python Calculator',
      category: 'Python · Utility',
      description:
        'A simple calculator in Python that performs basic arithmetic operations with clean, readable code.',
      tech: ['Python'],
      links: { github: '', demo: '' },
    },
  ];

  var education = [
    {
      level: 'B.Tech',
      title: 'B.Tech – Artificial Intelligence',
      school: "Aurora's Higher Education and Research Academy, Hyderabad",
      status: 'Currently pursuing',
      stat: 'B.Tech',
      statLabel: 'Artificial Intelligence',
      icon: 'graduation-cap',
    },
    {
      level: 'Intermediate',
      title: 'Intermediate – Class XII',
      school: 'Sri Chaitanya Junior College',
      status: '853 Marks',
      stat: '853',
      statLabel: 'Marks secured',
      icon: 'book-open',
    },
    {
      level: 'Secondary School',
      title: 'Secondary School – Class X',
      school: 'MPJTBCWRS',
      status: '73%',
      stat: '73%',
      statLabel: 'Score secured',
      icon: 'award',
    },
  ];

  var strengths = [
    {
      title: 'Problem Solving',
      icon: 'puzzle',
      description: 'I break challenges into clear steps and look for practical, logical solutions.',
    },
    {
      title: 'Quick Learning',
      icon: 'zap',
      description: 'I pick up new tools, frameworks, and ideas quickly and put them to use.',
    },
    {
      title: 'Team Collaboration',
      icon: 'users',
      description: 'I work well with others and support the team toward shared goals.',
    },
    {
      title: 'Communication',
      icon: 'messages-square',
      description: 'I explain my ideas clearly and listen carefully to feedback.',
    },
  ];

  /* ---------- Helpers ---------- */
  function icon(name, size) {
    var s = size || 20;
    return (
      '<svg class="icon" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>'
    );
  }

  function iconify(root) {
    $$('[data-icon]', root).forEach(function (el) {
      el.classList.add('icon-wrap');
      el.innerHTML = icon(el.getAttribute('data-icon'), Number(el.getAttribute('data-size')) || 20);
    });
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  /* ---------- Render repeated content ---------- */
  function renderNav() {
    var nav = $('#navLinks');
    if (nav) {
      nav.innerHTML = navLinks
        .map(function (link) {
          return (
            '<li><a class="nav-link" data-id="' + link.id + '" href="#' + link.id + '">' + link.label + '</a></li>'
          );
        })
        .join('');
    }

    var mobile = $('#mobileLinks');
    if (mobile) {
      mobile.innerHTML = navLinks
        .map(function (link, i) {
          return (
            '<li style="--i:' + i + '"><a class="mobile-menu__link" href="#' + link.id + '">' +
            '<span class="display display-i mobile-menu__label">' + link.label + '</span>' +
            '<span class="eyebrow mobile-menu__num">' + pad(i + 1) + '</span></a></li>'
          );
        })
        .join('');
    }

    var footerNav = $('#footerNav');
    if (footerNav) {
      footerNav.innerHTML = navLinks
        .map(function (link) {
          return '<li><a href="#' + link.id + '">' + link.label + '</a></li>';
        })
        .join('');
    }
  }

  function renderMarquee() {
    var track = $('#marqueeTrack');
    if (!track) return;
    var group = marqueeItems
      .map(function (item, i) {
        var tone = i % 2 === 1 ? 'outline' : i % 3 === 0 ? 'grad' : 'solid';
        return (
          '<span class="marquee__item">' +
          '<span class="display marquee__text marquee__text--' + tone + '">' + item + '</span>' +
          '<span class="marquee__star" aria-hidden="true">✦</span>' +
          '</span>'
        );
      })
      .join('');
    track.innerHTML =
      '<div class="marquee__group">' + group + '</div><div class="marquee__group" aria-hidden="true">' + group + '</div>';
  }

  function renderAboutHighlights() {
    var wrap = $('#aboutHighlights');
    if (!wrap) return;
    wrap.innerHTML = aboutHighlights
      .map(function (item, i) {
        var wide = i === aboutHighlights.length - 1 ? ' highlight-card--wide' : '';
        return (
          '<div class="glass highlight-card reveal' + wide + '" style="--d:' + (i * 0.05).toFixed(2) + 's">' +
          '<span class="highlight-card__icon">' + icon(item.icon, 19) + '</span>' +
          '<span class="highlight-card__title">' + item.title + '</span>' +
          '<span class="eyebrow highlight-card__num">' + pad(i + 1) + '</span>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderServices() {
    var grid = $('#servicesGrid');
    if (!grid) return;
    grid.innerHTML = services
      .map(function (service, i) {
        return (
          '<article class="spot-card glass service-card reveal" style="--d:' + ((i % 3) * 0.09).toFixed(2) + 's">' +
          '<span class="display display-i outline-text service-card__num" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '<span class="service-card__icon">' + icon(service.icon, 22) + '</span>' +
          '<h3 class="display display-i service-card__title">' + service.title + '</h3>' +
          '<p class="service-card__desc">' + service.description + '</p>' +
          '<div class="service-card__foot">' +
          '<span class="eyebrow service-card__foot-label">Service ' + pad(i + 1) + '</span>' +
          '<span class="service-card__arrow">' + icon('arrow-up-right', 15) + '</span>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderSkills() {
    var desktop = $('#skillChips');
    if (desktop) {
      desktop.innerHTML = floatingTech
        .slice(0, 3)
        .map(function (tech, i) {
          return (
            '<span class="glass tech-chip" style="--fd:' + (i * 0.4).toFixed(2) + 's; --ft:' + (4 + i) + 's; --fu:-8px">' +
            tech + '</span>'
          );
        })
        .join('');
    }

    var mobile = $('#skillChipsMobile');
    if (mobile) {
      mobile.innerHTML = floatingTech
        .slice(0, 4)
        .map(function (tech, i) {
          return (
            '<span class="glass tech-chip" style="--fd:' + (i * 0.3).toFixed(2) + 's; --ft:' + (4 + i) + 's; --fu:-6px">' +
            tech + '</span>'
          );
        })
        .join('');
    }

    var grid = $('#skillGroups');
    if (!grid) return;
    grid.innerHTML = skillGroups
      .map(function (group, i) {
        var pills = group.items
          .map(function (item) {
            return (
              '<span class="glass skill-pill"><span class="grad-bg skill-pill__dot" aria-hidden="true"></span>' + item + '</span>'
            );
          })
          .join('');
        return (
          '<div class="glow-card skill-card reveal skill-card--' + group.size + '" style="--d:' + (i * 0.07).toFixed(2) + 's">' +
          '<div class="skill-card__head">' +
          '<span class="skill-card__icon">' + icon(group.icon, 20) + '</span>' +
          '<div><p class="eyebrow skill-card__num">' + pad(i + 1) + '</p>' +
          '<h3 class="display display-i skill-card__title">' + group.title + '</h3></div>' +
          '</div>' +
          '<div class="skill-card__items">' + pills + '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderExperiencePoints() {
    var list = $('#expPoints');
    if (!list) return;
    list.innerHTML = experiencePoints
      .map(function (point, i) {
        return (
          '<li class="exp-point reveal" style="--d:' + (i * 0.08).toFixed(2) + 's">' +
          '<span class="exp-point__icon">' + icon('arrow-up-right', 14) + '</span>' +
          '<span class="exp-point__text">' + point + '</span>' +
          '</li>'
        );
      })
      .join('');
  }

  function browserFrame(label, view) {
    return (
      '<div class="browser">' +
      '<div class="browser__bar">' +
      '<span class="browser__dot browser__dot--red"></span>' +
      '<span class="browser__dot browser__dot--gold"></span>' +
      '<span class="browser__dot browser__dot--green"></span>' +
      '<span class="browser__label">' + label + '</span>' +
      '</div>' +
      '<div class="browser__view">' + view + '</div>' +
      '</div>'
    );
  }

  function voxWebPreview() {
    var heights = [0.5, 0.9, 0.4, 0.75, 1, 0.55, 0.85, 0.35, 0.7, 1, 0.45, 0.8, 0.6, 0.95, 0.5, 0.72, 0.38, 0.88, 0.52, 0.66];
    var bars = heights
      .map(function (h, i) {
        return (
          '<span class="grad-bg vox__wave-bar" style="height:' + Math.round(h * 100) + '%;animation-delay:' +
          ((i % 7) * 0.12).toFixed(2) + 's;animation-duration:' + (1 + (i % 5) * 0.14).toFixed(2) + 's"></span>'
        );
      })
      .join('');
    var view =
      '<div class="vox__bg"></div>' +
      '<div class="vox__orb-a" aria-hidden="true"></div>' +
      '<div class="vox__orb-b" aria-hidden="true"></div>' +
      '<div class="vox__body">' +
      '<div class="vox__mic"><span class="vox__mic-ring pulse-ring" aria-hidden="true"></span>' + icon('mic', 24) + '</div>' +
      '<div><p class="display display-i vox__title">Ask <span class="grad-text">VoxWeb</span></p>' +
      '<p class="vox__sub">Speak · Listen · Get answers</p></div>' +
      '<div class="vox__wave" aria-hidden="true">' + bars + '</div>' +
      '<div class="vox__ask"><span class="vox__ask-text">Ask about anything on this website…</span>' +
      '<span class="vox__ask-btn">' + icon('mic', 13) + '</span></div>' +
      '</div>';
    return browserFrame('VoxWeb — Intelligent Voice Website Assistant', view);
  }

  function coursePreview() {
    var courses = [
      { name: 'Web Development', tone: 'a' },
      { name: 'Python Basics', tone: 'b' },
      { name: 'AI Foundations', tone: 'c' },
    ];
    var cards = courses
      .map(function (course) {
        return (
          '<div class="course__card">' +
          '<div><span class="course__bar course__bar--' + course.tone + '"></span>' +
          '<p class="course__name">' + course.name + '</p>' +
          '<p class="course__label">Course</p></div>' +
          '<span class="course__register">Register</span>' +
          '</div>'
        );
      })
      .join('');
    var view =
      '<div class="course__bg"></div>' +
      '<div class="course__orb" aria-hidden="true"></div>' +
      '<div class="course__body">' +
      '<div class="course__head"><div>' +
      '<p class="display display-i course__title">Course <span class="grad-text">Registration</span></p>' +
      '<p class="course__sub">Student portal</p></div>' +
      '<div class="course__toggle"><span class="course__toggle-on">Student</span><span class="course__toggle-off">Teacher</span></div>' +
      '</div>' +
      '<div class="course__cards">' + cards + '</div>' +
      '<div class="course__steps"><span>Browse courses</span><span class="course__arrow">→</span>' +
      '<span>Enroll</span><span class="course__arrow">→</span><span>Track progress</span></div>' +
      '</div>';
    return browserFrame('Online Course Registration System', view);
  }

  function chatbotPreview() {
    var view =
      '<div class="chat__bg"></div>' +
      '<div class="chat__orb" aria-hidden="true"></div>' +
      '<div class="chat__body">' +
      '<div class="chat__head">' +
      '<span class="chat__avatar">' + icon('bot', 15) + '</span>' +
      '<div><p class="chat__name">Chatbot</p><p class="chat__status">Online · Ready to help</p></div>' +
      '</div>' +
      '<div class="chat__thread">' +
      '<p class="chat__msg chat__msg--bot">Hi! How can I help you today?</p>' +
      '<p class="chat__msg chat__msg--user">Show me today&rsquo;s class timetable.</p>' +
      '<span class="chat__typing" aria-hidden="true"><span></span><span></span><span></span></span>' +
      '</div>' +
      '<div class="chat__input"><span class="chat__hint">Type a message…</span>' +
      '<span class="chat__send">' + icon('send', 12) + '</span></div>' +
      '</div>';
    return browserFrame('Chatbot — AI Conversation Assistant', view);
  }

  function lostFoundPreview() {
    var items = [
      { name: 'Student ID Card', place: 'Block A · Today', tag: 'Lost', tone: 'a' },
      { name: 'Water Bottle', place: 'Library · Today', tag: 'Found', tone: 'b' },
      { name: 'Calculator', place: 'Lab 2 · Yesterday', tag: 'Found', tone: 'c' },
    ];
    var rows = items
      .map(function (item) {
        var tone = item.tag === 'Lost' ? 'lost' : 'found';
        return (
          '<div class="lf__item">' +
          '<span class="lf__thumb lf__thumb--' + item.tone + '" aria-hidden="true"></span>' +
          '<div class="lf__info"><p class="lf__name">' + item.name + '</p><p class="lf__place">' + item.place + '</p></div>' +
          '<span class="lf__tag lf__tag--' + tone + '">' + item.tag + '</span>' +
          '</div>'
        );
      })
      .join('');
    var view =
      '<div class="lf__bg"></div>' +
      '<div class="lf__orb" aria-hidden="true"></div>' +
      '<div class="lf__body">' +
      '<div class="lf__head"><div>' +
      '<p class="display display-i lf__title">Lost <span class="grad-text">&amp; Found</span></p>' +
      '<p class="lf__sub">Smart campus portal</p></div>' +
      '<span class="lf__search">' + icon('search', 12) + '</span></div>' +
      '<div class="lf__tabs"><span class="lf__tab lf__tab--on">Lost</span><span class="lf__tab">Found</span>' +
      '<span class="lf__tab">Claimed</span></div>' +
      '<div class="lf__items">' + rows + '</div>' +
      '</div>';
    return browserFrame('Smart Campus Lost &amp; Found Management System', view);
  }

  function calcPreview() {
    var keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', 'C', '0', '=', '+'];
    var html = keys
      .map(function (key) {
        var cls = 'calc__key';
        if (key === '=') cls += ' calc__key--eq';
        else if ('÷×−+'.indexOf(key) > -1) cls += ' calc__key--op';
        else if (key === 'C') cls += ' calc__key--fn';
        return '<span class="' + cls + '">' + key + '</span>';
      })
      .join('');
    var view =
      '<div class="calc__bg"></div>' +
      '<div class="calc__orb" aria-hidden="true"></div>' +
      '<div class="calc__body">' +
      '<div class="calc__screen"><p class="calc__expr">24 × 6</p>' +
      '<p class="display display-i calc__result">144</p></div>' +
      '<div class="calc__keys">' + html + '</div>' +
      '</div>';
    return browserFrame('Simple Python Calculator', view);
  }

  function renderProjects() {
    var grid = $('#projectsGrid');
    if (!grid) return;
    var previews = {
      voxweb: voxWebPreview,
      courses: coursePreview,
      chatbot: chatbotPreview,
      lostfound: lostFoundPreview,
      calc: calcPreview,
    };
    grid.innerHTML = projects
      .map(function (project, i) {
        var rest = project.title.slice(project.name.length);
        var preview = (previews[project.slug] || coursePreview)();
        var tech = project.tech
          .map(function (item) {
            return '<span>' + item + '</span>';
          })
          .join('');
        var links = '';
        if (project.links.demo || project.links.github) {
          links = '<div class="project-card__links">';
          if (project.links.demo) {
            links +=
              '<a class="btn btn--ember" href="' + project.links.demo + '" target="_blank" rel="noreferrer noopener">Live Demo ' +
              icon('arrow-up-right', 15) + '</a>';
          }
          if (project.links.github) {
            links +=
              '<a class="btn btn--ghost" href="' + project.links.github + '" target="_blank" rel="noreferrer noopener">' +
              icon('github', 15) + ' GitHub</a>';
          }
          links += '</div>';
        }
        return (
          '<article class="glass project-card reveal' + (i % 2 === 1 ? ' project-card--flip' : '') + '" style="--d:0s">' +
          '<div class="project-card__blob" aria-hidden="true"></div>' +
          '<div class="project-card__grid">' +
          '<div class="project-card__media"><div class="project-card__preview">' + preview + '</div></div>' +
          '<div class="project-card__body">' +
          '<div class="project-card__top">' +
          '<p class="eyebrow project-card__category">' + project.category + '</p>' +
          '<span class="display display-i outline-text project-card__num">' + project.index + '</span>' +
          '</div>' +
          '<h3 class="display display-i project-card__title"><span class="grad-text">' + project.name + '</span>' + rest + '</h3>' +
          '<p class="project-card__desc">' + project.description + '</p>' +
          '<div class="project-card__tech">' + tech + '</div>' +
          links +
          '</div></div></article>'
        );
      })
      .join('');
  }

  function renderEducation() {
    var grid = $('#educationGrid');
    if (!grid) return;
    grid.innerHTML = education
      .map(function (item, i) {
        return (
          '<article class="glow-card edu-card reveal" style="--d:' + (i * 0.12).toFixed(2) + 's">' +
          '<span class="edu-card__pin" aria-hidden="true"><span></span></span>' +
          '<div class="edu-card__top">' +
          '<p class="eyebrow edu-card__level">' + pad(i + 1) + ' / ' + item.level + '</p>' +
          '<span class="edu-card__icon">' + icon(item.icon, 18) + '</span>' +
          '</div>' +
          '<p class="display display-i grad-text edu-card__stat">' + item.stat + '</p>' +
          '<p class="eyebrow edu-card__stat-label">' + item.statLabel + '</p>' +
          '<div class="divider-fade"></div>' +
          '<h3 class="display display-i edu-card__title">' + item.title + '</h3>' +
          '<p class="edu-card__school">' + item.school + '</p>' +
          '<span class="edu-card__status">' + item.status + '</span>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderStrengths() {
    var grid = $('#strengthsGrid');
    if (!grid) return;
    grid.innerHTML = strengths
      .map(function (item, i) {
        return (
          '<article class="glow-card strength-card reveal" style="--d:' + (i * 0.08).toFixed(2) + 's">' +
          '<div class="strength-card__top">' +
          '<span class="strength-card__icon">' + icon(item.icon, 20) + '</span>' +
          '<span class="display display-i outline-text strength-card__num" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '</div>' +
          '<h3 class="display display-i strength-card__title">' + item.title + '</h3>' +
          '<p class="strength-card__desc">' + item.description + '</p>' +
          '<span class="grad-bg strength-card__bar" aria-hidden="true"></span>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderContactRows() {
    var wrap = $('#contactDetails');
    if (!wrap) return;
    var rows = [
      { label: 'Email', value: contact.email, href: 'mailto:' + contact.email, icon: 'mail' },
      { label: 'Phone', value: contact.phone, href: 'tel:' + contact.phoneHref, icon: 'phone' },
      { label: 'Location', value: contact.location, href: '', icon: 'map-pin' },
    ];
    if (socials.linkedin) {
      rows.push({
        label: 'LinkedIn',
        value: 'akula-praveen-yadav',
        href: socials.linkedin,
        icon: 'linkedin',
        external: true,
      });
    }
    wrap.innerHTML = rows
      .map(function (item, i) {
        var inner =
          '<span class="contact-row__icon">' + icon(item.icon, 18) + '</span>' +
          '<span class="contact-row__body">' +
          '<span class="eyebrow contact-row__label">' + item.label + '</span>' +
          '<span class="contact-row__value">' + item.value + '</span>' +
          '</span>' +
          (item.href ? '<span class="contact-row__chevron">' + icon('chevron-right', 18) + '</span>' : '');
        var attrs = item.external ? ' target="_blank" rel="noreferrer noopener"' : '';
        var row = item.href
          ? '<a class="glass contact-row" href="' + item.href + '"' + attrs + '>' + inner + '</a>'
          : '<div class="glass contact-row">' + inner + '</div>';
        return '<div class="reveal" style="--d:' + (i * 0.06).toFixed(2) + 's">' + row + '</div>';
      })
      .join('');
  }

  function addGitHubButtons() {
    if (!socials.github) return;
    var button =
      '<a class="social-btn glass" href="' + socials.github + '" target="_blank" rel="noreferrer noopener" aria-label="GitHub profile">' +
      '<span class="icon-wrap">' + icon('github', 18) + '</span></a>';
    var hero = $('.hero__socials');
    if (hero) hero.insertAdjacentHTML('beforeend', button);
    var footer = $('.footer__socials');
    if (footer) {
      var mail = footer.querySelector('a[href^="mailto:"]');
      if (mail) mail.insertAdjacentHTML('beforebegin', button);
      else footer.insertAdjacentHTML('beforeend', button);
    }
  }

  /* ---------- Split the About paragraph into animated words ---------- */
  function splitWords() {
    $$('[data-split]').forEach(function (el) {
      var text = el.textContent.trim().replace(/\s+/g, ' ');
      var words = text.split(' ');
      el.setAttribute('aria-label', text);
      el.innerHTML = words
        .map(function (word, i) {
          return (
            '<span class="word" aria-hidden="true"><span class="word__in" style="--wd:' + (i * 0.028).toFixed(3) + 's">' +
            word + (i < words.length - 1 ? '&nbsp;' : '') + '</span></span>'
          );
        })
        .join(' ');
    });
  }

  /* ---------- Loader ---------- */
  function initLoader() {
    var loader = $('#loader');
    var fill = $('#loaderFill');
    var pct = $('#loaderPct');
    if (!loader) return;

    var DURATION = 1500;
    var MIN_TIME = 1700;
    var EXIT_TIME = 800;
    var start = performance.now();

    function tick(now) {
      var progress = Math.min(100, Math.round(((now - start) / DURATION) * 100));
      if (fill) fill.style.transform = 'scaleX(' + progress / 100 + ')';
      if (pct) pct.textContent = progress + '%';
      if (progress < 100) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    function finish() {
      var wait = Math.max(0, MIN_TIME - (performance.now() - start));
      setTimeout(function () {
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-ready');
        loader.classList.add('is-leaving');
        setTimeout(function () {
          loader.classList.add('is-done');
          loader.setAttribute('aria-hidden', 'true');
        }, EXIT_TIME);
      }, wait);
    }

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
  }

  /* ---------- Custom cursor ---------- */
  function initCursor() {
    var dot = $('#cursorDot');
    var ring = $('#cursorRing');
    if (!dot || !ring || !window.matchMedia('(pointer: fine)').matches) return;

    document.documentElement.classList.add('cursor-on');

    var INTERACTIVE = 'a, button, [data-cursor]';
    var x = -100;
    var y = -100;
    var rx = -100;
    var ry = -100;
    var hovering = false;
    var attached = false;

    window.addEventListener(
      'mousemove',
      function (event) {
        x = event.clientX;
        y = event.clientY;
        if (!attached) {
          attached = true;
          rx = x;
          ry = y;
        }
        hovering = Boolean(event.target && event.target.closest && event.target.closest(INTERACTIVE));
        ring.classList.toggle('is-hover', hovering);
      },
      { passive: true }
    );
    document.addEventListener('mouseleave', function () {
      x = -100;
      y = -100;
      rx = -100;
      ry = -100;
    });

    (function loop() {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      dot.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%) scale(' + (hovering ? 0.4 : 1) + ')';
      ring.style.transform =
        'translate(' + rx.toFixed(2) + 'px,' + ry.toFixed(2) + 'px) translate(-50%,-50%) scale(' + (hovering ? 1.85 : 1) + ')';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Scroll: header, progress bar, parallax, timeline ---------- */
  function initScroll() {
    var header = $('#header');
    var progress = $('#scrollProgress');
    var hero = $('#home');
    var heroCopy = $('#heroCopy');
    var heroPhoto = $('#heroPhoto');
    var aboutPhoto = $('#aboutPhoto');
    var expSection = $('#experience');
    var expLine = $('#expLine');

    var target = 0;
    var current = 0;

    function update() {
      var y = window.scrollY || window.pageYOffset || 0;
      var vh = window.innerHeight;

      if (header) header.classList.toggle('is-scrolled', y > 24);

      var docH = document.documentElement.scrollHeight - vh;
      target = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;

      if (reduceMotion) return;

      if (hero && heroCopy && heroPhoto) {
        var heroP = Math.min(1, Math.max(0, y / Math.max(1, hero.offsetHeight)));
        heroCopy.style.transform = 'translateY(' + (heroP * 70).toFixed(1) + 'px)';
        heroCopy.style.opacity = String(Math.max(0, 1 - heroP / 0.85));
        heroPhoto.style.transform = 'translateY(' + (heroP * 120).toFixed(1) + 'px)';
      }

      if (aboutPhoto) {
        var r = aboutPhoto.getBoundingClientRect();
        var aboutP = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        aboutPhoto.style.transform = 'translateY(' + (-22 + aboutP * 44).toFixed(1) + 'px)';
      }

      if (expSection && expLine) {
        var top = expSection.getBoundingClientRect().top + y;
        var height = expSection.offsetHeight;
        var start = top - vh * 0.85;
        var end = top + height - vh * 0.55;
        var expP = Math.min(1, Math.max(0, (y - start) / Math.max(1, end - start)));
        expLine.style.transform = 'scaleY(' + (0.05 + expP * 0.95).toFixed(3) + ')';
      }
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    if (!progress) return;
    (function progressLoop() {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.0005) current = target;
      progress.style.transform = 'scaleX(' + current.toFixed(4) + ')';
      requestAnimationFrame(progressLoop);
    })();
  }

  /* ---------- Reveal-on-scroll ---------- */
  function initReveals() {
    var selector = '.reveal, .mask, .split-words';
    var items = $$(selector).filter(function (el) {
      return !el.closest('.hero');
    });
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('in');
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0 }
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Navbar active link ---------- */
  function initActiveNav() {
    var links = $$('.nav-link');
    if (!links.length) return;

    function setActive(id) {
      links.forEach(function (a) {
        var on = a.getAttribute('data-id') === id;
        a.classList.toggle('is-active', on);
        var dot = a.querySelector('.nav-dot');
        if (on && !dot) {
          dot = document.createElement('span');
          dot.className = 'nav-dot';
          dot.setAttribute('aria-hidden', 'true');
          a.appendChild(dot);
        } else if (!on && dot) {
          dot.remove();
        }
      });
    }

    var ids = ['home'].concat(
      navLinks.map(function (link) {
        return link.id;
      })
    );

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }
    setActive('home');
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    var button = $('#menuBtn');
    var menu = $('#mobileMenu');
    if (!button || !menu) return;
    var open = false;

    function setMenu(next) {
      open = next;
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(function () {
          menu.classList.add('is-open');
        });
      } else {
        menu.classList.remove('is-open');
        setTimeout(function () {
          if (!open) menu.hidden = true;
        }, 350);
      }
      document.body.classList.toggle('is-menu-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      button.innerHTML = '<span class="icon-wrap">' + icon(open ? 'x' : 'menu', 20) + '</span>';
    }

    button.addEventListener('click', function () {
      setMenu(!open);
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && open) {
        setMenu(false);
        button.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (open && window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* ---------- Spotlight hover on service cards ---------- */
  function initSpotlight() {
    $$('.spot-card').forEach(function (card) {
      card.addEventListener('mousemove', function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', event.clientX - rect.left + 'px');
        card.style.setProperty('--my', event.clientY - rect.top + 'px');
      });
    });
  }

  /* ---------- Contact form ---------- */
  function initForm() {
    var form = $('#contactForm');
    if (!form) return;

    var fields = {
      name: $('#name'),
      email: $('#email'),
      subject: $('#subject'),
      message: $('#message'),
    };
    var statusEl = $('#formStatus');
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validate() {
      var errors = {};
      if (!fields.name.value.trim()) errors.name = 'Please enter your name.';
      if (!EMAIL_PATTERN.test(fields.email.value.trim())) errors.email = 'Please enter a valid email address.';
      if (!fields.subject.value.trim()) errors.subject = 'Please enter a subject.';
      if (fields.message.value.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.';
      return errors;
    }

    function showErrors(errors) {
      Object.keys(fields).forEach(function (key) {
        var el = fields[key];
        var msg = document.getElementById(key + '-error');
        var has = Boolean(errors[key]);
        el.classList.toggle('is-error', has);
        el.setAttribute('aria-invalid', String(has));
        if (msg) {
          msg.hidden = !has;
          msg.textContent = has ? errors[key] : '';
        }
      });
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].addEventListener('input', function () {
        var el = fields[key];
        var msg = document.getElementById(key + '-error');
        el.classList.remove('is-error');
        el.removeAttribute('aria-invalid');
        if (msg) {
          msg.hidden = true;
          msg.textContent = '';
        }
        if (statusEl) statusEl.hidden = true;
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var errors = validate();
      showErrors(errors);
      var keys = Object.keys(errors);
      if (keys.length > 0) {
        if (statusEl) statusEl.hidden = true;
        fields[keys[0]].focus();
        return;
      }

      var subject = encodeURIComponent(fields.subject.value.trim());
      var body = encodeURIComponent(
        'Name: ' + fields.name.value.trim() + '\nEmail: ' + fields.email.value.trim() + '\n\n' + fields.message.value.trim()
      );
      window.location.href = 'mailto:' + contact.email + '?subject=' + subject + '&body=' + body;

      if (statusEl) {
        statusEl.innerHTML =
          icon('check-circle-2', 17) +
          '<span>Your email app is opening with the message ready to send. If nothing opens, please email ' +
          contact.email + ' directly.</span>';
        statusEl.hidden = false;
      }
    });
  }

  /* ---------- Start ---------- */
  renderNav();
  renderMarquee();
  renderAboutHighlights();
  renderServices();
  renderSkills();
  renderExperiencePoints();
  renderProjects();
  renderEducation();
  renderStrengths();
  renderContactRows();
  addGitHubButtons();
  iconify();
  splitWords();

  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initLoader();
  initCursor();
  initScroll();
  initReveals();
  initActiveNav();
  initMenu();
  initSpotlight();
  initForm();
})();
