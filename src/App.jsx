import React, { useState, useEffect } from "react";
import {
  Heart,
  Sparkles,
  Calendar,
  Send,
  Wand2,
  BookHeart,
  Camera,
  Compass,
  Crown,
  Target,
  Dice5,
  Edit3,
  X,
} from "lucide-react";

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Poppins', sans-serif;
  overflow-x: hidden;
}

/* ================= MOTION CUTE BACKGROUND ================= */

.animated-bg {
  position: fixed;
  inset: 0;
  background:
    radial-gradient(circle at 20% 25%, rgba(255, 143, 214, 0.8), transparent 32%),
    radial-gradient(circle at 80% 20%, rgba(153, 102, 255, 0.8), transparent 35%),
    radial-gradient(circle at 70% 85%, rgba(83, 188, 255, 0.75), transparent 34%),
    linear-gradient(135deg, #ff9bd8 0%, #8b6bff 45%, #64c7ff 100%);
  z-index: -1;
  overflow: hidden;
}

.bg-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.7;
  animation: glowMove 18s ease-in-out infinite;
}

.bg-glow.one {
  width: 420px;
  height: 420px;
  background: #ff7acb;
  top: 5%;
  left: -8%;
}

.bg-glow.two {
  width: 460px;
  height: 460px;
  background: #8f7bff;
  right: -8%;
  top: 18%;
  animation-delay: 5s;
}

.bg-glow.three {
  width: 430px;
  height: 430px;
  background: #52d8ff;
  bottom: -12%;
  left: 35%;
  animation-delay: 9s;
}

@keyframes glowMove {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(80px, -45px) scale(1.08); }
  66% { transform: translate(-55px, 65px) scale(0.95); }
}

.motion-cloud {
  position: absolute;
  width: 220px;
  height: 72px;
  background: rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  filter: blur(1px);
  animation: cloudFloat 28s linear infinite;
}

.motion-cloud::before,
.motion-cloud::after {
  content: "";
  position: absolute;
  background: rgba(255, 255, 255, 0.38);
  border-radius: 50%;
}

.motion-cloud::before {
  width: 95px;
  height: 95px;
  top: -45px;
  left: 35px;
}

.motion-cloud::after {
  width: 120px;
  height: 120px;
  top: -65px;
  right: 28px;
}

.motion-cloud.c1 {
  left: -260px;
  top: 16%;
}

.motion-cloud.c2 {
  left: -320px;
  top: 72%;
  animation-delay: 10s;
  transform: scale(1.15);
}

.motion-cloud.c3 {
  left: -280px;
  top: 48%;
  animation-delay: 18s;
  transform: scale(0.85);
}

@keyframes cloudFloat {
  from { translate: -10vw 0; }
  to { translate: 125vw 0; }
}

.floating-bg-item {
  position: absolute;
  pointer-events: none;
  user-select: none;
  animation: cuteFloat 8s ease-in-out infinite;
  filter: drop-shadow(0 8px 15px rgba(255, 80, 160, 0.35));
}

.floating-bg-item.heart1 { top: 14%; left: 12%; font-size: 54px; animation-delay: 0s; }
.floating-bg-item.heart2 { top: 28%; right: 9%; font-size: 62px; animation-delay: 1.4s; }
.floating-bg-item.heart3 { bottom: 16%; left: 14%; font-size: 42px; animation-delay: 2.5s; }
.floating-bg-item.heart4 { bottom: 26%; right: 12%; font-size: 48px; animation-delay: 3.7s; }
.floating-bg-item.heart5 { top: 54%; left: 5%; font-size: 34px; animation-delay: 4.5s; }
.floating-bg-item.heart6 { top: 10%; right: 22%; font-size: 36px; animation-delay: 5.2s; }

@keyframes cuteFloat {
  0%, 100% { transform: translateY(0) rotate(-6deg) scale(1); opacity: 0.85; }
  50% { transform: translateY(-28px) rotate(8deg) scale(1.08); opacity: 1; }
}

.sparkle {
  position: absolute;
  color: white;
  font-size: 22px;
  opacity: 0.8;
  animation: sparkleTwinkle 2.8s ease-in-out infinite;
}

.sparkle.s1 { top: 10%; left: 25%; animation-delay: 0s; }
.sparkle.s2 { top: 22%; right: 25%; animation-delay: .7s; }
.sparkle.s3 { top: 58%; right: 18%; animation-delay: 1.2s; }
.sparkle.s4 { bottom: 12%; left: 30%; animation-delay: 1.7s; }
.sparkle.s5 { top: 72%; left: 8%; animation-delay: 2.1s; }
.sparkle.s6 { bottom: 28%; right: 6%; animation-delay: 2.5s; }

@keyframes sparkleTwinkle {
  0%, 100% { transform: scale(0.7) rotate(0deg); opacity: 0.25; }
  50% { transform: scale(1.35) rotate(20deg); opacity: 1; }
}

.shooting-star {
  position: absolute;
  width: 140px;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.9), transparent);
  animation: shoot 6s linear infinite;
  opacity: 0;
}

.shooting-star.st1 {
  top: 12%;
  left: 4%;
}

.shooting-star.st2 {
  top: 34%;
  right: 8%;
  animation-delay: 2.8s;
}

@keyframes shoot {
  0% { transform: translate(-120px, -40px) rotate(-25deg); opacity: 0; }
  12% { opacity: 1; }
  35% { transform: translate(280px, 110px) rotate(-25deg); opacity: 0; }
  100% { opacity: 0; }
}

/* ================= MAIN LAYOUT ================= */

.premium-container {
  min-height: 100vh;
  padding: 60px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.home-header-premium,
.content-card-premium {
  position: relative;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(22px);
  border-radius: 40px;
  padding: 60px 50px;
  max-width: 700px;
  width: 100%;
  text-align: center;
  box-shadow: 0 30px 90px rgba(63, 38, 122, 0.35);
  border: 1px solid rgba(255,255,255,0.6);
}

.home-header-premium {
  margin-bottom: 55px;
}

.floating-hearts-premium {
  position: absolute;
  top: -25px;
  left: 0;
  right: 0;
  height: 50px;
  pointer-events: none;
}

.floating-heart-premium {
  position: absolute;
  font-size: 32px;
  animation: headerHeartFloat 4s ease-in-out infinite;
}

.floating-heart-premium:nth-child(1) { left: 8%; }
.floating-heart-premium:nth-child(2) { left: 22%; animation-delay: .7s; }
.floating-heart-premium:nth-child(3) { left: 42%; animation-delay: 1.4s; }
.floating-heart-premium:nth-child(4) { left: 62%; animation-delay: 2.1s; }
.floating-heart-premium:nth-child(5) { left: 82%; animation-delay: 2.8s; }

@keyframes headerHeartFloat {
  0%,100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-18px) scale(1.15); }
}

.logo-container {
  width: 90px;
  height: 90px;
  margin: 0 auto 25px;
}

.main-heart-icon-premium {
  width: 90px;
  height: 90px;
  color: #f5579c;
  filter: drop-shadow(0 0 18px rgba(245, 87, 156, .45));
  animation: heartPulse 2s ease-in-out infinite;
}

@keyframes heartPulse {
  0%,100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.display-title-premium {
  font-size: 56px;
  font-weight: 900;
  background: linear-gradient(135deg, #5f6eea, #8b5dd8, #ec5bbd);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 12px;
}

.tagline-premium {
  font-size: 20px;
  color: #999;
  margin-bottom: 45px;
  font-weight: 500;
}

.name-inputs-premium {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  flex-wrap: wrap;
}

.input-wrapper-premium {
  flex: 1;
  min-width: 180px;
  max-width: 240px;
}

.premium-input {
  width: 100%;
  padding: 18px 25px;
  border: 2px solid rgba(155, 119, 255, .25);
  border-radius: 20px;
  font-size: 17px;
  font-weight: 500;
  color: #333;
  background: rgba(255,255,255,.78);
  text-align: center;
  font-family: 'Poppins', sans-serif;
  outline: none;
  box-shadow: 0 8px 24px rgba(111, 90, 190, .12);
}

.premium-input:focus {
  border-color: #a36cff;
  background: white;
  box-shadow: 0 12px 32px rgba(163,108,255,.28);
}

.hearts-separator-premium {
  font-size: 36px;
  display: inline-block;
  animation: heartBeat 1.5s ease-in-out infinite;
}

@keyframes heartBeat {
  0%,100% { transform: scale(1); }
  25% { transform: scale(1.2); }
}

.games-grid-premium {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  max-width: 1000px;
  width: 100%;
}

.game-card-premium {
  position: relative;
  border-radius: 25px;
  padding: 40px 25px;
  text-align: center;
  cursor: pointer;
  transition: .3s;
  box-shadow: 0 18px 45px rgba(66, 41, 132, .25);
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.45);
}

.game-card-premium:hover {
  transform: translateY(-10px) scale(1.02);
}

.game-card-premium.disabled {
  cursor: not-allowed;
  opacity: .5;
  filter: grayscale(1);
}

.card-content-premium {
  position: relative;
  z-index: 1;
}

.card-icon-premium svg {
  width: 56px;
  height: 56px;
  color: white;
  margin-bottom: 20px;
}

.card-title-premium {
  font-size: 20px;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
}

.card-desc-premium {
  color: rgba(255,255,255,.9);
}

.back-btn-premium {
  position: absolute;
  top: 30px;
  left: 30px;
  padding: 12px 25px;
  background: rgba(255,255,255,.24);
  border: 1px solid rgba(255,255,255,.45);
  border-radius: 15px;
  color: white;
  font-weight: 700;
  cursor: pointer;
  z-index: 10;
  backdrop-filter: blur(12px);
}

.icon-large-premium,
.beating-heart-premium {
  width: 100px;
  height: 100px;
  color: #667eea;
  margin: 0 auto 25px;
}

.beating-heart-premium {
  color: #f5579c;
  animation: heartPulse 1.5s infinite;
}

.question-title-premium,
.view-title-premium {
  font-size: 42px;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 12px;
}

.question-text-premium {
  font-size: 26px;
  color: #666;
  margin-bottom: 35px;
}

.view-subtitle-premium {
  font-size: 20px;
  color: #999;
  margin-bottom: 35px;
}

.btn-group-premium,
.btn-row-premium,
.truth-dare-choice-row {
  display: flex;
  gap: 18px;
  justify-content: center;
  flex-wrap: wrap;
}

.yes-btn-premium,
.no-btn-premium,
.premium-btn,
.truth-choice-btn,
.dare-choice-btn {
  padding: 16px 32px;
  border: none;
  border-radius: 18px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  font-family: 'Poppins', sans-serif;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: .25s;
}

.yes-btn-premium {
  padding: 22px 45px;
  background: linear-gradient(135deg, #f093fb, #f5576c);
  color: white;
  font-size: 26px;
}

.no-btn-premium {
  padding: 22px 45px;
  background: #eee;
  color: #999;
  font-size: 26px;
  border: 2px solid #ddd;
}

.primary-premium {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.secondary-premium {
  background: #eee;
  color: #333;
}

.large-btn-premium {
  padding: 22px 45px;
  font-size: 19px;
}

.btn-icon-sm {
  width: 20px;
  height: 20px;
}

.result-box-premium,
.letter-box-premium,
.poem-box-premium,
.idea-box-premium,
.story-box-premium {
  background: linear-gradient(135deg, rgba(248,249,250,.9), rgba(233,236,239,.9));
  border-radius: 25px;
  padding: 35px;
  margin-bottom: 25px;
  text-align: left;
}

.letter-text-premium,
.idea-text-premium,
.story-text-premium,
.poem-line-premium {
  font-size: 17px;
  color: #333;
  line-height: 1.9;
  white-space: pre-wrap;
}

.poem-line-premium {
  font-style: italic;
  margin-bottom: 10px;
}

.tod-badge-premium {
  display: inline-block;
  padding: 10px 25px;
  border-radius: 25px;
  color: white;
  font-weight: 800;
  margin-bottom: 22px;
}

.tod-badge-premium.truth {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
}

.tod-badge-premium.dare {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.tod-question-premium {
  font-size: 22px;
  color: #333;
  font-weight: 600;
  line-height: 1.7;
  margin-bottom: 25px;
}

.truth-choice-btn {
  min-width: 180px;
  padding: 22px 34px;
  font-size: 20px;
  color: white;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  box-shadow: 0 14px 32px rgba(79, 172, 254, .35);
}

.dare-choice-btn {
  min-width: 180px;
  padding: 22px 34px;
  font-size: 20px;
  color: white;
  background: linear-gradient(135deg, #f093fb, #f5576c);
  box-shadow: 0 14px 32px rgba(245, 87, 108, .35);
}

.truth-choice-btn:hover,
.dare-choice-btn:hover,
.premium-btn:hover {
  transform: translateY(-3px);
}

.letter-textarea-premium {
  width: 100%;
  padding: 25px;
  border: 2px solid rgba(102,126,234,.2);
  border-radius: 20px;
  font-size: 17px;
  line-height: 1.9;
  font-family: 'Poppins', sans-serif;
  resize: vertical;
  margin-bottom: 20px;
}

.modal-overlay-premium {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.75);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content-premium {
  background: white;
  border-radius: 35px;
  max-width: 550px;
  width: 100%;
  box-shadow: 0 40px 100px rgba(0,0,0,.4);
}

.modal-header-premium {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 35px 35px 25px;
  border-bottom: 1px solid #eee;
}

.modal-title-premium {
  font-size: 26px;
  font-weight: 800;
}

.modal-close-premium {
  background: none;
  border: none;
  cursor: pointer;
}

.modal-body-premium,
.modal-footer-premium {
  padding: 35px;
}

.whatsapp-input-premium {
  width: 100%;
  padding: 18px 25px;
  border: 2px solid rgba(102,126,234,.2);
  border-radius: 18px;
  font-size: 17px;
}

.crown-premium {
  width: 120px;
  height: 120px;
  color: #ffd700;
  margin-bottom: 25px;
}

.celebrate-title-premium {
  font-size: 52px;
  font-weight: 900;
  color: #f5576c;
}

.celebrate-text-premium {
  font-size: 22px;
  color: #666;
  margin-bottom: 35px;
}

.spinner-premium {
  width: 22px;
  height: 22px;
  border: 3px solid rgba(255,255,255,.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spinPremium .8s linear infinite;
}

@keyframes spinPremium {
  to { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .premium-container { padding: 40px 18px; }
  .display-title-premium { font-size: 40px; }
  .games-grid-premium { grid-template-columns: repeat(2, 1fr); }
  .home-header-premium,
  .content-card-premium { padding: 40px 30px; }
  .name-inputs-premium { flex-direction: column; }
  .input-wrapper-premium { max-width: 100%; width: 100%; }
}

@media (max-width: 520px) {
  .games-grid-premium { grid-template-columns: 1fr; }
  .back-btn-premium { top: 16px; left: 16px; }
}
`;

export default function LuxuryRomanceApp() {
  const [currentView, setCurrentView] = useState("home");
  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");

  const [generationsToday, setGenerationsToday] = useState(0);
  const MAX_FREE_GENERATIONS = 3;

  const [noButtonSize, setNoButtonSize] = useState(1);
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [noClicks, setNoClicks] = useState(0);
  const [dateAccepted, setDateAccepted] = useState(false);

  const [loveLetter, setLoveLetter] = useState("");
  const [isEditingLetter, setIsEditingLetter] = useState(false);
  const [editedLetter, setEditedLetter] = useState("");
  const [lovePoem, setLovePoem] = useState("");
  const [dateIdea, setDateIdea] = useState("");
  const [loveStory, setLoveStory] = useState("");
  const [loading, setLoading] = useState(false);

  const [truthOrDare, setTruthOrDare] = useState(null);

  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [contentToSend, setContentToSend] = useState("");
  const [contentTitle, setContentTitle] = useState("");

  useEffect(() => {
    const styleId = "luxury-romance-styles";

    if (!document.getElementById(styleId)) {
      const styleElement = document.createElement("style");
      styleElement.id = styleId;
      styleElement.textContent = styles;
      document.head.appendChild(styleElement);
    }

    return () => {
      const styleElement = document.getElementById(styleId);
      if (styleElement) styleElement.remove();
    };
  }, []);

  useEffect(() => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem("lastGenerationDate");
    const storedCount = parseInt(localStorage.getItem("generationsToday") || "0");

    if (stored !== today) {
      setGenerationsToday(0);
      localStorage.setItem("lastGenerationDate", today);
      localStorage.setItem("generationsToday", "0");
    } else {
      setGenerationsToday(storedCount);
    }
  }, []);

  const checkGenerationLimit = () => generationsToday < MAX_FREE_GENERATIONS;

  const incrementGenerationCount = () => {
    const newCount = generationsToday + 1;
    setGenerationsToday(newCount);
    localStorage.setItem("generationsToday", newCount.toString());
  };

  const yesTexts = [
    "Yes! 💖",
    "Definitely! 🥰",
    "Obviously! 😍",
    "Of course! 💕",
    "Always! 💗",
    "Absolutely! ✨",
    "Yes yes yes! 💘",
    "Without a doubt! 💝",
    "Forever yes! 🌹",
    "A thousand times yes! 👑",
  ];

  const noMessages = [
    "Are you sure? 🥺",
    "Really? Please? 💕",
    "Just one date? 🌹",
    "I promise it'll be amazing! ✨",
    "Give me a chance? 💖",
    "Pretty please? 🥰",
    "Think about it... 💭",
    "You know you want to! 😊",
  ];

  const generateAIContent = async (prompt, setter) => {
    if (!checkGenerationLimit()) {
      setter(
        `⏰ Daily limit reached! You've used all ${MAX_FREE_GENERATIONS} free generations today.\n\n💎 Come back tomorrow for more, or upgrade to Premium for unlimited access! ✨`
      );
      return;
    }

    setLoading(true);

    const apiKey = import.meta.env.VITE_GROQ_API_KEY;
    const model = import.meta.env.VITE_GROQ_MODEL || "llama-3.3-70b-versatile";

    if (!apiKey) {
      setter("⚠️ Please add your Groq API key to the .env file!");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: "system",
              content:
                "You are a romantic, creative AI that writes beautiful, heartfelt content. Be emotional, sincere, and deeply romantic.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.8,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "API request failed");
      }

      const data = await response.json();
      const content =
        data.choices?.[0]?.message?.content || "Failed to generate content. Please try again! 💕";

      setter(content);
      incrementGenerationCount();
    } catch (error) {
      setter("❌ Something went wrong. Please try again!\n\nError: " + error.message);
    }

    setLoading(false);
  };

  const generateLoveLetter = () => {
    const prompt = `Write a beautiful, romantic love letter from ${yourName} to ${partnerName}. Make it deeply personal, emotional, and heartfelt. Keep it around 200 words.`;
    generateAIContent(prompt, (content) => {
      setLoveLetter(content);
      setEditedLetter(content);
      setIsEditingLetter(false);
    });
  };

  const generateLovePoem = () => {
    const prompt = `Write a beautiful romantic poem from ${yourName} for ${partnerName}. Keep it 12-16 lines.`;
    generateAIContent(prompt, setLovePoem);
  };

  const generateDateIdea = () => {
    const prompt = `Suggest a creative, romantic date idea for ${yourName} and ${partnerName}. Include specific details.`;
    generateAIContent(prompt, setDateIdea);
  };

  const generateLoveStory = () => {
    const prompt = `Write a short beautiful romantic story about ${yourName} and ${partnerName}. Keep it around 150 words.`;
    generateAIContent(prompt, setLoveStory);
  };

  const generateTruthOrDare = (selectedType) => {
    const truths = [
      "What is your favorite memory of us together?",
      "When did you first realize you had feelings for me?",
      "What is something you have always wanted to tell me but have not?",
      "What do you love most about our relationship?",
      "What is your dream date with me?",
      "What is one thing I do that makes you smile every time?",
      "If you could relive one moment with me, what would it be?",
      "What is your favorite thing about me?",
      "What is one promise you want us to keep forever?",
      "What is one cute habit of mine that you secretly love?",
    ];

    const dares = [
      "Give me a 30-second hug right now 🤗",
      "Tell me three things you love about me 💕",
      "Send me a voice message saying 'I love you' in a cute voice 😄",
      "Plan a surprise date for us this week 📅",
      "Write me a short love note and hide it for me to find 💌",
      "Dance with me to our favorite song 💃🕺",
      "Cook or order my favorite meal for our next date 🍝",
      "Take a silly selfie with me right now 📸",
      "Hold my hand and say one sweet thing to me 🥺",
      "Give me a cute nickname and use it for the rest of the day 💖",
    ];

    const questions = selectedType === "truth" ? truths : dares;
    const question = questions[Math.floor(Math.random() * questions.length)];

    setTruthOrDare({ type: selectedType, question });
  };

  const handleNoClick = () => {
    setNoClicks((prev) => prev + 1);
    setNoButtonSize((prev) => Math.max(0.2, prev - 0.2));
    setYesButtonSize((prev) => prev + 0.35);
  };

  const openWhatsAppModal = (content, title) => {
    setContentToSend(content);
    setContentTitle(title);
    setShowWhatsAppModal(true);
  };

  const sendToWhatsApp = () => {
    if (!whatsappNumber.trim()) {
      alert("Please enter a WhatsApp number!");
      return;
    }

    const phoneNumber = whatsappNumber.replace(/\D/g, "");
    const message = `${contentTitle}\n\n${contentToSend}\n\n- With all my love, ${yourName}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");

    setShowWhatsAppModal(false);
    setWhatsappNumber("");
  };

  const saveLetter = () => {
    setLoveLetter(editedLetter);
    setIsEditingLetter(false);
  };

  const cancelEdit = () => {
    setEditedLetter(loveLetter);
    setIsEditingLetter(false);
  };

  const AnimatedBackground = () => (
    <div className="animated-bg">
      <div className="bg-glow one" />
      <div className="bg-glow two" />
      <div className="bg-glow three" />

      <div className="motion-cloud c1" />
      <div className="motion-cloud c2" />
      <div className="motion-cloud c3" />

      <div className="floating-bg-item heart1">💖</div>
      <div className="floating-bg-item heart2">💗</div>
      <div className="floating-bg-item heart3">💕</div>
      <div className="floating-bg-item heart4">💘</div>
      <div className="floating-bg-item heart5">💝</div>
      <div className="floating-bg-item heart6">💞</div>

      <div className="sparkle s1">✦</div>
      <div className="sparkle s2">✨</div>
      <div className="sparkle s3">✧</div>
      <div className="sparkle s4">✨</div>
      <div className="sparkle s5">✦</div>
      <div className="sparkle s6">✧</div>

      <div className="shooting-star st1" />
      <div className="shooting-star st2" />
    </div>
  );

  const GameCardPremium = ({ icon, title, description, gradient, onClick, disabled }) => (
    <div
      className={`game-card-premium ${disabled ? "disabled" : ""}`}
      onClick={disabled ? undefined : onClick}
      style={{ background: disabled ? "#e0e0e0" : gradient }}
    >
      <div className="card-content-premium">
        <div className="card-icon-premium">{icon}</div>
        <h3 className="card-title-premium">{title}</h3>
        <p className="card-desc-premium">{description}</p>
      </div>
    </div>
  );

  const HomeScreen = () => (
    <div className="premium-container">
      <AnimatedBackground />

      <div className="home-header-premium">
        <div className="floating-hearts-premium">
          <span className="floating-heart-premium">💕</span>
          <span className="floating-heart-premium">💖</span>
          <span className="floating-heart-premium">💗</span>
          <span className="floating-heart-premium">💘</span>
          <span className="floating-heart-premium">✨</span>
        </div>

        <div className="logo-container">
          <Heart className="main-heart-icon-premium" />
        </div>

        <h1 className="display-title-premium">Love Generator</h1>
        <p className="tagline-premium">AI-Powered Romance ✨</p>

        <div className="name-inputs-premium">
          <div className="input-wrapper-premium">
            <input
              type="text"
              value={yourName}
              onChange={(e) => setYourName(e.target.value)}
              placeholder="Your name"
              className="premium-input"
              autoComplete="off"
            />
          </div>

          <div className="hearts-divider">
            <span className="hearts-separator-premium">💕</span>
          </div>

          <div className="input-wrapper-premium">
            <input
              type="text"
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
              placeholder="Partner's name"
              className="premium-input"
              autoComplete="off"
            />
          </div>
        </div>
      </div>

      <div className="games-grid-premium">
        <GameCardPremium
          icon={<Calendar />}
          title="Date Request"
          description="The famous button game!"
          gradient="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
          onClick={() => setCurrentView("date")}
          disabled={!yourName || !partnerName}
        />

        <GameCardPremium
          icon={<BookHeart />}
          title="Love Letter"
          description="AI-crafted letters"
          gradient="linear-gradient(135deg, #ff6b9d 0%, #c94b4b 100%)"
          onClick={() => setCurrentView("letter")}
          disabled={!yourName || !partnerName}
        />

        <GameCardPremium
          icon={<Sparkles />}
          title="Love Poem"
          description="Poetry for you"
          gradient="linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
          onClick={() => setCurrentView("poem")}
          disabled={!yourName || !partnerName}
        />

        <GameCardPremium
          icon={<Compass />}
          title="Date Ideas"
          description="Creative dates"
          gradient="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
          onClick={() => setCurrentView("dateIdea")}
          disabled={!yourName || !partnerName}
        />

        <GameCardPremium
          icon={<Camera />}
          title="Love Story"
          description="Our tale"
          gradient="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
          onClick={() => setCurrentView("story")}
          disabled={!yourName || !partnerName}
        />

        <GameCardPremium
          icon={<Target />}
          title="Truth or Dare"
          description="Choose truth or dare"
          gradient="linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
          onClick={() => setCurrentView("truthordare")}
          disabled={!yourName || !partnerName}
        />
      </div>
    </div>
  );

  const DateRequestView = () => (
    <div className="premium-container">
      <AnimatedBackground />

      <button onClick={() => setCurrentView("home")} className="back-btn-premium">
        ← Back
      </button>

      <div className="content-card-premium">
        {!dateAccepted ? (
          <>
            <Heart className="beating-heart-premium" />
            <h2 className="question-title-premium">{partnerName},</h2>
            <p className="question-text-premium">Will you go on a date with me? 🥰</p>

            {noClicks > 0 && (
              <p className="plea-text-premium">
                {noMessages[Math.min(noClicks - 1, noMessages.length - 1)]}
              </p>
            )}

            <div className="btn-group-premium">
              <button
                onClick={() => setDateAccepted(true)}
                style={{ transform: `scale(${yesButtonSize})` }}
                className="yes-btn-premium"
              >
                {yesTexts[Math.min(noClicks, yesTexts.length - 1)]}
              </button>

              <button
                onClick={handleNoClick}
                style={{
                  transform: `scale(${noButtonSize})`,
                  opacity: noButtonSize < 0.5 ? 0.3 : 1,
                }}
                className="no-btn-premium"
              >
                No...
              </button>
            </div>
          </>
        ) : (
          <div className="celebration-premium">
            <Crown className="crown-premium" />
            <h2 className="celebrate-title-premium">They Said Yes! 🎉</h2>
            <p className="celebrate-text-premium">Get ready for an amazing date! 💖</p>

            <button
              onClick={() => {
                setDateAccepted(false);
                setNoClicks(0);
                setNoButtonSize(1);
                setYesButtonSize(1);
              }}
              className="premium-btn secondary-premium"
            >
              Ask Again
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const LoveLetterView = () => (
    <div className="premium-container">
      <AnimatedBackground />

      <button onClick={() => setCurrentView("home")} className="back-btn-premium">
        ← Back
      </button>

      <div className="content-card-premium">
        <BookHeart className="icon-large-premium" style={{ color: "#f5576c" }} />
        <h2 className="view-title-premium">Love Letter</h2>
        <p className="view-subtitle-premium">AI-crafted just for you 💌</p>

        {loveLetter ? (
          <>
            {isEditingLetter ? (
              <div className="letter-edit-box-premium">
                <textarea
                  value={editedLetter}
                  onChange={(e) => setEditedLetter(e.target.value)}
                  className="letter-textarea-premium"
                  rows={12}
                />

                <div className="btn-row-premium">
                  <button onClick={saveLetter} className="premium-btn primary-premium">
                    <Wand2 className="btn-icon-sm" /> Save Changes
                  </button>

                  <button onClick={cancelEdit} className="premium-btn secondary-premium">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="letter-box-premium">
                  <p className="letter-text-premium">{loveLetter}</p>
                </div>

                <div className="btn-row-premium">
                  <button
                    onClick={() => setIsEditingLetter(true)}
                    className="premium-btn secondary-premium"
                  >
                    <Edit3 className="btn-icon-sm" /> Edit Letter
                  </button>

                  <button
                    onClick={generateLoveLetter}
                    className="premium-btn secondary-premium"
                    disabled={loading}
                  >
                    {loading ? "✨ Crafting..." : "✨ New Letter"}
                  </button>

                  {!loveLetter.includes("⏰") && !loveLetter.includes("⚠️") && (
                    <button
                      onClick={() =>
                        openWhatsAppModal(loveLetter, "💌 A Love Letter for You 💌")
                      }
                      className="premium-btn primary-premium"
                    >
                      <Send className="btn-icon-sm" /> Send via WhatsApp
                    </button>
                  )}
                </div>
              </>
            )}
          </>
        ) : (
          <button
            onClick={generateLoveLetter}
            className="premium-btn primary-premium large-btn-premium"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner-premium" /> Crafting...
              </>
            ) : (
              <>
                <Wand2 className="btn-icon-sm" /> Generate Love Letter
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );

  const LovePoemView = () => (
    <div className="premium-container">
      <AnimatedBackground />

      <button onClick={() => setCurrentView("home")} className="back-btn-premium">
        ← Back
      </button>

      <div className="content-card-premium">
        <Sparkles className="icon-large-premium" style={{ color: "#764ba2" }} />
        <h2 className="view-title-premium">Love Poem</h2>
        <p className="view-subtitle-premium">Poetry of the heart ✨</p>

        {lovePoem ? (
          <>
            <div className="poem-box-premium">
              {lovePoem.split("\n").map((line, i) => (
                <p key={i} className="poem-line-premium">
                  {line}
                </p>
              ))}
            </div>

            <div className="btn-row-premium">
              <button
                onClick={generateLovePoem}
                className="premium-btn secondary-premium"
                disabled={loading}
              >
                {loading ? "✨ Creating..." : "✨ New Poem"}
              </button>

              {!lovePoem.includes("⏰") && !lovePoem.includes("⚠️") && (
                <button
                  onClick={() => openWhatsAppModal(lovePoem, "✨ A Love Poem for You ✨")}
                  className="premium-btn primary-premium"
                >
                  <Send className="btn-icon-sm" /> Send via WhatsApp
                </button>
              )}
            </div>
          </>
        ) : (
          <button
            onClick={generateLovePoem}
            className="premium-btn primary-premium large-btn-premium"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner-premium" /> Creating...
              </>
            ) : (
              <>
                <Wand2 className="btn-icon-sm" /> Generate Love Poem
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );

  const DateIdeasView = () => (
    <div className="premium-container">
      <AnimatedBackground />

      <button onClick={() => setCurrentView("home")} className="back-btn-premium">
        ← Back
      </button>

      <div className="content-card-premium">
        <Compass className="icon-large-premium" style={{ color: "#4facfe" }} />
        <h2 className="view-title-premium">Date Ideas</h2>
        <p className="view-subtitle-premium">Creative romantic dates 💕</p>

        {dateIdea ? (
          <>
            <div className="idea-box-premium">
              <p className="idea-text-premium">{dateIdea}</p>
            </div>

            <div className="btn-row-premium">
              <button
                onClick={generateDateIdea}
                className="premium-btn secondary-premium"
                disabled={loading}
              >
                {loading ? "💡 Thinking..." : "💡 New Idea"}
              </button>

              {!dateIdea.includes("⏰") && !dateIdea.includes("⚠️") && (
                <button
                  onClick={() => openWhatsAppModal(dateIdea, "💕 Date Idea for Us 💕")}
                  className="premium-btn primary-premium"
                >
                  <Send className="btn-icon-sm" /> Send via WhatsApp
                </button>
              )}
            </div>
          </>
        ) : (
          <button
            onClick={generateDateIdea}
            className="premium-btn primary-premium large-btn-premium"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner-premium" /> Thinking...
              </>
            ) : (
              <>
                <Compass className="btn-icon-sm" /> Generate Date Idea
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );

  const LoveStoryView = () => (
    <div className="premium-container">
      <AnimatedBackground />

      <button onClick={() => setCurrentView("home")} className="back-btn-premium">
        ← Back
      </button>

      <div className="content-card-premium">
        <Camera className="icon-large-premium" style={{ color: "#00d2ff" }} />
        <h2 className="view-title-premium">Our Love Story</h2>
        <p className="view-subtitle-premium">A tale of two hearts 💕</p>

        {loveStory ? (
          <>
            <div className="story-box-premium">
              <p className="story-text-premium">{loveStory}</p>
            </div>

            <div className="btn-row-premium">
              <button
                onClick={generateLoveStory}
                className="premium-btn secondary-premium"
                disabled={loading}
              >
                {loading ? "📖 Writing..." : "📖 New Story"}
              </button>

              {!loveStory.includes("⏰") && !loveStory.includes("⚠️") && (
                <button
                  onClick={() => openWhatsAppModal(loveStory, "📖 Our Love Story 📖")}
                  className="premium-btn primary-premium"
                >
                  <Send className="btn-icon-sm" /> Send via WhatsApp
                </button>
              )}
            </div>
          </>
        ) : (
          <button
            onClick={generateLoveStory}
            className="premium-btn primary-premium large-btn-premium"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner-premium" /> Writing...
              </>
            ) : (
              <>
                <Camera className="btn-icon-sm" /> Generate Love Story
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );

  const TruthOrDareView = () => (
    <div className="premium-container">
      <AnimatedBackground />

      <button onClick={() => setCurrentView("home")} className="back-btn-premium">
        ← Back
      </button>

      <div className="content-card-premium">
        <Target className="icon-large-premium" />
        <h2 className="view-title-premium">Truth or Dare</h2>
        <p className="view-subtitle-premium">Choose one and get your task 💕</p>

        {truthOrDare ? (
          <div className="result-box-premium">
            <div className={`tod-badge-premium ${truthOrDare.type}`}>
              {truthOrDare.type.toUpperCase()}
            </div>

            <p className="tod-question-premium">{truthOrDare.question}</p>

            <div className="btn-row-premium">
              <button
                onClick={() => generateTruthOrDare("truth")}
                className="premium-btn secondary-premium"
              >
                Truth Again
              </button>

              <button
                onClick={() => generateTruthOrDare("dare")}
                className="premium-btn secondary-premium"
              >
                Dare Again
              </button>

              <button
                onClick={() => setTruthOrDare(null)}
                className="premium-btn primary-premium"
              >
                Choose Again
              </button>
            </div>
          </div>
        ) : (
          <div className="truth-dare-choice-row">
            <button onClick={() => generateTruthOrDare("truth")} className="truth-choice-btn">
              💙 Truth
            </button>

            <button onClick={() => generateTruthOrDare("dare")} className="dare-choice-btn">
              💖 Dare
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const WhatsAppModal = () =>
    showWhatsAppModal && (
      <div className="modal-overlay-premium" onClick={() => setShowWhatsAppModal(false)}>
        <div className="modal-content-premium" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-premium">
            <h3 className="modal-title-premium">Send via WhatsApp 💌</h3>

            <button
              className="modal-close-premium"
              onClick={() => setShowWhatsAppModal(false)}
            >
              <X size={24} />
            </button>
          </div>

          <div className="modal-body-premium">
            <p className="modal-subtitle-premium">
              Enter your partner&apos;s WhatsApp number:
            </p>

            <input
              type="tel"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+1234567890"
              className="whatsapp-input-premium"
              autoFocus
            />
          </div>

          <div className="modal-footer-premium">
            <button onClick={sendToWhatsApp} className="premium-btn primary-premium">
              <Send className="btn-icon-sm" /> Send Message
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <>
      {currentView === "home" && HomeScreen()}
      {currentView === "date" && DateRequestView()}
      {currentView === "letter" && LoveLetterView()}
      {currentView === "poem" && LovePoemView()}
      {currentView === "dateIdea" && DateIdeasView()}
      {currentView === "story" && LoveStoryView()}
      {currentView === "truthordare" && TruthOrDareView()}
      {WhatsAppModal()}
    </>
  );
}