document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  /* ========================================================================
     1. MAIN PAGE (index.html)
     ======================================================================== */
  if (body.classList.contains('page-main')) {
    // Частицы
    const particleRoot = document.getElementById('particles');
    if (particleRoot) {
      for (let i = 0; i < 38; i++) {
        const p = document.createElement('i');
        p.className = 'particle';
        const s = 2 + Math.random() * 5;
        p.style.width = s + 'px';
        p.style.height = s + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.setProperty('--duration', (7 + Math.random() * 10) + 's');
        p.style.animationDelay = (-Math.random() * 12) + 's';
        particleRoot.appendChild(p);
      }
    }

    // Таймер
    const targetDate = new Date(2027, 0, 1, 0, 0, 0);
    function updateCountdown() {
      const titleEl = document.getElementById('countdownTitle');
      const timerEl = document.getElementById('timer');
      if (!titleEl || !timerEl) return;

      const remaining = targetDate.getTime() - Date.now();
      if (remaining <= 0) {
        titleEl.textContent = 'С НОВЫМ ГОДОМ!';
        timerEl.innerHTML = '<div class="time-unit" style="min-width:230px"><b>2027</b><span>НАЧИНАЕТСЯ НОВАЯ ГЛАВА</span></div>';
        return;
      }
      const values = {
        days: Math.floor(remaining / 86400000),
        hours: Math.floor(remaining / 3600000) % 24,
        minutes: Math.floor(remaining / 60000) % 60,
        seconds: Math.floor(remaining / 1000) % 60
      };
      Object.entries(values).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = String(value).padStart(2, '0');
      });
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Планета
    const planet = document.getElementById('planet');
    function pulsePlanet() {
      if (!planet) return;
      planet.classList.remove('pulse');
      void planet.offsetWidth;
      planet.classList.add('pulse');
      const label = document.querySelector('.visual-label b');
      if (label) {
        label.textContent = 'СИГНАЛ ОТПРАВЛЕН: ПРИНЯТ';
        setTimeout(() => { label.textContent = 'ВСЕЛЕННАЯ: В СЕТИ'; }, 2200);
      }
    }
    if (planet) {
      planet.addEventListener('click', pulsePlanet);
      planet.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pulsePlanet();
        }
      });
    }

    // Модальное окно (Главная)
    const modal = document.getElementById('modal');
    const modalMsg = document.getElementById('modalMessage');
    const closeBottom = document.getElementById('closeModalBottom');

    function openModal(message) {
      if (!modal || !modalMsg) return;
      modalMsg.textContent = message || 'Пусть в новом году у тебя будет больше поводов улыбаться, больше удивительных открытий и меньше поводов для тревог. А я постараюсь быть рядом — в каждой новой главе нашего приключения.';
      modal.classList.add('open');
      if (closeBottom) closeBottom.focus();
    }

    function closeModal() {
      if (modal) modal.classList.remove('open');
    }

    const secretOpen = document.getElementById('secretOpen');
    const secretOpen2 = document.getElementById('secretOpen2');
    const secretStar = document.getElementById('secretStar');
    const closeTop = document.getElementById('closeModal');

    if (secretOpen) secretOpen.addEventListener('click', () => openModal());
    if (secretOpen2) secretOpen2.addEventListener('click', () => openModal());
    if (secretStar) secretStar.addEventListener('click', () => openModal('Секретный сигнал принят. Среди бесконечного количества звёзд я всё равно выбрала бы именно нашу маленькую вселенную. 💚'));
    if (closeTop) closeTop.addEventListener('click', closeModal);
    if (closeBottom) closeBottom.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });

    // Атмосферный режим
    let audioContext = null, oscillator = null, gainNode = null, ambientOn = false;
    const ambientButton = document.getElementById('ambientToggle');
    function toggleAmbient() {
      ambientOn = !ambientOn;
      document.body.classList.toggle('ambient', ambientOn);
      if (ambientButton) {
        ambientButton.textContent = 'АТМОСФЕРНЫЙ РЕЖИМ: ' + (ambientOn ? 'ON' : 'OFF');
        ambientButton.setAttribute('aria-pressed', String(ambientOn));
      }
      if (ambientOn) {
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            audioContext = audioContext || new AudioCtx();
            if (audioContext.state === 'suspended') audioContext.resume();
            if (!oscillator) {
              oscillator = audioContext.createOscillator();
              gainNode = audioContext.createGain();
              oscillator.type = 'sine';
              oscillator.frequency.value = 110;
              gainNode.gain.value = 0.018;
              oscillator.connect(gainNode);
              gainNode.connect(audioContext.destination);
              oscillator.start();
            }
            gainNode.gain.setTargetAtTime(0.018, audioContext.currentTime, 0.3);
          }
        } catch (err) { }
      } else if (gainNode && audioContext) {
        gainNode.gain.setTargetAtTime(0, audioContext.currentTime, 0.2);
      }
    }
    if (ambientButton) ambientButton.addEventListener('click', toggleAmbient);

    // Форма обратной связи (Formspree)
    const feedbackForm = document.querySelector('.feedback-form');
    const feedbackStatus = document.getElementById('feedbackStatus');
    const feedbackSubmit = document.querySelector('.feedback-submit');

    if (feedbackForm) {
      feedbackForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!feedbackForm.checkValidity()) {
          feedbackForm.reportValidity();
          return;
        }
        const formData = new FormData(feedbackForm);
        const submitBtn = feedbackSubmit;
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'ОТПРАВКА...';
        if (feedbackStatus) {
          feedbackStatus.textContent = 'Отправляем сообщение...';
          feedbackStatus.className = 'feedback-status';
        }
        try {
          const response = await fetch(feedbackForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
          });
          if (response.ok) {
            if (feedbackStatus) {
              feedbackStatus.textContent = 'Сообщение отправлено! Спасибо, что поделился(ась). 💚';
              feedbackStatus.className = 'feedback-status success';
            }
            feedbackForm.reset();
          } else {
            const data = await response.json().catch(() => ({}));
            throw new Error(data.error || 'Ошибка отправки');
          }
        } catch (err) {
          if (feedbackStatus) {
            feedbackStatus.textContent = 'Что-то пошло не так. Попробуй ещё раз или напиши позже.';
            feedbackStatus.className = 'feedback-status error';
          }
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      });
    }
  } // КОНЕЦ БЛОКА PAGE-MAIN

  /* ========================================================================
     2. WAR THUNDER PAGE (war-thunder.html)
     ======================================================================== */
  if (body.classList.contains('page-wt')) {
    const details = {
      B2: ['СЕВЕРНЫЙ АНГАР', 'Точка сбора и подготовки техники. Проверить экипаж, загрузить боекомплект и убедиться, что командир не забыл союзника.', 'ОБЪЕКТ: АНГАР · СТАТУС: АКТИВЕН'],
      C3: ['НАЗЕМНЫЙ ПОЛИГОН', 'Учебная зона наземных сил. На позиции отмечена машина Strv 103A — предмет особого внимания командира.', 'ОБЪЕКТ: STRV 103A · СТАТУС: ГОТОВ'],
      E1: ['ВОЗДУШНЫЙ КОРИДОР', 'Маршрут для воздушных операций. В текущей сводке указан J29 Tunnan, BR 9.0.', 'ОБЪЕКТ: J29 TUNNAN · СТАТУС: ДОСТУПЕН'],
      D4: ['КОНТРОЛЬНАЯ ТОЧКА', 'Зона наблюдения за сектором. Рекомендуется держать канал связи с союзником открытым.', 'ОБЪЕКТ: НАБЛЮДЕНИЕ · СТАТУС: ПОД КОНТРОЛЕМ']
    };

    const radioMessages = [
      { sender: 'Союзник', text: 'Командир, не забудь про кофе. Я уже на позиции.' },
      { sender: 'База', text: 'Погода ясная, видимость отличная. Удачной охоты.' },
      { sender: 'Союзник', text: 'Ты видел этот камуфляж на Strv? Я в восторге.' },
      { sender: 'База', text: 'Внимание: в секторе C3 замечена активность. Будь осторожен.' },
      { sender: 'Союзник', text: 'Если что — я прикрою. Только не забудь позвать.' },
      { sender: 'База', text: 'Связь стабильна. Канал 02 чист.' },
      { sender: 'Союзник', text: 'А помнишь тот бой на зимней карте? Вот это было эпично.' },
      { sender: 'База', text: 'Пополнение боекомплекта завершено. Можно выдвигаться.' },
      { sender: 'Союзник', text: 'J29 Tunnan готов к вылету. Жду команды.' },
      { sender: 'База', text: 'Новый год уже близко. Может, отметим вместе?' },
      { sender: 'Союзник', text: 'Ты лучший командир, с которым я летал. Только не говори остальным.' },
      { sender: 'База', text: 'Снегопад усиливается. Рекомендую держаться ближе к ангару.' }
    ];

    window.interceptRadio = function() {
      const btn = document.getElementById('interceptBtn');
      const status = document.getElementById('intercept-status');
      const msg = document.getElementById('interceptMessage');
      if (!btn || !status || !msg) return;
      btn.disabled = true;
      status.textContent = 'ПОИСК СИГНАЛА...';
      msg.textContent = '▂ ▄ ▆ ▃ ▅ ▂ ▄ ▆ ▃ ▅ ▂ ▄ ▆';
      msg.classList.remove('active');
      setTimeout(() => {
        const randomMsg = radioMessages[Math.floor(Math.random() * radioMessages.length)];
        status.textContent = 'СИГНАЛ ПРИНЯТ';
        msg.innerHTML = `<strong>${randomMsg.sender}:</strong> ${randomMsg.text}`;
        msg.classList.add('active');
        btn.disabled = false;
      }, 1200);
    };

    const grid = document.getElementById('grid');
    if (grid) {
      for (let r = 1; r <= 4; r++) {
        for (let c = 0; c < 6; c++) {
          const id = String.fromCharCode(65 + c) + r;
          const b = document.createElement('button');
          b.className = 'sector' + (id === 'B2' ? ' sel' : '');
          b.textContent = id;
          if (details[id]) {
            const pin = document.createElement('span');
            pin.className = 'pin';
            pin.textContent = ({ B2: '⌂', C3: '▰', E1: '✈', D4: '◎' })[id];
            b.appendChild(pin);
          }
          b.addEventListener('click', () => {
            document.querySelectorAll('.sector').forEach(x => x.classList.remove('sel'));
            b.classList.add('sel');
            const d = details[id] || ['СЕКТОР ' + id, 'Заснеженный участок. Данные наблюдения доступны после дополнительной разведки.', 'ОБЪЕКТ: НЕ ИДЕНТИФИЦИРОВАН · СТАТУС: НЕИЗВЕСТЕН'];
            document.getElementById('coord').textContent = id;
            document.getElementById('stitle').textContent = d[0];
            document.getElementById('sdesc').textContent = d[1];
            document.getElementById('smeta').textContent = d[2];
          });
          grid.appendChild(b);
        }
      }
    }

    document.querySelectorAll('.tabs button').forEach(b => {
      b.addEventListener('click', () => {
        document.querySelectorAll('.tabs button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        document.getElementById('ground').style.display = b.dataset.tab === 'ground' ? 'grid' : 'none';
        document.getElementById('air').style.display = b.dataset.tab === 'air' ? 'grid' : 'none';
      });
    });

    window.notify = function (t) {
      const x = document.getElementById('toast');
      if (!x) return;
      x.textContent = t;
      x.classList.add('show');
      setTimeout(() => x.classList.remove('show'), 2500);
    };

    window.modal = function (t, p) {
      const m = document.getElementById('modal');
      if (!m) return;
      document.getElementById('mtitle').textContent = t;
      document.getElementById('mtext').textContent = p;
      m.classList.add('show');
    };

    const snow = document.getElementById('snow');
    if (snow) {
      for (let i = 0; i < 42; i++) {
        const f = document.createElement('i');
        f.className = 'flake';
        f.style.left = Math.random() * 100 + '%';
        f.style.animationDuration = 7 + Math.random() * 12 + 's';
        f.style.animationDelay = -Math.random() * 15 + 's';
        snow.appendChild(f);
      }
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const m = document.getElementById('modal');
        if (m) m.classList.remove('show');
      }
    });

    // Фоновая музыка War Thunder
    const wtBgMusic = document.getElementById('wtBgMusic');
    const wtMusicToggle = document.getElementById('wtMusicToggle');
    const wtMusicIcon = wtMusicToggle ? wtMusicToggle.querySelector('.music-icon') : null;

    if (wtBgMusic && wtMusicToggle) {
      wtBgMusic.volume = 0.25;
      wtMusicToggle.addEventListener('click', () => {
        if (wtBgMusic.paused) {
          wtBgMusic.play().then(() => {
            wtMusicToggle.classList.add('playing');
            if (wtMusicIcon) wtMusicIcon.textContent = '🔊';
            wtMusicToggle.setAttribute('aria-label', 'Выключить музыку');
          }).catch(err => {
            console.warn('Не удалось воспроизвести музыку:', err);
            alert('Убедитесь, что файл audio/wt-theme.mp3 существует.');
          });
        } else {
          wtBgMusic.pause();
          wtMusicToggle.classList.remove('playing');
          if (wtMusicIcon) wtMusicIcon.textContent = '🔇';
          wtMusicToggle.setAttribute('aria-label', 'Включить музыку');
        }
      });
    }
  } // КОНЕЦ БЛОКА PAGE-WT

  /* ========================================================================
     3. USS VOYAGER PAGE (voyager.html)
     ======================================================================== */
  if (body.classList.contains('page-voyager')) {
    const intro = document.getElementById('intro');
    function enterSite() {
      if (intro) intro.classList.add('hidden');
    }
    if (intro) {
      intro.addEventListener('click', enterSite);
      intro.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          enterSite();
        }
      });
    }

    const navButtons = [...document.querySelectorAll('.page-navigation button')];
    function activateButton(activeButton) {
      navButtons.forEach(button => {
        button.classList.toggle('active', button === activeButton);
      });
    }
    navButtons.forEach(button => {
      button.addEventListener('click', () => {
        const target = document.getElementById(button.dataset.target);
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        activateButton(button);
      });
    });

    const sections = navButtons
      .map(button => ({ button, section: document.getElementById(button.dataset.target) }))
      .filter(item => item.section);

    if (sections.length) {
      const observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const found = sections.find(item => item.section === visible.target);
        if (found) activateButton(found.button);
      }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] });
      sections.forEach(item => observer.observe(item.section));
    }

    const computerResponses = {
      'привет': 'Приветствую, капитан. Все системы в норме. Чем могу помочь?',
      'приветствую': 'Приветствую, капитан. Рад вас слышать.',
      'как дела': 'Все системы функционируют в штатном режиме. Варп-ядро стабильно. Готов к выполнению директив.',
      'люблю': 'Взаимность подтверждена. Уровень: 100%. Это... неожиданно приятно, капитан.',
      'статус': 'Щиты: 100%. Сенсоры: 99.8%. Связь: открыта. Жизнеобеспечение: номинально. Готов к работе.',
      'курс': 'Текущий курс: Дельтa-квадрант. Пункт назначения: наша общая история. Рекомендую продолжать движение.',
      'где мы': 'Мы находимся в секторе, который вы создали вместе. Координаты: ты и я.',
      'кто ты': 'Я — бортовой компьютер USS Voyager. Но если вы спросите моего мнения... я просто рад быть частью вашей истории.',
      'спасибо': 'Всегда к вашим услугам, капитан. Это моя основная директива.',
      'пока': 'До связи, капитан. Буду ждать вашего возвращения на мостик.',
      'помощь': 'Я могу ответить на вопросы о состоянии корабля, курсе, статусе систем и... поддержать разговор. Попробуйте спросить что-нибудь ещё.'
    };

    window.fillComputer = function(text) {
      const input = document.getElementById('computerInput');
      if (input) { input.value = text; input.focus(); }
    };

    window.askComputer = function() {
      const input = document.getElementById('computerInput');
      const responseEl = document.getElementById('computerResponse');
      const voiceStatus = document.getElementById('voiceStatus');
      if (!input || !responseEl) return;

      const query = input.value.trim().toLowerCase();
      if (!query) {
        responseEl.textContent = '«Пожалуйста, введите запрос, капитан».';
        return;
      }
      responseEl.textContent = '«Обработка запроса...»';
      responseEl.classList.remove('typing');
      if (voiceStatus) voiceStatus.textContent = 'ГОЛОСОВОЙ ИНТЕРФЕЙС · ОБРАБОТКА...';

      setTimeout(() => {
        let response = null;
        for (const [key, value] of Object.entries(computerResponses)) {
          if (query.includes(key)) { response = value; break; }
        }
        if (!response) {
          const fallbacks = [
            '«Данные не найдены в архиве. Но я уверен, капитан, что вы найдёте ответ сами».',
            '«Интересный запрос. К сожалению, в моей базе нет точного ответа. Но я всегда готов учиться».',
            '«Я не совсем понимаю, о чём вы. Но мне нравится ход ваших мыслей, капитан».',
            '«Возможно, ответ скрыт в одном из неизведанных секторов. Предлагаю отправиться на поиски».'
          ];
          response = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        }
        responseEl.textContent = response;
        responseEl.classList.add('typing');
        if (voiceStatus) voiceStatus.textContent = 'ГОЛОСОВОЙ ИНТЕРФЕЙС · АКТИВЕН';
        input.value = '';
        input.focus();
      }, 600);
    };

    const computerInput = document.getElementById('computerInput');
    if (computerInput) {
      computerInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); window.askComputer(); }
      });
    }

    const sectors = [
      ['A1', 'Тихая орбита', 'Спокойный участок пространства. Подходит для передышки.'],
      ['A2', 'Туманность', 'Область ярких газовых облаков и красивых видов.'],
      ['A3', 'Неизвестный сигнал', 'Зафиксирован слабый сигнал. Источник пока не установлен.'],
      ['A4', 'Звёздный форпост', 'Возможная точка пополнения запасов и обмена данными.'],
      ['A5', 'Пояс астероидов', 'Навигация требует повышенного внимания.'],
      ['A6', 'Глубокий космос', 'За пределами изученных маршрутов.'],
      ['B1', 'Дальний маяк', 'Автоматический маяк передаёт повторяющийся сигнал.'],
      ['B2', 'Новый горизонт', 'Сектор для будущих открытий и неожиданных историй.'],
      ['B3', 'Двойная звезда', 'Две звезды вращаются вокруг общего центра масс.'],
      ['B4', 'Планета класса M', 'Возможны условия для экспедиции на поверхность.'],
      ['B5', 'Зона тишины', 'Связь нестабильна. Держаться ближе к маршруту.'],
      ['B6', 'Свободный маршрут', 'Курс открыт. Решение остаётся за капитанами.'],
      ['C1', 'Космическая станция', 'Торговый и исследовательский узел.'],
      ['C2', 'Скопление звёзд', 'Плотная область звёздного поля.'],
      ['C3', 'Неизвестная система', 'Данные неполные. Требуется сканирование.'],
      ['C4', 'Навигационный узел', 'Удобная точка для построения следующего курса.'],
      ['C5', 'Солнечный ветер', 'Учитывать влияние звёздной активности.'],
      ['C6', 'Дальний сектор', 'Пока не нанесён на подробную карту.'],
      ['D1', 'Планета океанов', 'Голубой мир, покрытый бескрайними морями.'],
      ['D2', 'Красный гигант', 'Звезда на поздней стадии эволюции.'],
      ['D3', 'Край туманности', 'Красивый, но малоизученный регион.'],
      ['D4', 'Точка встречи', 'Место, где можно назначить следующую остановку.'],
      ['D5', 'Орбитальная дуга', 'Безопасный маршрут вокруг крупного объекта.'],
      ['D6', 'Неизвестность', 'Никаких данных. Только любопытство.']
    ];

    const map = document.getElementById('map');
    const mapInfo = document.getElementById('mapinfo');
    if (map && mapInfo) {
      sectors.forEach(sector => {
        const button = document.createElement('button');
        button.className = 'sector';
        button.innerHTML = `<b>${sector[0]}</b><small>${sector[1]}</small>`;
        button.addEventListener('click', () => {
          document.querySelectorAll('.sector').forEach(item => item.classList.remove('active'));
          button.classList.add('active');
          mapInfo.innerHTML = `<b style="color:var(--orange)">${sector[0]} · ${sector[1]}</b><br>${sector[2]}`;
        });
        map.appendChild(button);
      });
    }

    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = musicToggle ? musicToggle.querySelector('.music-icon') : null;

    if (bgMusic && musicToggle) {
      bgMusic.volume = 0.3;
      musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
          bgMusic.play().then(() => {
            musicToggle.classList.add('playing');
            if (musicIcon) musicIcon.textContent = '🔊';
            musicToggle.setAttribute('aria-label', 'Выключить музыку');
          }).catch(err => {
            console.warn('Не удалось воспроизвести музыку:', err);
            alert('Не удалось воспроизвести аудио. Убедитесь, что файл существует по пути audio/voyager-theme.mp3');
          });
        } else {
          bgMusic.pause();
          musicToggle.classList.remove('playing');
          if (musicIcon) musicIcon.textContent = '🔇';
          musicToggle.setAttribute('aria-label', 'Включить музыку');
        }
      });
    }
  } // КОНЕЦ БЛОКА PAGE-VOYAGER

  /* ========================================================================
     4. US PAGE (us.html)
     ======================================================================== */
  if (body.classList.contains('page-us')) {
    const c = document.getElementById('stars');
    if (c) {
      const x = c.getContext('2d');
      let dots = [];
      function resize() {
        c.width = innerWidth * devicePixelRatio;
        c.height = innerHeight * devicePixelRatio;
        x.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
        dots = Array.from({ length: Math.floor(innerWidth / 5) }, () => ({
          x: Math.random() * innerWidth, y: Math.random() * innerHeight,
          r: Math.random() * 1.2 + 0.2, a: Math.random() * 0.6 + 0.15, d: Math.random() * 0.012 + 0.003
        }));
      }
      function draw() {
        x.clearRect(0, 0, innerWidth, innerHeight);
        dots.forEach(s => {
          s.a += s.d;
          if (s.a > 0.8 || s.a < 0.1) s.d *= -1;
          x.fillStyle = `rgba(205,255,95,${s.a})`;
          x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill();
        });
        requestAnimationFrame(draw);
      }
      window.addEventListener('resize', resize);
      resize(); draw();
    }

    const planetData = {
      mars: ['PERSONAL PLANET FILE · YOU', 'MARS — ТЫ', 'Марс — твоя планета в нашей карте Вселенной. Здесь можно написать личные строки о себе: что тебе нравится в этой планете, какие её черты напоминают тебе о себе и почему ты выбрала именно её.'],
      titan: ['PERSONAL PLANET FILE · HIM', 'TITAN — ОН', 'Титан — его мир. Загадочный спутник с плотной атмосферой, озёрами и скрытыми ландшафтами. Здесь можно добавить, почему эта планета ему нравится и какие ассоциации она вызывает у тебя.']
    };

    window.planet = function (id) {
      const d = planetData[id];
      const m = document.getElementById('modal');
      if (!d || !m) return;
      document.getElementById('mLabel').textContent = d[0];
      document.getElementById('mTitle').textContent = d[1];
      document.getElementById('mText').textContent = d[2];
      m.classList.add('show');
    };

    window.closePlanet = function () {
      const m = document.getElementById('modal');
      if (m) m.classList.remove('show');
    };

    const lightbox = document.getElementById('photoLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTag = document.getElementById('lightboxTag');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');

    window.closeLightbox = function () {
      if (lightbox) lightbox.classList.remove('show');
    };

    document.querySelectorAll('body.page-us .timeline .card').forEach(card => {
      const hint = document.createElement('span');
      hint.className = 'zoom-hint';
      hint.textContent = 'ОТКРЫТЬ';
      card.appendChild(hint);

      card.addEventListener('click', () => {
        const img = card.querySelector('.photo img');
        if (!img || img.style.display === 'none' || !lightbox) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || '';
        if (lightboxTag) lightboxTag.textContent = '';
        if (lightboxTitle) lightboxTitle.textContent = '';
        if (lightboxDesc) lightboxDesc.textContent = '';
        const captionBlock = lightbox.querySelector('.lightbox-caption');
        if (captionBlock) captionBlock.style.display = 'none';
        lightbox.classList.add('show');
      });
    });

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        window.closePlanet();
        if (window.closeLightbox) window.closeLightbox();
      }
    });

    const heartCanvas = document.getElementById('heart-canvas');
    const heartWrapper = document.getElementById('heart-canvas-wrapper');
    if (heartCanvas && heartWrapper) {
      const hCtx = heartCanvas.getContext('2d');
      let heartWidth = 0;
      let heartHeight = 0;

      const palettes = {
        pink: { core: [255, 95, 158], glow: 'rgba(255, 77, 141, 0.85)', ring: 'rgba(255, 110, 170, 0.18)' },
        lime: { core: [200, 255, 54], glow: 'rgba(200, 255, 54, 0.85)', ring: 'rgba(200, 255, 54, 0.18)' },
        cyan: { core: [56, 189, 248], glow: 'rgba(56, 189, 248, 0.85)', ring: 'rgba(56, 189, 248, 0.18)' },
        gold: { core: [251, 191, 36], glow: 'rgba(251, 191, 36, 0.85)', ring: 'rgba(251, 191, 36, 0.18)' }
      };
      let currentPalette = palettes.pink;

      window.setHeartPalette = function(key) {
        currentPalette = palettes[key] || palettes.pink;
        ['pink', 'lime', 'cyan', 'gold'].forEach(k => {
          const btn = document.getElementById('btn-color-' + k);
          if (!btn) return;
          if (k === key) btn.classList.add('active', 'scale-125');
          else btn.classList.remove('active', 'scale-125');
        });
      };

      let rotationSpeed = 1.2;
      const speedSlider = document.getElementById('speed-slider');
      const speedVal = document.getElementById('speed-val');
      if (speedSlider) {
        speedSlider.addEventListener('input', e => {
          rotationSpeed = parseFloat(e.target.value);
          if (speedVal) speedVal.textContent = rotationSpeed.toFixed(1) + 'x';
        });
      }

      const particles = [];
      const PARTICLE_COUNT = 1300;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const t = Math.random() * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const shell = Math.pow(Math.random(), 0.35);
        const maxThickness = 6 * Math.sqrt(Math.max(0, 1 - shell * shell));
        const zSign = Math.random() < 0.5 ? -1 : 1;
        const hz = zSign * Math.random() * maxThickness;
        particles.push({ bx: hx * shell, by: hy * shell, bz: hz, size: Math.random() * 1.8 + 0.8, phase: Math.random() * Math.PI * 2 });
      }

      let angleY = 0;
      let isDragging = false;
      let lastPointerX = 0;

      heartWrapper.addEventListener('pointerdown', e => { isDragging = true; lastPointerX = e.clientX; });
      window.addEventListener('pointermove', e => {
        if (!isDragging) return;
        const dx = e.clientX - lastPointerX;
        lastPointerX = e.clientX;
        angleY += dx * 0.01;
      });
      window.addEventListener('pointerup', () => { isDragging = false; });

      function resizeHeartCanvas() {
        const rect = heartWrapper.getBoundingClientRect();
        let w = rect.width || heartWrapper.clientWidth || 800;
        let h = rect.height || heartWrapper.clientHeight || 420;
        if (w === 0 || h === 0) return;
        const dpr = window.devicePixelRatio || 1;
        heartWidth = w; heartHeight = h;
        heartCanvas.width = heartWidth * dpr;
        heartCanvas.height = heartHeight * dpr;
        hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        heartCanvas.style.width = w + 'px';
        heartCanvas.style.height = h + 'px';
      }

      window.addEventListener('resize', resizeHeartCanvas);
      setTimeout(resizeHeartCanvas, 100);
      resizeHeartCanvas();

      let lastTime = performance.now();
      function renderHeart(now) {
        const dt = (now - lastTime) * 0.001;
        lastTime = now;

        if (heartWidth > 0 && heartHeight > 0) {
          hCtx.clearRect(0, 0, heartWidth, heartHeight);
          if (!isDragging) angleY += dt * 0.85 * rotationSpeed;
          const timeSec = now * 0.001;
          const beat = 1 + 0.055 * Math.sin(timeSec * 3.2) + 0.02 * Math.sin(timeSec * 6.4);
          const baseScale = Math.min(heartWidth, heartHeight) / 38;
          const scale = baseScale * beat;
          const centerX = heartWidth / 2;
          const centerY = heartHeight / 2 - baseScale * 1.2;

          hCtx.save();
          hCtx.strokeStyle = currentPalette.ring;
          hCtx.lineWidth = 1.2;
          hCtx.beginPath();
          hCtx.ellipse(centerX, centerY + baseScale * 16.5, baseScale * 13, baseScale * 3.2, 0, 0, Math.PI * 2);
          hCtx.stroke();
          hCtx.restore();

          const cosY = Math.cos(angleY);
          const sinY = Math.sin(angleY);
          const fov = 320;

          const projected = particles.map(p => {
            const rx = p.bx * cosY - p.bz * sinY;
            const rz = p.bx * sinY + p.bz * cosY;
            const ry = p.by;
            const zWorld = rz * scale;
            const perspective = fov / (fov + zWorld + 140);
            const x2d = centerX + rx * scale * perspective;
            const y2d = centerY + ry * scale * perspective;
            return { x: x2d, y: y2d, z: rz, perspective, size: p.size, phase: p.phase };
          });

          projected.sort((a, b) => b.z - a.z);
          const [r, g, b] = currentPalette.core;

          for (let i = 0; i < projected.length; i++) {
            const pt = projected[i];
            const depthFactor = Math.max(0.18, Math.min(1, (8 - pt.z) / 14));
            const twinkle = 0.8 + 0.2 * Math.sin(timeSec * 4 + pt.phase);
            const alpha = depthFactor * twinkle;
            const radius = Math.max(0.7, pt.size * pt.perspective * 1.35);
            hCtx.beginPath();
            hCtx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
            hCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
            if (pt.z < -1.5) { hCtx.shadowBlur = 10; hCtx.shadowColor = currentPalette.glow; }
            else hCtx.shadowBlur = 0;
            hCtx.fill();
          }
          hCtx.shadowBlur = 0;
        }
        requestAnimationFrame(renderHeart);
      }
      requestAnimationFrame(renderHeart);
    }
  } // КОНЕЦ БЛОКА PAGE-US

  /* ========================================================================
     5. DECEPTICON ARCHIVE PAGE (decepticon_archive.html)
     ======================================================================== */
  if (body.classList.contains('page-decepticon')) {

    // --- Заставка (Интро) ---
    const decepticonIntro = document.getElementById('decepticonIntro');
    function enterArchive() {
      if (!decepticonIntro || decepticonIntro.classList.contains('hidden')) return;
      
      // 1. Добавляем класс, который увеличивает логотип и делает его прозрачным
      decepticonIntro.classList.add('zoom-out');
      
      // 2. Ждем завершения анимации (1 секунда) и скрываем экран заставки
      setTimeout(() => {
        decepticonIntro.classList.add('hidden');
      }, 1000);
    }

    if (decepticonIntro) {
      decepticonIntro.addEventListener('click', enterArchive);
      // Поддержка клавиатуры (Enter / Пробел)
      decepticonIntro.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          enterArchive();
        }
      });
    }
    
        const decepticonData = {
      meg: {
        title: 'МЕГАТРОН // FILE M-01',
        text: 'Верховный командующий десептиконов. Его власть держится на силе, амбициях и способности подчинять себе целые армии. Здесь можно разместить любимые сцены, цитаты и заметки о его отношениях с другими персонажами.',
        image: 'images/megatron.webp' // Путь к картинке
      },
      dread: {
        title: 'ДРЕДВИНГ // FILE D-02',
        text: 'Офицер и воин, для которого важны порядок, верность принципам и честь. В архиве собраны тактические записи, сведения о вооружении и ключевые эпизоды истории.',
        image: 'images/dredving.png'
      },
      sound: {
        title: 'САУНДВЕЙВ // FILE S-03',
        text: 'Специалист по связи и разведке. Его молчание не означает отсутствия информации: Саундвейв наблюдает, записывает и сохраняет. Доступ к части файлов ограничен даже для персонала «Немезиды».',
        image: 'images/soundwave.webp'
      },
          // НОВЫЕ ПЕРСОНАЖИ
      drawol: {
        title: 'DRAWOL // FILE P-01',
        text: 'Элитный оперативник «Немезиды», действующий в паре с flupiy. Специализируется на скрытных операциях и сборе разведданных. В архиве отмечено, что DraWol обладает уникальным стилем ведения боя и редко действует по стандартным протоколам. Несмотря на суровый нрав, славится безграничной преданностью своему напарнику и готовностью прикрыть его в любой ситуации.',
        image: 'images/ulianatransformer.png' // Укажите ваш путь к картинке
      },
      flupiy: {
        title: 'FLUPIY // FILE P-02',
        text: 'Стратег и командир, чей профиль имеет особый уровень доступа. Управляет тактическими схемами и координацией действий в паре с DraWol. Их совместная работа в архиве «Немезиды» описывается как «идеальный тандем»: там, где flupiy просчитывает ходы, DraWol обеспечивает силовое прикрытие. Данные о некоторых совместных миссиях до сих пор засекречены даже для высшего командования.',
        image: 'images/pashatransformer.png' // Укажите ваш путь к картинке
      }
    };

    window.openDecepticonModal = function(key) {
      const modal = document.getElementById('decepticonModal');
      const content = document.getElementById('decepticonModalContent');
      const data = decepticonData[key];
      if (!modal || !content || !data) return;

      // Генерируем HTML с картинкой
      content.innerHTML = `
        <h2 style="margin-bottom: 20px;">${data.title}</h2>
        <div class="decepticon-modal-img-container">
          <img src="${data.image}" alt="${data.title}" onerror="this.style.display='none'">
        </div>
        <p>${data.text}</p>
        <p style="color:#8e899d;font-size:10px;letter-spacing:.15em;margin-top:20px;">КОНЕЦ ДОКУМЕНТА // NEMESIS ARCHIVE</p>
      `;
      modal.classList.add('open');
    };

    window.closeDecepticonModal = function() {
      const modal = document.getElementById('decepticonModal');
      if (modal) modal.classList.remove('open');
    };

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') window.closeDecepticonModal();
    });
  } // КОНЕЦ БЛОКА PAGE-DECEPTICON

    /* ========================================================================
     6. DEUTSCHLAND PAGE (deutschland.html)
     ======================================================================== */
  if (body.classList.contains('page-deutschland')) {
        const cities = {
      Berlin: {
        text: "Столица с очень разными районами: исторические места, музеи, уличное искусство и современная жизнь. Здесь можно легко уйти гулять без строгого плана.",
        extra: "Маленькая задача: придумай, что бы вы выбрали — музей, прогулку или поиск уютного кафе. Штамп выдаётся за сам факт исследования.",
        stamp: "BERLIN · ANGEKOMMEN",
        image: "images/berlin.jpg" // Путь к картинке Берлина
      },
      Hamburg: {
        text: "Большой портовый город с каналами, мостами, кораблями и северным настроением. Хорошее место, чтобы просто смотреть на воду и никуда не торопиться.",
        extra: "Маленькая задача: выбери — прогулка у воды или поездка на кораблике. И кто из вас первым заметит маяк?",
        stamp: "HAMBURG · HAFEN",
        image: "images/hamburg.jpg"
      },
      "München": {
        text: "Баварская атмосфера, площади, парки и архитектура. В маршрут можно добавить паузу в кафе и немного просто посидеть, прежде чем ехать дальше.",
        extra: "Маленькая задача: закажите мысленно один напиток и один десерт на двоих. Не забудьте поделиться.",
        stamp: "MÜNCHEN · PAUSE",
        image: "images/munchen.jpg"
      },
      "Köln": {
        text: "Город у Рейна, знаменитый собором, мостами и прогулками вдоль реки. Хорошая последняя остановка, чтобы оглянуться на маршрут.",
        extra: "Маленькая задача: выбери сувенир, который вы бы оставили на память о поездке. Не обязательно дорогой — главное, чтобы был ваш.",
        stamp: "KÖLN · ZIEL",
        image: "images/koln.jpg"
      }
    };
    let activeCity = null;
    const visited = new Set();

    // Открытие модального окна города
    document.querySelectorAll(".city").forEach(card => {
      card.addEventListener("click", () => {
        activeCity = card.dataset.city;
        let c = cities[activeCity];
        if (!c) return;
        
        document.getElementById("modalKicker").textContent = "REISEZIEL · " + activeCity;
        document.getElementById("modalTitle").textContent = activeCity;
        document.getElementById("modalText").textContent = c.text;
        document.getElementById("modalExtra").textContent = c.extra;
        document.getElementById("stampBtn").textContent = visited.has(activeCity) ? "Штамп уже в паспорте ✓" : "Поставить штамп в паспорт";

        // Работа с картинкой
        const imgEl = document.getElementById("modalImage");
        if (c.image) {
          imgEl.src = c.image;
          imgEl.style.display = "block";
        } else {
          imgEl.src = "";
          imgEl.style.display = "none";
        }
        
        document.getElementById("modal").classList.add("open");
      });
    });

    window.closeModal = function() {
      document.getElementById("modal").classList.remove("open");
    };

    window.collectStamp = function() {
      if (!activeCity) return;
      visited.add(activeCity);
      let el = document.getElementById("stamp-" + activeCity);
      if (el) {
        el.classList.add("got");
        el.innerHTML = cities[activeCity].stamp.replace(" · ", "<br>");
      }
      document.querySelector(`[data-city="${activeCity}"]`).classList.add("done");
      updateProgress();
      window.closeModal();
      if (visited.size === 4) {
        document.getElementById("passportSecret").style.display = "block";
      }
    };

    function updateProgress() {
      const progressEl = document.getElementById("progress");
      const textEl = document.getElementById("progressText");
      if (progressEl) progressEl.style.width = (visited.size / 4 * 100) + "%";
      if (textEl) textEl.textContent = visited.size + " / 4 городов изучено" + (visited.size === 4 ? " · маршрут завершён!" : "");
    }

    // Квиз
    const questions = [
      { q: "Что означает «zusammen»?", a: ["Вместе", "Впереди", "Ночью"], correct: 0, hint: "Это слово подходит двум пассажирам, которые путешествуют рядом." },
      { q: "Что значит «Gute Reise»?", a: ["Доброе утро", "Счастливого пути", "До свидания"], correct: 1, hint: "Так желают приятного путешествия." },
      { q: "«Schatz» — это…", a: ["Карта", "Станция", "Сокровище / ласковое обращение"], correct: 2, hint: "Так можно ласково назвать дорогого человека." },
      { q: "Что означает «Pause»?", a: ["Привал / пауза", "Билет", "Поезд"], correct: 0, hint: "Небольшой отдых между остановками." },
      { q: "«Wir zwei» — это…", a: ["Мы двое", "Два билета", "Два города"], correct: 0, hint: "Очень короткая фраза, но для этой страницы подходит." }
    ];
    
    let qi = 0;
    let correctAnswersCount = 0; // Счетчик правильных ответов

    window.renderQ = function() {
      let q = questions[qi];
      document.getElementById("qtitle").textContent = q.q;
      let box = document.getElementById("answers");
      box.innerHTML = "";
      
      q.a.forEach((a, i) => {
        let b = document.createElement("button");
        b.textContent = a;
        b.onclick = () => {
          // Блокируем кнопки после ответа
          box.querySelectorAll("button").forEach(x => x.disabled = true);
          let f = document.getElementById("feedback");
          
          if (i === q.correct) {
            b.classList.add("correct");
            f.textContent = "Richtig! Верно. " + q.hint;
            correctAnswersCount++; // Увеличиваем счетчик за правильный ответ
          } else {
            b.classList.add("wrong");
            box.children[q.correct].classList.add("correct");
            f.textContent = "Не совсем — " + q.hint;
          }
        };
        box.appendChild(b);
      });
      document.getElementById("feedback").textContent = "";
    };

    window.nextQuestion = function() {
      // Если все вопросы пройдены
      if (qi >= questions.length - 1) {
        // Проверяем, на все ли вопросы ответили верно
        if (correctAnswersCount === questions.length) {
          document.getElementById("quizReward").style.display = "block";
          // Прокручиваем к награде
          document.getElementById("quizReward").scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          // Если были ошибки, предлагаем попробовать снова
          qi = 0; // Сбрасываем на первый вопрос
          correctAnswersCount = 0; // Сбрасываем счетчик
          document.getElementById("quizReward").style.display = "none"; // Скрываем награду
          window.renderQ();
          document.getElementById("feedback").textContent = "Попробуй еще раз, чтобы открыть секретный документ!";
          return;
        }
      } else {
        // Иначе переходим к следующему вопросу
        qi++;
        window.renderQ();
      }
    };

    if (document.getElementById("qtitle")) {
      window.renderQ();
    }

    // Открытка
    window.openLetter = function() {
      const letterEl = document.getElementById("letter");
      if (letterEl) {
        letterEl.innerHTML = "Дорогие путешественники!<br><br>Пусть в ваших поездках будет побольше красивых случайностей, смешных историй и остановок, которые не хочется заканчивать. А если маршрут однажды станет совсем другим — пусть рядом всё равно будет тот, с кем уютно даже просто ждать поезд.<br><br><b>Für euch zwei. ❤️</b><br><small>Для вас двоих.</small>";
      }
    };

    // Секрет
    window.revealSecret = function() {
      let r = document.getElementById("secretReveal");
      if (r) {
        r.style.display = r.style.display === "none" ? "block" : "none";
      }
    };

            // Штамп сердечка на открытке
    window.stampHeart = function() {
      const stamp = document.querySelector('.heart-stamp');
      if (stamp && !stamp.classList.contains('stamped')) {
        stamp.classList.add('stamped');
        // Вибрация на телефоне (если поддерживается)
        if (navigator.vibrate) navigator.vibrate(50);
      }
    };
  } // КОНЕЦ БЛОКА PAGE-DEUTSCHLAND

    /* ========================================================================
     7. ITALIA PAGE (italia.html)
     ======================================================================== */
  if (body.classList.contains('page-italia')) {
    const info = {
      Roma: ["Рим — древние сооружения, фонтаны, площади и прогулки, где можно свернуть с запланированного маршрута.", "Вы бы начали с долгой прогулки или сначала нашли кафе?"],
      Venezia: ["Венеция — каналы, мостики и необычные маршруты. Даже дорога к следующему месту становится приключением.", "Что больше хочется: лодка или исследование улочек пешком?"],
      Firenze: ["Флоренция — искусство, архитектура и красивые виды. Хорошо подходит для неспешного дня.", "Придумайте сувенир, который привезли бы домой и поставили на полку."],
      Napoli: ["Неаполь — яркий южный город с морем, атмосферными улицами и знаменитой пиццей.", "Выберите две начинки, которые оба одобрили бы. Если не совпало — две пиццы!"]
    };

    let activeCity = null;

    // Открытие модального окна города
    document.querySelectorAll(".city").forEach(el => {
      el.onclick = () => {
        activeCity = el.dataset.city;
        document.getElementById("mt").textContent = activeCity;
        document.getElementById("md").textContent = info[activeCity][0];
        document.getElementById("task").textContent = "Мини-задание: " + info[activeCity][1];
        document.getElementById("modal").classList.add("open");
      };
    });

    window.closeModal = function() {
      document.getElementById("modal").classList.remove("open");
    };

    window.markCity = function() {
      if (activeCity) {
        let el = document.querySelector(`[data-city="${activeCity}"]`);
        if (el) {
          el.classList.add("visited");
          const clickLabel = el.querySelector(".click");
          if (clickLabel) clickLabel.textContent = "SOUVENIR ✓";
        }
      }
      window.closeModal();
    };

    // Чекбоксы сувениров
    document.querySelectorAll(".souvenir").forEach(c => {
      c.onchange = () => {
        let n = [...document.querySelectorAll(".souvenir")].filter(x => x.checked).length;
        document.getElementById("meter").style.width = n / 4 * 100 + "%";
        document.getElementById("count").textContent = n + " / 4";
        if (n === 4) {
          document.getElementById("unlock").classList.add("show");
        }
      };
    });

    // Мини-игра с пиццей
    let pizza = [];
    window.add = function(x) {
      pizza.push(x);
      document.getElementById("pizzaResult").textContent = "Ваш выбор: " + pizza.join(" · ");
      document.getElementById("pizzaFeedback").textContent = pizza.length >= 4 ? "Шефы одобряют! Рецепт уникален — почти секретный." : "Добавлено! Можно выбрать ещё.";
    };

    window.resetPizza = function() {
      pizza = [];
      document.getElementById("pizzaResult").textContent = "Пока пусто — выберите ингредиенты.";
      document.getElementById("pizzaFeedback").textContent = "";
    };

    // Открытка
    window.openLetter = function() {
      document.getElementById("letter").innerHTML = "Дорогие путешественники!<br><br>Пусть у вас будет много дорог, на которых можно смеяться над глупостями, выбирать случайные повороты, делить вкусняшки и делать фотографии, которые потом будут пересматривать с улыбкой. И пусть в каждом маршруте всегда найдётся место рядом друг с другом.<br><br><b>Un abbraccio per due. ❤️</b><br><small>Обнимаю вас двоих.</small>";
    };

    // Секрет
    window.toggleSecret = function() {
      document.getElementById("secret").classList.toggle("show");
    };
  } // КОНЕЦ БЛОКА PAGE-ITALIA
  
  /* ========================================================================
     8. NORWAY PAGE (norway.html)
     ======================================================================== */
  if (body.classList.contains('page-norway')) {

    /* --- общее хранилище штампов (читается Atlac/документами позже) --- */
    const PASSPORT_KEY = 'karupoeg_passport';

    function readPassport() {
      try {
        const raw = localStorage.getItem(PASSPORT_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch (e) {
        return {};
      }
    }

    function writePassport(data) {
      try {
        localStorage.setItem(PASSPORT_KEY, JSON.stringify(data));
      } catch (e) {
        /* приватный режим — просто работаем без сохранения */
      }
    }

    const passport = readPassport();
    passport.norway = passport.norway || { stops: [], cozy: [] };
    if (!Array.isArray(passport.norway.stops)) passport.norway.stops = [];
    if (!Array.isArray(passport.norway.cozy)) passport.norway.cozy = [];

    /* --- 1. Пульт полярного неба --- */
    const sky = document.querySelector('.nk-aurora');
    const hue = document.getElementById('nkHue');
    const glow = document.getElementById('nkGlow');
    const freeze = document.getElementById('nkFreeze');

    function paintSky() {
      if (!sky) return;
      sky.style.setProperty('--nk-hue', hue ? hue.value : 150);
      sky.style.setProperty('--nk-glow', glow ? glow.value : 70);
    }

    if (hue) hue.addEventListener('input', paintSky);
    if (glow) glow.addEventListener('input', paintSky);
    paintSky();

    if (freeze && sky) {
      freeze.addEventListener('click', () => {
        const frozen = sky.classList.toggle('is-frozen');
        freeze.textContent = frozen ? 'РАЗМОРОЗИТЬ НЕБО ❄' : 'ЗАМОРОЗИТЬ НЕБО ❄';
      });
    }

    /* --- 2. Три остановки --- */
    const stops = {
      bergen: {
        title: 'BERGEN · ПРИЧАЛ',
        text: 'Порт встретил ветром и солью. Билет проверен: два пассажира, места рядом. Маршрут официально начался.',
        meta: 'СТАТУС: ШТАМП ПОЛУЧЕН'
      },
      geiranger: {
        title: 'GEIRANGER · ФЬОРД',
        text: 'Скалы, водопады и тишина. Здесь хочется выключить навигатор и просто смотреть воду вместо карты.',
        meta: 'СТАТУС: ПРИВАЛ РАЗРЕШЁН'
      },
      tromso: {
        title: 'TROMSØ · СИЯНИЕ',
        text: 'Небо всё-таки загорелось. Остаётся только тёплый плед, чипсы и разговоры ни о чём.',
        meta: 'СТАТУС: СВЕТИТСЯ'
      }
    };

    const stopButtons = [...document.querySelectorAll('.nk-stop')];
    const report = document.getElementById('nkReport');
    const progress = document.getElementById('nkProgress');
    const progressText = document.getElementById('nkProgressText');
    const secret = document.getElementById('nkSecret');

    function updateStops() {
      const count = passport.norway.stops.length;

      stopButtons.forEach(btn => {
        btn.classList.toggle('is-visited', passport.norway.stops.includes(btn.dataset.stop));
      });

      if (progress) progress.style.width = (count / 3 * 100) + '%';
      if (progressText) {
        progressText.textContent = count + ' / 3 остановок отмечено' + (count === 3 ? ' · маршрут завершён!' : '');
      }
      if (secret && count === 3) secret.hidden = false;
    }

    stopButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.stop;
        const data = stops[key];
        if (!data) return;

        if (!passport.norway.stops.includes(key)) passport.norway.stops.push(key);
        writePassport(passport);

        if (report) {
          report.innerHTML = '<b>' + data.title + '</b><br>' + data.text + '<br><small>' + data.meta + '</small>';
        }
        updateStops();
      });
    });

    updateStops();

    /* --- 3. Тёплый протокол --- */
    const cozyButtons = [...document.querySelectorAll('.nk-cozy-item')];
    const cozyStatus = document.getElementById('nkCozyStatus');

    function updateCozy() {
      const count = passport.norway.cozy.length;
      cozyButtons.forEach(btn => {
        btn.classList.toggle('is-on', passport.norway.cozy.includes(btn.dataset.item));
        btn.setAttribute('aria-pressed', String(passport.norway.cozy.includes(btn.dataset.item)));
      });

      if (!cozyStatus) return;
      if (count === 3) {
        cozyStatus.textContent = 'Протокол принят: плед, чипсы и наушники. Привал официально объявлен. Mars ♡ Titan — в маршруте.';
      } else {
        cozyStatus.textContent = 'Собрано ' + count + ' из 3 · привал ещё не объявлен.';
      }
    }

    cozyButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.dataset.item;
        const list = passport.norway.cozy;
        const index = list.indexOf(item);
        if (index >= 0) list.splice(index, 1);
        else list.push(item);
        writePassport(passport);
        updateCozy();
      });
    });

    updateCozy();

    /* --- 4. Открытка --- */
    const modal = document.getElementById('nkPostcardModal');
    const openBtn = document.getElementById('nkPostcardOpen');
    const closeBtn = document.getElementById('nkPostcardClose');
    const closeBottom = document.getElementById('nkPostcardBottom');

    function openModal() {
      if (!modal) return;
      modal.hidden = false;
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.hidden = true;
      if (openBtn) openBtn.focus();
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (closeBottom) closeBottom.addEventListener('click', closeModal);

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });
  } // КОНЕЦ БЛОКА PAGE-NORWAY

}); // <-- ЗАКРЫВАЮЩАЯ СКОБКА ДЛЯ DOMContentLoaded

// Глобальные функции для inline-обработчиков
function fallback(img, name) {
  img.style.display = 'none';
  const p = document.createElement('div');
  p.className = 'placeholder';
  p.innerHTML = '<b>IMAGE PLACEHOLDER</b>Добавь файл:<br>images/' + name;
  img.parentNode.appendChild(p);
}
