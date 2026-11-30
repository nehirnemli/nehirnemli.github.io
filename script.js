const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('span').textContent = open ? '−' : '+';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.querySelector('span').textContent = '+';
    });
  });
}

// Agency: visitors choose the perspective through which they explore the project.
// Reciprocity: the page responds with content written for that choice.
const caseViews = {
  story: {
    eyebrow: 'THE STORY',
    title: 'One evening. Four suspects. One unanswered question.',
    text: 'The Perfect Alibi begins at an invitation-only gallery preview. After an incident interrupts the evening, visitors follow the story, meet the suspects and decide what they believe happened.',
    response: 'You chose the narrative route. Start with the setting, then follow the case as it unfolds.'
  },
  interaction: {
    eyebrow: 'THE INTERACTION',
    title: 'Look closer. Compare. Decide.',
    text: 'The experience invites visitors to inspect evidence, move between suspects and connect details before reaching their own conclusion. The visitor is not given a single fixed path through the case.',
    response: 'You chose the interactive route. The focus is on your actions and the decisions they make possible.'
  },
  design: {
    eyebrow: 'THE VISUAL DIRECTION',
    title: 'A gallery atmosphere meets a private case file.',
    text: 'The project uses the language of an exhibition archive: restrained typography, visual clues and carefully organised evidence. Its interface supports curiosity without revealing the answer too early.',
    response: 'You chose the design route. Notice how the visual language helps build atmosphere and guide attention.'
  }
};

const viewButtons = document.querySelectorAll('[data-case-view]');
const viewPanel = document.querySelector('.case-view-panel');
const viewEyebrow = document.querySelector('.case-view-eyebrow');
const viewTitle = document.querySelector('.case-view-title');
const viewText = document.querySelector('.case-view-text');
const viewResponse = document.querySelector('.case-view-response');

function showCaseView(key, animate = true) {
  const view = caseViews[key];
  if (!view || !viewPanel) return;

  viewButtons.forEach(button => {
    const selected = button.dataset.caseView === key;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  const update = () => {
    viewEyebrow.textContent = view.eyebrow;
    viewTitle.textContent = view.title;
    viewText.textContent = view.text;
    viewResponse.textContent = view.response;
  };

  if (animate && window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.to(viewPanel, {
      opacity: 0,
      y: 8,
      duration: 0.16,
      onComplete: () => {
        update();
        gsap.to(viewPanel, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' });
      }
    });
  } else {
    update();
  }
}

viewButtons.forEach(button => {
  button.addEventListener('click', () => {
    showCaseView(button.dataset.caseView);
    if (button.hasAttribute('data-scroll-to-case')) {
      document.querySelector('.case-explorer')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    }
  });
});

if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.from('.hero-center > *', { opacity: 0, y: 18, stagger: 0.12, duration: 0.8, ease: 'power2.out' });
}
