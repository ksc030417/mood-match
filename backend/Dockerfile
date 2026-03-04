# Node.js 공식 이미지 사용
FROM node:20

# 작업 디렉터리 설정
WORKDIR /app

# package.json 복사
COPY package*.json ./

# 의존성 설치
RUN npm install

# 나머지 모든 코드 복사
COPY . .

# 환경변수
ENV NODE_ENV=production

# 서버 포트 열기
EXPOSE 8080

# 실행 명령
CMD ["node", "server.js"]
