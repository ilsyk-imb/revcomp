# REVCOMP

주어진 FASTA 시퀀스의 Reverse Complement(역상보) 서열을 출력해주는 웹 도구입니다.

## 기능

- FASTA 형식(또는 순수 서열)의 DNA 시퀀스를 입력
- 입력한 서열의 Reverse Complement 서열을 즉시 출력
  - Reverse: 서열을 3' → 5' 방향으로 뒤집기
  - Complement: A↔T, C↔G 염기 치환

## 기술 스택

- Frontend: React (Create React App)

## 시작하기

```bash
cd frontend
npm install
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 프로젝트 구조

```
REVCOMP/
└── frontend/   # React 앱
```
