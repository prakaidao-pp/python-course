/**
 * App Logic — Python Learning Platform 🐍
 * จัดการ Navigation, Mode Toggle, Content Loading
 */

// Unit data for sidebar navigation
const UNITS = [
  { id: 1, title: 'พื้นฐานการเขียนโปรแกรมและการเตรียมสภาพแวดล้อม', disabled: true },
  { id: 2, title: 'การวิเคราะห์และออกแบบกระบวนการทำงาน', disabled: true },
  { id: 3, title: 'ชนิดข้อมูล ตัวแปร และตัวดำเนินการ', disabled: true },
  { id: 4, title: 'โครงสร้างการควบคุมการทำงานของโปรแกรม', disabled: true },
  { id: '5-1', title: 'หน่วยที่ 5 (Part 1): ฟังก์ชัน (Functions)', slides: 18 },
  { id: '5-2', title: 'หน่วยที่ 5 (Part 2): โมดูล (Modules)', slides: 16 },
  { id: 6, title: 'การจัดการข้อมูลด้วย List และ Dictionary', disabled: true },
  { id: 7, title: 'การจัดการไฟล์และข้อผิดพลาด', disabled: true },
  { id: 8, title: 'การพัฒนาโปรแกรมประยุกต์', disabled: true },
  { id: 9, title: 'การนำเสนอผลงานและจรรยาบรรณวิชาชีพ', disabled: true }
];

class App {
  constructor() {
    this.currentUnit = '5-1';
    this.currentMode = 'slide'; // 'slide' or 'reading'
    this.sidebarOpen = false;
  }

  /**
   * เริ่มต้นแอป
   */
  init() {
    // Get unit from URL
    const params = new URLSearchParams(window.location.search);
    const unitParam = params.get('unit');
    if (unitParam) {
      this.currentUnit = unitParam;
    }

    // Load unit content
    this.loadUnit(this.currentUnit);

    // Setup event listeners
    this.setupEventListeners();
    this.updateTopbar();
    this.renderSidebar();
  }

  /**
   * โหลดเนื้อหาของหน่วยที่ระบุ
   */
  async loadUnit(unitId) {
    this.currentUnit = unitId;

    // Update URL
    try {
      const newUrl = `${window.location.pathname}?unit=${unitId}`;
      window.history.replaceState({}, '', newUrl);
    } catch (e) {
      console.warn("Could not update URL history state (running via file:// protocol)", e);
    }

    // Get unit data
    const unitData = this.getUnitData(unitId);
    if (!unitData) {
      console.error(`Unit ${unitId} not found`);
      return;
    }

    // Initialize slide engine
    slideEngine.init(unitData);

    // Generate reading content
    const readingBody = document.getElementById('readingBody');
    if (readingBody) {
      readingBody.innerHTML = slideEngine.generateReadingContent();
      // Highlight code in reading mode too
      if (typeof Prism !== 'undefined') {
        Prism.highlightAllUnder(readingBody);
      }
    }

    // Update header info
    this.updateTopbar();
    this.updateReadingHeader();

    // Set mode
    this.setMode(this.currentMode);
  }

  /**
   * ดึงข้อมูลสไลด์ของหน่วยที่ระบุ
   */
  getUnitData(unitId) {
    const unitModules = {
      '5-1': typeof unit5_1Data !== 'undefined' ? unit5_1Data : null,
      '5-2': typeof unit5_2Data !== 'undefined' ? unit5_2Data : null
    };
    return unitModules[unitId];
  }

  /**
   * สลับโหมดแสดงผล
   */
  setMode(mode) {
    this.currentMode = mode;

    const slideModeBtn = document.getElementById('slideModeBtn');
    const readingModeBtn = document.getElementById('readingModeBtn');

    // Reset all body mode classes first
    document.body.classList.remove('reading-mode');

    // Reset all toggle button states
    if (slideModeBtn) slideModeBtn.classList.remove('active');
    if (readingModeBtn) readingModeBtn.classList.remove('active');

    if (mode === 'slide') {
      if (slideModeBtn) slideModeBtn.classList.add('active');
    } else if (mode === 'reading') {
      document.body.classList.add('reading-mode');
      if (readingModeBtn) readingModeBtn.classList.add('active');

      // Update progress based on scroll
      this.updateReadingProgress();
    }
  }

  /**
   * อัพเดท Topbar
   */
  updateTopbar() {
    const unitInfo = UNITS.find(u => u.id === this.currentUnit);
    if (!unitInfo) return;

    const unitLabel = document.getElementById('topbarUnitLabel');
    const unitTitle = document.getElementById('topbarUnitTitle');

    if (unitLabel) {
      unitLabel.textContent = typeof unitInfo.id === 'string' && unitInfo.id.includes('-')
        ? `หน่วยที่ ${unitInfo.id.split('-')[0]} Part ${unitInfo.id.split('-')[1]}`
        : `หน่วยที่ ${unitInfo.id}`;
    }
    if (unitTitle) unitTitle.textContent = unitInfo.title.replace(/^หน่วยที่ \d+ \(Part \d+\): /, '');
  }

  /**
   * อัพเดท Reading Header
   */
  updateReadingHeader() {
    const unitInfo = UNITS.find(u => u.id === this.currentUnit);
    if (!unitInfo) return;

    const readingUnitLabel = document.getElementById('readingUnitLabel');
    const readingTitle = document.getElementById('readingTitle');
    const readingDesc = document.getElementById('readingDesc');

    if (readingUnitLabel) {
      readingUnitLabel.textContent = typeof unitInfo.id === 'string' && unitInfo.id.includes('-')
        ? `หน่วยที่ ${unitInfo.id.split('-')[0]} Part ${unitInfo.id.split('-')[1]}`
        : `หน่วยที่ ${unitInfo.id}`;
    }
    if (readingTitle) readingTitle.textContent = unitInfo.title.replace(/^หน่วยที่ \d+ \(Part \d+\): /, '');

    // Get subtitle from first slide
    const unitData = this.getUnitData(this.currentUnit);
    if (unitData && unitData[0] && readingDesc) {
      readingDesc.textContent = unitData[0].subtitle || '';
    }
  }

  /**
   * อัพเดท Reading progress
   */
  updateReadingProgress() {
    const progressFill = document.getElementById('progressFill');
    if (!progressFill) return;

    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;

    progressFill.style.width = `${scrolled}%`;
  }

  /**
   * สร้าง Sidebar
   */
  renderSidebar() {
    const unitList = document.getElementById('sidebarUnitList');
    if (!unitList) return;

    unitList.innerHTML = UNITS.map(unit => {
      if (unit.disabled) {
        return `
          <li class="sidebar__unit-item sidebar__unit-item--disabled">
            <span class="sidebar__unit-link disabled">
              <span class="sidebar__unit-num">${unit.id}</span>
              <span class="sidebar__unit-name">${unit.title} <span class="sidebar__coming-soon">(เร็วๆ นี้)</span></span>
            </span>
          </li>
        `;
      }
      return `
        <li class="sidebar__unit-item">
          <a href="?unit=${unit.id}" 
             class="sidebar__unit-link ${unit.id === this.currentUnit ? 'active' : ''}"
             onclick="app.switchUnit('${unit.id}'); return false;">
            <span class="sidebar__unit-num">${unit.id}</span>
            <span class="sidebar__unit-name">${unit.title}</span>
          </a>
        </li>
      `;
    }).join('');
  }

  /**
   * เปลี่ยนหน่วย
   */
  switchUnit(unitId) {
    this.loadUnit(unitId);
    this.closeSidebar();
    this.renderSidebar();
    window.scrollTo(0, 0);
  }

  /**
   * เปิด Sidebar
   */
  openSidebar() {
    this.sidebarOpen = true;
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('open');
  }

  /**
   * ปิด Sidebar
   */
  closeSidebar() {
    this.sidebarOpen = false;
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
  }

  /**
   * Toggle Sidebar
   */
  toggleSidebar() {
    if (this.sidebarOpen) {
      this.closeSidebar();
    } else {
      this.openSidebar();
    }
  }

  /**
   * ตั้งค่า Event Listeners
   */
  setupEventListeners() {
    // Mode toggle
    const slideModeBtn = document.getElementById('slideModeBtn');
    const readingModeBtn = document.getElementById('readingModeBtn');

    if (slideModeBtn) {
      slideModeBtn.addEventListener('click', () => this.setMode('slide'));
    }
    if (readingModeBtn) {
      readingModeBtn.addEventListener('click', () => this.setMode('reading'));
    }

    // Slide nav
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (prevBtn) prevBtn.addEventListener('click', () => slideEngine.prev());
    if (nextBtn) nextBtn.addEventListener('click', () => slideEngine.next());

    // Sidebar
    const menuBtn = document.getElementById('menuBtn');
    const sidebarClose = document.getElementById('sidebarClose');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    if (menuBtn) menuBtn.addEventListener('click', () => this.toggleSidebar());
    if (sidebarClose) sidebarClose.addEventListener('click', () => this.closeSidebar());
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', () => this.closeSidebar());

    // Fullscreen
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    if (fullscreenBtn) {
      fullscreenBtn.addEventListener('click', () => slideEngine.toggleFullscreen());
    }

    // Scroll progress for reading mode
    window.addEventListener('scroll', () => {
      if (this.currentMode === 'reading') {
        this.updateReadingProgress();
      }
    });

    // Handle next/prev unit
    document.addEventListener('keydown', (e) => {
      if (e.key === 'n' && e.altKey) {
        e.preventDefault();
        const activeUnits = UNITS.filter(u => !u.disabled);
        const currentIndex = activeUnits.findIndex(u => u.id === this.currentUnit);
        if (currentIndex < activeUnits.length - 1) {
          this.switchUnit(activeUnits[currentIndex + 1].id);
        }
      }
      if (e.key === 'p' && e.altKey) {
        e.preventDefault();
        const activeUnits = UNITS.filter(u => !u.disabled);
        const currentIndex = activeUnits.findIndex(u => u.id === this.currentUnit);
        if (currentIndex > 0) {
          this.switchUnit(activeUnits[currentIndex - 1].id);
        }
      }
    });
  }
}

// Global instance
const app = new App();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
