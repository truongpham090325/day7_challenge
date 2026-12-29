(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  let currentIndex = 0;

  const counterEl = document.getElementById('slideCounter');
  const dotsWrap = document.getElementById('progressDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const overviewBtn = document.getElementById('overviewBtn');
  const overviewModal = document.getElementById('overviewModal');
  const overviewGrid = document.getElementById('overviewGrid');
  const closeOverviewBtn = document.getElementById('closeOverviewBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const printBtn = document.getElementById('printBtn');

  slides.forEach((slide, idx) => {
    const dot = document.createElement('button');
    dot.className = 'p-dot';
    dot.setAttribute('aria-label', `Trang ${idx + 1}`);
    dot.addEventListener('click', () => goToSlide(idx));
    dotsWrap.appendChild(dot);

    const title = slide.dataset.title || `Trang ${idx + 1}`;
    const item = document.createElement('button');
    item.className = 'overview-item';
    item.innerHTML = `<div style="font-size:11px;font-weight:800;color:#00E5B0;margin-bottom:6px;">TRANG ${String(idx + 1).padStart(2, '0')}</div>
                      <div style="font-size:13.5px;font-weight:700;line-height:1.35;">${title}</div>`;
    item.addEventListener('click', () => {
      goToSlide(idx);
      overviewModal.classList.remove('open');
    });
    overviewGrid.appendChild(item);
  });

  const dots = Array.from(dotsWrap.querySelectorAll('.p-dot'));
  const overviewItems = Array.from(overviewGrid.querySelectorAll('.overview-item'));

  function goToSlide(idx) {
    if (idx < 0) idx = 0;
    if (idx >= totalSlides) idx = totalSlides - 1;
    currentIndex = idx;

    slides.forEach((s, i) => s.classList.toggle('active', i === currentIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    overviewItems.forEach((o, i) => o.classList.toggle('active', i === currentIndex));

    counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;
  }

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
  overviewBtn.addEventListener('click', () => overviewModal.classList.toggle('open'));
  closeOverviewBtn.addEventListener('click', () => overviewModal.classList.remove('open'));

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  printBtn.addEventListener('click', () => window.print());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goToSlide(currentIndex + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') goToSlide(currentIndex - 1);
    else if (e.key === 'g' || e.key === 'G') overviewModal.classList.toggle('open');
    else if (e.key === 'Escape') overviewModal.classList.remove('open');
    else if (e.key === 'f' || e.key === 'F') fullscreenBtn.click();
  });

  goToSlide(0);

  // --- Trang 7: Bản địa hóa 4 thị trường ---
  const localizationData = {
    vn: {
      market: 'Việt Nam — Đô thị năng động (Xe máy điện & Ô tô điện)',
      headline: '"Sáng đi xe máy điện gọn nhẹ, chiều đi ô tô điện êm ái — Xanh SM luôn sẵn sàng."',
      visual: 'Bối cảnh cổng đại học, phố văn phòng và bến xe buýt tại Hà Nội / TP.HCM; lồng ghép linh hoạt xe máy điện và ô tô điện Xanh SM.',
      tone: 'Tiếng Việt tự nhiên, gần gũi đời sống sinh viên, nhân viên văn phòng và gia đình.',
      channels: 'Biển bảng trường học & tòa nhà, video ngắn TikTok/Reels, thông báo trên ứng dụng.'
    },
    id: {
      market: 'Indonesia — Nhịp sống đô thị Jakarta',
      headline: '"Perjalanan Nyaman di Tengah Jakarta, Lebih Tenang dengan Kendaraan Listrik."',
      visual: 'Bối cảnh khu trung tâm Jakarta, nhân vật công sở và sinh viên địa phương, ánh sáng đô thị nhiệt đới.',
      tone: 'Tiếng Indonesia lịch sự, thân thiện, nhấn mạnh sự thoải mái trong giờ cao điểm.',
      channels: 'Màn hình tòa nhà văn phòng, video ngắn mạng xã hội, quảng cáo theo khu vực.'
    },
    ph: {
      market: 'Philippines — Song ngữ Anh & Filipino gần gũi',
      headline: '"Smooth Electric Rides, Ready Whenever Your Day Moves."',
      visual: 'Bối cảnh khu thương mại và đại học tại Manila; phong cách cởi mở, tích cực và năng động.',
      tone: 'Tiếng Anh hoặc tiếng địa phương linh hoạt theo nhóm sinh viên, dân văn phòng và du khách.',
      channels: 'Quảng cáo Facebook/TikTok, màn hình trung tâm thương mại, khu vực sân bay.'
    },
    in: {
      market: 'Ấn Độ — Gần gũi văn hóa & đề cao sự tin cậy',
      headline: '"Hành trình êm ái, an tâm cho mọi chuyến đi gia đình & công việc."',
      visual: 'Nhân vật, trang phục và bối cảnh thành phố bản địa quen thuộc; nhấn mạnh sự rộng rãi, sạch sẽ và đáng tin cậy.',
      tone: 'Ấm áp, tôn trọng văn hóa bản địa, chú trọng nhu cầu đi lại của gia đình và người đi làm.',
      channels: 'Video ngắn YouTube, mạng xã hội địa phương, các điểm trung chuyển lớn.'
    }
  };

  const locTabs = document.querySelectorAll('.loc-tab');
  const locMarket = document.getElementById('locMarket');
  const locHeadline = document.getElementById('locHeadline');
  const locVisual = document.getElementById('locVisual');
  const locTone = document.getElementById('locTone');
  const locChannels = document.getElementById('locChannels');

  locTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      locTabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const d = localizationData[btn.dataset.loc];
      if (!d) return;
      locMarket.textContent = d.market;
      locHeadline.textContent = d.headline;
      locVisual.textContent = d.visual;
      locTone.textContent = d.tone;
      locChannels.textContent = d.channels;
    });
  });

  // --- Trang 8: 6 Bộ Demo Thực Tế hỗ trợ 3 chế độ (Tiếng Việt / English / Song ngữ) ---
  const demos = {
    uni: {
      tag: 'DEMO 01 • CHIẾN DỊCH TRƯỜNG ĐẠI HỌC',
      badgeColor: '#FF6B2B',
      img: 'assets/demo1_university_bike.jpg',
      goal: 'Thu hút khách mới — Học sinh, sinh viên Việt Nam & sinh viên quốc tế quanh trường đại học',
      style: 'Trẻ trung, năng động, dùng màu cam làm điểm nhấn kết hợp màu xanh đặc trưng của GSM.',
      deliverables: 'Poster cổng trường (Việt/Anh/Song ngữ), banner khu vực, video ngắn 15 giây.',
      vi: {
        posterTop: 'XANH SM • KHU VỰC ĐẠI HỌC',
        posterTitle: 'Sáng đến giảng đường nhẹ tênh!',
        posterSub: 'Xe máy điện gọn nhẹ đi hằng ngày • Ô tô điện êm ái khi đi cùng nhóm bạn.',
        scenes: [
          { time: 'CẢNH 1 • 00–05s', text: '7:15 sáng sắp trễ tiết mà đường đông? Không cần vội vã giữa nắng nóng!' },
          { time: 'CẢNH 2 • 05–10s', text: 'Đặt ngay xe máy điện Xanh SM lướt nhẹ qua phố — hoặc đi ô tô điện cùng nhóm bạn.' },
          { time: 'CẢNH 3 • 10–15s', text: 'Di chuyển thuận tiện, bắt đầu ngày mới dễ dàng cùng Xanh SM.' }
        ]
      },
      en: {
        posterTop: 'XANH SM • CAMPUS EDITION',
        posterTitle: 'Breeze Into Class Every Morning!',
        posterSub: 'Zippy electric bikes for solo rides • Quiet electric cars for your study group.',
        scenes: [
          { time: 'SCENE 1 • 00–05s', text: 'Running late for your 7:15 AM lecture? Skip the rush and heat!' },
          { time: 'SCENE 2 • 05–10s', text: 'Book a quick Xanh SM electric bike — or share a cool electric car with friends.' },
          { time: 'SCENE 3 • 10–15s', text: 'Easy rides, brighter mornings. Start your day with Xanh SM.' }
        ]
      }
    },
    office: {
      tag: 'DEMO 02 • CHIẾN DỊCH KHU VĂN PHÒNG',
      badgeColor: '#00E5B0',
      img: 'assets/demo2_office.jpg',
      goal: 'Thu hút khách mới & tạo thói quen — Nhân viên văn phòng, chuyên gia trong nước & nước ngoài',
      style: 'Hiện đại, tối giản, chuyên nghiệp; làm nổi bật sự êm ái và chỉn chu.',
      deliverables: 'Poster màn hình thang máy (Việt/Anh/Song ngữ), banner số, video ngắn 15 giây.',
      vi: {
        posterTop: 'XANH SM • ĐI LÀM HẰNG NGÀY',
        posterTitle: 'Đi làm thoải mái. Tối ưu thời gian.',
        posterSub: 'Ô tô điện yên tĩnh khi đi họp, trời mưa • Xe máy điện linh hoạt giờ cao điểm.',
        scenes: [
          { time: 'CẢNH 1 • 00–05s', text: 'Giờ cao điểm ngoài kia ồn ào — nhưng hành trình đi làm của bạn luôn chủ động.' },
          { time: 'CẢNH 2 • 05–10s', text: 'Thảnh thơi xem lịch họp trên ô tô điện êm ái, hoặc chọn xe máy điện khi cần đi gấp.' },
          { time: 'CẢNH 3 • 10–15s', text: 'Đi làm thoải mái, tối ưu từng phút giây cùng Xanh SM.' }
        ]
      },
      en: {
        posterTop: 'XANH SM • DAILY COMMUTE',
        posterTitle: 'Commute Calmly. Own Your Time.',
        posterSub: 'Quiet electric cars for meetings • Nimble electric bikes for peak hours.',
        scenes: [
          { time: 'SCENE 1 • 00–05s', text: 'Rush hour outside may be loud — your daily commute stays calm and smooth.' },
          { time: 'SCENE 2 • 05–10s', text: 'Prep for meetings in a quiet electric car, or beat traffic on an electric bike.' },
          { time: 'SCENE 3 • 10–15s', text: 'Comfortable rides, smarter mornings with Xanh SM.' }
        ]
      }
    },
    busstop: {
      tag: 'DEMO 03 • CHIẾN DỊCH ĐIỂM XE BUÝT & TRUNG CHUYỂN',
      badgeColor: '#00C29A',
      img: 'assets/demo6_busstop.svg',
      goal: 'Thu hút khách mới — Người đi xe buýt, tàu điện & du khách khám phá thành phố',
      style: 'Trực quan, bố cục rõ ràng dễ hiểu trong 3 giây, nhấn mạnh sự thuận tiện nối tiếp chặng cuối.',
      deliverables: 'Poster nhà chờ xe buýt (Song ngữ Việt–Anh), biển bảng trung chuyển, video 15 giây.',
      vi: {
        posterTop: 'XANH SM • ĐIỂM XE BUÝT & TRUNG CHUYỂN',
        posterTitle: 'Hành trình tiếp theo đã có Xanh SM.',
        posterSub: 'Vừa xuống xe buýt, đặt ngay xe máy điện hoặc ô tô điện về tận nơi.',
        scenes: [
          { time: 'CẢNH 1 • 00–05s', text: 'Vừa xuống điểm xe buýt mà trời nắng hoặc còn đoạn đường xa về nhà?' },
          { time: 'CẢNH 2 • 05–10s', text: 'Mở ứng dụng đặt ngay xe máy điện hoặc ô tô điện Xanh SM đón sát điểm dừng.' },
          { time: 'CẢNH 3 • 10–15s', text: 'Hành trình tiếp theo đã có Xanh SM — Nối chuyến thật dễ dàng!' }
        ]
      },
      en: {
        posterTop: 'XANH SM • TRANSIT CONNECTION',
        posterTitle: 'Your Next Ride Is Right Here.',
        posterSub: 'Step off the bus, hop straight into a clean Xanh SM electric bike or car.',
        scenes: [
          { time: 'SCENE 1 • 00–05s', text: 'Just stepped off the bus with a final stretch left to go?' },
          { time: 'SCENE 2 • 05–10s', text: 'Tap to book a Xanh SM electric bike or car right at the curb.' },
          { time: 'SCENE 3 • 10–15s', text: 'Seamless last-mile rides — Xanh SM takes you the rest of the way.' }
        ]
      }
    },
    airport: {
      tag: 'DEMO 04 • CHIẾN DỊCH SÂN BAY (LINH HOẠT VIỆT – ANH)',
      badgeColor: '#E5B769',
      img: 'assets/demo3_airport.jpg',
      goal: 'Linh hoạt 2 đối tượng: Người Việt (Ga Quốc nội) & Khách quốc tế (Ga Quốc tế)',
      style: 'Dùng 1 hình gốc không chữ, Vita Dream xuất nhanh 3 bản: Song ngữ cho biển tĩnh, Tiếng Việt cho Ga nội địa & Tiếng Anh cho Ga quốc tế / máy cài tiếng Anh.',
      deliverables: 'Poster Song ngữ sảnh đến, màn hình luân phiên theo ga, Video tự động theo ngôn ngữ điện thoại.',
      vi: {
        posterTop: 'XANH SM • ĐÓN KHÁCH SÂN BAY',
        posterTitle: 'Bắt đầu hành trình tại thành phố thật dễ dàng.',
        posterSub: 'Ô tô điện êm ái, cốp rộng, đón ngay tại sảnh đến sân bay.',
        scenes: [
          { time: 'CẢNH 1 • 00–05s', text: 'Vừa hạ cánh? Bước thẳng từ sảnh đến vào khoang xe điện sạch sẽ, mát mẻ.' },
          { time: 'CẢNH 2 • 05–10s', text: 'Cốp xe rộng rãi, tài xế hỗ trợ hành lý chu đáo, di chuyển thẳng vào trung tâm.' },
          { time: 'CẢNH 3 • 10–15s', text: 'Bắt đầu hành trình tại thành phố một cách dễ dàng cùng Xanh SM.' }
        ]
      },
      en: {
        posterTop: 'XANH SM • AIRPORT WELCOME',
        posterTitle: 'Start Your City Journey With Ease.',
        posterSub: 'Quiet, clean electric rides right from the arrival terminal.',
        scenes: [
          { time: 'SCENE 1 • 00–05s', text: 'Just landed? Step straight from the terminal into calm electric comfort.' },
          { time: 'SCENE 2 • 05–10s', text: 'Spacious trunk, welcoming pickup, effortless city transfer.' },
          { time: 'SCENE 3 • 10–15s', text: 'Start your city journey with ease. Book Xanh SM today.' }
        ]
      }
    },
    concert: {
      tag: 'DEMO 05 • CHIẾN DỊCH SỰ KIỆN & CONCERT',
      badgeColor: '#C77DFF',
      img: 'assets/demo4_concert.jpg',
      goal: 'Thu hút khách theo sự kiện — Khán giả Việt Nam & quốc tế tham gia concert, đại nhạc hội',
      style: 'Trẻ trung, bắt nhịp xu hướng nhưng giữ chuẩn nhận diện GSM, tuyệt đối không vi phạm bản quyền sự kiện.',
      deliverables: 'Bộ poster trước & sau sự kiện (Việt/Anh/Song ngữ), video ngắn 15 giây ra mắt nhanh.',
      vi: {
        posterTop: 'XANH SM • ĐÊM NHẠC TRỌN VẸN',
        posterTitle: 'Cháy hết mình. Xanh SM đưa bạn về.',
        posterSub: 'Trước giờ diễn: Không lo gửi xe • Tan show: Có xe máy điện & ô tô điện đón về an toàn.',
        scenes: [
          { time: 'CẢNH 1 • 00–05s', text: 'Đi xem concert thật thoải mái — không lo kẹt xe, chẳng ngại tìm chỗ gửi xe.' },
          { time: 'CẢNH 2 • 05–10s', text: 'Đêm nhạc khép lại, xe điện Xanh SM luôn sẵn sàng đón bạn và nhóm bạn về nhà an toàn.' },
          { time: 'CẢNH 3 • 10–15s', text: "Enjoy the show. We'll take you home. — Xanh SM." }
        ]
      },
      en: {
        posterTop: 'XANH SM • LIVE NIGHT MOMENTS',
        posterTitle: "Enjoy the show. We'll take you home.",
        posterSub: 'Pre-event: Skip parking hassles • Post-event: Safe electric rides home.',
        scenes: [
          { time: 'SCENE 1 • 00–05s', text: 'Heading to the concert? Skip traffic stress and parking hunts.' },
          { time: 'SCENE 2 • 05–10s', text: 'When the encore ends, Xanh SM electric bikes & cars are ready at the pickup zone.' },
          { time: 'SCENE 3 • 10–15s', text: "Enjoy the show. We'll take you home. — Xanh SM." }
        ]
      }
    },
    comeback: {
      tag: 'DEMO 06 • NHẮC NHỚ KHÁCH HÀNG CŨ QUAY LẠI',
      badgeColor: '#F59E0B',
      img: 'assets/demo5_comeback.jpg',
      goal: 'Giữ chân & kéo khách cũ quay lại — Khách hàng lâu ngày chưa đặt chuyến (nội địa & quốc tế)',
      style: 'Ánh sáng hoàng hôn ấm áp, gần gũi, gợi nhớ cảm giác êm ái quen thuộc.',
      deliverables: 'Hình ảnh gửi qua ứng dụng theo ngôn ngữ người dùng cài đặt và video nhắc nhớ 15 giây.',
      vi: {
        posterTop: 'XANH SM • CHÀO MỪNG TRỞ LẠI',
        posterTitle: 'Đã lâu chưa gặp — Xe xanh luôn đợi bạn.',
        posterSub: 'Từ chuyến xe máy điện hằng ngày đến ô tô điện cuối tuần — luôn êm ái đón bạn.',
        scenes: [
          { time: 'CẢNH 1 • 00–05s', text: 'Đã lâu rồi chưa đồng hành — bạn còn nhớ cảm giác êm ái trên mỗi chặng đường?' },
          { time: 'CẢNH 2 • 05–10s', text: 'Dù là tan tầm hay cuối tuần cùng gia đình, Xanh SM luôn sẵn sàng đón bạn trở lại.' },
          { time: 'CẢNH 3 • 10–15s', text: 'Chào mừng bạn trở lại! Mở ứng dụng đặt chuyến xe tiếp theo ngay hôm nay.' }
        ]
      },
      en: {
        posterTop: 'XANH SM • WELCOME BACK',
        posterTitle: "It's Been a While — Your Green Ride Awaits.",
        posterSub: 'From quick daily electric bikes to weekend cars — smooth comfort is always ready.',
        scenes: [
          { time: 'SCENE 1 • 00–05s', text: 'Been a while since your last ride? Remember how quiet and smooth it felt?' },
          { time: 'SCENE 2 • 05–10s', text: 'Whether commuting or heading out for the weekend, Xanh SM is ready for you.' },
          { time: 'SCENE 3 • 10–15s', text: 'Welcome back! Open the app and book your next electric ride today.' }
        ]
      }
    }
  };

  let activeDemoKey = 'uni';
  let activeDemoLang = 'vi';
  let videoTimer = null;

  const demoTabs = document.querySelectorAll('.demo-tab');
  const demoLangBtns = document.querySelectorAll('[data-demo-lang]');
  const demoPosterImg = document.getElementById('demoPosterImg');
  const demoPosterTop = document.getElementById('demoPosterTop');
  const demoPosterTitle = document.getElementById('demoPosterTitle');
  const demoPosterSub = document.getElementById('demoPosterSub');
  const demoPosterAccent = document.getElementById('demoPosterAccent');

  const demoVideoWrap = document.getElementById('demoVideoWrap');
  const demoVideoImg = document.getElementById('demoVideoImg');
  const demoVideoBar = document.getElementById('demoVideoBar');
  const demoVideoScene = document.getElementById('demoVideoScene');
  const demoVideoText = document.getElementById('demoVideoText');
  const playDemoBtn = document.getElementById('playDemoBtn');

  const demoTag = document.getElementById('demoTag');
  const demoGoal = document.getElementById('demoGoal');
  const demoStyle = document.getElementById('demoStyle');
  const demoDeliverables = document.getElementById('demoDeliverables');
  const demoScenesList = document.getElementById('demoScenesList');

  function getLocalizedDemo(d, lang) {
    if (lang === 'en') return d.en;
    if (lang === 'bi') {
      return {
        posterTop: `${d.vi.posterTop} / ${d.en.posterTop.replace('XANH SM • ', '')}`,
        posterTitle: `${d.vi.posterTitle}`,
        posterSub: `${d.en.posterTitle} — ${d.vi.posterSub}`,
        scenes: d.vi.scenes.map((s, i) => ({
          time: s.time,
          text: `${s.text} (${d.en.scenes[i].text})`
        }))
      };
    }
    return d.vi;
  }

  function stopVideoSimulation() {
    if (videoTimer) {
      clearInterval(videoTimer);
      videoTimer = null;
    }
    demoVideoWrap.classList.remove('playing');
  }

  function renderDemo(key) {
    stopVideoSimulation();
    activeDemoKey = key;
    const d = demos[key];
    if (!d) return;
    const loc = getLocalizedDemo(d, activeDemoLang);

    demoTabs.forEach((t) => t.classList.toggle('active', t.dataset.demo === key));
    demoLangBtns.forEach((b) => b.classList.toggle('active', b.dataset.demoLang === activeDemoLang));

    demoPosterImg.src = d.img;
    demoPosterTop.textContent = loc.posterTop;
    demoPosterTitle.textContent = loc.posterTitle;
    demoPosterSub.textContent = loc.posterSub;
    demoPosterAccent.style.background = d.badgeColor;

    demoVideoImg.src = d.img;
    demoVideoBar.style.width = '0%';
    demoVideoScene.textContent = loc.scenes[0].time;
    demoVideoText.textContent = loc.scenes[0].text;
    playDemoBtn.textContent = activeDemoLang === 'en' ? '▶ Play 15s Ad' : '▶ Chạy thử Video 15s';

    demoTag.textContent = d.tag;
    demoTag.style.color = d.badgeColor;
    demoGoal.textContent = d.goal;
    demoStyle.textContent = d.style;
    demoDeliverables.textContent = d.deliverables;

    demoScenesList.innerHTML = loc.scenes
      .map((s) => `<div style="font-size:11px;line-height:1.38;color:rgba(255,255,255,0.86);"><strong style="color:#00E5B0;">${s.time}:</strong> ${s.text}</div>`)
      .join('');
  }

  function playVideoSimulation() {
    stopVideoSimulation();
    const loc = getLocalizedDemo(demos[activeDemoKey], activeDemoLang);
    let step = 0;
    const totalTicks = 30;
    demoVideoWrap.classList.add('playing');
    playDemoBtn.textContent = activeDemoLang === 'en' ? '↻ Playing...' : '↻ Đang phát...';

    videoTimer = setInterval(() => {
      step += 1;
      const pct = Math.min(100, (step / totalTicks) * 100);
      demoVideoBar.style.width = `${pct}%`;

      if (step <= 10) {
        demoVideoScene.textContent = loc.scenes[0].time;
        demoVideoText.textContent = loc.scenes[0].text;
      } else if (step <= 20) {
        demoVideoScene.textContent = loc.scenes[1].time;
        demoVideoText.textContent = loc.scenes[1].text;
      } else {
        demoVideoScene.textContent = loc.scenes[2].time;
        demoVideoText.textContent = loc.scenes[2].text;
      }

      if (step >= totalTicks) {
        stopVideoSimulation();
        playDemoBtn.textContent = activeDemoLang === 'en' ? '↻ Replay 15s' : '↻ Xem lại 15s';
      }
    }, 250);
  }

  demoTabs.forEach((t) => t.addEventListener('click', () => {
    if (t.dataset.demo === 'airport') activeDemoLang = 'bi';
    renderDemo(t.dataset.demo);
  }));
  demoLangBtns.forEach((b) => b.addEventListener('click', () => {
    activeDemoLang = b.dataset.demoLang;
    renderDemo(activeDemoKey);
  }));
  playDemoBtn.addEventListener('click', playVideoSimulation);
  renderDemo('uni');

  // --- Trang 9: Bộ mẫu câu lệnh chuẩn nhận diện trên Vita Dream ---
  let kitVehicle = 'bike';
  let kitContext = 'university';

  const vehicleSpecs = {
    bike: 'Xe máy điện Xanh SM (màu xanh ngọc đặc trưng, tài xế và hành khách đội mũ bảo hiểm xanh đồng bộ, gọn nhẹ di chuyển trong phố)',
    car: 'Ô tô điện Xanh SM (màu xanh ngọc đặc trưng, khoang xe sạch sẽ, êm ái và rộng rãi)'
  };

  const contextSpecs = {
    university: {
      scene: 'Cổng trường đại học tại Việt Nam buổi sáng nắng đẹp, sinh viên trẻ trung đeo balo tươi cười.',
      accent: 'Màu nhấn cam năng động kết hợp màu xanh GSM.',
      copy: 'Tiêu đề: "Sáng đến giảng đường nhẹ tênh!" | Kêu gọi: "Đặt Xanh SM ngay."'
    },
    office: {
      scene: 'Khu tòa nhà văn phòng hiện đại giờ đi làm, nhân viên công sở chỉn chu, thư thái.',
      accent: 'Phong cách tối giản chuyên nghiệp, xanh GSM kết hợp xanh đậm trầm.',
      copy: 'Tiêu đề: "Đi làm thoải mái. Tối ưu thời gian." | Kêu gọi: "Chọn Xanh SM."'
    },
    busstop: {
      scene: 'Nhà chờ xe buýt đô thị hiện đại ban ngày, hành khách vừa bước xuống xe buýt đi thẳng tới xe Xanh SM chờ đón ngay lề đường.',
      accent: 'Trực quan, sáng rõ, dễ đọc hiểu trong 3 giây với màu xanh đặc trưng GSM.',
      copy: 'Tiêu đề: "Hành trình tiếp theo đã có Xanh SM." | Nhấn mạnh kết nối chặng cuối.'
    },
    concert: {
      scene: 'Không gian đêm nhạc ngoài trời rực rỡ ánh đèn (không dùng logo sự kiện, không dùng ảnh nghệ sĩ), điểm đón xe an toàn.',
      accent: 'Ánh sáng tím rực rỡ kết hợp xanh GSM, trẻ trung bắt nhịp sự kiện.',
      copy: 'Tiêu đề: "Enjoy the show. We\'ll take you home." | Tuân thủ bản quyền sự kiện.'
    },
    comeback: {
      scene: 'Hoàng hôn ấm áp trên đại lộ đô thị hiện đại, hành khách mỉm cười bước lên xe quen thuộc.',
      accent: 'Ánh sáng vàng ấm hoàng hôn hòa cùng màu xanh GSM.',
      copy: 'Tiêu đề: "Đã lâu chưa gặp — Xe xanh luôn đợi bạn." | Mục tiêu: Giữ chân khách cũ.'
    }
  };

  const promptTextEl = document.getElementById('kitPromptText');
  const copyPromptBtn = document.getElementById('copyPromptBtn');

  function updatePromptKit() {
    const v = vehicleSpecs[kitVehicle];
    const c = contextSpecs[kitContext];
    promptTextEl.textContent =
      `[KHÓA CHUẨN THƯƠNG HIỆU GSM] Giữ đúng tông xanh Xanh SM, chừa 25% khoảng trống phía trên cho logo và tiêu đề, không dùng logo/ảnh nghệ sĩ vi phạm bản quyền. ` +
      `[PHƯƠNG TIỆN] ${v}. ` +
      `[BỐI CẢNH] ${c.scene} ` +
      `[PHONG CÁCH & MÀU SẮC] ${c.accent} ` +
      `[THÔNG ĐIỆP] ${c.copy} ` +
      `[ĐẦU RA] Xuất đồng bộ Poster dọc và Video ngắn 15 giây.`;
  }

  document.querySelectorAll('[data-kit-vehicle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-kit-vehicle]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      kitVehicle = btn.dataset.kitVehicle;
      updatePromptKit();
    });
  });

  document.querySelectorAll('[data-kit-context]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-kit-context]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      kitContext = btn.dataset.kitContext;
      updatePromptKit();
    });
  });

  copyPromptBtn.addEventListener('click', () => {
    navigator.clipboard?.writeText(promptTextEl.textContent);
    copyPromptBtn.textContent = '✓ Đã sao chép!';
    setTimeout(() => { copyPromptBtn.textContent = '📋 Sao chép mẫu lệnh'; }, 1600);
  });

  updatePromptKit();
})();
