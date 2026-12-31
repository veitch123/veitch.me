/* Strange and Unprecedented Rules: the generator from the original veitch.me/therulesoflockdown.
   Asks a few pointless questions, then deals two random rules that don't conflict.
   Nothing typed here is sent or stored: there is no network request in this file, and each
   answer is thrown away with its question. */
(function () {
  'use strict';
  var form = document.getElementById('ld-form');
  var instructions = document.getElementById('ld-instructions');
  var cards = document.getElementById('ld-cards');
  if (!form || !cards) return;

  var COUNTRIES = "Afghanistan|Aland Islands|Albania|Algeria|American Samoa|Andorra|Angola|Anguilla|Antarctica|Antigua and Barbuda|Argentina|Armenia|Aruba|Australia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bermuda|Bhutan|Bolivia|Bosnia and Herzegovina|Botswana|Bouvet Island|Brazil|British Indian Ocean Territory|British Virgin Islands|Brunei Darussalam|Bulgaria|Burkina Faso|Burundi|Cambodia|Cameroon|Canada|Canary Islands|Cape Verde|Cayman Islands|Central African Republic|Chad|Chile|China|Christmas Island|Cocos (Keeling) Islands|Colombia|Comoros|Congo|Cook Islands|Costa Rica|Cote D'Ivoire|Croatia|Cuba|Curacao|Cyprus|Czech Republic|Democratic People's Rep Korea|Denmark|Djibouti|Dominica|Dominican Republic|East Timor|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Ethiopia|Falkland Islands (Malvinas)|Faroe Islands|Fiji|Finland|Fmr Yugoslav Rep of Macedonia|France|French Guiana|French Polynesia|French Southern Territories|Gabon|Gambia|Georgia|Germany|Ghana|Gibraltar|Greece|Greenland|Grenada|Guadeloupe|Guam|Guatemala|Guernsey|Guinea|Guinea-Bissau|Guyana|Haiti|Heard and McDonald Islands|Holy See (Vatican City State)|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran (Islamic Republic Of)|Iraq|Ireland|Isle of Man|Israel|Italy|Jamaica|Japan|Jersey|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Lao People's Democratic Rep|Latvia|Lebanon|Lesotho|Liberia|Libyan Arab Jamahiriya|Liechtenstein|Lithuania|Luxembourg|Macao|Madagascar|Malawi|Malaysia|Maldives|Mali|Malta|Marshall Islands|Martinique|Mauritania|Mauritius|Mayotte|Mexico|Monaco|Mongolia|Montenegro|Montserrat|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|Netherlands Antilles|New Caledonia|New Zealand|Nicaragua|Niger|Nigeria|Niue|Norfolk Island|Northern Mariana Islands|Norway|Oman|Pakistan|Palau|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Pitcairn|Poland|Portugal|Puerto Rico|Qatar|Republic of Moldova|Republic of Montenegro|Republic of Serbia|Reunion|Romania|Russian Federation|Rwanda|Saint Barthelemy|Saint Helena|Saint Kitts and Nevis|Saint Lucia|Saint Martin|Saint Pierre and Miquelon|Samoa|San Marino|Sao Tome and Principe|Saudi Arabia|Scotland|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Sint Maarten|Slovakia|Slovenia|Solomon Islands|Somalia|South Africa|South Sudan|Spain|Sri Lanka|St Vincent and the Grenadines|Sth Georgia & Sth Sandwich Is|Sudan|Suriname|Svalbard and Jan Mayen|Swaziland|Sweden|Switzerland|Syrian Arab Republic|Taiwan|Tajikistan|Thailand|Timor-Leste|Togo|Tokelau|Tonga|Trinidad and Tobago|Tunisia|Turkey|Turkmenistan|Turks and Caicos Islands|Tuvalu|Uganda|Ukraine|United Arab Emirates|United Kingdom|United States|United States Virgin Islands|Uruguay|US Minor Outlying Islands|Uzbekistan|Vanuatu|Venezuela|Viet Nam|Wales|Wallis and Futuna Islands|Western Sahara|Yemen|Yugoslavia|Zambia|Zimbabwe".split('|');
  var AGREE = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];

  // keep: always asked. The others are drawn at random.
  var QUESTIONS = [
    { q: 'Country where Lockdown is being played', type: 'select', blank: true, options: COUNTRIES, keep: true,
      reply: { 'New Zealand': 'Congratulations, you have no additional rules. You have an awesome prime minister please go out and enjoy the sunshine.' } },
    { q: 'Age Bracket', type: 'select', blank: true, keep: true,
      options: ['0-10', '10-15', '15-20', '20-25', '25-30', '35-40', 'What happened to 35-40?', '40-70', '70-80', '80-100', '100+'],
      reply: { '100+': 'Ok but probs make this a short game, right?' } },
    { q: 'I have washed my hands within the past hour', type: 'radio', options: ['Yes', 'No'] },
    { q: 'What is your online banking password?', type: 'secret' },
    { q: 'I have decided to "change my life" when this is all over', type: 'radio', options: ['Yes', 'No'] },
    { q: 'Wearing a mask is an essential way to prevent the spread of the virus', type: 'radio', options: ['I agree', 'I agree'] },
    { q: 'My government is', type: 'select', options: ['Competent', 'Semi-competent', 'Completely incompetent', "I'm just trying not to think about it tbh"] },
    { q: 'Quick survey', type: 'survey', items: ['I am neutral about surveys', 'I strongly disagree with surveys'] },
    { q: 'Wearing a mask is a violation of my fundamental human rights', type: 'select', options: ["No it's not", "No it's not", "No it's not", "No it's not"] },
    { q: "Lockdown has actually not been a bad thing because it's given me the opportunity to ...", type: 'text' },
    { q: 'During this part of lockdown', type: 'checkbox', keep: true, options: [
      "I'm remaining vigilant", "I've become a bit complacent if I'm honest", "I'm fine.", "I'm FINE.", "Maybe I'm not fine after all.",
      "I got a dog and she's the best thing that's ever happened to me", 'I actually prefer working from home.', 'I hate working from home.',
      "Things got very dark but I'm taking each day as it comes.", "I just want it all to be over. I'm tired of it.",
      "I'm taking the time for a number of things that weren't important yesterday.", "I've developed a love of the small things that make me happy.",
      "Sometimes I wake up and I'm spooning my dog", "I've ordered too many things from Amazon.", "Isn't Amazon the problem anyway?",
      "I don't know. I'm bored of this. Just give me the rules already that I've realised are clearly randomly generated and have absolutely nothing to do with the answers to these questions."] }
  ];
  var ASK = 5;

  var RULES = [
    { id: 'A', name: 'Committed to your safety', rule: "After dealing out Panic Buy cards, put only 5 Panic Buy (One Loo Rool, and Three Loo Roll) cards in the middle and set the rest aside. If you need to draw a Panic Buy and can't, skip it.", conflicts: ['F'] },
    { id: 'B', name: 'Closely monitoring', rule: 'Deal Living Situation cards face down and keep them that way until scoring. You may look at your living situation, but no one else.', conflicts: [] },
    { id: 'C', name: 'Half Truths', rule: 'During trades, you can only talk about the symbol on a card OR its color, not both. Do not mention the card by name. (e.g. <strong>red</strong> card or <strong>day drinking</strong> card, but not <strong>red day drinking</strong> card or <strong>There are Some Things I Regret</strong>)', conflicts: ['D'] },
    { id: 'D', name: 'In the current climate', rule: "During trades, all cards must be mentioned by name and nothing else. You cannot talk about the color of the card or what category it's in.", conflicts: ['C'] },
    { id: 'E', name: 'Our commitment to our customers is our greatest priority', rule: "Trades don't have to be equal as long as players agree. (e.g. you may trade 3 cards in hand for 2)", conflicts: [] },
    { id: 'F', name: 'Abundance of caution', rule: 'After trading, if your trade partner made a set, take an extra Panic Buy card.', conflicts: ['A'] },
    { id: 'G', name: 'These trying times', rule: 'If you lie during a trade, you can discard a Def Bad Thing to prevent it from being canceled.', conflicts: [] },
    { id: 'H', name: 'I hope this email finds you well', rule: 'Before you trade with someone, you can discard an Obvs Good Thing. If you do, both players need to be truthful about the whole trade. If anyone lied about anything, return the Obvs Good Thing to your hand when you cancel the trade.', conflicts: [] },
    { id: 'I', name: 'Ramping up', rule: 'Obvs Good Things cards can be used as wilds to complete sets. You do not HAVE to use a Good Thing to complete a set (if you have 2 day drinking and a protection, for example)', conflicts: [] },
    { id: 'J', name: 'Sold Out', rule: 'The game ends immediately if a player reaches 0 cards in hand.', conflicts: [] },
    { id: 'K', name: 'We will meet again', rule: 'During scoring, keep your hand. Lose 1 point for each card in your hand that matches a set that any player has played.', conflicts: [] },
    { id: 'L', name: 'The New Normal', rule: 'During scoring, keep your hand. Gain 1 point for each red card in your hand and lose 1 point for each black card in your hand.', conflicts: [] },
    { id: 'M', name: 'Flatten the curve', rule: 'In addition to regular scoring, gain 2 points for each Obvs Good Things card in front of you.', conflicts: [] },
    { id: 'N', name: 'When this is over', rule: 'The game ends immediately if a player reaches 13 cards in hand and cannot make a set with them. During scoring, that player gets 13 points.', conflicts: [] },
    { id: 'O', name: 'Total Iso', rule: 'Solitude cards can also be played in sets of 1. In addition to regular scoring, if you have exactly 1 Solitude card in front of you, gain 2 points.', conflicts: [] },
    { id: 'P', name: 'Valued customers', rule: 'You can make a set with any five red cards, no matter what the symbol is. In addition to regular scoring, gain 3 points for each set of 5 red cards you complete.', conflicts: [] },
    { id: 'Q', name: 'Stockpiling', rule: 'If you do not make a successful trade, draw 1, 2, or 3 cards (your choice) If you draw any Covid cards, put them in front of you instead of in the middle. In addition to regular scoring, lose 1 point for each Covid card in front of you.', conflicts: ['R'] },
    { id: 'R', name: 'Strange and Unprecedented Times', rule: 'When you draw a Covid card, keep it in your hand. Do not show anyone. You cannot trade it. You can play an Obvs Good Thing card to make a set with one of your Covid cards. In addition to regular scoring, gain 2 points for each set of Covid and Obvs Good Things you complete.', conflicts: ['Q'] },
    { id: 'S', name: 'A message from our CEO', rule: "Each player only gets 4 cards to start. Then, each player gets an additional 3 cards face down that aren't part of their hand, called a stash. Cards in your stash cannot be traded. You can take cards in your stash to make sets, but are not forced to use them. In addition to regular scoring, gain 3 points for each of your completed sets that matches a card still in your stash at the end of the game.", conflicts: [] },
    { id: 'T', name: 'Now more than ever', rule: 'Sets can be any size from 1 to 6. After trading, both players must make exactly one set. If you do not trade, you must make exactly one set. Instead of regular scoring, each set is worth the number of cards in that set times the number of black cards in that set.', conflicts: ['U'] },
    { id: 'U', name: 'Wine', rule: "After trading, if you cannot make a set, discard a card in your hand. Instead of drawing two cards at the start of your turn, you may draw one card and take the top card of the discard pile (if you do, you can't discard that one if you fail to make a set). You may play sets of 1 or 2 matching cards if another player has played a set of at least 3 cards.", conflicts: ['T'] }
  ];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  function choices(box, type, options, name) {
    options.forEach(function (o) {
      var label = el('label', 'ld-choice');
      var input = el('input');
      input.type = type;
      input.name = name;
      label.append(input, ' ' + o);
      box.append(label);
    });
  }

  function build(item, n) {
    var id = 'ld-q' + n, box, control;
    if (item.type === 'select' || item.type === 'text' || item.type === 'secret') {
      box = el('div', 'ld-question');
      var label = el('label', 'ld-label', item.q);
      label.htmlFor = id;
      control = el(item.type === 'select' ? 'select' : 'input', 'vm-input');
      control.id = id;
      if (item.type === 'select') {
        if (item.blank) control.append(new Option('', ''));
        item.options.forEach(function (o) { control.append(new Option(o, o)); });
      } else {
        // The banking password is a joke. A masked text box, so browsers don't offer to fill or save one.
        control.type = 'text';
        control.autocomplete = 'off';
        control.spellcheck = false;
        if (item.type === 'secret') control.classList.add('ld-secret');
      }
      box.append(label, control);
      if (item.reply) {
        var reply = el('p', 'ld-reply');
        reply.setAttribute('role', 'status');
        control.addEventListener('change', function () { reply.textContent = item.reply[control.value] || ''; });
        box.append(reply);
      }
    } else {
      box = el('fieldset', 'ld-question');
      box.append(el('legend', 'ld-label', item.q));
      if (item.type === 'survey') {
        item.items.forEach(function (s, i) {
          var set = el('fieldset', 'ld-survey');
          set.append(el('legend', '', s));
          choices(set, 'radio', AGREE, id + '-' + i);
          box.append(set);
        });
      } else {
        choices(box, item.type, item.options, id);
      }
    }
    return box;
  }

  // Country, age and the last question always; the rest at random, in order.
  var asked = QUESTIONS.slice();
  while (asked.length > ASK) {
    var i = Math.floor(Math.random() * asked.length);
    if (!asked[i].keep) asked.splice(i, 1);
  }

  var holder = el('div');
  var button = el('button', 'vm-btn');
  button.type = 'submit';
  var row = el('div', 'vm-btn-row');
  row.append(button);
  form.append(holder, row);

  var at = 0;
  function show(focus) {
    holder.replaceChildren(build(asked[at], at));
    button.textContent = at === asked.length - 1 ? 'Generate Strange & Unprecedented Lockdown Rules' : 'Next Question';
    if (focus) {
      var first = holder.querySelector('input, select');
      if (first) first.focus({ preventScroll: true });
    }
  }

  function card() {
    var c = { box: el('div', 'ld-card'), name: el('h3'), rule: el('p') };
    var head = el('div', 'ld-card__head'), body = el('div', 'ld-card__rule'), img = el('img');
    img.src = '../assets/img/lockdown/logo.webp';
    img.alt = '';
    head.append(img, c.name);
    body.append(c.rule);
    c.box.append(head, body);
    cards.append(c.box);
    return c;
  }

  var one, two, timer;
  function deal() {
    var a = pick(RULES), b;
    do { b = pick(RULES); } while (b.id === a.id || b.conflicts.indexOf(a.id) !== -1);
    [[one, a], [two, b]].forEach(function (p) {
      p[0].name.textContent = p[1].name;
      p[0].rule.innerHTML = p[1].rule; // fixed text from RULES above, never visitor input
    });
  }
  function shuffle(n) {
    clearTimeout(timer);
    deal();
    if (n > 1) timer = setTimeout(function () { shuffle(n - 1); }, (1 - n / 20) * 400);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (at < asked.length - 1) { at += 1; show(true); return; }
    form.remove();
    var again = el('button', 'vm-btn', 'Here are your own Lockdown rules:');
    again.type = 'button';
    again.title = 'Press for different rules';
    var againRow = el('div', 'vm-btn-row');
    againRow.append(again);
    instructions.replaceChildren(againRow);
    one = card();
    two = card();
    cards.hidden = false;
    again.addEventListener('click', function () { shuffle(1); });
    again.focus({ preventScroll: true });
    shuffle(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 20);
  });

  show(false);
})();
