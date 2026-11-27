# SUYOUNG. Portfolio

웹퍼블리셔 최수영의 포트폴리오 사이트입니다.

## 구조

```
├── index.html
├── favicon.ico
├── css/
│   ├── reset.css
│   └── style.css      # 디자인 토큰(:root) + 섹션별 스타일
├── js/
│   └── main.js        # initHeader / initHero / initTplSwiper / initViewerModal ...
└── img/
    ├── hero-video.mp4
    ├── og-image.jpg   # 공유 이미지 1200×630
    ├── favicon/
    ├── web-*.webp     # 홈페이지 디자인 (썸네일: *-th.webp)
    └── dp-*.webp      # 상세페이지 (썸네일: *-th.webp)
```

## GitHub Pages 배포

1. 이 폴더 전체를 새 저장소에 올립니다.
2. 저장소 **Settings → Pages → Branch: `main` / `(root)`** 를 선택하고 저장합니다.
3. 잠시 후 `https://<아이디>.github.io/<저장소명>/` 에서 확인할 수 있습니다.
4. 배포 주소가 정해지면 `index.html`의 `og:image` 값을 절대 주소로 바꿔주세요.
