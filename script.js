const total=10;let current=0,score=0,correctAnswer=0,locked=false;
const $=id=>document.getElementById(id);
const rand=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;
function makeQuestion(){
  const ops=["+","-","×","÷"];const op=ops[rand(0,3)];let a,b;
  if(op==="+"){a=rand(1,50);b=rand(1,50);correctAnswer=a+b}
  if(op==="-"){a=rand(10,80);b=rand(1,a);correctAnswer=a-b}
  if(op==="×"){a=rand(2,12);b=rand(2,12);correctAnswer=a*b}
  if(op==="÷"){b=rand(2,12);correctAnswer=rand(2,12);a=b*correctAnswer}
  $("question").textContent=`${a} ${op} ${b} = ?`;
  $("progress").textContent=`Soal ${current+1} dari ${total}`;
  $("score").textContent=`Skor: ${score}`;
  $("barFill").style.width=`${(current/total)*100}%`;
  $("answer").value="";$("answer").focus();locked=false;
}
function finish(){
  $("question").textContent=`Selesai! Skor akhir ${score}/${total}`;
  $("progress").textContent="Kuis selesai";$("barFill").style.width="100%";
  $("answer").hidden=true;$("submit").hidden=true;$("restart").hidden=false;
  $("feedback").textContent=score>=8?"Hebat! Kamu jago matematika dasar 🎉":score>=5?"Bagus! Sedikit lagi jadi master.":"Tidak apa-apa, latihan lagi ya!";
}
function submit(){
  if(locked)return;const value=Number($("answer").value);
  if($("answer").value.trim()===""){$("feedback").textContent="Isi jawaban dulu ya.";return}
  locked=true;
  if(value===correctAnswer){score++;$("feedback").textContent="Benar! 🎉";$("feedback").className="correct"}
  else{$("feedback").textContent=`Belum tepat. Jawaban benar: ${correctAnswer}`;$("feedback").className="wrong"}
  current++;$("score").textContent=`Skor: ${score}`;
  setTimeout(()=>current>=total?finish():makeQuestion(),900);
}
$("submit").addEventListener("click",submit);
$("answer").addEventListener("keydown",e=>{if(e.key==="Enter")submit()});
$("restart").addEventListener("click",()=>{current=0;score=0;$("answer").hidden=false;$("submit").hidden=false;$("restart").hidden=true;$("feedback").textContent="";makeQuestion()});
makeQuestion();
