// Global variables
let participantsData = []; // Array of {cardId: string, fullInfo: string}
let allWinners = {};
let prizes = [];
let currentPrizeIndex = 0;
let currentBatchIndex = 0;
let removeWinner = true;
let useSound = true;

// Current batch slots state
let currentSlots = []; // Array of {index, status: 'empty'|'spinning'|'done', winner: {cardId, fullInfo}}

// Excel data storage
let excelRawData = [];
let excelHeaders = [];
let selectedColumns = [];

// Audio Context
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// DEFAULT PRIZE CONFIGURATION
const DEFAULT_PRIZES = [
    { name: 'Giải Khuyến Khích', totalCount: 12, batches: [4, 4, 4], type: 'normal' },
    { name: 'Giải Ba', totalCount: 10, batches: [3, 3, 4], type: 'normal' },
    { name: 'Giải Nhì', totalCount: 6, batches: [3,3], type: 'normal' },
    { name: 'Giải Nhất', totalCount: 2, batches: [2], type: 'normal' },
    { name: 'Giải Đặc Biệt', totalCount: 1, batches: [1], type: 'special' }
];

// ============= SOUND FUNCTIONS =============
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

// ============= WINNER OVERLAY =============
function showWinnerOverlay(prize, winnersData) {
    const overlay = document.createElement('div');
    overlay.className = 'winner-overlay';
    overlay.style.display = 'flex';
    
    const winnersHtml = winnersData.map(data => `
        <div class="winner-number-box">
            <div class="winner-number">${data.fullInfo}</div>
        </div>
    `).join('');
    
    overlay.innerHTML = `
        <div class="winner-content">
            <div class="winner-text">🎉 CHÚC MỪNG 🎉</div>
            <div class="winner-prize">${prize.name}</div>
            <div class="winner-numbers-container">
                ${winnersHtml}
            </div>
            <div class="winner-star">⭐ TRÚNG THƯỞNG ⭐</div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createFireworks(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }, i * 400);
    }
    
    createConfetti();
    playWinSound();
    
    setTimeout(() => {
        overlay.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => {
            overlay.remove();
            
            // Move to next batch or prize
            const currentPrize = prizes[currentPrizeIndex];
            currentPrize.currentBatchIndex++;
            
            if (currentPrize.currentBatchIndex >= currentPrize.batches.length) {
                currentPrizeIndex++;
            }
            
            updatePrizeInfo();
            updateWinnersList();
            updateDataInfo();
            
            // Setup next batch
            setupCurrentBatch();
        }, 500);
    }, 8000);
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
    if (participantsData.length === 0) {
        alert('Vui lòng tải dữ liệu trước!');
        return;
    }

    prizes = DEFAULT_PRIZES.map(p => ({
        ...p,
        currentBatchIndex: 0,
        winners: []
    }));
    
    currentPrizeIndex = 0;
    
    allWinners = {};
    prizes.forEach(p => {
        allWinners[p.name] = [];
    });
    
    updatePrizeInfo();
    updateWinnersList();
    updateDataInfo();
    closeSettings();
    
    // Setup first batch
    setupCurrentBatch();
}

// ============= SLOT GRID SETUP =============
function setupCurrentBatch() {
    if (currentPrizeIndex >= prizes.length) {
        document.getElementById('slotGrid').innerHTML = '<div class="complete-message">🎉 Đã hoàn thành tất cả các giải! 🎉</div>';
        document.getElementById('announceBtn').style.display = 'none';
        return;
    }

    const currentPrize = prizes[currentPrizeIndex];
    if (currentPrize.currentBatchIndex >= currentPrize.batches.length) {
        currentPrizeIndex++;
        setupCurrentBatch();
        return;
    }

    const batchSize = currentPrize.batches[currentPrize.currentBatchIndex];
    
    // Initialize slots
    currentSlots = [];
    for (let i = 0; i < batchSize; i++) {
        currentSlots.push({
            index: i,
            status: 'empty',
            winner: null
        });
    }
    
    renderSlotGrid();
    document.getElementById('announceBtn').style.display = 'none';
}

function renderSlotGrid() {
    const gridContainer = document.getElementById('slotGrid');
    gridContainer.innerHTML = '';
    
    currentSlots.forEach((slot, index) => {
        const slotBox = document.createElement('div');
        slotBox.className = `slot-box ${slot.status}`;
        slotBox.id = `slot-${index}`;
        
        if (slot.status === 'empty') {
            slotBox.innerHTML = `
                <div class="slot-question">?</div>
                <div class="slot-hint">Click để quay</div>
            `;
            slotBox.onclick = () => spinSlot(index);
        } else if (slot.status === 'spinning') {
            slotBox.innerHTML = '<div class="slot-spinning">🎰</div>';
        } else if (slot.status === 'done') {
            slotBox.innerHTML = `
                <div class="slot-result">${slot.winner.cardId}</div>
            `;
        }
        
        gridContainer.appendChild(slotBox);
    });
}

// ============= SPIN SINGLE SLOT =============
function spinSlot(slotIndex) {
    const slot = currentSlots[slotIndex];
    if (slot.status !== 'empty') return;
    
    // Check available participants
    const usedCardIds = Object.values(allWinners).flat().map(w => w.cardId);
    const availableParticipants = removeWinner 
        ? participantsData.filter(p => !usedCardIds.includes(p.cardId))
        : participantsData;
    
    if (availableParticipants.length === 0) {
        alert('Không còn mã số nào để quay!');
        return;
    }
    
    // Set status to spinning
    slot.status = 'spinning';
    renderSlotGrid();
    
    // Spin animation
    const slotBox = document.getElementById(`slot-${slotIndex}`);
    animateSlotSpin(slotBox, availableParticipants, (winner) => {
        // Update slot with winner
        slot.status = 'done';
        slot.winner = winner;
        renderSlotGrid();
        
        // Check if all slots are done
        checkBatchComplete();
    });
}

function animateSlotSpin(slotBox, availableParticipants, callback) {
    const duration = 4000; // 4 seconds
    
    // Select final winner
    const finalWinner = availableParticipants[Math.floor(Math.random() * availableParticipants.length)];
    
    // Create slot reel container
    slotBox.innerHTML = `
        <div class="slot-reel-container">
            <div class="slot-reel-viewport">
                <div class="slot-reel-strip"></div>
            </div>
        </div>
    `;
    
    const reelStrip = slotBox.querySelector('.slot-reel-strip');
    
    // Build reel with random items + winner at the end
    const itemsCount = 30;
    const itemHeight = 60;
    let items = [];
    
    // Add random items
    for (let i = 0; i < itemsCount - 1; i++) {
        const randomParticipant = availableParticipants[Math.floor(Math.random() * availableParticipants.length)];
        items.push(randomParticipant.cardId);
    }
    
    // Add winner at specific position near the end
    items.push(finalWinner.cardId);
    
    // Render items
    items.forEach((cardId, index) => {
        const item = document.createElement('div');
        item.className = 'slot-reel-item';
        item.textContent = cardId;
        item.style.height = itemHeight + 'px';
        reelStrip.appendChild(item);
    });
    
    // Calculate final position (winner in middle of 3 visible items)
    const totalHeight = items.length * itemHeight;
    const finalPosition = totalHeight - (itemHeight * 2); // Winner in middle (2nd of 3 items)
    
    // Animate with easing (fast → slow)
    let startTime = null;
    let soundInterval = setInterval(() => playSpinSound(), 100);
    
    const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function: starts fast, ends slow (ease-out cubic)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        // Calculate current position
        const currentPosition = easeOut * finalPosition;
        reelStrip.style.transform = `translateY(-${currentPosition}px)`;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Animation complete
            clearInterval(soundInterval);
            
            setTimeout(() => {
                // Show final result
                slotBox.innerHTML = `<div class="slot-result-final">${finalWinner.cardId}</div>`;
                
                setTimeout(() => {
                    callback(finalWinner);
                }, 500);
            }, 300);
        }
    };
    
    requestAnimationFrame(animate);
}

function checkBatchComplete() {
    const allDone = currentSlots.every(slot => slot.status === 'done');
    
    if (allDone) {
        // Auto-announce after a short delay
        setTimeout(() => {
            announceWinners();
        }, 1000); // 1 second delay for dramatic effect
    }
}

// ============= ANNOUNCE WINNERS =============
function announceWinners() {
    const currentPrize = prizes[currentPrizeIndex];
    const batchWinners = currentSlots.map(slot => slot.winner);
    
    // Add to winners list
    allWinners[currentPrize.name].push(...batchWinners);
    currentPrize.winners.push(...batchWinners);
    
    // Show overlay with full info
    showWinnerOverlay(currentPrize, batchWinners);
}

// ============= UPDATE UI FUNCTIONS =============
function updatePrizeInfo() {
    if (prizes.length === 0 || currentPrizeIndex >= prizes.length) {
        document.getElementById('currentPrizeName').textContent = 'Đã hết giải';
        document.getElementById('currentPrizeCount').textContent = '🎉 Hoàn thành!';
        return;
    }

    const currentPrize = prizes[currentPrizeIndex];
    const totalDrawn = currentPrize.winners.length;
    
    document.getElementById('currentPrizeName').textContent = currentPrize.name;
    document.getElementById('currentPrizeCount').textContent = 
        `${currentPrize.type === 'special' ? '⭐ ' : ''}Lần ${currentPrize.currentBatchIndex + 1}/${currentPrize.batches.length} - ${currentPrize.batches[currentPrize.currentBatchIndex]} ô (Đã có ${totalDrawn}/${currentPrize.totalCount})`;
}

function updateWinnersList() {
    const container = document.getElementById('winnersContainer');
    
    if (Object.keys(allWinners).every(key => allWinners[key].length === 0)) {
        container.innerHTML = '<div class="no-winners">Chưa có người trúng giải</div>';
        return;
    }

    let html = '';
    prizes.forEach(prize => {
        const winners = allWinners[prize.name] || [];
        if (winners.length > 0) {
            html += `
                <div class="prize-section">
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
    });

    container.innerHTML = html;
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
    
    if (fileExtension === 'txt') {
        readTextFile(file);
    } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
        readExcelFile(file);
    } else {
        alert('Định dạng file không được hỗ trợ!');
        fileInfo.style.display = 'none';
    }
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
        alert('Lỗi khi đọc file!');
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
                alert('File Excel không có dữ liệu!');
                return;
            }
            
            excelHeaders = jsonData[0].map((header, index) => 
                header || `Cột ${String.fromCharCode(65 + index)}`
            );
            
            excelRawData = jsonData.slice(1).filter(row => 
                row.some(cell => cell != null && cell !== '')
            );
            
            if (excelRawData.length === 0) {
                alert('File Excel không có dữ liệu!');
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
        alert('Lỗi khi đọc file!');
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
        alert('Vui lòng chọn ít nhất 1 cột!');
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
            alert('Sau khi lọc không còn dữ liệu nào!');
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
        if (['txt', 'xlsx', 'xls'].includes(ext)) {
            processFile(file);
        } else {
            alert('Vui lòng chọn file .txt, .xlsx hoặc .xls');
        }
    }
});

// ============= INITIALIZE =============
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎰 Lucky Draw V3 đã sẵn sàng!');
    document.getElementById('slotGrid').innerHTML = '<div class="setup-message">Vui lòng vào Cài đặt để bắt đầu</div>';
});