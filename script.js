// Global variables
let participantsData = []; // Array of {cardId: string, fullInfo: string}
let allWinners = {};
let prizes = [];
let currentPrizeIndex = 0;
let removeWinner = true;
let useSound = true;
let isSpinning = false; // Chặn quay liên tục


// ============= DEFAULT DATA (EMBEDDED) =============
// Data được nhúng trực tiếp vào code để tránh vấn đề CORS khi mở file HTML local
const EMBEDDED_DATA = {
  "participantsData": [
    {
      "cardId": "V0937804",
      "fullInfo": "V0937804 - Nguyễn Thị Hồng Nhung - 阮氏紅絨"
    },
    {
      "cardId": "V0997205",
      "fullInfo": "V0997205 - Nguyễn Thị Nguyệt - 阮氏月"
    },
    {
      "cardId": "V1019801",
      "fullInfo": "V1019801 - Nguyễn Thị Mai - 阮氏梅"
    },
    {
      "cardId": "V3246989",
      "fullInfo": "V3246989 - Tạ Đình Thịnh - 謝庭盛"
    },
    {
      "cardId": "V3225683",
      "fullInfo": "V3225683 - Nguyễn Văn Thể - 阮文世"
    },
    {
      "cardId": "V1013676",
      "fullInfo": "V1013676 - Nguyễn Văn Tuấn - 阮文俊"
    },
    {
      "cardId": "V3238422",
      "fullInfo": "V3238422 - Lương Văn Hoàn - 良文環"
    },
    {
      "cardId": "V3225684",
      "fullInfo": "V3225684 - Nguyễn Đình Minh Hiếu - 阮庭明孝"
    },
    {
      "cardId": "V1038047",
      "fullInfo": "V1038047 - Trịnh Quang Toàn - 鄭光英"
    },
    {
      "cardId": "V1055771",
      "fullInfo": "V1055771 - Triệu Tòn Sênh - 趙遵生"
    },
    {
      "cardId": "V3224097",
      "fullInfo": "V3224097 - Nguyễn Văn Hợp - 阮文合"
    },
    {
      "cardId": "V0957277",
      "fullInfo": "V0957277 - Nguyễn Đình Mười - 阮庭十"
    },
    {
      "cardId": "V1013895",
      "fullInfo": "V1013895 - Đỗ Thị Khánh Linh - 杜氏慶鈴"
    },
    {
      "cardId": "V0938314",
      "fullInfo": "V0938314 - Trần Văn Long - 陳文龍"
    },
    {
      "cardId": "V0973402",
      "fullInfo": "V0973402 - Đặng Văn Quyết - 鄧文決"
    },
    {
      "cardId": "V0990926",
      "fullInfo": "V0990926 - Nguyễn Quang Triển - 阮光展"
    },
    {
      "cardId": "V1036168",
      "fullInfo": "V1036168 - Nguyễn Hồng Điệp - 阮紅蝶"
    },
    {
      "cardId": "V0957268",
      "fullInfo": "V0957268 - Trần Hồng Chơn - 陳紅鄭"
    },
    {
      "cardId": "V3252271",
      "fullInfo": "V3252271 - Hoàng Trường Giang - 黃長江"
    },
    {
      "cardId": "V1009027",
      "fullInfo": "V1009027 - Nguyễn Văn Thành Phúc - 阮文成福"
    },
    {
      "cardId": "V3200065",
      "fullInfo": "V3200065 - Ninh Thị Bích - 寧氏碧"
    },
    {
      "cardId": "V3234910",
      "fullInfo": "V3234910 - Lê Văn Duẩn - 黎文筍"
    },
    {
      "cardId": "V1034675",
      "fullInfo": "V1034675 - Nguyễn Thành Linh - 阮成玲"
    },
    {
      "cardId": "V3234909",
      "fullInfo": "V3234909 - Kim Tuấn Huy - 金俊輝"
    },
    {
      "cardId": "V1092606",
      "fullInfo": "V1092606 - Phan Xuân An - 潘春安"
    },
    {
      "cardId": "V1013029",
      "fullInfo": "V1013029 - Nguyễn Anh Tuấn - 阮英俊"
    },
    {
      "cardId": "V3236400",
      "fullInfo": "V3236400 - Nguyễn Quang Linh - 阮光玲"
    },
    {
      "cardId": "V1092898",
      "fullInfo": "V1092898 - Nguyễn Thị Thu Hoài - 阮氏秋懷"
    },
    {
      "cardId": "V1011723",
      "fullInfo": "V1011723 - Nguyễn Thế Thùy - 阮世垂"
    },
    {
      "cardId": "V1044230",
      "fullInfo": "V1044230 - Nguyễn Thịnh Chiến - 阮盛戰"
    },
    {
      "cardId": "V1049420",
      "fullInfo": "V1049420 - Phan Văn Hải - 潘文海"
    },
    {
      "cardId": "V1009351",
      "fullInfo": "V1009351 - Nguyễn Thị An - 阮氏安"
    },
    {
      "cardId": "V1053558",
      "fullInfo": "V1053558 - Nguyễn Văn Hiếu - 阮文孝"
    },
    {
      "cardId": "V1092480",
      "fullInfo": "V1092480 - Nguyễn Văn Dương - 阮文陽"
    },
    {
      "cardId": "V3204334",
      "fullInfo": "V3204334 - Lưu Viết Nghĩa - 劉日義"
    },
    {
      "cardId": "V3234911",
      "fullInfo": "V3234911 - Dương Minh Hiếu - 陽明孝"
    },
    {
      "cardId": "V3246915",
      "fullInfo": "V3246915 - Nguyễn Anh Quân - 阮英軍"
    },
    {
      "cardId": "V1099670",
      "fullInfo": "V1099670 - Nguyễn Thị Thu Trang - 阮氏秋莊"
    },
    {
      "cardId": "F1338261",
      "fullInfo": "F1338261 - LIN RUI SHEN - 林睿燊"
    },
    {
      "cardId": "F1335074",
      "fullInfo": "F1335074 - WU LIANG FEN - 吳靚芬"
    },
    {
      "cardId": "F1331849",
      "fullInfo": "F1331849 - QIU HIU - 邱辉"
    },
    {
      "cardId": "F1335843",
      "fullInfo": "F1335843 - PENG JIANG FENG - 彭江峰"
    },
    {
      "cardId": "F1339355",
      "fullInfo": "F1339355 - ZHANG XIANG HUI - 张祥辉"
    },
    {
      "cardId": "F1335848",
      "fullInfo": "F1335848 - HUANG SHUN PENG - 黄顺鹏"
    },
    {
      "cardId": "F1333517",
      "fullInfo": "F1333517 - SUN HUI - 孫慧"
    },
    {
      "cardId": "F1331841",
      "fullInfo": "F1331841 - WANG ZHE - 王哲"
    },
    {
      "cardId": "F1335367",
      "fullInfo": "F1335367 - CHEN ZHOU - 陳周"
    },
    {
      "cardId": "F1334097",
      "fullInfo": "F1334097 - DING KUN - 丁坤"
    },
    {
      "cardId": "F1338272",
      "fullInfo": "F1338272 - QUAN FEN HUI - 全芬輝"
    },
    {
      "cardId": "F1335849",
      "fullInfo": "F1335849 - LIANG TAO - 梁濤"
    },
    {
      "cardId": "F1338273",
      "fullInfo": "F1338273 - ZHANG JIA JIE - 張家傑"
    },
    {
      "cardId": "F1337318",
      "fullInfo": "F1337318 - CHEN WU LONG - 陳武龍"
    },
    {
      "cardId": "F1338191",
      "fullInfo": "F1338191 - YU KANG XIN - 余康鑫"
    },
    {
      "cardId": "F1338341",
      "fullInfo": "F1338341 - HUANG JIN RONG - 黃錦榮"
    },
    {
      "cardId": "F1322296",
      "fullInfo": "F1322296 - LIANG ZHONG LI - 梁忠礼"
    },
    {
      "cardId": "F1335263",
      "fullInfo": "F1335263 - ZHONG WEI - 鐘微"
    },
    {
      "cardId": "F1334250",
      "fullInfo": "F1334250 - KE YANG LIN - 柯楊林"
    },
    {
      "cardId": "F1336741",
      "fullInfo": "F1336741 - ZHU MING - 朱明"
    },
    {
      "cardId": "G7050760",
      "fullInfo": "G7050760 - XI XIAN DONG - 奚賢東"
    },
    {
      "cardId": "V1092479",
      "fullInfo": "V1092479 - Lưu Tuấn Đạt - 留俊達"
    },
    {
      "cardId": "V3204339",
      "fullInfo": "V3204339 - Ngô Hương Giang - 吳香江"
    },
    {
      "cardId": "V1099653",
      "fullInfo": "V1099653 - Nguyễn Thị Minh Thu - 阮氏明秋"
    },
    {
      "cardId": "V1901239",
      "fullInfo": "V1901239 - Nguyễn Văn Tùng - 阮文松"
    },
    {
      "cardId": "V1029275",
      "fullInfo": "V1029275 - Đào Thị Khánh Ngân - 陶氏慶銀"
    },
    {
      "cardId": "V3234904",
      "fullInfo": "V3234904 - Nguyễn Đình Thảo - 阮庭草"
    },
    {
      "cardId": "V3252270",
      "fullInfo": "V3252270 - Nguyễn Văn Tuấn - 阮文俊"
    },
    {
      "cardId": "V3238421",
      "fullInfo": "V3238421 - Trần Tuyết Anh - 陳雪英"
    },
    {
      "cardId": "V3236392",
      "fullInfo": "V3236392 - Trần Văn Cường - 陳文強"
    },
    {
      "cardId": "V3252267",
      "fullInfo": "V3252267 - Trần Đức Hiếu - 陳德孝"
    },
    {
      "cardId": "F1333510",
      "fullInfo": "F1333510 - Ou Yang Shun - 歐陽順"
    },
    {
      "cardId": "F1323895",
      "fullInfo": "F1323895 - XIAO WAN XIANG - 肖萬享"
    },
    {
      "cardId": "V1013881",
      "fullInfo": "V1013881 - Trần Thị Thùy Trang - 陳氏垂莊"
    },
    {
      "cardId": "V1055447",
      "fullInfo": "V1055447 - Đoàn Thị Mai Lan - 段氏梅蘭"
    },
    {
      "cardId": "V3228766",
      "fullInfo": "V3228766 - Tạ Thị Ánh - 謝氏映"
    },
    {
      "cardId": "F1336740",
      "fullInfo": "F1336740 - LU QI MING - 盧起明"
    }
  ],
  "excelRawData": [],
  "excelHeaders": [],
  "selectedColumns": [],
  "exportDate": "2026-01-02T07:45:49.117Z"
};


// Current prize slots state
let currentSlots = [];
let currentPage = 0;
const SLOTS_PER_PAGE = 16; // 3x3 grid mỗi trang // Array of {index, status: 'empty'|'spinning'|'done', winner: {cardId, fullInfo}}

// Animation cleanup
let currentAnimationFrame = null;
let currentAnimationTimeout = null;

// Excel data storage
let excelRawData = [];
let excelHeaders = [];
let selectedColumns = [];

// Audio Context
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// DEFAULT PRIZE CONFIGURATION
// DEFAULT PRIZE CONFIGURATION
const DEFAULT_PRIZES = [
  { name: 'Giải Khuyến Khích / 鼓励奖', totalCount: 15, type: 'normal', amount: 200000 },
  { name: 'Giải Ba / 三等奖', totalCount: 10, type: 'normal', amount: 300000 },
  { name: 'Giải Nhì / 二等奖', totalCount: 6, type: 'normal', amount: 500000 },
  { name: 'Giải Nhất / 一等奖', totalCount: 2, type: 'normal', amount: 1000000 },
  { name: 'Giải Đặc Biệt / 特等奖', totalCount: 1, type: 'special', amount: 1500000 }
];

// ============= SOUND FUNCTIONS =============
function formatMoney(amount) {
  if (!amount || amount === 0) return '';
  return amount.toLocaleString('vi-VN') + ' VNĐ';
}

function playSpinSound() {
    if (!useSound) return;
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 200;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        console.warn('Sound error:', e);
    }
}

function playWinSound() {
    if (!useSound) return;
    try {
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                oscillator.frequency.value = freq;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
            }, index * 100);
        });
    } catch (e) {
        console.warn('Sound error:', e);
    }
}

// ============= VISUAL EFFECTS =============
function createConfetti() {
    const colors = ['#FFD700', '#FF1493', '#00FF00', '#FF6347', '#1E90FF', '#FF69B4'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animation = `confetti-fall ${2 + Math.random() * 2}s linear forwards`;
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 15);
    }
}

function createFireworks(x, y) {
    const colors = ['#FFD700', '#FF1493', '#00FF00', '#FF6347', '#1E90FF'];
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.left = x + 'px';
        firework.style.top = y + 'px';
        firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 100 + Math.random() * 150;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        document.body.appendChild(firework);
        
        let posX = x, posY = y, opacity = 1;
        const animate = () => {
            posX += tx / 30;
            posY += ty / 30;
            opacity -= 0.02;
            
            firework.style.left = posX + 'px';
            firework.style.top = posY + 'px';
            firework.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                firework.remove();
            }
        };
        requestAnimationFrame(animate);
    }
}

// ============= LAUNCH FIREWORK (BAY LÊN) =============
function createLaunchFirework(x, y) {
    const colors = ['#FFD700', '#FF1493', '#00FF00', '#FF6347', '#1E90FF', '#FF69B4', '#FFFF00', '#00FFFF', '#FFA500'];
    
    // Tạo 2-3 firework bay lên từ vị trí slot
    const fireworkCount = 2 + Math.floor(Math.random() * 2);
    
    for (let f = 0; f < fireworkCount; f++) {
        setTimeout(() => {
            const startX = x + (Math.random() - 0.5) * 50;
            const startY = y;
            const endY = 100 + Math.random() * 200;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            const trail = document.createElement('div');
            trail.className = 'winner-firework-trail';
            trail.style.left = startX + 'px';
            trail.style.top = startY + 'px';
            trail.style.background = `linear-gradient(to top, ${color}, transparent)`;
            trail.style.boxShadow = `0 0 20px ${color}, 0 0 40px ${color}`;
            document.body.appendChild(trail);
            
            let trailY = startY;
            let velocity = -15;
            const gravity = 0.3;
            
            const animateTrail = () => {
                velocity += gravity;
                trailY += velocity;
                trail.style.top = trailY + 'px';
                trail.style.opacity = Math.max(0, 1 - (startY - trailY) / (startY - endY));
                
                if (trailY > endY && velocity > 0) {
                    trail.remove();
                    explodeLaunchFirework(startX, trailY, color);
                } else {
                    requestAnimationFrame(animateTrail);
                }
            };
            animateTrail();
        }, f * 300);
    }
}

function explodeLaunchFirework(x, y, baseColor) {
    const particleCount = 60 + Math.floor(Math.random() * 40);
    const colors = [baseColor, '#FFFFFF', '#FFD700'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'winner-firework-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 20px ${baseColor}, 0 0 35px ${baseColor}`;
        
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
        const velocity = 250 + Math.random() * 350;
        const lifetime = 2.0 + Math.random() * 1.5;
        
        document.body.appendChild(particle);
        
        let posX = x, posY = y;
        let velX = Math.cos(angle) * velocity / 60;
        let velY = Math.sin(angle) * velocity / 60;
        let opacity = 1, time = 0;
        
        const animate = () => {
            time += 1/60;
            velY += 0.8;
            velX *= 0.98;
            posX += velX;
            posY += velY;
            opacity = Math.max(0, 1 - time / lifetime);
            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0 && posY < window.innerHeight + 100) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        animate();
    }
}

// ============= SETTINGS MODAL =============
function openSettings() {
    document.getElementById('settingsModal').classList.add('show');
    updateDataInfo();
}

function closeSettings() {
    document.getElementById('settingsModal').classList.remove('show');
}

function toggleSwitch(id) {
    const toggle = document.getElementById(id);
    toggle.classList.toggle('active');
    
    if (id === 'removeWinnerToggle') {
        removeWinner = toggle.classList.contains('active');
    } else if (id === 'soundToggle') {
        useSound = toggle.classList.contains('active');
    }
}

function saveSettings() {
    // Kiểm tra có dữ liệu không
    if (participantsData.length === 0) {
        alert('⚠️ Chưa có dữ liệu!\n请先上传数据!\n\nVui lòng:\n1. Upload file Excel/TXT, HOẶC\n2. Dùng dữ liệu mẫu có sẵn (đã load tự động)\n\nNếu đã có dữ liệu mà vẫn báo lỗi này, vui lòng F5 refresh lại trang.');
        return;
    }

    // Reset prizes
    prizes = DEFAULT_PRIZES.map(p => ({
        ...p,
        winners: [],
        slots: []  // Thêm slots rỗng
    }));
    
    currentPrizeIndex = 0;
    currentPage = 0;
    
    allWinners = {};
    prizes.forEach(p => {
        allWinners[p.name] = [];
    });
    
    updatePrizeInfo();
    updateWinnersList();
    updateDataInfo();
    
    // Lưu state
    saveToLocalStorage();
    
    closeSettings();
    
    // Setup first prize
    setupCurrentPrize();
    
    console.log('✓ Settings saved, ready to start!');
}

// ============= PRIZE SETUP =============
function setupCurrentPrize() {
  // Reset về trang đầu tiên (sẽ được override nếu có last drawn slot)
  currentPage = 0;
  
  // Không tự động chuyển giải nữa - người dùng sẽ dùng button
  
  if (currentPrizeIndex >= prizes.length) {
      // Hoàn thành tất cả giải
      const usedCardIds = Object.values(allWinners).flat().map(w => w.cardId);
      const remainingParticipants = participantsData.filter(p => !usedCardIds.includes(p.cardId));
      
      const mainArea = document.getElementById('mainSpinningArea');
      
      if (remainingParticipants.length > 0) {
          mainArea.innerHTML = `
          <div class="complete-message">
              🎉 Đã hoàn thành tất cả các giải đã cấu hình<br>
              已完成所有已配置的奖项! 🎉<br>
              <small>Còn ${remainingParticipants.length} người chưa trúng giải<br>还有${remainingParticipants.length}人未中奖</small>
          </div>
          `;
      } else {
          mainArea.innerHTML = '<div class="complete-message">🎉 Đã hoàn thành tất cả các giải<br>已完成所有奖项! 🎉<br>Tất cả mọi người đã trúng thưởng<br>所有人都已中奖!</div>';
      }
      document.getElementById('btnNextPrize').style.display = 'none';
      
      // Clear slot grid
      document.getElementById('slotGrid').innerHTML = '';
      return;
  }

  const currentPrize = prizes[currentPrizeIndex];
  const totalCount = currentPrize.totalCount;
  
  // Dùng slots đã có (khi restore từ localStorage) hoặc tạo mới
  if (currentPrize.slots && currentPrize.slots.length > 0) {
      // Đã có slots (restore từ localStorage)
      currentSlots = currentPrize.slots;
      console.log(`✓ Restore ${currentSlots.length} slots từ localStorage`);
      
      // Tự động chuyển đến trang có slot được quay cuối cùng
      const doneSlots = currentSlots.filter(s => s.status === 'done');
      if (doneSlots.length > 0) {
          const lastDrawnIndex = currentSlots.indexOf(doneSlots[doneSlots.length - 1]);
          currentPage = Math.floor(lastDrawnIndex / SLOTS_PER_PAGE);
          console.log(`✓ Tự động chuyển đến trang ${currentPage + 1} (có slot cuối cùng)`);
      }
  } else {
      // Tạo mới slots
      currentSlots = [];
      for (let i = 0; i < totalCount; i++) {
          currentSlots.push({
              index: i,
              status: 'empty',
              winner: null,
              drawOrder: -1 
          });
      }
      // Lưu vào prize
      currentPrize.slots = currentSlots;
      console.log(`✓ Tạo mới ${currentSlots.length} slots`);
  }
  
  // Reset main spinning area - không chia nữa
  const mainArea = document.getElementById('mainSpinningArea');
  mainArea.innerHTML = `
      <div class="spinning-placeholder">
          <div class="placeholder-text">Chọn một ô bên dưới để quay<br>选择下方格子开始抽奖</div>
      </div>
      <button class="btn-next-prize" id="btnNextPrize" onclick="nextPrize()" style="display: none;">
          ➡️ Chuyển giải tiếp theo / 下一个奖项
      </button>
  `;
  renderSlotGrid();
  updatePrizeInfo(); // Gọi updatePrizeInfo sau khi render để cập nhật button
}

function setupBonusPrize() {
    // Add bonus prize
    const usedCardIds = Object.values(allWinners).flat().map(w => w.cardId);
    const remainingParticipants = participantsData.filter(p => !usedCardIds.includes(p.cardId));
    
    const bonusPrize = {
        name: 'Giải May Mắn / 幸运奖',
        totalCount: remainingParticipants.length,
        type: 'bonus',
        winners: [],
        slots: []
    };
    
    prizes.push(bonusPrize);
    allWinners[bonusPrize.name] = [];
    currentPrizeIndex = prizes.length - 1;
    
    setupCurrentPrize();
    
    // Save state để không mất khi F5
    saveToLocalStorage();
}

// Hàm mở modal config giải may mắn
function openBonusPrizeConfig() {
    const usedCardIds = Object.values(allWinners).flat().map(w => w.cardId);
    const remainingParticipants = participantsData.filter(p => !usedCardIds.includes(p.cardId));
    
    // Cập nhật thông tin
    document.getElementById('remainingCount').textContent = remainingParticipants.length;
    document.getElementById('maxBonusCount').textContent = remainingParticipants.length;
    document.getElementById('bonusPrizeCount').max = remainingParticipants.length;
    document.getElementById('bonusPrizeCount').value = Math.min(10, remainingParticipants.length);
    
    // Hiển thị modal
    document.getElementById('bonusPrizeModal').style.display = 'flex';
}

// Hàm đóng modal config giải may mắn
function closeBonusPrizeConfig() {
    document.getElementById('bonusPrizeModal').style.display = 'none';
}

// Hàm tạo giải may mắn từ config
function createBonusPrize() {
    // Disable button ngay để tránh double-click
    const btnCreate = document.getElementById('btnCreateBonusPrize');
    if (btnCreate.disabled) {
        console.log('⚠️ Đang xử lý, vui lòng đợi...');
        return; // Đang xử lý, không cho click thêm
    }
    btnCreate.disabled = true;
    btnCreate.textContent = '⏳ Đang tạo... / 创建中...';
    
    let prizeName = document.getElementById('bonusPrizeName').value.trim();
    const prizeCount = parseInt(document.getElementById('bonusPrizeCount').value);
    const prizeAmount = parseInt(document.getElementById('bonusPrizeAmount').value) || 0;
    
    // Validate
    if (!prizeName) {
        alert('Vui lòng nhập tên giải / 请输入奖项名称');
        // Reset button
        btnCreate.disabled = false;
        btnCreate.textContent = '✓ Tạo giải / 创建奖项';
        return;
    }
    
    const usedCardIds = Object.values(allWinners).flat().map(w => w.cardId);
    const remainingParticipants = participantsData.filter(p => !usedCardIds.includes(p.cardId));
    
    if (prizeCount < 1 || prizeCount > remainingParticipants.length) {
        alert(`Số lượng giải phải từ 1 đến ${remainingParticipants.length} / 奖项数量必须在1到${remainingParticipants.length}之间`);
        // Reset button
        btnCreate.disabled = false;
        btnCreate.textContent = '✓ Tạo giải / 创建奖项';
        return;
    }
    
    // CHECK 1: Nếu đã có bonus prize chưa quay gì, xóa nó đi trước khi tạo mới
    const lastPrize = prizes[prizes.length - 1];
    if (lastPrize && lastPrize.type === 'bonus' && lastPrize.slots && lastPrize.slots.length > 0) {
        const hasDrawnAny = lastPrize.slots.some(s => s.status === 'done');
        if (!hasDrawnAny) {
            // Xóa bonus prize cũ chưa quay
            console.log('⚠️ Xóa bonus prize cũ chưa quay:', lastPrize.name);
            prizes.pop();
            delete allWinners[lastPrize.name];
        }
    }
    
    // AUTO-GENERATE tên unique nếu giữ tên mặc định
    const defaultName = "Giải May Mắn / 幸运奖";
    if (prizeName === defaultName || prizeName === "Giải May Mắn" || prizeName === "幸运奖") {
        // Đếm số giải bonus hiện có
        const bonusPrizeCount = prizes.filter(p => p.type === 'bonus').length;
        prizeName = `Giải May Mắn / 幸运奖 #${bonusPrizeCount + 1}`;
        console.log(`✓ Auto-generated name: ${prizeName}`);
    }
    
    // CHECK 2: Kiểm tra xem đã có giải với cùng tên chưa (tránh duplicate)
    const duplicatePrize = prizes.find(p => p.name === prizeName && p.type === 'bonus');
    
    if (duplicatePrize) {
        console.log('⚠️ Giải này đã tồn tại, không tạo duplicate');
        alert(`Giải "${prizeName}" đã tồn tại! Vui lòng đổi tên khác.\n奖项"${prizeName}"已存在！请更改名称。`);
        
        // Reset button
        btnCreate.disabled = false;
        btnCreate.textContent = '✓ Tạo giải / 创建奖项';
        return;
    }
    
    // Generate unique ID cho giải
    const prizeId = `bonus_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Tạo giải may mắn
    const bonusPrize = {
        id: prizeId,  // Thêm ID unique
        name: prizeName,
        totalCount: prizeCount,
        type: 'bonus',
        amount: prizeAmount > 0 ? prizeAmount : undefined,
        winners: [],
        slots: []
    };
    
    prizes.push(bonusPrize);
    allWinners[bonusPrize.name] = [];  // Dùng tên làm key (đã unique)
    currentPrizeIndex = prizes.length - 1;
    
    // Reset button
    btnCreate.disabled = false;
    btnCreate.textContent = '✓ Tạo giải / 创建奖项';
    
    // Đóng modal
    closeBonusPrizeConfig();
    
    // Setup giải mới
    setupCurrentPrize();
    
    // Save state
    saveToLocalStorage();
    
    // Hiển thị thông báo
    console.log(`✓ Đã tạo giải ${prizeName} với ${prizeCount} ô (ID: ${prizeId})`);
}

function nextPrize() {
    currentPrizeIndex++;
    setupCurrentPrize();
    
    // Lưu state sau khi chuyển giải
    saveToLocalStorage();
}

function renderSlotGrid() {
  const gridContainer = document.getElementById('slotGrid');
  gridContainer.innerHTML = '';
  
  // Tìm slot được quay cuối cùng
  const doneSlots = currentSlots.filter(s => s.status === 'done');
  console.log('=== DEBUG renderSlotGrid ===');
  console.log('Total done slots:', doneSlots.length);
  doneSlots.forEach((s, idx) => {
    console.log(`  Slot ${currentSlots.indexOf(s)}: drawOrder=${s.drawOrder}, winner=${s.winner?.cardId}`);
  });
  let lastDrawnIndex = -1;
  if (doneSlots.length > 0) {
    // ===== FIX: Thêm || -1 để handle undefined =====
    const lastDrawnSlot = doneSlots.reduce((max, slot) => 
        ((slot.drawOrder || -1) > (max.drawOrder || -1)) ? slot : max
    );
    lastDrawnIndex = currentSlots.indexOf(lastDrawnSlot);
    
    console.log(`✅ lastDrawnSlot found: index=${lastDrawnIndex}, drawOrder=${lastDrawnSlot.drawOrder}, winner=${lastDrawnSlot.winner?.cardId}`);
  }
  // SẮP XẾP: Ô chưa quay (empty) lên đầu, ô đã quay (done) xuống cuối
  const sortedSlots = currentSlots.map((slot, index) => ({
    ...slot,
    originalIndex: index
  })).sort((a, b) => {
    const statusPriority = { 'empty': 0, 'spinning': 1, 'done': 2 };
    const priorityDiff = statusPriority[a.status] - statusPriority[b.status];
    
    if (priorityDiff !== 0) {
        return priorityDiff;
    }
    
    // Nếu cả 2 đều 'done', sắp xếp theo drawOrder (mới nhất lên đầu trong nhóm done)
    if (a.status === 'done' && b.status === 'done') {
        return (b.drawOrder || 0) - (a.drawOrder || 0);
    }
    
    return a.originalIndex - b.originalIndex;
  });
  
  // Tính toán pagination dựa trên sorted slots
  const totalPages = Math.ceil(sortedSlots.length / SLOTS_PER_PAGE);
  const startIndex = currentPage * SLOTS_PER_PAGE;
  const endIndex = Math.min(startIndex + SLOTS_PER_PAGE, sortedSlots.length);
  const slotsToShow = sortedSlots.slice(startIndex, endIndex);
  
  // Render slots của trang hiện tại
  slotsToShow.forEach((slot) => {
      const index = slot.originalIndex;
      const slotBox = document.createElement('div');
      const isLastDrawn = index === lastDrawnIndex;
      slotBox.className = `slot-box ${slot.status} ${isLastDrawn ? 'last-drawn' : ''}`;
      slotBox.id = `slot-${index}`;
      
      if (slot.status === 'empty') {
          // Show lucky envelope image
          slotBox.innerHTML = `
              <div class="slot-envelope-emoji">🧧</div>
              <div class="slot-hint">Click để quay<br>点击抽奖</div>
              <div class="slot-number">${index + 1}</div>
          `;
          slotBox.onclick = () => spinSlot(index);
      } else if (slot.status === 'done') {
          // Show winner info
          const parts = slot.winner.fullInfo.split(' - ');
          const cardId = parts[0];
          const name = parts.slice(1).join(' - ');
          
          slotBox.innerHTML = `
              <div class="slot-result-container">
                  <div class="slot-result-cardid">${cardId}</div>
                  <div class="slot-result-name">${name}</div>
              </div>
              <div class="slot-number">${index + 1}</div>
              ${isLastDrawn ? '<div class="last-drawn-badge">New</div>' : ''}
          `;
      }
      
      gridContainer.appendChild(slotBox);
  });
  
  // Render pagination controls
  renderPaginationControls(totalPages);
}

function renderPaginationControls(totalPages) {
  const paginationContainer = document.getElementById('paginationControls');
  if (!paginationContainer) return;
  
  if (totalPages <= 1) {
      paginationContainer.innerHTML = '';
      paginationContainer.style.display = 'none';
      return;
  }
  
  paginationContainer.style.display = 'flex';
  
  // Đếm số ô empty và done
  const emptyCount = currentSlots.filter(s => s.status === 'empty').length;
  const doneCount = currentSlots.filter(s => s.status === 'done').length;
  
  let html = `
      <button class="pagination-btn" onclick="changePage(-1)" ${currentPage === 0 ? 'disabled' : ''}>
          ◀ Trước / 上一页
      </button>
      <div class="pagination-info">
          Trang / 页 ${currentPage + 1} / ${totalPages}
          <br>
          <span style="font-size: 0.9em; opacity: 0.8;">
              ⬜ Chưa quay: ${emptyCount} | ✅ Đã quay: ${doneCount}
          </span>
      </div>
      <button class="pagination-btn" onclick="changePage(1)" ${currentPage >= totalPages - 1 ? 'disabled' : ''}>
          Sau / 下一页 ▶
      </button>
  `;
  
  paginationContainer.innerHTML = html;
}

function changePage(delta) {
    const totalPages = Math.ceil(currentSlots.length / SLOTS_PER_PAGE);
    const newPage = currentPage + delta;
    
    if (newPage >= 0 && newPage < totalPages) {
        currentPage = newPage;
        renderSlotGrid();
    }
}

// ============= SPIN SINGLE SLOT =============
// ============= SPIN SINGLE SLOT - NEW VERSION =============
function spinSlot(slotIndex) {
    const slot = currentSlots[slotIndex];
    if (slot.status !== 'empty') return;
    
    // Chặn quay liên tục
    if (isSpinning) {
        console.log('Đang quay, vui lòng đợi...');
        return;
    }
    
    // Set flag đang quay
    isSpinning = true;
    
    // XÓA WINNER CŨ khi bắt đầu quay ô mới
    const oldFlyingSlot = document.getElementById('flyingSlotBox');
    if (oldFlyingSlot) {
        oldFlyingSlot.remove();
        console.log('✓ Đã xóa winner cũ');
    }
    
    // Scroll to main spinning area để focus vào phần quay
    const mainArea = document.getElementById('mainSpinningArea');
    if (mainArea) {
        mainArea.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Check available participants
    const usedCardIds = Object.values(allWinners).flat().map(w => w.cardId);
    const availableParticipants = removeWinner 
        ? participantsData.filter(p => !usedCardIds.includes(p.cardId))
        : participantsData;
    
    if (availableParticipants.length === 0) {
        alert('Không còn mã số nào để quay!\n没有剩余号码可抽!');
        isSpinning = false;
        return;
    }
    
    // Get clicked slot element
    const originalSlotBox = document.getElementById(`slot-${slotIndex}`);
    const originalRect = originalSlotBox.getBoundingClientRect();
    
    // Hide original slot
    originalSlotBox.style.opacity = '0';
    
    // Create flying slot that moves to main area
    const flyingSlot = document.createElement('div');
    flyingSlot.className = 'flying-slot-box';
    flyingSlot.id = 'flyingSlotBox';
    flyingSlot.style.position = 'absolute';
    
    // Tính vị trí relative của slot so với mainArea
    const mainAreaRect = mainArea.getBoundingClientRect();
    const relativeLeft = originalRect.left - mainAreaRect.left;
    const relativeTop = originalRect.top - mainAreaRect.top;
    
    flyingSlot.style.left = relativeLeft + 'px';
    flyingSlot.style.top = relativeTop + 'px';
    flyingSlot.style.width = originalRect.width + 'px';
    flyingSlot.style.height = originalRect.height + 'px';
    flyingSlot.style.zIndex = '1000';
    flyingSlot.innerHTML = `
        <div class="slot-envelope-emoji" style="font-size: 60px;">🧧</div>
    `;
    
    // Append vào mainArea thay vì body
    mainArea.appendChild(flyingSlot);
    
    // Animate flying to fill mainSpinningArea
    setTimeout(() => {
        flyingSlot.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
        flyingSlot.style.left = '0';
        flyingSlot.style.top = '0';
        flyingSlot.style.width = '100%';
        flyingSlot.style.height = '100%';
    }, 50);
    
    // After flying animation, start spinning
    setTimeout(() => {
        // Change to reel display
        flyingSlot.innerHTML = `
            <div class="slot-reel-container" style="width: 100%; height: 100%;">
                <div class="slot-reel-viewport" style="width: 100%; height: 100%;">
                    <div class="slot-reel-strip" id="flyingReelStrip"></div>
                    <div class="slot-reel-highlight"></div>
                </div>
            </div>
        `;
        
        // Start spinning animation
        setTimeout(() => {
            animateSlotSpin(availableParticipants, (winner) => {
                console.log('Winner received:', winner);
                
                // Safety timeout
                const safetyTimeout = setTimeout(() => {
                    console.warn('Safety unlock triggered');
                    isSpinning = false;
                }, 15000);
                
                // Show winner in flying slot - CHỮ VỪA PHẢI
                const parts = winner.fullInfo.split(' - ');
                const cardId = parts[0];
                const name = parts.slice(1).join(' - ');
                
                flyingSlot.innerHTML = `
                    <div class="winner-display-panel" id="winnerPanel" style="width: 100%; height: 100%;">
                        <div class="winner-display-title">🎉 CHÚC MỪNG<br>恭喜 🎉</div>
                        <div class="winner-display-info">
                            <div class="winner-display-cardid">${cardId}</div>
                            ${name ? `<div class="winner-display-name">${name}</div>` : ''}
                        </div>
                    </div>
                `;
                
                // Show winner panel with animation
                setTimeout(() => {
                    const panel = document.getElementById('winnerPanel');
                    if (panel) {
                        panel.classList.add('show');
                        
                        // Firework at flying slot position
                        setTimeout(() => {
                            const rect = flyingSlot.getBoundingClientRect();
                            const centerX = rect.left + rect.width / 2;
                            const centerY = rect.top + rect.height / 2;
                            createLaunchFirework(centerX, centerY);
                            playWinSound();
                        }, 200);
                    }
                }, 50);
                
                // GIỮ NGUYÊN WINNER - Không tự động fly back
                // Chỉ update backend, không thay đổi UI
                setTimeout(() => {
                    const currentPrize = prizes[currentPrizeIndex];
                    const drawOrder = currentPrize.winners.length;
                    // Update slot with winner (backend only)
                    slot.status = 'done';
                    slot.winner = winner;
                    slot.drawOrder = drawOrder; 
                    console.log(`After: status=${slot.status}, drawOrder=${slot.drawOrder}, winner=${winner.cardId}`);
                    console.log(`currentPrize.winners.length BEFORE push: ${currentPrize.winners.length}`);
    
                    // Update grid để hiện slot đã quay ở dưới (nhưng winner vẫn ở trên)
                    renderSlotGrid();
                    
                    // Add to winners list
                    //const currentPrize = prizes[currentPrizeIndex];
                    allWinners[currentPrize.name].push(winner);
                    currentPrize.winners.push(winner);
                    console.log(`currentPrize.winners.length AFTER push: ${currentPrize.winners.length}`);
    
                    // Update UI lists
                    updateWinnersList();
                    updateDataInfo();
                    updatePrizeInfo();
                    
                    // Lưu state sau mỗi lần quay (phòng khi F5)
                    saveToLocalStorage();
                    
                    // Check if prize is complete
                    checkPrizeComplete();
                    
                    // Reset spinning flag - CHO PHÉP QUAY Ô TIẾP THEO
                    clearTimeout(safetyTimeout);
                    isSpinning = false;
                    
                    console.log('✓ Đã unlock, có thể quay ô tiếp theo. Winner vẫn hiển thị lớn.');
                }, 3500);
            });
        }, 100);
    }, 900); // Wait for flying animation to complete
}
function animateSlotSpin(availableParticipants, callback) {
    // THỜI GIAN QUAY 10 GIÂY
    const baseDuration = 7000; // 10 seconds
    
    console.log('Starting spin animation...');
    
    // Cleanup previous animation if any
    if (currentAnimationFrame) {
        cancelAnimationFrame(currentAnimationFrame);
        currentAnimationFrame = null;
    }
    if (currentAnimationTimeout) {
        clearTimeout(currentAnimationTimeout);
        currentAnimationTimeout = null;
    }
    
    // Select final winner
    const finalWinner = availableParticipants[Math.floor(Math.random() * availableParticipants.length)];
    console.log('Final winner selected:', finalWinner.cardId);
    
    const reelStrip = document.getElementById('flyingReelStrip');
    if (!reelStrip) {
        console.error('Reel strip not found - calling callback immediately');
        callback(finalWinner);
        return;
    }
    
    reelStrip.innerHTML = '';
    
    // Build reel with random items + winner at the end
    const isMobile = window.innerWidth <= 768;
    const itemsCount = 80; // 80 items để quay lâu
    
    // Get actual itemHeight and viewportHeight from CSS
    // Create a temporary item to measure
    const tempItem = document.createElement('div');
    tempItem.className = 'slot-reel-item';
    tempItem.style.visibility = 'hidden';
    reelStrip.appendChild(tempItem);
    const itemHeight = tempItem.offsetHeight || (isMobile ? 60 : 120);
    reelStrip.removeChild(tempItem);
    
    // Get viewport height
    const viewport = reelStrip.closest('.slot-reel-viewport');
    const viewportHeight = viewport ? viewport.offsetHeight : (isMobile ? 180 : 360);
    
    console.log('Measured heights:', { itemHeight, viewportHeight, isMobile });
    
    let items = [];
    
    // Add random items
    for (let i = 0; i < itemsCount - 1; i++) {
        const randomParticipant = availableParticipants[Math.floor(Math.random() * availableParticipants.length)];
        items.push(randomParticipant);
    }
    
    // Add final winner
    items.push(finalWinner);
    
    // Add 2 more items after winner để đảm bảo luôn hiển thị đủ rows
    for (let i = 0; i < 2; i++) {
        const randomParticipant = availableParticipants[Math.floor(Math.random() * availableParticipants.length)];
        items.push(randomParticipant);
    }
    
    // Render all items
    items.forEach(participant => {
        const parts = participant.fullInfo.split(' - ');
        const cardId = parts[0];
        const name = parts.slice(1).join(' - ');
        
        const item = document.createElement('div');
        item.className = 'slot-reel-item';
        item.innerHTML = `
            <div class="slot-reel-cardid">${cardId}</div>
            <div class="slot-reel-name">${name}</div>
        `;
        reelStrip.appendChild(item);
    });
    
    // Calculate final position - winner ở chính giữa viewport
    // Winner index là itemsCount - 1 (vì có 80 items, winner ở vị trí 79)
    // Để winner center: top của strip cần translate sao cho winner center = viewport center
    const winnerIndex = itemsCount - 1;
    const winnerCenter = (winnerIndex * itemHeight) + (itemHeight / 2);
    const viewportCenter = viewportHeight / 2;
    const finalPosition = viewportCenter - winnerCenter;
    
    console.log('Final position calculation:', { 
        winnerIndex, 
        winnerCenter, 
        viewportCenter, 
        finalPosition 
    });
    
    // Fallback timeout to ensure callback is always called
    currentAnimationTimeout = setTimeout(() => {
        if (!callbackCalled) { // ← KIỂM TRA FLAG TRƯỚC KHI GỌI
            callbackCalled = true;
            console.log('Animation timeout - forcing stop');
            if (reelStrip) {
                reelStrip.style.transform = `translateY(${finalPosition}px)`;
            }
            callback(finalWinner);
        }
        currentAnimationTimeout = null;
    }, baseDuration + 3000);
    
    // Start animation with SMOOTH TIME-BASED PROGRESSION
    const startTime = Date.now();
    let animationComplete = false;
    let callbackCalled = false; // ← THÊM FLAG ĐỂ NGĂN GỌI 2 LẦN
    
    const animate = () => {
        if (animationComplete) return;
        
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / baseDuration, 1.0);
        
        // EASING FUNCTION - NHANH từ đầu, chỉ chậm dần ở nửa cuối
        let easedProgress;
        if (progress < 0.5) {
            // Giai đoạn đầu (0% -> 50%): Quay nhanh với tốc độ gần như tuyến tính
            easedProgress = progress * 1.8; // Hệ số 1.8 để đạt 90% vị trí ở 50% thời gian
        } else {
            // Giai đoạn cuối (50% -> 100%): Chậm dần mượt mà
            const t = (progress - 0.5) * 2; // Normalize to 0-1 for second half
            const easeOut = 1 - Math.pow(1 - t, 3);
            easedProgress = 0.9 + (easeOut * 0.1); // 90% -> 100%
        }
        
        // Tính toán vị trí dựa trên easing curve
        const currentPosition = finalPosition * easedProgress;
        
        // Apply position
        if (reelStrip) {
            reelStrip.style.transform = `translateY(${currentPosition}px)`;
        }
        
        // Play sound occasionally during spinning
        // Âm thanh nhiều hơn lúc đầu (khi quay nhanh)
        const soundChance = progress < 0.5 ? 0.2 : 0.05;
        if (Math.random() < soundChance) {
            playSpinSound();
        }
        
        // Log progress every 10%
        const progressPercent = Math.floor(progress * 10) * 10;
        if (progressPercent > 0 && elapsed % 1500 < 50) {
            console.log('Spin progress:', progressPercent + '%');
        }
        
        // Check if animation should continue
        if (progress < 1.0) {
            currentAnimationFrame = requestAnimationFrame(animate);
        } else {
            // Animation complete
            console.log('Animation complete naturally at 100%');
            animationComplete = true;
            
            if (currentAnimationTimeout) {
                clearTimeout(currentAnimationTimeout);
                currentAnimationTimeout = null;
            }
            
            // Snap to exact final position
            if (reelStrip) {
                reelStrip.style.transform = `translateY(${finalPosition}px)`;
            }
            
            // GỌI CALLBACK TRỰC TIẾP - KHÔNG DÙNG setTimeout ĐỂ TRÁNH RACE CONDITION
            if (!callbackCalled) {
                callbackCalled = true;
                // Wait a tiny bit for visual stability
                setTimeout(() => {
                    console.log('Calling callback with winner:', finalWinner.cardId);
                    callback(finalWinner);
                }, 200); // Giảm từ 500ms xuống 200ms
            }
        }
    };
    
    animate();
}

function checkPrizeComplete() {
    const currentPrize = prizes[currentPrizeIndex];
    const allDone = currentSlots.every(slot => slot.status === 'done');
    
    if (allDone) {
        // Prize complete - chỉ update UI, không tự động chuyển giải
        
        // Hiện thông báo hoàn thành giải
        const mainArea = document.getElementById('mainSpinningArea');
        mainArea.innerHTML = `
            <div class="complete-message" style="padding: 40px;">
                🎉 Đã hoàn thành ${currentPrize.name}! 🎉
                <br>已完成${currentPrize.name}!
                <br><br>
            </div>
            <button class="btn-next-prize" id="btnNextPrize" onclick="nextPrize()" style="display: none;">
                ➡️ Chuyển giải tiếp theo / 下一个奖项
            </button>
        `;
        
        updatePrizeInfo(); // Gọi sau khi đã tạo lại button
    }
}

function updatePrizeInfo() {
    const currentPrize = prizes[currentPrizeIndex];
    const btnNextPrize = document.getElementById('btnNextPrize');
    
    // Check if currentPrize exists (may be undefined if all prizes completed)
    if (!currentPrize) {
        document.getElementById('currentPrizeName').textContent = 'Đã hoàn thành / 已完成';
        document.getElementById('currentPrizeCount').textContent = 'Tất cả giải đã xong / 所有奖项已完成';
        if (btnNextPrize) btnNextPrize.style.display = 'none';
        return;
    }
    
    // Đếm số slot đã quay thực tế (status='done')
    const totalDrawn = currentPrize.slots ? currentPrize.slots.filter(slot => slot.status === 'done').length : 0;
    const prizeNameWithAmount = currentPrize.amount 
        ? `${currentPrize.name} - ${formatMoney(currentPrize.amount)}`
        : currentPrize.name;
    
    document.getElementById('currentPrizeName').textContent = prizeNameWithAmount;
    
    if (totalDrawn === currentPrize.totalCount) {
      document.getElementById('currentPrizeCount').textContent = 
          `${currentPrize.type === 'special' ? '⭐ ' : ''}Hoàn thành ${currentPrize.totalCount} giải / 完成${currentPrize.totalCount}个奖项`;
      
      // Tính số người chưa trúng giải
      const usedCardIds = Object.values(allWinners).flat().map(w => w.cardId);
      const remainingParticipants = participantsData.filter(p => !usedCardIds.includes(p.cardId));
      
      // Check xem có phải giải cuối không (regular hoặc bonus)
      const isLastPrize = currentPrizeIndex === prizes.length - 1;
      
      // Hiển thị button config giải may mắn nếu:
      // 1. Là giải cuối VÀ đã quay hết
      // 2. Còn người chưa trúng
      // → Cho phép tạo thêm giải bonus mới
      if (isLastPrize && remainingParticipants.length > 0) {
          // Hiển thị button config giải may mắn (cho phép tạo nhiều giải bonus)
          if (btnNextPrize) {
              btnNextPrize.textContent = `Cấu hình Giải May Mắn / 配置幸运奖 (${remainingParticipants.length} người)`;
              btnNextPrize.onclick = openBonusPrizeConfig;
              btnNextPrize.style.display = 'block';
          }
      } else if (btnNextPrize && currentPrizeIndex < prizes.length - 1) {
          // Không phải giải cuối → Hiển thị button chuyển giải
          btnNextPrize.textContent = 'Chuyển giải tiếp theo / 下一个奖项';
          btnNextPrize.onclick = nextPrize;
          btnNextPrize.style.display = 'block';
      } else if (btnNextPrize) {
          // Không còn người chưa trúng hoặc trường hợp khác → Ẩn button
          btnNextPrize.style.display = 'none';
      }
    } else {
      document.getElementById('currentPrizeCount').textContent = 
          `${currentPrize.type === 'special' ? '⭐ ' : ''}Đã quay ${totalDrawn}/${currentPrize.totalCount} ô / 已抽${totalDrawn}/${currentPrize.totalCount}个`;
      
      // Ẩn button khi chưa hoàn thành
      if (btnNextPrize) btnNextPrize.style.display = 'none';
    }
}

function updateWinnersList() {
  const container = document.getElementById('winnersContainer');
  
  if (Object.keys(allWinners).every(key => allWinners[key].length === 0)) {
      container.innerHTML = '<div class="no-winners">Chưa có người trúng giải</div>';
      return;
  }

  let html = '';
  
  // REVERSE: Duyệt từ giải cuối về giải đầu (mới nhất lên đầu)
  for (let index = prizes.length - 1; index >= 0; index--) {
      const prize = prizes[index];
      const winners = allWinners[prize.name] || [];
      
      if (winners.length > 0) {
          const prizeId = `prize-section-${index}`;
          const isCurrentPrize = index === currentPrizeIndex;
          
          html += `
              <div class="prize-section ${isCurrentPrize ? 'current-prize-section' : ''}" id="${prizeId}">
                  <div class="prize-header">
                      <div class="prize-title">${prize.type === 'special' ? '⭐ ' : ''}${prize.name}</div>
                      <div class="prize-badge">${winners.length}/${prize.totalCount}</div>
                  </div>
                  <div class="winner-list">
                      ${winners.map(w => `
                          <div class="winner-item">
                              <span class="winner-number-list">${w.fullInfo}</span>
                              <span class="winner-icon">🎁</span>
                          </div>
                      `).join('')}
                  </div>
              </div>
          `;
      }
  }

  container.innerHTML = html;
  
  // Auto scroll đến giải hiện tại
  setTimeout(() => {
      const currentSection = document.getElementById(`prize-section-${currentPrizeIndex}`);
      if (currentSection) {
          currentSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
  }, 100);
}


function updateDataInfo() {
    const usedCount = Object.values(allWinners).reduce((sum, arr) => sum + arr.length, 0);
    document.getElementById('totalNumbers').textContent = participantsData.length;
    document.getElementById('usedNumbers').textContent = usedCount;
    document.getElementById('remainingNumbers').textContent = participantsData.length - usedCount;
    document.getElementById('dataInfo').style.display = participantsData.length > 0 ? 'block' : 'none';
}

// ============= FILE UPLOAD =============
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file) processFile(file);
}

function processFile(file) {
    const fileInfo = document.getElementById('fileInfo');
    const fileName = file.name;
    const fileExtension = fileName.split('.').pop().toLowerCase();
    
    fileInfo.textContent = `Đang đọc file: ${fileName}...`;
    fileInfo.style.display = 'block';
    
    if (fileExtension === 'json') {
        readJSONFile(file);
    } else if (fileExtension === 'txt') {
        readTextFile(file);
    } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
        readExcelFile(file);
    } else {
        alert('Định dạng file không được hỗ trợ!\n不支持的文件格式!');
        fileInfo.style.display = 'none';
    }
}

// ============= JSON IMPORT/EXPORT =============
function readJSONFile(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            // Load data
            participantsData = data.participantsData || [];
            excelRawData = data.excelRawData || [];
            excelHeaders = data.excelHeaders || [];
            selectedColumns = data.selectedColumns || [];
            
            const fileInfo = document.getElementById('fileInfo');
            fileInfo.textContent = `✓ Đã tải ${participantsData.length} mã thẻ từ JSON
✓ 从JSON加载了${participantsData.length}个号码`;
            fileInfo.style.background = '#e8f5e9';
            fileInfo.style.color = '#2e7d32';
            fileInfo.style.whiteSpace = 'pre-line';
            
            // Hide column selection vì JSON đã có data sẵn
            document.getElementById('columnSelection').style.display = 'none';
            
            updateDataInfo();
            saveToLocalStorage();
            
            console.log('✓ Đã load JSON thành công');
        } catch (err) {
            alert('Lỗi đọc file JSON: ' + err.message);
            console.error('JSON parse error:', err);
        }
    };
    reader.readAsText(file);
}

function autoExportJSON() {
    const data = {
        participantsData: participantsData,
        excelRawData: excelRawData,
        excelHeaders: excelHeaders,
        selectedColumns: selectedColumns,
        exportDate: new Date().toISOString()
    };
    
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log('✓ Đã export data.json');
    
    // Hiển thị thông báo hướng dẫn
    setTimeout(() => {
        const isFirstTime = !localStorage.getItem('data_json_saved_before');
        if (isFirstTime) {
            alert(`📥 File "data.json" đã được tải xuống!

💡 MẸO: Để lần sau tự động lưu vào đúng folder:
   
1️⃣  Lưu file "data.json" vào CÙNG FOLDER với index.html
2️⃣  Browser sẽ NHỚ folder này
3️⃣  Lần sau file tự động save vào đó, không cần chọn nữa!

🔧 (Tùy chọn) Tắt "Ask where to save" trong Settings để hoàn toàn tự động.`);
            
            localStorage.setItem('data_json_saved_before', 'true');
        }
    }, 500);
}
function readTextFile(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
        
        participantsData = [...new Set(lines.map(line => {
            const cardId = line.trim();
            return {
                cardId: cardId,
                fullInfo: cardId
            };
        }))];
        
        const fileInfo = document.getElementById('fileInfo');
        fileInfo.textContent = `✓ Đã tải ${participantsData.length} mã thẻ từ file TXT`;
        fileInfo.style.background = '#e8f5e9';
        fileInfo.style.color = '#2e7d32';
        updateDataInfo();
    };
    reader.onerror = function() {
        alert('Lỗi khi đọc file!\n读取文件错误!');
        document.getElementById('fileInfo').style.display = 'none';
    };
    reader.readAsText(file, 'UTF-8');
}

function readExcelFile(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
            
            if (jsonData.length === 0) {
                alert('File Excel không có dữ liệu!\nExcel文件没有数据!');
                return;
            }
            
            excelHeaders = jsonData[0].map((header, index) => 
                header || `Cột ${String.fromCharCode(65 + index)}`
            );
            
            excelRawData = jsonData.slice(1).filter(row => 
                row.some(cell => cell != null && cell !== '')
            );
            
            if (excelRawData.length === 0) {
                alert('File Excel không có dữ liệu!\nExcel文件没有数据!');
                return;
            }
            
            showColumnSelection();
            
            const fileInfo = document.getElementById('fileInfo');
            fileInfo.textContent = `✓ Đã đọc file Excel (${excelRawData.length} dòng, ${excelHeaders.length} cột)`;
            fileInfo.style.background = '#fff3cd';
            fileInfo.style.color = '#856404';
            
        } catch (error) {
            alert('Lỗi khi đọc file Excel: ' + error.message);
            document.getElementById('fileInfo').style.display = 'none';
        }
    };
    reader.onerror = function() {
        alert('Lỗi khi đọc file!\n读取文件错误!');
        document.getElementById('fileInfo').style.display = 'none';
    };
    reader.readAsArrayBuffer(file);
}

function showColumnSelection() {
    const columnSelection = document.getElementById('columnSelection');
    const columnList = document.getElementById('columnList');
    const filterSection = document.getElementById('filterSection');
    const filterColumnSelect = document.getElementById('filterColumn');
    
    columnList.innerHTML = excelHeaders.map((header, index) => {
        const sampleValue = excelRawData[0] && excelRawData[0][index] ? excelRawData[0][index] : '(trống)';
        const columnLetter = String.fromCharCode(65 + index);
        return `
            <div class="column-item" onclick="toggleColumn(${index})">
                <input type="checkbox" id="col_${index}" value="${index}" onchange="updatePreview()">
                <label for="col_${index}">
                    <strong>Cột ${columnLetter}: ${header}</strong>
                    <br><small style="color: #666;">VD: ${sampleValue}</small>
                </label>
            </div>
        `;
    }).join('');
    
    filterColumnSelect.innerHTML = '<option value="">-- Chọn cột --</option>' + 
        excelHeaders.map((header, index) => {
            const columnLetter = String.fromCharCode(65 + index);
            return `<option value="${index}">Cột ${columnLetter}: ${header}</option>`;
        }).join('');
    
    filterColumnSelect.onchange = updatePreview;
    
    columnSelection.classList.add('show');
    filterSection.style.display = 'block';
    selectedColumns = [];
    updatePreview();
}

function toggleFilterOptions() {
    const enableFilter = document.getElementById('enableFilter');
    const filterOptions = document.getElementById('filterOptions');
    filterOptions.style.display = enableFilter.checked ? 'block' : 'none';
    updatePreview();
}

function toggleColumn(index) {
    const checkbox = document.getElementById(`col_${index}`);
    checkbox.checked = !checkbox.checked;
    updatePreview();
}

function updatePreview() {
    const checkboxes = document.querySelectorAll('#columnList input[type="checkbox"]:checked');
    selectedColumns = Array.from(checkboxes).map(cb => parseInt(cb.value));
    
    const previewSection = document.getElementById('previewSection');
    const previewText = document.getElementById('previewText');
    
    if (selectedColumns.length === 0) {
        previewText.textContent = 'Chưa chọn cột nào';
        previewSection.classList.remove('show');
    } else {
        const enableFilter = document.getElementById('enableFilter').checked;
        const filterColumnIndex = document.getElementById('filterColumn').value;
        
        let previewData = selectedColumns.map(colIndex => 
            excelRawData[0] && excelRawData[0][colIndex] ? excelRawData[0][colIndex] : ''
        ).filter(val => val !== '');
        
        let previewStr = previewData.join(' - ');
        
        if (enableFilter && filterColumnIndex !== '') {
            const filterColLetter = String.fromCharCode(65 + parseInt(filterColumnIndex));
            const filterColName = excelHeaders[parseInt(filterColumnIndex)];
            previewStr += `\n\n🔍 Filter: Chỉ lấy dòng có cột ${filterColLetter} (${filterColName}) KHÔNG phải "NO"`;
        }
        
        previewText.textContent = previewStr;
        previewText.style.whiteSpace = 'pre-line';
        previewSection.classList.add('show');
    }
}

function applyColumnSelection() {
    if (selectedColumns.length === 0) {
        alert('Vui lòng chọn ít nhất 1 cột!\n请至少选择1列!');
        return;
    }
    
    const enableFilter = document.getElementById('enableFilter').checked;
    const filterColumnIndex = document.getElementById('filterColumn').value;
    
    let filteredData = excelRawData;
    
    if (enableFilter && filterColumnIndex !== '') {
        const filterColIdx = parseInt(filterColumnIndex);
        filteredData = excelRawData.filter(row => {
            const cellValue = row[filterColIdx];
            if (!cellValue || cellValue === '') {
                return true;
            }
            const strValue = String(cellValue).trim().toUpperCase();
            return strValue !== 'NO';
        });
        
        if (filteredData.length === 0) {
            alert('Sau khi lọc không còn dữ liệu nào!\n筛选后没有数据!');
            return;
        }
    }
    
    participantsData = filteredData.map(row => {
        const values = selectedColumns.map(colIndex => 
            row[colIndex] != null ? String(row[colIndex]).trim() : ''
        ).filter(val => val !== '');
        
        return {
            cardId: values[0] || '',
            fullInfo: values.join(' - ')
        };
    }).filter(p => p.cardId !== '');
    
    const uniqueMap = new Map();
    participantsData.forEach(p => {
        if (!uniqueMap.has(p.cardId)) {
            uniqueMap.set(p.cardId, p);
        } else {
            console.warn(`⚠️ Phát hiện duplicate: ${p.cardId}`);
        }
    });
    participantsData = Array.from(uniqueMap.values());
    
    document.getElementById('columnSelection').classList.remove('show');
    
    const fileInfo = document.getElementById('fileInfo');
    const columnNames = selectedColumns.map(idx => {
        const letter = String.fromCharCode(65 + idx);
        return `${letter} (${excelHeaders[idx]})`;
    }).join(', ');
    
    let infoText = `✓ Đã tải ${participantsData.length} mã thẻ từ cột: ${columnNames}`;
    if (enableFilter && filterColumnIndex !== '') {
        const filterColLetter = String.fromCharCode(65 + parseInt(filterColumnIndex));
        const filterColName = excelHeaders[parseInt(filterColumnIndex)];
        const removedCount = excelRawData.length - filteredData.length;
        infoText += `\n📌 Đã lọc: Loại bỏ ${removedCount} dòng có "NO" ở cột ${filterColLetter} (${filterColName})`;
    }
    
    fileInfo.textContent = infoText;
    fileInfo.style.background = '#e8f5e9';
    fileInfo.style.color = '#2e7d32';
    fileInfo.style.whiteSpace = 'pre-line';
    
    updateDataInfo();
    
    // Lưu vào localStorage
    saveToLocalStorage();
    
    // Không cần auto export nữa - user tự tạo data.json
    // autoExportJSON()
}

// ============= DRAG AND DROP =============
const fileUploadArea = document.getElementById('fileUploadArea');
const fileInput = document.getElementById('fileInput');

fileUploadArea.addEventListener('click', () => fileInput.click());

fileUploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileUploadArea.classList.add('dragover');
});

fileUploadArea.addEventListener('dragleave', () => {
    fileUploadArea.classList.remove('dragover');
});

fileUploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    fileUploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        const ext = file.name.split('.').pop().toLowerCase();
        if (['txt', 'xlsx', 'xls', 'json'].includes(ext)) {
            processFile(file);
        } else {
            alert('Vui lòng chọn file .txt, .xlsx, .xls hoặc .json');
        }
    }
});


// ============= LOCALSTORAGE FUNCTIONS =============
function saveToLocalStorage() {
    const data = {
        participantsData: participantsData,
        excelRawData: excelRawData,
        excelHeaders: excelHeaders,
        selectedColumns: selectedColumns,
        // Lưu state của game để phục hồi khi F5
        prizes: prizes,
        currentPrizeIndex: currentPrizeIndex,
        allWinners: allWinners,
        currentPage: currentPage, // Lưu page hiện tại
        timestamp: new Date().toISOString()
    };
    
    try {
        localStorage.setItem('luckyDrawData', JSON.stringify(data));
        console.log('✓ Đã lưu dữ liệu vào localStorage');
    } catch (e) {
        console.error('Lỗi khi lưu vào localStorage:', e);
    }
}

function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem('luckyDrawData');
        if (!saved) return false;
        
        const data = JSON.parse(saved);
        participantsData = data.participantsData || [];
        excelRawData = data.excelRawData || [];
        excelHeaders = data.excelHeaders || [];
        selectedColumns = data.selectedColumns || [];
        
        // Restore game state nếu có (khi F5 giữa chừng)
        if (data.prizes && data.prizes.length > 0) {
            prizes = data.prizes;
            currentPrizeIndex = data.currentPrizeIndex || 0;
            allWinners = data.allWinners || {};
            currentPage = data.currentPage || 0; // Khôi phục page
            console.log('✓ Đã phục hồi trạng thái game từ localStorage');
            return { hasData: true, hasGameState: true };
        }
        
        if (participantsData.length > 0) {
            const fileInfo = document.getElementById('fileInfo');
            const savedDate = new Date(data.timestamp).toLocaleString('vi-VN');
            fileInfo.textContent = `✓ Đã tải ${participantsData.length} mã thẻ từ bộ nhớ (${savedDate})
✓ 从缓存加载了${participantsData.length}个号码 (${savedDate})`;
            fileInfo.style.background = '#e8f5e9';
            fileInfo.style.color = '#2e7d32';
            fileInfo.style.whiteSpace = 'pre-line';
            
            updateDataInfo();
            console.log('✓ Đã khôi phục dữ liệu từ localStorage');
            return { hasData: true, hasGameState: false };
        }
        return false;
    } catch (e) {
        console.error('Lỗi khi đọc từ localStorage:', e);
        return false;
    }
}

function clearLocalStorage() {
    localStorage.removeItem('luckyDrawData');
    console.log('✓ Đã xóa dữ liệu localStorage');
}

// ============= LOAD DEFAULT JSON =============
async function loadDefaultJSON() {
    try {
        // Ưu tiên 1: Dùng EMBEDDED_DATA (đã nhúng sẵn trong code)
        if (typeof EMBEDDED_DATA !== 'undefined' && EMBEDDED_DATA.participantsData && EMBEDDED_DATA.participantsData.length > 0) {
            const data = EMBEDDED_DATA;
            
            // Load data
            participantsData = data.participantsData || [];
            excelRawData = data.excelRawData || [];
            excelHeaders = data.excelHeaders || [];
            selectedColumns = data.selectedColumns || [];
            
            console.log(`✓ Đã load ${participantsData.length} mã thẻ từ EMBEDDED_DATA`);
            
            // Cập nhật UI
            const fileInfo = document.getElementById('fileInfo');
            if (fileInfo) {
                fileInfo.textContent = `✓ Đã tải ${participantsData.length} mã thẻ (sẵn sàng)
✓ 加载了${participantsData.length}个号码 (就绪)`;
                fileInfo.style.background = '#e8f5e9';
                fileInfo.style.color = '#2e7d32';
                fileInfo.style.whiteSpace = 'pre-line';
            }
            
            updateDataInfo();
            saveToLocalStorage();
            
            return true;
        }
        
        // Ưu tiên 2: Thử fetch data.json (nếu chạy qua web server)
        try {
            const response = await fetch('data.json');
            if (response.ok) {
                const data = await response.json();
                
                participantsData = data.participantsData || [];
                excelRawData = data.excelRawData || [];
                excelHeaders = data.excelHeaders || [];
                selectedColumns = data.selectedColumns || [];
                
                console.log(`✓ Đã load ${participantsData.length} mã thẻ từ data.json`);
                
                const fileInfo = document.getElementById('fileInfo');
                if (fileInfo) {
                    fileInfo.textContent = `✓ Đã tải ${participantsData.length} mã thẻ từ data.json
✓ 从data.json加载了${participantsData.length}个号码`;
                    fileInfo.style.background = '#e8f5e9';
                    fileInfo.style.color = '#2e7d32';
                    fileInfo.style.whiteSpace = 'pre-line';
                }
                
                updateDataInfo();
                saveToLocalStorage();
                
                return true;
            }
        } catch (fetchErr) {
            console.log('Không thể fetch data.json (mở file HTML trực tiếp):', fetchErr.message);
        }
        
        // Không có data
        return false;
        
    } catch (err) {
        console.log('Lỗi khi load data:', err.message);
        return false;
    }
}
// ============= INITIALIZE =============
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎰 Lucky Draw V4 đã sẵn sàng!');
    
    // Load data từ EMBEDDED_DATA trước
    if (typeof EMBEDDED_DATA === 'undefined' || !EMBEDDED_DATA.participantsData || EMBEDDED_DATA.participantsData.length === 0) {
        const mainArea = document.getElementById('mainSpinningArea');
        mainArea.innerHTML = '<div class="setup-message">⚠️ Không tìm thấy EMBEDDED_DATA<br>请检查script.js文件</div>';
        return;
    }
    
    // Load data
    participantsData = EMBEDDED_DATA.participantsData;
    excelRawData = EMBEDDED_DATA.excelRawData || [];
    excelHeaders = EMBEDDED_DATA.excelHeaders || [];
    selectedColumns = EMBEDDED_DATA.selectedColumns || [];
    
    console.log(`✓ Đã load ${participantsData.length} người từ EMBEDDED_DATA`);
    
    // Kiểm tra localStorage (phục hồi state khi F5)
    const loadedState = loadFromLocalStorage();
    
    if (loadedState && loadedState.hasGameState) {
        // Đã có game state trong localStorage (F5 giữa chừng)
        console.log('🔄 Phục hồi trạng thái game sau F5...');
        
        // CHECK: Nếu prize cuối cùng là bonus prize chưa quay gì, xóa nó đi
        if (prizes.length > 0) {
            const lastPrize = prizes[prizes.length - 1];
            if (lastPrize.type === 'bonus' && lastPrize.slots && lastPrize.slots.length > 0) {
                const hasDrawnAny = lastPrize.slots.some(s => s.status === 'done');
                if (!hasDrawnAny && currentPrizeIndex === prizes.length - 1) {
                    // Bonus prize chưa quay gì, xóa nó
                    console.log('🔄 Xóa bonus prize chưa quay...');
                    prizes.pop();
                    delete allWinners[lastPrize.name];
                    currentPrizeIndex = prizes.length; // Set to show bonus button
                    saveToLocalStorage(); // Save state mới
                    
                    // Update fileInfo để thông báo
                    const fileInfo = document.getElementById('fileInfo');
                    if (fileInfo) {
                        const usedCardIds = Object.values(allWinners).flat().map(w => w.cardId);
                        const remainingCount = participantsData.filter(p => !usedCardIds.includes(p.cardId)).length;
                        fileInfo.innerHTML = `
                            <div style="text-align: left; line-height: 1.8;">
                                <div style="font-weight: bold; margin-bottom: 8px; font-size: 1.1em;">🔄 ĐÃ KHÔI PHỤC / 已恢复</div>
                                <div>📊 Tổng số mã: <strong>${participantsData.length}</strong></div>
                                <div>✅ Đã hoàn thành tất cả giải chính / 已完成所有主要奖项</div>
                                <div>🎁 Còn <strong>${remainingCount}</strong> người chưa trúng / 还有<strong>${remainingCount}</strong>人未中奖</div>
                                <div style="margin-top: 8px; padding: 8px; background: #fff3cd; border-radius: 4px; font-size: 0.9em;">
                                    💡 Nhấn "Quay Giải May Mắn" để tiếp tục<br>
                                    💡 点击"抽幸运奖"继续
                                </div>
                            </div>
                        `;
                        fileInfo.style.background = '#e8f5e9';
                        fileInfo.style.color = '#2e7d32';
                        fileInfo.style.whiteSpace = 'normal';
                        fileInfo.style.display = 'block';
                    }
                }
            }
        }
        
        // Tính toán thống kê (chỉ nếu có currentPrize hợp lệ)
        const currentPrize = prizes[currentPrizeIndex];
        const drawnCount = currentPrize ? currentPrize.slots.filter(s => s.status === 'done').length : 0;
        const totalInPrize = currentPrize ? currentPrize.totalCount : 0;
        const lastDrawnSlot = currentPrize ? currentPrize.slots.filter(s => s.status === 'done').pop() : null;
        
        // Hiển thị thông tin phục hồi chi tiết
        const fileInfo = document.getElementById('fileInfo');
        if (fileInfo && currentPrize) {
            fileInfo.innerHTML = `
                <div style="text-align: left; line-height: 1.8;">
                    <div style="font-weight: bold; margin-bottom: 8px; font-size: 1.1em;">🔄 ĐÃ KHÔI PHỤC TRẠNG THÁI / 已恢复状态</div>
                    <div>📊 Tổng số mã: <strong>${participantsData.length}</strong> / 总数: <strong>${participantsData.length}</strong></div>
                    <div>🎁 Giải hiện tại: <strong>${currentPrize.name}</strong> / 当前奖项: <strong>${currentPrize.name}</strong></div>
                    <div>✅ Đã quay: <strong>${drawnCount}/${totalInPrize}</strong> ô / 已抽: <strong>${drawnCount}/${totalInPrize}</strong> 格</div>
                    ${lastDrawnSlot ? `<div>🎯 Ô cuối cùng: <strong>${lastDrawnSlot.winner.fullInfo.split(' - ')[0]}</strong> / 最后一格: <strong>${lastDrawnSlot.winner.fullInfo.split(' - ')[0]}</strong></div>` : ''}
                    <div style="margin-top: 8px; padding: 8px; background: #fff3cd; border-radius: 4px; font-size: 0.9em;">
                        💡 Các ô đã quay sẽ được tô màu xanh. Tiếp tục quay các ô còn lại!<br>
                        💡 已抽的格子会显示绿色。继续抽取剩余格子！
                    </div>
                </div>
            `;
            fileInfo.style.background = '#e3f2fd';
            fileInfo.style.color = '#1565c0';
            fileInfo.style.whiteSpace = 'normal';
            fileInfo.style.display = 'block';
        }
        
    } else {
        // Setup prizes mới (lần đầu tiên)
        prizes = DEFAULT_PRIZES.map(p => ({
            ...p,
            winners: [],
            slots: []  // Khởi tạo slots rỗng
        }));
        
        currentPrizeIndex = 0;
        
        allWinners = {};
        prizes.forEach(p => {
            allWinners[p.name] = [];
        });
        
        console.log('✓ Setup prizes mới');
        
        const fileInfo = document.getElementById('fileInfo');
        if (fileInfo) {
            fileInfo.textContent = `✓ Đã tải ${participantsData.length} mã thẻ (sẵn sàng)
✓ 加载了${participantsData.length}个号码 (就绪)`;
            fileInfo.style.background = '#e8f5e9';
            fileInfo.style.color = '#2e7d32';
            fileInfo.style.whiteSpace = 'pre-line';
        }
        
        // Lưu state ban đầu
        saveToLocalStorage();
    }
    
    // Cập nhật UI
    updatePrizeInfo();
    updateWinnersList();
    updateDataInfo();
    
    // Setup current prize (với state đã restore hoặc mới)
    setupCurrentPrize();
    
    // Start background fireworks
    startBackgroundFireworks();
});

// ============= BACKGROUND FIREWORKS SYSTEM =============
function createBackgroundFirework() {
    const colors = ['#FFD700', '#FF1493', '#00FF00', '#FF6347', '#1E90FF', '#FF69B4', '#FFFF00', '#00FFFF', '#FFA500', '#ADFF2F'];
    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight;
    const endY = 100 + Math.random() * (window.innerHeight * 0.5);
    const color = colors[Math.floor(Math.random() * colors.length)];

    // Create launch trail
    const trail = document.createElement('div');
    trail.className = 'bg-firework-trail';
    trail.style.left = startX + 'px';
    trail.style.bottom = '0px';
    trail.style.background = `linear-gradient(to top, ${color}, transparent)`;
    trail.style.animation = 'trail-up 1.2s ease-out forwards';
    trail.style.boxShadow = `0 0 15px ${color}`;
    document.body.appendChild(trail);

    // Launch firework
    setTimeout(() => {
        trail.remove();
        explodeBackgroundFirework(startX, startY - (startY - endY), color);
    }, 1200);
}

function explodeBackgroundFirework(x, y, baseColor) {
    const particleCount = 40 + Math.floor(Math.random() * 30);
    const colors = [baseColor, '#FFFFFF', adjustBrightness(baseColor, 50)];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'bg-firework-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 15px ${baseColor}, 0 0 25px ${baseColor}`;
        
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
        const velocity = 200 + Math.random() * 300;
        const lifetime = 1.5 + Math.random() * 1.0;
        
        document.body.appendChild(particle);

        let posX = x;
        let posY = y;
        let velX = Math.cos(angle) * velocity / 60;
        let velY = Math.sin(angle) * velocity / 60;
        let opacity = 1;
        let time = 0;

        const animate = () => {
            time += 1/60;
            
            // Physics
            velY += 0.6; // Gravity
            velX *= 0.99; // Air resistance
            posX += velX;
            posY += velY;
            opacity = Math.max(0, 1 - time / lifetime);

            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = opacity;

            if (opacity > 0 && posY < window.innerHeight + 100) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };

        animate();
    }
}

function adjustBrightness(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const B = Math.min(255, (num & 0x0000FF) + amt);
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

function startBackgroundFireworks() {
    // Create firework every 1-3 seconds
    const launchFirework = () => {
        createBackgroundFirework();
        const nextDelay = 1000 + Math.random() * 2500;
        setTimeout(launchFirework, nextDelay);
    };

    // Start with 3 simultaneous fireworks
    setTimeout(() => createBackgroundFirework(), 0);
    setTimeout(() => createBackgroundFirework(), 400);
    setTimeout(() => createBackgroundFirework(), 800);
    
    // Continue launching
    setTimeout(launchFirework, 2500);
}
// ============= RESET GAME =============
function resetGame() {
    if (!confirm('Bạn có chắc muốn reset game?\nTất cả kết quả sẽ bị xóa!\n\n您确定要重置游戏吗？\n所有结果将被删除！')) {
        return;
    }
    
    // Load lại data từ EMBEDDED_DATA
    if (typeof EMBEDDED_DATA !== 'undefined' && EMBEDDED_DATA.participantsData) {
        participantsData = EMBEDDED_DATA.participantsData;
        excelRawData = EMBEDDED_DATA.excelRawData || [];
        excelHeaders = EMBEDDED_DATA.excelHeaders || [];
        selectedColumns = EMBEDDED_DATA.selectedColumns || [];
        console.log(`✓ Đã load lại ${participantsData.length} người từ EMBEDDED_DATA`);
    }
    
    // Reset prizes với slots: []
    prizes = DEFAULT_PRIZES.map(p => ({
        ...p,
        winners: [],
        slots: []
    }));
    
    currentPrizeIndex = 0;
    currentPage = 0;
    
    allWinners = {};
    prizes.forEach(p => {
        allWinners[p.name] = [];
    });
    
    // Clear localStorage game state
    saveToLocalStorage();
    
    // Update file info
    const fileInfo = document.getElementById('fileInfo');
    if (fileInfo) {
        fileInfo.textContent = `✓ Đã reset! Tải lại ${participantsData.length} mã thẻ
✓ 重置完成！加载了${participantsData.length}个号码`;
        fileInfo.style.background = '#e8f5e9';
        fileInfo.style.color = '#2e7d32';
        fileInfo.style.whiteSpace = 'pre-line';
    }
    
    // Refresh UI
    updatePrizeInfo();
    updateWinnersList();
    updateDataInfo();
    setupCurrentPrize();
    
    console.log('✓ Đã reset game hoàn toàn');
}

// ============= FLOATING ACTION BUTTON MENU FUNCTIONS =============
function toggleFabMenu() {
    const fabMenu = document.getElementById('fabMenu');
    const fabBtn = document.getElementById('fabMainBtn');
    
    if (fabMenu.classList.contains('active')) {
        closeFabMenu();
    } else {
        openFabMenu();
    }
}

function openFabMenu() {
    const fabMenu = document.getElementById('fabMenu');
    const fabBtn = document.getElementById('fabMainBtn');
    
    fabMenu.classList.add('active');
    fabBtn.style.transform = 'rotate(45deg)';
}

function closeFabMenu() {
    const fabMenu = document.getElementById('fabMenu');
    const fabBtn = document.getElementById('fabMainBtn');
    
    fabMenu.classList.remove('active');
    fabBtn.style.transform = 'rotate(0deg)';
}

// Close FAB menu when clicking outside
document.addEventListener('click', function(event) {
    const fabContainer = document.querySelector('.fab-container');
    const fabMenu = document.getElementById('fabMenu');
    
    if (fabContainer && !fabContainer.contains(event.target) && fabMenu.classList.contains('active')) {
        closeFabMenu();
    }
});

// Close FAB menu when ESC is pressed
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const fabMenu = document.getElementById('fabMenu');
        if (fabMenu && fabMenu.classList.contains('active')) {
            closeFabMenu();
        }
    }
});// ============= PARTICIPANTS LIST MODAL FUNCTIONS =============

let currentFilter = 'all'; // 'all', 'available', 'won'

// Mở modal danh sách người tham gia
function openParticipantsList() {
    if (participantsData.length === 0) {
        alert('Chưa có dữ liệu!\nVui lòng tải dữ liệu trong Cài đặt.\n\n暂无数据！\n请在设置中上传数据。');
        return;
    }
    
    const modal = document.getElementById('participantsModal');
    if (modal) {
        modal.style.display = 'flex';
        currentFilter = 'all'; // Reset filter
        updateParticipantsStats();
        renderParticipantsList();
        
        // Reset search
        const searchInput = document.getElementById('participantsSearchInput');
        if (searchInput) {
            searchInput.value = '';
        }
        
        // Reset filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector('[data-filter="all"]').classList.add('active');
    }
}

// Đóng modal danh sách người tham gia
function closeParticipantsList() {
    const modal = document.getElementById('participantsModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Cập nhật thống kê
function updateParticipantsStats() {
    // Đếm số người đã trúng
    let wonCount = 0;
    Object.values(allWinners).forEach(winners => {
        wonCount += winners.length;
    });
    
    const totalCount = participantsData.length;
    const availableCount = totalCount - wonCount;
    
    // Cập nhật các stat boxes
    document.getElementById('statsTotal').textContent = totalCount;
    document.getElementById('statsAvailable').textContent = availableCount;
    document.getElementById('statsWon').textContent = wonCount;
    
    // Cập nhật filter counts
    document.getElementById('countAll').textContent = totalCount;
    document.getElementById('countAvailable').textContent = availableCount;
    document.getElementById('countWon').textContent = wonCount;
}

// Kiểm tra xem một participant có đã trúng giải chưa
function hasWon(cardId) {
    for (let prizeKey in allWinners) {
        if (allWinners[prizeKey].some(winner => winner.cardId === cardId)) {
            return prizeKey; // Return prize name
        }
    }
    return null;
}

// Render danh sách người tham gia
function renderParticipantsList() {
    const listContainer = document.getElementById('participantsList');
    if (!listContainer) return;
    
    const searchTerm = document.getElementById('participantsSearchInput').value.toLowerCase();
    
    // Lọc dữ liệu
    let filteredData = participantsData;
    
    // Lọc theo status
    if (currentFilter === 'available') {
        filteredData = filteredData.filter(p => !hasWon(p.cardId));
    } else if (currentFilter === 'won') {
        filteredData = filteredData.filter(p => hasWon(p.cardId));
    }
    
    // Lọc theo search term
    if (searchTerm) {
        filteredData = filteredData.filter(p => 
            p.cardId.toLowerCase().includes(searchTerm) || 
            p.fullInfo.toLowerCase().includes(searchTerm)
        );
    }
    
    // Show/hide clear search button
    const clearBtn = document.getElementById('clearSearchBtn');
    if (clearBtn) {
        clearBtn.style.display = searchTerm ? 'flex' : 'none';
    }
    
    // Render list
    if (filteredData.length === 0) {
        listContainer.innerHTML = `
            <div class="no-participants">
                <div class="no-participants-icon">🔍</div>
                <div class="no-participants-text">
                    Không tìm thấy kết quả<br>
                    未找到结果
                </div>
            </div>
        `;
        return;
    }
    
    let html = '';
    filteredData.forEach((participant, index) => {
        const wonPrize = hasWon(participant.cardId);
        const isWinner = wonPrize !== null;
        
        html += `
            <div class="participant-item ${isWinner ? 'winner' : ''}">
                <div class="participant-number">${index + 1}</div>
                <div class="participant-info">
                    <div class="participant-id">${participant.cardId}</div>
                    <div class="participant-details">${participant.fullInfo}</div>
                </div>
                ${isWinner ? `
                    <div class="participant-prize">
                        <span class="prize-badge">🎁 ${wonPrize}</span>
                    </div>
                ` : `
                    <div class="participant-status">
                        <span class="status-badge available">✓ Còn lại</span>
                    </div>
                `}
            </div>
        `;
    });
    
    listContainer.innerHTML = html;
}

// Lọc theo status
function filterByStatus(status) {
    currentFilter = status;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${status}"]`).classList.add('active');
    
    renderParticipantsList();
}

// Lọc danh sách khi gõ search
function filterParticipantsList() {
    renderParticipantsList();
}

// Clear search
function clearSearch() {
    const searchInput = document.getElementById('participantsSearchInput');
    if (searchInput) {
        searchInput.value = '';
        filterParticipantsList();
    }
}

// Export danh sách ra Excel
function exportParticipantsList() {
    try {
        // Chuẩn bị data để export
        const exportData = participantsData.map(p => {
            const wonPrize = hasWon(p.cardId);
            return {
                'Mã thẻ / 卡号': p.cardId,
                'Thông tin / 信息': p.fullInfo,
                'Trạng thái / 状态': wonPrize ? `Đã trúng / 已中奖: ${wonPrize}` : 'Còn lại / 剩余'
            };
        });
        
        // Tạo worksheet
        const ws = XLSX.utils.json_to_sheet(exportData);
        
        // Tạo workbook
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Danh sách');
        
        // Export file
        const fileName = `DanhSach_${new Date().getTime()}.xlsx`;
        XLSX.writeFile(wb, fileName);
        
        console.log('✓ Exported participants list to Excel');
    } catch (error) {
        console.error('Error exporting to Excel:', error);
        alert('Lỗi khi xuất file Excel!\n导出Excel文件时出错！');
    }
}

// Close modal khi click outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('participantsModal');
    if (event.target === modal) {
        closeParticipantsList();
    }
});

// Close modal khi nhấn ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('participantsModal');
        if (modal && modal.style.display === 'flex') {
            closeParticipantsList();
        }
    }
});

// ============= CẢNH BÁO TRƯỚC KHI F5/ĐÓNG TRANG =============
// Cảnh báo khi người dùng cố gắng F5 hoặc đóng trang
window.addEventListener('beforeunload', function(event) {
    // Chỉ hiển thị cảnh báo nếu đã có dữ liệu hoặc đã quay số
    const hasData = participantsData && participantsData.length > 0;
    const hasWinners = Object.values(allWinners).some(winners => winners.length > 0);
    
    if (hasData || hasWinners) {
        // Thông báo chuẩn (các trình duyệt hiện đại sẽ hiển thị message mặc định của họ)
        const message = 'Bạn có chắc muốn rời khỏi trang? Dữ liệu đã lưu trong localStorage sẽ được giữ lại.\n您确定要离开页面吗？数据已保存在本地存储中。';
        
        // Đối với các trình duyệt hiện đại
        event.preventDefault();
        event.returnValue = message;
        
        // Đối với các trình duyệt cũ
        return message;
    }
});

// Xử lý phím F5 riêng để có thể custom message
document.addEventListener('keydown', function(event) {
    // Phát hiện F5 (key code 116) hoặc Ctrl+R
    if (event.key === 'F5' || (event.ctrlKey && event.key === 'r')) {
        const hasData = participantsData && participantsData.length > 0;
        const hasWinners = Object.values(allWinners).some(winners => winners.length > 0);
        
        if (hasData || hasWinners) {
            event.preventDefault();
            
            // Hiển thị custom confirm dialog
            const confirmRefresh = confirm(
                '⚠️ BẠN MUỐN TẢI LẠI TRANG? / 您要刷新页面吗？\n\n' +
                '✓ Dữ liệu đã được lưu trong localStorage\n' +
                '✓ 数据已保存在本地存储中\n\n' +
                '✓ Bạn có thể tiếp tục từ nơi đã dừng lại\n' +
                '✓ 您可以从上次停止的地方继续\n\n' +
                'Nhấn OK để tải lại / 点击确定刷新'
            );
            
            if (confirmRefresh) {
                // Cho phép reload
                location.reload();
            }
        }
    }
});