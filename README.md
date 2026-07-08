# Scratch Desktop 3.32.0 (Ubuntu)

Bản build tùy chỉnh của Scratch Desktop dành cho Ubuntu, nhằm khắc phục một số hạn chế của bản Desktop gốc.

Version: 3.32.0
Repository:
https://github.com/scratchfoundation/scratch-desktop

## Thay đổi

* Hoàn thiện bản dịch tiếng Việt (bổ sung các chuỗi còn thiếu).
* Việt hóa và bổ sung nội dung cửa sổ **About**.
* Sửa lỗi biểu tượng không hiển thị đúng khi ghim ứng dụng lên Dock trên GNOME Wayland.
* Bổ sung hỗ trợ build gói `.deb`.

## Các tệp đã chỉnh sửa

### scratch-l10n

* `editor/interface/vi.json`

### scratch-desktop

* `scripts/electron-builder-wrapper.js`
* `src/main/index.js`
* `src/renderer/about.jsx`
* `src/renderer/about.css`
* `package.json`

## Gói phát hành

* `scratch-desktop_3.32.0_amd64.deb`

## Môi trường build

* Ubuntu 26.04 LTS
* Node.js 22.23.1
* Yarn 1.22.22
