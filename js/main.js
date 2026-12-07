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
            if (window.showChapterNext) window.showChapterNext();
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
      const wtVolume = document.getElementById('wtVolume');
      wtBgMusic.volume = wtVolume ? Number(wtVolume.value) / 100 : 0.25;
      if (wtVolume) {
        wtVolume.addEventListener('input', () => {
          wtBgMusic.volume = Number(wtVolume.value) / 100;
        });
      }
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
      const voyagerVolume = document.getElementById('voyagerVolume');
      bgMusic.volume = voyagerVolume ? Number(voyagerVolume.value) / 100 : 0.3;
      if (voyagerVolume) {
        voyagerVolume.addEventListener('input', () => {
          bgMusic.volume = Number(voyagerVolume.value) / 100;
        });
      }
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
      mars: {
        label: 'MARS — Я',
        title: 'MARS — Мой мир',
        subtitle: 'Красная планета · Сила и страсть',
        image: 'images/planet-mars.svg',
        text: 'Я — Марс. Планета с характером, которая не умеет быть тихой и незаметной. Моя поверхность покрыта кратерами от пережитых бурь, но сквозь эту суровость пробивается удивительная красота. Я умею добиваться своего, но при этом всегда остаюсь чуткой к тем, кто рядом. Во мне горит тот самый «красный свет» — страсть к жизни, желание исследовать новое и стремление сделать этот мир лучше. И знаешь что? Ты — моя путеводная звезда в любой неизвестности.'
      },
      titan: {
        label: 'TITAN — Ты',
        title: 'TITAN — Твой мир',
        subtitle: 'Спутник Сатурна · Загадка и надёжность',
        image: 'images/planet-titan.svg',
        text: 'Титан — это ты. Мир, скрытый под плотной дымкой. Снаружи ты кажешься спокойным и немного загадочным, но под этой атмосферой скрываются целые океаны, озёра и невероятные ландшафты. Ты не всегда раскрываешь все свои карты сразу, но тот, кто узнаёт тебя ближе, обнаруживает бездонную глубину, верность и невероятную доброту. Ты — моя тихая гавань и надёжный тыл. На Титане есть всё для жизни, даже если внешне это кажется невозможным. Так и ты: умеешь создавать уют и чувство безопасности в любой ситуации.'
      }
    };

    window.planet = function (id) {
      const d = planetData[id];
      const m = document.getElementById('modal');
      if (!d || !m) return;

      const label = document.getElementById('mLabel');
      const title = document.getElementById('mTitle');
      const subtitle = document.getElementById('mSubtitle');
      const text = document.getElementById('mText');
      const image = document.getElementById('planetModalImg');

      if (label) label.textContent = d.label;
      if (title) title.textContent = d.title;
      if (subtitle) subtitle.textContent = d.subtitle;
      if (text) text.textContent = d.text;
      if (image) {
        image.src = d.image;
        image.alt = d.title;
      }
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
      const isPersonal = key === 'drawol' || key === 'flupiy';
      content.innerHTML = `
        <h2 style="margin-bottom: 20px;">${data.title}</h2>
        <div class="decepticon-modal-img-container${isPersonal ? ' is-scanning' : ''}">
          <img src="${data.image}" alt="${data.title}" onerror="this.style.display='none'">
          ${isPersonal ? '<span class="cyber-scan-line"></span>' : ''}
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
          const deNext = document.querySelector('.next-teaser--de');
          if (deNext) deNext.classList.add('is-visible');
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
        cozyStatus.textContent = 'Протокол принят: плед, чипсы и наушники. Привал официально объявлен — две точки теперь одна история.';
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

/* ========================================================================
   9. COUNTRY LETTERS + CITY PHOTOS
   Язык письма, перевод, открытка города, штампы
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  /* --- письмо на языке страны + кнопка перевода --- */
  window.toggleTranslation = function () {
    const letter = document.getElementById('letter');
    if (!letter) return;

    const native = letter.querySelector('.letter-native');
    const translation = letter.querySelector('.letter-translation');
    const button = document.querySelector('[onclick*="toggleTranslation"]');

    if (!native || !translation) return;

    const translationVisible = !translation.hidden;

    if (translationVisible) {
      translation.hidden = true;
      native.hidden = false;
      if (button) button.textContent = 'ПОКАЗАТЬ ПЕРЕВОД';
    } else {
      native.hidden = true;
      translation.hidden = false;
      if (button) button.textContent = 'СКРЫТЬ ПЕРЕВОД';
    }
  };

  /* --- Италия: фото городов в модальном окне --- */
  if (body.classList.contains('page-italia')) {
    const italiaPhotos = {
      Roma: 'images/roma.webp',
      Venezia: 'images/venezia.png',
      Firenze: 'images/firenze.jpg',
      Napoli: 'images/napoli.jpg'
    };

    document.querySelectorAll('.city').forEach(card => {
      card.addEventListener('click', () => {
        const img = document.getElementById('mimg');
        const src = italiaPhotos[card.dataset.city];
        if (!img || !src) return;
        img.src = src;
        img.alt = card.dataset.city;
        img.style.display = 'block';
      });
    });
  }

  /* --- Норвегия: фото остановок --- */
  if (body.classList.contains('page-norway')) {
    const norwayPhotos = {
      bergen: 'images/bergen.webp',
      geiranger: 'images/geiranger.jpg',
      tromso: 'images/tromso.jpg'
    };

    document.querySelectorAll('.nk-stop').forEach(card => {
      card.addEventListener('click', () => {
        const img = document.getElementById('nkCityPhoto');
        const src = norwayPhotos[card.dataset.stop];
        if (!img || !src) return;
        img.src = src;
        img.alt = card.querySelector('.nk-stop-city')?.textContent || card.dataset.stop;
        img.style.display = 'block';
      });
    });
  }
});

/* ========================================================================
   10. PIZZA CANVAS — пицца рисуется из выбранных ингредиентов
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('page-italia')) return;

  const canvas = document.getElementById('pizzaCanvas');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  const chosen = [];
  const result = document.getElementById('pizzaResult');
  const feedback = document.getElementById('pizzaFeedback');

  const positions = [
    [0, -58], [52, -30], [52, 32], [0, 62], [-52, 32], [-52, -30],
    [28, -8], [-28, 8], [8, 30], [-8, -30], [62, 0], [-62, 0]
  ];

  function drawPizza() {
    const cx = 180;
    const cy = 180;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // корочка
    ctx.beginPath();
    ctx.arc(cx, cy, 150, 0, Math.PI * 2);
    ctx.fillStyle = '#e6b465';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#c99040';
    ctx.stroke();

    // соус
    ctx.beginPath();
    ctx.arc(cx, cy, 132, 0, Math.PI * 2);
    ctx.fillStyle = '#c74330';
    ctx.fill();

    // сыр
    ctx.beginPath();
    ctx.arc(cx, cy, 116, 0, Math.PI * 2);
    ctx.fillStyle = '#f4dc91';
    ctx.fill();

    // линии разреза
    ctx.strokeStyle = 'rgba(180, 130, 50, 0.35)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * 116, cy + Math.sin(angle) * 116);
      ctx.stroke();
    }

    // ингредиенты
    chosen.forEach((item, i) => {
      const emoji = item.split(' ')[0];
      const pos = positions[i % positions.length];
      const offset = i >= positions.length ? 12 : 0;
      ctx.font = '30px Arial, "Segoe UI Emoji", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(emoji, cx + pos[0] + offset, cy + pos[1] - offset);
    });

    // блик по краю
    ctx.beginPath();
    ctx.arc(cx, cy, 150, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  window.add = function (x) {
    chosen.push(x);
    if (result) result.textContent = 'Ваш выбор: ' + chosen.join(' · ');
    if (feedback) {
      feedback.textContent = chosen.length >= 4
        ? 'Шефы одобряют! Рецепт уникален — почти секретный.'
        : 'Добавлено! Можно выбрать ещё.';
    }
    drawPizza();
  };

  window.resetPizza = function () {
    chosen.length = 0;
    if (result) result.textContent = 'Пока пусто — выберите ингредиенты.';
    if (feedback) feedback.textContent = '';
    drawPizza();
  };

  drawPizza();
});

/* ========================================================================
   11. STAMP HEART · GELATO · POLAR COMPASS
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  /* --- одинаковый штамп-сердце на письмах всех трёх стран --- */
  window.stampHeart = function () {
    document.querySelectorAll('.heart-stamp').forEach(stamp => {
      if (!stamp.classList.contains('stamped')) stamp.classList.add('stamped');
    });
  };

  /* --- Италия: мороженое в конусе --- */
  if (body.classList.contains('page-italia')) {
    const canvas = document.getElementById('gelatoCanvas');
    if (canvas && canvas.getContext) {
      const ctx = canvas.getContext('2d');
      const scoops = [];
      const result = document.getElementById('gelatoResult');
      const colors = {
        '🍓': '#e86a86',
        '🍫': '#7a4a2b',
        '🍋': '#f0d764',
        '🥜': '#a8c46a',
        '🥥': '#f2ead8'
      };

      function drawGelato() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // вафельный конус
        ctx.beginPath();
        ctx.moveTo(150, 120);
        ctx.lineTo(100, 320);
        ctx.lineTo(200, 320);
        ctx.closePath();
        ctx.fillStyle = '#d7a35c';
        ctx.fill();

        ctx.strokeStyle = 'rgba(120, 75, 25, 0.35)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.moveTo(112 + i * 18, 132);
          ctx.lineTo(96 + i * 26, 316);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.moveTo(96, 118);
        ctx.lineTo(204, 118);
        ctx.strokeStyle = '#b9833f';
        ctx.lineWidth = 8;
        ctx.stroke();

        // шарики — раскладываем компактно, чтобы не вылезать за край холста
        const scoopPositions = [
          [150, 112], [119, 84], [181, 84], [150, 58],
          [110, 58], [190, 58], [133, 34], [167, 34],
          [102, 34], [198, 34], [150, 34], [120, 34]
        ];

        scoops.forEach((flavor, i) => {
          const emoji = flavor.split(' ')[0];
          const position = scoopPositions[i % scoopPositions.length];
          const x = position[0];
          const y = position[1];

          ctx.beginPath();
          ctx.arc(x, y, 28, 0, Math.PI * 2);
          ctx.fillStyle = colors[emoji] || '#f2e6c8';
          ctx.fill();
          ctx.strokeStyle = 'rgba(90, 60, 30, 0.35)';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.font = '22px Arial, "Segoe UI Emoji", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(emoji, x, y + 1);
        });
      }

      window.addGelato = function (flavor) {
        scoops.push(flavor);
        if (result) result.textContent = 'В конусе: ' + scoops.map(x => x.split(' ')[0]).join(' · ');
        drawGelato();
      };

      window.resetGelato = function () {
        scoops.length = 0;
        if (result) result.textContent = 'Конус пока пуст — выбери вкус.';
        drawGelato();
      };

      drawGelato();
    }
  }

  /* --- Норвегия: подсветка краёв страницы --- */
  if (body.classList.contains('page-norway')) {
    const edge = document.querySelector('.nk-edge-glow');
    const hueInput = document.getElementById('nkHue');
    const glowInput = document.getElementById('nkGlow');

    function updateEdge() {
      if (!edge) return;
      const hue = hueInput ? hueInput.value : 210;
      const glow = glowInput ? Number(glowInput.value) : 35;
      edge.style.setProperty('--edge-hue', hue);
      edge.style.setProperty('--edge-alpha', (glow / 100 * 0.28).toFixed(3));
    }

    if (hueInput) hueInput.addEventListener('input', updateEdge);
    if (glowInput) glowInput.addEventListener('input', updateEdge);
    updateEdge();
  }

  /* --- Норвегия: полярный компас --- */
  if (body.classList.contains('page-norway')) {
    const dial = document.getElementById('compassDial');
    const needle = document.getElementById('compassNeedle');
    const reading = document.getElementById('compassReading');
    const turn = document.getElementById('compassTurn');

    if (dial && needle && reading && turn) {
      const directions = [
        { deg: 0, label: 'EAST', text: 'Стрелка на EAST. Ветер с моря, фьорд всё ещё впереди.' },
        { deg: 90, label: 'SOUTH', text: 'Стрелка на SOUTH. Дорога возвращается к лесу и тишине.' },
        { deg: 180, label: 'WEST', text: 'Стрелка на WEST. Где-то там Берген и последний кофе в порту.' },
        { deg: 270, label: 'NORTH', text: 'Север! Смотри вверх — небо сегодня светится. Это и есть наш маршрут.' }
      ];
      let index = 0;

      turn.addEventListener('click', () => {
        index = (index + 1) % directions.length;
        const current = directions[index];
        needle.style.transform = 'rotate(' + current.deg + 'deg)';
        reading.textContent = current.text;
        reading.classList.toggle('points-north', current.label === 'NORTH');
      });
    }
  }
});

/* ========================================================================
   12. GATED TRANSITIONS — переход появляется после действия
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  window.showChapterNext = function () {
    const el = document.querySelector('.chapter-next.is-gated');
    if (!el || el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
  };

  /* War Thunder — после открытия запечатанного личного дела */
  if (body.classList.contains('page-wt')) {
    const dossierButton = [...document.querySelectorAll('button')]
      .find(btn => btn.textContent.includes('ЗАПЕЧАТАННОЕ ЛИЧНОЕ ДЕЛО'));
    if (dossierButton) {
      dossierButton.addEventListener('click', () => window.showChapterNext());
    }
  }

  /* Voyager — после сообщения со словом «люблю» в бортовой компьютер */
  if (body.classList.contains('page-voyager')) {
    const originalAsk = window.askComputer;
    window.askComputer = function () {
      const input = document.getElementById('computerInput');
      const query = input ? input.value.toLowerCase() : '';
      if (query.includes('люблю')) window.showChapterNext();
      return originalAsk ? originalAsk() : null;
    };
  }
});

/* ========================================================================
   13. ROUTE MAP INTRO — самолёт летит по карте между странами
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.querySelector('.plane-transition[data-from][data-to]');
  if (!overlay) return;

  const svg = overlay.querySelector('.route-map');
  if (!svg) return;

  const places = {
    russia: { x: 500, y: 70, label: 'РОССИЯ', code: 'RU' },
    germany: { x: 300, y: 130, label: 'ГЕРМАНИЯ', code: 'DE' },
    italy: { x: 330, y: 200, label: 'ИТАЛИЯ', code: 'IT' },
    norway: { x: 300, y: 50, label: 'НОРВЕГИЯ', code: 'NO' }
  };

  const routes = {
    'russia-germany': 'M 500 70 Q 400 96 300 130',
    'germany-italy': 'M 300 130 Q 330 165 330 200',
    'italy-norway': 'M 330 200 Q 250 120 300 50',
    'norway-russia': 'M 300 50 Q 420 38 500 70'
  };

  const from = overlay.dataset.from;
  const to = overlay.dataset.to;
  const path = routes[from + '-' + to] || routes['russia-germany'];

  const grid = [];
  for (let x = 60; x < 600; x += 60) {
    grid.push('<line class="route-grid" x1="' + x + '" y1="20" x2="' + x + '" y2="240"/>');
  }
  for (let y = 40; y < 260; y += 40) {
    grid.push('<line class="route-grid" x1="30" y1="' + y + '" x2="570" y2="' + y + '"/>');
  }

  const order = ['russia', 'germany', 'italy', 'norway'];
  const returning = to === 'russia';
  const toIndex = returning ? order.length - 1 : order.indexOf(to);
  const visited = order.slice(0, Math.max(0, toIndex) + 1);

  const pastLegs = [];
  const pastLimit = returning ? order.length - 1 : toIndex - 1;
  for (let i = 0; i < pastLimit; i++) {
    const key = order[i] + '-' + order[i + 1];
    if (key === from + '-' + to) continue;
    const leg = routes[key];
    if (leg) {
      pastLegs.push('<path class="route-line route-line--past" d="' + leg + '"/>');
    }
  }

  const nodes = visited.map(key => {
    const place = places[key];
    const active = key === from || key === to;
    const start = key === from;
    const labelY = key === 'norway' ? place.y - 16 : place.y + 26;
    return '<circle class="route-node' + (active ? ' route-node--active' : '') + '" cx="' + place.x + '" cy="' + place.y + '" r="' + (active ? 7 : 5) + '"/>' +
      '<text class="route-label' + (start ? ' route-label--start' : '') + '" x="' + place.x + '" y="' + labelY + '" text-anchor="middle">' + place.label + '</text>';
  }).join('');

  svg.innerHTML =
    '<path class="route-land" d="M110 80 C150 40 240 30 300 45 C350 30 430 45 520 70 C540 100 500 140 430 160 C400 200 340 230 300 220 C240 230 170 190 140 150 C110 130 95 100 110 80 Z"/>' +
    grid.join('') +
    pastLegs.join('') +
    '<path class="route-line" d="' + path + '"/>' +
    nodes +
    '<g class="route-plane"><text x="0" y="0" text-anchor="middle">✈</text>' +
    '<animateMotion dur="1.7s" begin="0.1s" fill="freeze" rotate="auto" path="' + path + '"/></g>';
});

/* ========================================================================
   14. ZODIAC MERGE — Близнецы + Рыбы = Лев
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('page-us')) return;

  const stage = document.getElementById('zodiacStage');
  const result = document.getElementById('zodiacResult');
  const mergeButton = document.getElementById('mergeSigns');
  const resetButton = document.getElementById('resetSigns');

  if (!stage || !result || !mergeButton) return;

  mergeButton.addEventListener('click', () => {
    stage.classList.add('is-merged');
    result.hidden = false;
    setTimeout(() => result.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
  });

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      stage.classList.remove('is-merged');
      result.hidden = true;
      stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
});

/* ========================================================================
   15. DOCUMENTS — паспорта, декларация, свидетельство
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('page-documents')) return;

  const STORAGE_KEY = 'karupoeg_documents';

  function readState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { }
  }

  const state = readState();
  state.checked = Array.isArray(state.checked) ? state.checked : [];
  state.verified = Array.isArray(state.verified) ? state.verified : [];
  state.intlVerified = Array.isArray(state.intlVerified) ? state.intlVerified : [];
  state.surnames = state.surnames && typeof state.surnames === 'object' ? state.surnames : {};
  state.approved = Boolean(state.approved);

  const people = {
    uliana: {
      name: 'Махнева Ульяна Викторовна',
      rows: [
        ['ДАТА РОЖДЕНИЯ', '20.06.2008'],
        ['ГРАЖДАНСТВО', 'Российская Федерация'],
        ['СЕРИЯ / НОМЕР', '45 12 № 000008'],
        ['КОД ПОДРАЗДЕЛЕНИЯ', '000-008'],
        ['СТАТУС', 'ПАССАЖИР 01']
      ]
    },
    pavel: {
      name: 'Чураков Павел Александрович',
      rows: [
        ['ДАТА РОЖДЕНИЯ', '29.02.2008'],
        ['ГРАЖДАНСТВО', 'Российская Федерация'],
        ['СЕРИЯ / НОМЕР', '45 12 № 000029'],
        ['КОД ПОДРАЗДЕЛЕНИЯ', '000-029'],
        ['СТАТУС', 'ПАССАЖИР 02']
      ]
    }
  };

  /* --- паспорта и модальное досье --- */
  const modal = document.getElementById('docModal');
  const modalName = document.getElementById('docModalName');
  const modalData = document.getElementById('docModalData');
  const modalClose = document.getElementById('docModalClose');
  const verifyButton = document.getElementById('verifyPassport');
  let activePerson = null;

  function updatePassportStatus() {
    Object.keys(people).forEach(key => {
      const card = document.querySelector('.passport-card[data-person="' + key + '"]');
      const status = document.getElementById('status-' + key);
      const verified = state.verified.includes(key);
      if (card) card.classList.toggle('is-verified', verified);
      if (status) status.textContent = verified ? 'ПРОВЕРЕН ✓' : 'НЕ ПРОВЕРЕН';
    });
  }

  function openDossier(key) {
    const person = people[key];
    if (!person || !modal || !modalName || !modalData) return;

    activePerson = key;
    modalName.textContent = person.name;
    modalData.innerHTML = person.rows.map(row =>
      '<dt>' + row[0] + '</dt><dd>' + row[1] + '</dd>'
    ).join('');

    const alreadyVerified = state.verified.includes(key);
    verifyButton.textContent = alreadyVerified ? 'ДОКУМЕНТ УЖЕ ПРОВЕРЕН ✓' : 'ПОСТАВИТЬ ОТМЕТКУ ПРОВЕРКИ ✓';
    verifyButton.disabled = alreadyVerified;
    modal.hidden = false;
    verifyButton.focus();
  }

  function closeDossier() {
    if (modal) modal.hidden = true;
    activePerson = null;
  }

  document.querySelectorAll('.passport-card').forEach(card => {
    card.addEventListener('click', () => openDossier(card.dataset.person));
  });

  if (modalClose) modalClose.addEventListener('click', closeDossier);
  if (modal) {
    modal.addEventListener('click', event => {
      if (event.target === modal) closeDossier();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal && !modal.hidden) closeDossier();
  });

  if (verifyButton) {
    verifyButton.addEventListener('click', () => {
      if (!activePerson) return;
      if (!state.verified.includes(activePerson)) state.verified.push(activePerson);
      saveState();
      updatePassportStatus();
      closeDossier();
    });
  }

  updatePassportStatus();

  /* --- декларация --- */
  const checks = [...document.querySelectorAll('.decl-check')];
  const declBar = document.getElementById('declBar');
  const declCount = document.getElementById('declCount');
  const declStatus = document.getElementById('declStatus');
  const certificate = document.getElementById('certificate');
  const approveButton = document.getElementById('approveCert');
  const certResult = document.getElementById('certResult');
  const certStamp = document.getElementById('certStamp');
  const certAgreement = document.getElementById('certAgreement');
  const certBody = document.getElementById('certBody');
  const fullCertificate = document.getElementById('fullCertificate');
  const intlSection = document.getElementById('international');
  const intlStatus = document.getElementById('intlStatus');
  const intlButtons = [...document.querySelectorAll('.intl-verify')];
  const intlNames = {
    uliana: document.getElementById('intl-name-uliana'),
    pavel: document.getElementById('intl-name-pavel')
  };

  function declarationComplete() {
    return checks.length > 0 && checks.every(item => item.checked);
  }

  function updateDeclaration() {
    state.checked = checks.filter(item => item.checked).map(item => item.dataset.item);
    saveState();

    const count = checks.filter(item => item.checked).length;
    if (declBar) declBar.style.width = (count / checks.length * 100) + '%';
    if (declCount) declCount.textContent = count + ' / ' + checks.length + ' позиций собрано';

    const complete = declarationComplete();
    if (declStatus) {
      declStatus.textContent = complete
        ? 'Декларация принята. Доступ к свидетельству открыт.'
        : 'Ожидание: заполни декларацию, чтобы открыть свидетельство.';
      declStatus.classList.toggle('is-ready', complete);
    }
    if (certificate) certificate.classList.toggle('is-locked', !complete && !state.approved);
    if (approveButton) approveButton.disabled = !complete || state.approved;
  }

  checks.forEach(item => {
    item.checked = state.checked.includes(item.dataset.item);
    item.addEventListener('change', updateDeclaration);
  });

  /* --- свидетельство --- */
  const radios = [...document.querySelectorAll('input[type="radio"][name^="surname-"]')];
  const surnameOptions = {
    uliana: ['Махнева', 'Чуракова', 'Махнева-Чуракова'],
    pavel: ['Чураков', 'Махнев', 'Махнев-Чураков']
  };

  // старые сохранённые варианты, которые не подходят по роду, заменяем на корректные
  Object.keys(surnameOptions).forEach(person => {
    if (!surnameOptions[person].includes(state.surnames[person])) {
      state.surnames[person] = surnameOptions[person][0];
    }
  });
  saveState();

  function selectedSurname(person) {
    const checked = document.querySelector('input[name="surname-' + person + '"]:checked');
    return checked ? checked.value : '';
  }

  function buildFullCertificate() {
    if (!fullCertificate) return;

    const u = state.surnames.uliana || 'Махнева';
    const p = state.surnames.pavel || 'Чураков';
    const uFull = u + ' Ульяна Викторовна';
    const pFull = p + ' Павел Александрович';

    fullCertificate.innerHTML =
      '<div class="fc-head">' +
        '<span>СВИДЕТЕЛЬСТВО О ЗАКЛЮЧЕНИИ БРАКА</span>' +
        '<small>СЕРИЯ I-АБ · № 2026 / 05</small>' +
      '</div>' +
      '<div class="fc-meta">' +
        '<div><small>ДАТА РЕГИСТРАЦИИ</small><b>31.12.2026</b></div>' +
        '<div><small>ОРГАН ЗАПИСИ АКТОВ ГРАЖДАНСКОГО СОСТОЯНИЯ</small><b>ЗАГС · 2026</b></div>' +
      '</div>' +
      '<div class="fc-section-title">1. СВЕДЕНИЯ О ЛИЦАХ, ВСТУПИВШИХ В БРАК</div>' +
      '<div class="fc-person-row">' +
        '<span>ЖЕНА · ДО РЕГИСТРАЦИИ</span><b>Махнева Ульяна Викторовна</b>' +
        '<span>ЖЕНА · ПОСЛЕ РЕГИСТРАЦИИ</span><b>' + uFull + '</b>' +
      '</div>' +
      '<div class="fc-person-row">' +
        '<span>МУЖ · ДО РЕГИСТРАЦИИ</span><b>Чураков Павел Александрович</b>' +
        '<span>МУЖ · ПОСЛЕ РЕГИСТРАЦИИ</span><b>' + pFull + '</b>' +
      '</div>' +
      '<div class="fc-section-title">2. ЗАКЛЮЧЕНИЕ БРАКА</div>' +
      '<p class="fc-text">Брак между <b>' + uFull + '</b> и <b>' + pFull + '</b> зарегистрирован 31 декабря 2026. Настоящее свидетельство выдано в подтверждение заключения брака и хранится в нашей маленькой вселенной.</p>' +
      '<p class="fc-text">Фамилии согласованы сторонами и внесены в запись акта гражданского состояния. После регистрации они не изменяются — как и обещание оставаться одной командой.</p>' +
      '<div class="fc-signatures">' +
        '<div class="fc-signature">ПОДПИСЬ ЖЕНЫ · ' + uFull + '</div>' +
        '<div class="fc-signature">ПОДПИСЬ МУЖА · ' + pFull + '</div>' +
      '</div>' +
      '<div class="fc-stamp">СОГЛАСОВАНО<br><small>ЗАГС · 2026</small></div>';

    fullCertificate.hidden = false;
  }

  function updateInternational(announce) {
    const uFull = (state.surnames.uliana || 'Махнева') + ' Ульяна Викторовна';
    const pFull = (state.surnames.pavel || 'Чураков') + ' Павел Александрович';

    if (intlNames.uliana) intlNames.uliana.textContent = uFull;
    if (intlNames.pavel) intlNames.pavel.textContent = pFull;

    intlButtons.forEach(button => {
      const person = button.dataset.person;
      const verified = state.intlVerified.includes(person);
      button.textContent = verified ? 'ПАСПОРТ ПРОВЕРЕН ✓' : 'ПРОВЕРИТЬ ПАСПОРТ ✓';
      button.disabled = !state.approved || verified;

      const card = button.closest('.intl-card');
      if (card) card.classList.toggle('is-verified', verified);
      const badge = document.querySelector('[data-badge="' + person + '"]');
      if (badge) badge.hidden = !verified;
    });

    const ready = state.approved && intlButtons.length > 0 &&
      intlButtons.every(button => state.intlVerified.includes(button.dataset.person));

    if (intlStatus) {
      if (!state.approved) {
        intlStatus.textContent = 'Ожидание: сначала согласуйте свидетельство.';
      } else if (ready) {
        intlStatus.textContent = 'Оба загранпаспорта проверены. Документы приняты — можно отправляться.';
      } else {
        intlStatus.textContent = 'Ожидание: проверьте оба загранпаспорта (' + state.intlVerified.length + ' / ' + intlButtons.length + ').';
      }
      intlStatus.classList.toggle('is-ready', ready);
    }

    if (ready) {
      if (announce && window.showChapterNext) {
        window.showChapterNext();
      } else {
        const gated = document.querySelector('.chapter-next.is-gated');
        if (gated) gated.classList.add('is-visible');
      }
    }
  }

  function unlockInternational() {
    if (!intlSection) return;
    intlSection.classList.remove('is-locked');
    updateInternational();
    setTimeout(() => intlSection.scrollIntoView({ behavior: 'smooth', block: 'center' }), 160);
  }

  function updateCertResult() {
    if (!certResult) return;
    if (state.approved) {
      certResult.textContent = 'Ульяна — ' + (state.surnames.uliana || '—') + ' · Павел — ' + (state.surnames.pavel || '—') + '. Фамилии зафиксированы в документе.';
    } else {
      certResult.textContent = 'Ульяна — ' + (selectedSurname('uliana') || '—') + ' · Павел — ' + (selectedSurname('pavel') || '—') + '. Нажми «Согласовать», чтобы зафиксировать выбор.';
    }
  }

  function lockCertificate() {
    radios.forEach(radio => { radio.disabled = true; });
    if (approveButton) {
      approveButton.disabled = true;
      approveButton.textContent = 'ДОКУМЕНТ СОГЛАСОВАН ✓';
    }
    if (certStamp) certStamp.hidden = false;
    if (certAgreement) certAgreement.hidden = false;
    if (certificate) certificate.classList.remove('is-locked');
    if (certBody) certBody.hidden = true;
    buildFullCertificate();
    if (intlSection) intlSection.classList.remove('is-locked');
    updateInternational();
    updateCertResult();
  }

  radios.forEach(radio => {
    const saved = state.surnames[radio.name.replace('surname-', '')];
    if (saved && radio.value === saved) radio.checked = true;
    radio.addEventListener('change', () => {
      if (!state.approved) updateCertResult();
    });
  });

  if (approveButton) {
    approveButton.addEventListener('click', () => {
      if (!declarationComplete() || state.approved) return;
      state.surnames = {
        uliana: selectedSurname('uliana'),
        pavel: selectedSurname('pavel')
      };
      state.approved = true;
      saveState();
      lockCertificate();
      unlockInternational();
    });
  }

  intlButtons.forEach(button => {
    button.addEventListener('click', () => {
      const person = button.dataset.person;
      if (!state.approved || state.intlVerified.includes(person)) return;
      state.intlVerified.push(person);
      saveState();
      updateInternational(true);
    });
  });

  if (state.approved) {
    lockCertificate();
  } else {
    updateCertResult();
  }

  updateInternational();
  updateDeclaration();
});

/* ========================================================================
   16. ORIGIN DOT — на странице документов только точка России
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.querySelector('.plane-transition--origin[data-origin]');
  if (!overlay) return;

  const svg = overlay.querySelector('.route-map');
  if (!svg) return;

  const grid = [];
  for (let x = 60; x < 600; x += 60) {
    grid.push('<line class="route-grid" x1="' + x + '" y1="20" x2="' + x + '" y2="240"/>');
  }
  for (let y = 40; y < 260; y += 40) {
    grid.push('<line class="route-grid" x1="30" y1="' + y + '" x2="570" y2="' + y + '"/>');
  }

  svg.innerHTML =
    '<path class="route-land" d="M110 80 C150 40 240 30 300 45 C350 30 430 45 520 70 C540 100 500 140 430 160 C400 200 340 230 300 220 C240 230 170 190 140 150 C110 130 95 100 110 80 Z"/>' +
    grid.join('') +
    '<circle class="route-node route-node--origin" cx="500" cy="70" r="9"/>' +
    '<text class="route-label route-label--start" x="500" y="42" text-anchor="middle">РОССИЯ</text>';
});

/* ========================================================================
   17. DECEPTICON COMMAND NETWORK — подсветка связей при наведении
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('page-decepticon')) return;

  const network = document.querySelector('.command-network');
  if (!network) return;

  document.querySelectorAll('#command .card[data-unit]').forEach(card => {
    const unit = card.dataset.unit;
    card.addEventListener('mouseenter', () => network.classList.add('is-' + unit));
    card.addEventListener('mouseleave', () => network.classList.remove('is-' + unit));
  });
});

/* ========================================================================
   18. ATLAS — штампы, блокнот, альбом будущего
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('page-atlas')) return;

  /* штампы переворачиваются */
  document.querySelectorAll('.stamp-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('is-flipped'));
  });

  /* перелистывание блокнотов */
  function setupNotebook(root) {
    if (!root) return;
    const sheets = [...root.querySelectorAll('.notebook-sheet')];
    const counter = root.querySelector('[data-counter]');
    const buttons = [...root.querySelectorAll('.notebook-nav')];
    if (!sheets.length || !counter) return;

    let current = 0;

    function render() {
      sheets.forEach((sheet, index) => sheet.classList.toggle('is-active', index === current));
      counter.textContent = (current + 1) + ' / ' + sheets.length;
    }

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.dataset.action;
        if (action === 'flip') {
          sheets[current].classList.toggle('is-flipped');
        } else if (action === 'prev') {
          sheets[current].classList.remove('is-flipped');
          current = (current - 1 + sheets.length) % sheets.length;
          render();
        } else if (action === 'next') {
          sheets[current].classList.remove('is-flipped');
          current = (current + 1) % sheets.length;
          render();
        }
      });
    });

    render();
  }

  setupNotebook(document.getElementById('travelNotebook'));

  /* перелистывание фотоальбомов — путешествий и семьи */
  document.querySelectorAll('.photo-album').forEach(album => {
    const spreads = [...album.querySelectorAll('.album-spread')];
    const albumCounter = album.querySelector('[data-album-counter]');
    if (!spreads.length) return;

    let spreadIndex = 0;

    function renderAlbum() {
      spreads.forEach((spread, index) => spread.classList.toggle('is-active', index === spreadIndex));
      if (albumCounter) albumCounter.textContent = (spreadIndex + 1) + ' / ' + spreads.length;
    }

    album.querySelectorAll('[data-album-action]').forEach(button => {
      button.addEventListener('click', () => {
        const action = button.dataset.albumAction;
        if (action === 'prev') spreadIndex = (spreadIndex - 1 + spreads.length) % spreads.length;
        if (action === 'next') spreadIndex = (spreadIndex + 1) % spreads.length;
        renderAlbum();
      });
    });

    renderAlbum();
  });

  const girlName = document.getElementById('girlName');
  const boyName = document.getElementById('boyName');
  const girlSurname = document.getElementById('girlSurname');
  const boySurname = document.getElementById('boySurname');
  const confirmButton = document.getElementById('confirmFamily');
  const result = document.getElementById('familyResult');
  const childrenAlbum = document.getElementById('childrenAlbum');
  const poemSection = document.getElementById('poem');
  const girlNameSpans = [...document.querySelectorAll('.js-girl-name')];
  const boyNameSpans = [...document.querySelectorAll('.js-boy-name')];

  if (!girlName || !boyName || !girlSurname || !boySurname || !confirmButton || !result) return;

  /* фамилии родителей подставляем из страницы документов, если они есть */
  try {
    const docState = JSON.parse(sessionStorage.getItem('karupoeg_documents') || '{}');
    const parentSurnames = docState.surnames || {};
    const girlOptions = ['Махнева', 'Чуракова', 'Махнева-Чуракова'];
    const boyOptions = ['Чураков', 'Махнев', 'Махнев-Чураков'];
    if (girlOptions.includes(parentSurnames.uliana)) girlSurname.value = parentSurnames.uliana;
    if (boyOptions.includes(parentSurnames.pavel)) boySurname.value = parentSurnames.pavel;
  } catch (e) { }

  const STORAGE_KEY = 'karupoeg_atlas';

  function readState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { }
  }

  let state = readState();

  function renderResult() {
    const girl = state.girlName || '—';
    const boy = state.boyName || '—';
    const fullGirl = girl + ' ' + (state.girlSurname || 'Махнева') + ' Павловна';
    const fullBoy = boy + ' ' + (state.boySurname || 'Чураков') + ' Павлович';

    result.innerHTML =
      '<b>Дочка:</b> ' + fullGirl + '<br>' +
      '<b>Сын:</b> ' + fullBoy + '<br>' +
      '<small>Имена и фамилии выбраны. Отчества — Павловна и Павлович, от Паши. Ниже — блокнот их будущих историй.</small>';
    result.hidden = false;

    girlNameSpans.forEach(span => { span.textContent = girl; });
    boyNameSpans.forEach(span => { span.textContent = boy; });
    if (childrenAlbum) childrenAlbum.hidden = false;
    if (poemSection) poemSection.classList.add('is-visible');
  }

  function applyState() {
    girlName.value = state.girlName || '';
    boyName.value = state.boyName || '';
    if (state.girlSurname) girlSurname.value = state.girlSurname;
    if (state.boySurname) boySurname.value = state.boySurname;

    if (state.confirmed) {
      renderResult();
      const gated = document.querySelector('.chapter-next.is-gated');
      if (gated) gated.classList.add('is-visible');
    }
  }

  confirmButton.addEventListener('click', () => {
    const girl = girlName.value.trim();
    const boy = boyName.value.trim();

    if (!girl || !boy) {
      alert('Введи имена обоих детей, чтобы подтвердить выбор.');
      return;
    }

    state = {
      girlName: girl,
      boyName: boy,
      girlSurname: girlSurname.value,
      boySurname: boySurname.value,
      confirmed: true
    };
    saveState();
    renderResult();
    if (window.showChapterNext) window.showChapterNext();
  });

  applyState();
});

/* ========================================================================
   19. NEXT HINTS — общие микродетали следующих глав
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  const hints = {
    'page-main': {
      icon: '❄', color: '#eaff00',
      text: 'ДЕТАЛЬ: на краю терминала проступил иней.'
    },
    'page-wt': {
      icon: '✧', color: '#ff9d3d',
      text: 'ДЕТАЛЬ: на краю сводки мигает оранжевая линия.'
    },
    'page-voyager': {
      icon: '◈', color: '#b9a7ff',
      text: 'ДЕТАЛЬ: компьютер выдал шифр вместо ответа.'
    },
    'page-decepticon': {
      icon: '▤', color: '#ff4d6d',
      text: 'ДЕТАЛЬ: на билете появился сургуч.'
    },
    'page-documents': {
      icon: '✈', color: '#245a8c',
      text: 'ДЕТАЛЬ: на багажном ярлыке — GATE 06.'
    },
    'page-deutschland': {
      icon: '🍦', color: '#d00000',
      text: 'ДЕТАЛЬ: на полях остался след от ложки.'
    },
    'page-italia': {
      icon: '🧭', color: '#008c45',
      text: 'ДЕТАЛЬ: стрелка компаса дрогнула к северу.'
    },
    'page-norway': {
      icon: '▣', color: '#ba0c2f',
      text: 'ДЕТАЛЬ: один штамп ещё ищет свой лист.'
    },
    'page-atlas': {
      icon: '✦✦', color: '#e0a92e',
      text: 'ДЕТАЛЬ: две звёзды ближе, чем казалось.'
    },
    'page-us': {
      icon: '●', color: '#c8ff36',
      text: 'ДЕТАЛЬ: сердечко на кнопке всё ещё светится.'
    }
  };

  const key = Object.keys(hints).find(className => body.classList.contains(className));
  if (!key) return;

  const config = hints[key];
  const container = document.querySelector('.finale, .chapter-next, .next-teaser, .nk-next');

  if (container && !container.querySelector('.next-hint')) {
    const hint = document.createElement('div');
    hint.className = 'next-hint';
    hint.style.setProperty('--hint-color', config.color);

    const icon = document.createElement('span');
    icon.className = 'next-hint-icon';
    icon.textContent = config.icon;

    const text = document.createElement('span');
    text.className = 'next-hint-text';
    text.textContent = config.text;

    hint.appendChild(icon);
    hint.appendChild(text);
    container.appendChild(hint);

    if (window.getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
  }

  /* главная: температура, снег и радиопомехи */
  if (key === 'page-main') {
    const status = document.querySelector('.status-panel');
    if (status && !status.querySelector('.next-status')) {
      status.insertAdjacentHTML('beforeend',
        '<div class="status-cell next-status"><small>ТЕМПЕРАТУРА</small><strong>↓ СНЕГОПАД</strong></div>');
    }
    const planetHint = document.querySelector('.planet-hint');
    if (planetHint && !planetHint.querySelector('.micro-bars')) {
      planetHint.insertAdjacentHTML('beforeend', '<span class="micro-bars">▂▄▆▃</span>');
    }
  }

  /* War Thunder: звёздная дата в радиоканале */
  if (key === 'page-wt') {
    const radio = document.querySelector('.radio.panel');
    if (radio && !radio.querySelector('.micro-startdate')) {
      radio.insertAdjacentHTML('beforeend', '<div class="micro-startdate">СТАРДАТА: НЕ УСТАНОВЛЕНА</div>');
    }
  }

  /* Voyager: глитч в выводе компьютера */
  if (key === 'page-voyager') {
    const response = document.getElementById('computerResponse');
    if (response && !response.parentElement.querySelector('.micro-glitch')) {
      const glitch = document.createElement('div');
      glitch.className = 'micro-glitch';
      glitch.textContent = '[SIGNAL UNKNOWN]';
      response.insertAdjacentElement('afterend', glitch);
    }
  }

  /* Документы: гейт и багажный ярлык */
  if (key === 'page-documents') {
    const ticket = document.querySelector('.doc-ticket');
    if (ticket && !ticket.querySelector('.micro-gate')) {
      ticket.insertAdjacentHTML('beforeend', '<div class="micro-gate">GATE 06 · ПОСАДКА ОБЪЯВЛЕНА</div>');
      ticket.insertAdjacentHTML('beforeend', '<span class="mini-flags" aria-hidden="true"></span>');
    }
  }

  /* Финал: мерцание двух точек */
  if (key === 'page-us') {
    const finale = document.querySelector('.finale');
    if (finale && !finale.querySelector('.finale-dots')) {
      finale.insertAdjacentHTML('beforeend',
        '<div class="finale-dots"><span>MARS</span><span>TITAN</span></div>');
    }
  }
});

/* ========================================================================
   20. GATED COUNTRY TRANSITIONS + MUSIC PLAYERS
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  /* Италия — переход после открытия секретной остановки */
  if (body.classList.contains('page-italia')) {
    const originalToggleSecret = window.toggleSecret;
    window.toggleSecret = function () {
      if (originalToggleSecret) originalToggleSecret();
      const secret = document.getElementById('secret');
      const next = document.querySelector('.next-teaser--it');
      if (secret && secret.classList.contains('show') && next) {
        next.classList.add('is-visible');
      }
    };
  }

  /* Норвегия — переход после штампа на письме */
  if (body.classList.contains('page-norway')) {
    const originalStampHeart = window.stampHeart;
    window.stampHeart = function () {
      if (originalStampHeart) originalStampHeart();
      setTimeout(() => {
        const stamped = document.querySelector('.heart-stamp.stamped');
        const next = document.querySelector('.nk-next.is-gated');
        if (stamped && next) next.classList.add('is-visible');
      }, 60);
    };
  }

  /* Общий плеер с регулировкой громкости */
  document.querySelectorAll('.music-player').forEach(player => {
    const audio = player.querySelector('[data-music]');
    const toggle = player.querySelector('[data-music-toggle]');
    const slider = player.querySelector('[data-music-volume]');
    const icon = toggle ? toggle.querySelector('.music-icon') : null;

    if (!audio || !toggle) return;

    audio.volume = slider ? Number(slider.value) / 100 : 0.3;

    if (slider) {
      slider.addEventListener('input', () => {
        audio.volume = Number(slider.value) / 100;
      });
    }

    toggle.addEventListener('click', async () => {
      if (audio.paused) {
        try {
          await audio.play();
          toggle.classList.add('playing');
          if (icon) icon.textContent = '🔊';
          toggle.setAttribute('aria-label', 'Выключить музыку');
        } catch (error) {
          console.warn('Не удалось воспроизвести музыку:', error);
        }
      } else {
        audio.pause();
        toggle.classList.remove('playing');
        if (icon) icon.textContent = '🔇';
        toggle.setAttribute('aria-label', 'Включить музыку');
      }
    });
  });
});

/* ========================================================================
   21. OUR SONG — плеер с текстом, который появляется по мере песни
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('page-us')) return;

  const audio = document.getElementById('ourSong');
  const playButton = document.getElementById('songPlay');
  const playIcon = playButton ? playButton.querySelector('.song-icon') : null;
  const seek = document.getElementById('songSeek');
  const volume = document.getElementById('songVolume');
  const timeLabel = document.getElementById('songTime');
  const lyricsBox = document.getElementById('lyrics');
  const offsetDown = document.getElementById('songOffsetDown');
  const offsetUp = document.getElementById('songOffsetUp');
  const offsetValue = document.getElementById('songOffsetValue');
  const jumpButton = document.getElementById('songJump');

  if (!audio || !playButton || !lyricsBox) return;

  const rawLyrics = `(Интро)
Раз, два, три
Раз, два, три
Раз, два, три
И я тебя люблю

Раз, два, три
Раз, два, три
Раз, два, три
И я тебя не отпущу

Раз, два, три
Раз, два, три
Раз, два, три
И я тебя люблю

Раз, два, три
Раз, два, три
Раз, два, три
И я тебя не отпущу

Куплет
Сидим мы на балконе
И нет в душе покоя
Как же разобраться с этим?
Уйти домой без слова

Но ведь в душе всё одиноко
Ни капли света в темноте
Но чтобы её сделать
Придётся перед этим
Оставить боль на душе

(Предприпев)
И пусть в душе всё тяжело
Но всё равно
Как бы мы не были в говно
Мы будем вдвоём
Как прочное решето

Припев
Ну как же так
Почему же так
Получилось что
Я тебя люблю

Ну как же так
Почему же так
Решилось что
Мы с тобой вдвоём

Ну как же так
Почему же так
Получилось что
Я тебя люблю

Ну как же так
Почему же так
Решилось что
Я тебя не отпущу

Куплет 2
Спокойно мы сидим
И ни о чём не говорим
Ведь оно нам не нужно
Хочется лишь думать о лучшем

Оно точно всплывёт
И никуда не убудет
и мы лишь вдвоём
Вместе с тобой будем

Бридж небольшой
(Ну как же так)
(Почему же так)
(Ну как же так)
(Почему же так)
(Ну как же так)
(Почему же так)
(Ну как же так)
(Почему же так)

Бридж
И пусть в душе всё тяжело
Но всё равно
Как бы мы не были в говно
Мы будем вдвоём
Как прочное решето

Припев
Ну как же так
Почему же так
Получилось что
Я тебя люблю

Ну как же так
Почему же так
Решилось что
Мы с тобой вдвоём

Ну как же так
Почему же так
Получилось что
Я тебя люблю

Ну как же так
Почему же так
Решилось что
Я тебя не отпущу`;

  const lines = rawLyrics.split('\n').map(line => line.trim()).filter(Boolean);
  const sectionNames = ['(Интро)', 'Куплет', '(Предприпев)', 'Припев', 'Куплет 2', 'Бридж небольшой', 'Бридж'];
  const isSection = text => sectionNames.includes(text) || /^\((Ну как же так|Почему же так)\)$/.test(text);

  let cues = [];
  let activeIndex = -1;
  let seeking = false;

  // При заходе на страницу всегда стартуем с нулевого общего сдвига:
  // все необходимые сдвиги уже заданы по разделам в sectionOffsets.
  let lyricOffset = 0;
  try {
    sessionStorage.removeItem('karupoeg_song_offset');
  } catch (error) { }

  function duration() {
    return isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 190;
  }

  function formatTime(seconds) {
    const value = Math.max(0, Math.floor(seconds || 0));
    const minutes = Math.floor(value / 60);
    const rest = String(value % 60).padStart(2, '0');
    return minutes + ':' + rest;
  }

  function buildCues() {
    const total = duration();

    // Первые слова песни звучат на 14-й секунде — это подтвердил пользователь.
    const start = 14;
    const end = Math.max(start + 10, total - 3);
    const span = end - start;
    const baseTotal = 188;

    // Примерные границы разделов: интро, куплет, предприпев, припев,
    // второй куплет, короткий бридж, бридж и финальный припев.
    const groups = [
      { from: 0, to: 26, count: 17 },
      { from: 26, to: 54, count: 10 },
      { from: 54, to: 68, count: 6 },
      { from: 68, to: 96, count: 17 },
      { from: 96, to: 118, count: 9 },
      { from: 118, to: 132, count: 9 },
      { from: 132, to: 146, count: 6 },
      { from: 146, to: 188, count: 17 }
    ];

    const planned = groups.reduce((sum, group) => sum + group.count, 0);
    cues = [];
    let lineIndex = 0;

    if (planned === lines.length) {
      groups.forEach((group, groupIndex) => {
        const groupStart = start + (group.from / baseTotal) * span;
        const groupEnd = start + (group.to / baseTotal) * span;
        const groupLines = lines.slice(lineIndex, lineIndex + group.count);

        // «Раз, два, три» в интро держится 2 секунды.
        // «И я тебя люблю» и «И я тебя не отпущу» — самые важные строки,
        // поэтому везде получают 3 секунды. Строки куплетов чуть медленнее обычных.
        const weightOf = text => {
          if (groupIndex === 0 && text === 'Раз, два, три') return 4;
          if (text === 'И я тебя люблю' || text === 'И я тебя не отпущу') return 5;
          if (groupIndex === 1 || groupIndex === 4) return 1.5;
          return 1;
        };

        const totalWeight = groupLines.reduce((sum, text) => sum + weightOf(text), 0);
        const step = (groupEnd - groupStart) / totalWeight;
        let cursor = groupStart;

        // Начальные сдвиги по разделам: куплет, предприпев, припев,
        // второй куплет и бриджи звучат раньше метки.
        const sectionOffsets = [-0.5, -2, -2.5, -4, -6, -1.5, -1.5, -4];
        const sectionOffset = sectionOffsets[groupIndex] || 0;

        groupLines.forEach(text => {
          cues.push({ time: cursor, text, offset: sectionOffset });
          cursor += step * weightOf(text);
          lineIndex++;
        });
      });
    } else {
      const step = span / lines.length;
      lines.forEach((text, index) => cues.push({ time: start + index * step, text, offset: 0 }));
    }
  }

  function renderLyrics() {
    lyricsBox.innerHTML = '';
    cues.forEach((cue, index) => {
      const line = document.createElement('div');
      line.className = 'lyric-line' + (isSection(cue.text) ? ' is-section' : '');
      line.textContent = cue.text;
      line.dataset.index = String(index);
      lyricsBox.appendChild(line);
    });
    activeIndex = -1;
  }

  function highlightLyric() {
    const position = audio.currentTime + lyricOffset;
    let nextIndex = -1;
    for (let i = 0; i < cues.length; i++) {
      if (position >= cues[i].time + (cues[i].offset || 0)) nextIndex = i;
      else break;
    }
    if (nextIndex === activeIndex) return;
    activeIndex = nextIndex;

    const items = lyricsBox.querySelectorAll('.lyric-line');
    items.forEach((item, index) => item.classList.toggle('is-active', index === activeIndex));
  }

  function updateUI() {
    const total = duration();
    highlightLyric();
    if (timeLabel) timeLabel.textContent = formatTime(audio.currentTime) + ' / ' + formatTime(total);
    if (seek && !seeking) seek.value = String((audio.currentTime / total) * 100);
  }

  function applyOffset(value) {
    lyricOffset = Math.max(-10, Math.min(10, Math.round(value * 10) / 10));
    try {
      sessionStorage.setItem('karupoeg_song_offset', String(lyricOffset));
    } catch (error) { }
    if (offsetValue) offsetValue.textContent = 'сдвиг ' + (lyricOffset >= 0 ? '+' : '') + lyricOffset.toFixed(1) + 'с';
    activeIndex = -1;
    updateUI();
  }

  if (offsetDown) offsetDown.addEventListener('click', () => applyOffset(lyricOffset - 0.5));
  if (offsetUp) offsetUp.addEventListener('click', () => applyOffset(lyricOffset + 0.5));

  if (jumpButton) {
    jumpButton.addEventListener('click', () => {
      const active = lyricsBox.querySelector('.lyric-line.is-active');
      if (!active) return;
      const target = active.offsetTop - lyricsBox.clientHeight / 2 + active.offsetHeight / 2;
      lyricsBox.scrollTop = Math.max(0, target);
    });
  }

  if (offsetValue) {
    offsetValue.textContent = 'сдвиг ' + (lyricOffset >= 0 ? '+' : '') + lyricOffset.toFixed(1) + 'с';
  }

  audio.volume = volume ? Number(volume.value) / 100 : 0.6;

  if (volume) {
    volume.addEventListener('input', () => {
      audio.volume = Number(volume.value) / 100;
    });
  }

  if (seek) {
    seek.addEventListener('input', () => {
      seeking = true;
      audio.currentTime = (Number(seek.value) / 100) * duration();
    });
    seek.addEventListener('change', () => { seeking = false; });
  }

  playButton.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.warn('Не удалось воспроизвести песню:', error);
      }
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', () => {
    playButton.classList.add('is-playing');
    if (playIcon) playIcon.textContent = '❚❚';
    playButton.setAttribute('aria-label', 'Выключить песню');
  });
  audio.addEventListener('pause', () => {
    playButton.classList.remove('is-playing');
    if (playIcon) playIcon.textContent = '♥';
    playButton.setAttribute('aria-label', 'Включить песню');
  });
  audio.addEventListener('ended', () => {
    playButton.classList.remove('is-playing');
    if (playIcon) playIcon.textContent = '♥';
  });
  audio.addEventListener('loadedmetadata', () => {
    buildCues();
    renderLyrics();
    updateUI();
  });
  audio.addEventListener('timeupdate', updateUI);

  buildCues();
  renderLyrics();
  updateUI();
});
