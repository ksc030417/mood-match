import { useEffect, useState } from "react";

// 매일 질문 + 감정
  const dailyQnA = [
    {
      question: "오늘 나에게 맞는 감정은?",
      moods: [
        { mood: "기쁨", advice: "오늘의 긍정 에너지를 주변과 나누어보세요!" },
        { mood: "슬픔", advice: "슬픈 감정도 자연스러운 거예요. 잠시 쉬어가도 괜찮아요." },
        { mood: "짜증", advice: "깊게 숨을 쉬고, 나를 괴롭히는 일을 잠시 내려놓아보세요." },
        { mood: "피곤", advice: "충분한 휴식이 필요해요. 오늘은 일찍 쉬어보는 게 어때요?" },
      ],
    },
    {
      question: "당신의 마음 날씨는 어떤가요?",
      moods: [
      { mood: "맑음", advice: "맑은 마음으로 오늘을 즐겨보세요"},
      { mood: "흐림", advice: "조금 답답할 수 있지만, 곧 맑아질 거예요"},
      { mood: "비", advice: "감정의 비가 내릴 땐 따뜻한 음악이나 차 한잔이 좋아요"},
      { mood: "폭풍", advice: "지나가는 폭풍일 뿐이에요. 당신은 충분히 이겨낼 수 있어요"},
      ]
    },
  ];


  // 오늘의 명언
  const quotes = [
    "성공은 최선을 다한 뒤에 따라오는 것이다.",
    "하루하루를 마지막 날처럼 살아라.",
    "천천히 가도 멈추지 말라.",
    "작은 변화가 큰 결과를 만든다.",
    "당신이 할 수 있다고 믿으면 절반은 이미 이룬 것이다.",
  ];
  
export default function  useHomeQuestion (){
  const [todayQuestion, setTodayQuestion] = useState(); // 오늘의 질문
  const [todayQuote, setTodayQuote] = useState(""); // 오늘의 명언


  //오늘의 질문, 명언 날짜별로 생성
  useEffect(() => {
    const today = new Date();
    const dayIndex = today.getDate() - 1;
    const questionIndex = dayIndex % dailyQnA.length;
    const quoteIndex = dayIndex % quotes.length;
  
    setTodayQuestion(dailyQnA[questionIndex]);
    setTodayQuote(quotes[quoteIndex]);
  }, []);
  
  return { todayQuestion, todayQuote };
}