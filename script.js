const yesBtn=document.getElementById("yesBtn");
const noBtn=document.getElementById("noBtn");
const question=document.getElementById("question");
const subtitle=document.getElementById("subtitle");
const reason=document.getElementById("reason");
const emoji=document.getElementById("mainEmoji");

const reasons=[
"Kyunki tum mujhse naraz ho kya? 🥺",
"Sach mein NO? Itni jaldi decision? 😭",
"Ek baar aur soch lo... ❤️",
"Maine aisa kya kar diya? 🥲",
"Tumhara NO accept nahi ho raha system mein 😭",
"Dil keh raha hai YES dabana chahiye ❤️",
"Arey madam, ye NO button kisne diya? 😂",
"Kya tum mujhe test kar rahi ho? 👀",
"Please reconsider your decision 🥺",
"Itna attitude bhi theek nahi hai 😭",
"Mera dil abhi loading mein hai... 💔",
"NO? Ye answer suspicious lag raha hai 👀",
"Ek YES se kya hi chala jayega? ❤️",
"Tumhe pata hai na main ye answer accept nahi karunga 😂",
"Last chance... soch lo ❤️",
"System keh raha hai tum YES bolna chahti ho 😌",
"Mujhe lagta hai tum galti se NO daba rahi ho 😭",
"Dil todne ka plan hai kya? 💔",
"Ye relationship ka MCQ hai, NO mat karo 😂",
"Tumhari ungli ko YES button yaad nahi aa raha kya? ❤️"
];

let used=[];

noBtn.addEventListener("click",()=>{
  if(used.length===reasons.length) used=[];
  let i;
  do{i=Math.floor(Math.random()*reasons.length)}while(used.includes(i));
  used.push(i);
  reason.textContent=reasons[i];
  emoji.textContent=["🥺","😭","💔","😢","🥹","😔"][Math.floor(Math.random()*6)];
  question.textContent="Are you sure? 🥺";
  subtitle.textContent="Your answer has been recorded... unfortunately 😭";
  yesBtn.style.transform=`scale(${Math.min(1+used.length*.025,1.25)})`;
  noBtn.style.transform=`scale(${Math.max(1-used.length*.015,.75)})`;
});

yesBtn.addEventListener("click",()=>{
  question.textContent="I KNEW IT! ❤️🥰";
  subtitle.textContent="You just made me the happiest person alive!";
  reason.textContent="Officially confirmed: You love me ❤️";
  emoji.textContent="😍";
  yesBtn.style.display="none";
  noBtn.style.display="none";
  setInterval(()=>{
    const heart=document.createElement("div");
    heart.className="heart";
    heart.textContent=["❤️","💖","💕","💗","💘"][Math.floor(Math.random()*5)];
    heart.style.left=Math.random()*100+"%";
    heart.style.animationDuration=(3+Math.random()*4)+"s";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),7000);
  },250);
});
