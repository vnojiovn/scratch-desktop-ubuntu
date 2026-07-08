# Scratch Desktop 3.32.0 - Ubuntu 26.04 LTS

## Thông tin môi trường

- Ubuntu: 26.04 LTS
- NodeJS: 22.23.1
- Yarn: 1.22.22

---

## Phiên bản dự án

### Scratch Desktop

Version: 3.32.0

Repository:
https://github.com/scratchfoundation/scratch-desktop

---

### Scratch Editor

Repository:
https://github.com/scratchfoundation/scratch-editor

Commit:

23dbcf6adca5e750fdbfce28f8f2939ffdefda94

Tag:

v13.7.4-svg

Branch làm việc:

scratch-desktop-work

---

### Scratch L10N

Repository:
https://github.com/scratchfoundation/scratch-l10n

Tag:

v6.1.72

---

## Các tệp đã chỉnh sửa

### scratch-l10n

editor/interface/vi.json

Nội dung:
- Việt hóa giao diện.
- Bổ sung các chuỗi còn thiếu.
- Ví dụ:
  - gui.menuBar.settings
  - gui.sharedMessages.loadFromComputerTitle

---

### scratch-desktop

package.json

Chỉnh sửa:
- author

---

scripts/electron-builder-wrapper.js

Chỉnh sửa:
- Thêm hỗ trợ build gói .deb

---

src/main/index.js

Chỉnh sửa:
- app.setDesktopName('scratch-desktop.desktop');

Mục đích:
- GNOME Wayland hiển thị đúng biểu tượng trên Dock.

---

src/renderer/about.jsx

Chỉnh sửa:
- Việt hóa cửa sổ About.
- Điều chỉnh nội dung hiển thị.

---

src/renderer/about.css

Chỉnh sửa:
- Điều chỉnh giao diện cửa sổ About.

---

## Không chỉnh sửa

scratch-editor

Chỉ thực hiện:

- npm install
- npm run build
- npm pack

Không sửa bất kỳ tệp mã nguồn nào.

---

## Quy trình build

scratch-l10n
    ↓
Sửa vi.json
    ↓
npm run build
    ↓
npm pack
    ↓
scratch-editor
    ↓
npm install scratch-l10n-6.1.72.tgz
    ↓
npm run build
    ↓
packages/scratch-gui
    ↓
npm pack
    ↓
scratch-desktop
    ↓
npm install scratch-scratch-gui-13.7.4-svg.tgz
    ↓
npm run dist
    ↓
scratch-desktop_3.32.0_amd64.deb

---

## Gói đã build

scratch-desktop_3.32.0_amd64.deb

---

## Ghi chú

- Chỉ cần 3 repository:
  - scratch-l10n
  - scratch-editor
  - scratch-desktop

- Không cần clone repository scratch-gui riêng.

- Khi cần cập nhật bản dịch:
  1. Sửa vi.json.
  2. Build scratch-l10n.
  3. Build scratch-editor.
  4. Build scratch-desktop.
