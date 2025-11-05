<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# AI 하루 정리 플래너

AI 기반 일정 관리 및 계획 애플리케이션입니다.

View your app in AI Studio: https://ai.studio/apps/temp/5

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key:
   ```bash
   GEMINI_API_KEY=your_api_key_here
   ```
3. Run the app:
   ```bash
   npm run dev
   ```

## GitHub Pages 배포하기

### 1. GitHub Repository 준비

1. GitHub에서 새 repository를 생성하거나 기존 repository를 사용합니다.
2. 프로젝트를 GitHub에 push합니다:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo-name.git
   git push -u origin main
   ```

### 2. GitHub Secrets 설정

1. GitHub repository 페이지에서 **Settings** → **Secrets and variables** → **Actions**로 이동합니다.
2. **New repository secret**을 클릭합니다.
3. Name: `GEMINI_API_KEY`
4. Secret: Gemini API 키를 입력합니다.
5. **Add secret**을 클릭합니다.

### 3. GitHub Pages 활성화

1. GitHub repository 페이지에서 **Settings** → **Pages**로 이동합니다.
2. **Source**에서 **GitHub Actions**를 선택합니다.
3. 저장하면 자동으로 배포가 시작됩니다.

### 4. 배포 확인

- `main` 브랜치에 push하면 자동으로 빌드 및 배포가 시작됩니다.
- 배포 완료 후 `https://your-username.github.io/your-repo-name/`에서 확인할 수 있습니다.
- 배포 상태는 **Actions** 탭에서 확인할 수 있습니다.

### 참고사항

- 배포가 완료되기까지 몇 분 정도 소요될 수 있습니다.
- 첫 배포 후에는 URL이 생성되는데 시간이 걸릴 수 있습니다.
- API 키는 GitHub Secrets에 안전하게 저장되며, 빌드 시에만 사용됩니다.
