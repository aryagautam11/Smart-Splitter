// Wait for DOM
document.addEventListener("DOMContentLoaded", function(){

  // Theme selector
  const themeSelector = document.getElementById("themeSelector");
  themeSelector.addEventListener("change", function(){
    document.body.classList.remove("green","purple","orange");
    if(this.value !== "default") document.body.classList.add(this.value);
  });

  // Dark/Light toggle
  const modeToggle = document.querySelector(".mode-toggle");
  modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    modeToggle.textContent = document.body.classList.contains("dark")?"☀️":"🌙";
  });

  // Expand/shrink textarea
  const resizeBtn = document.querySelector(".resize-btn");
  resizeBtn.addEventListener("click", () => {
    document.getElementById("inputText").classList.toggle("full");
  });

  // Split button
  const splitBtn = document.getElementById("splitBtn");
  splitBtn.addEventListener("click", splitTranscript);

  // Back to top
  window.addEventListener("scroll", () => {
    document.getElementById("backToTop").style.display=(document.documentElement.scrollTop>300)?"block":"none";
  });
  document.getElementById("backToTop").addEventListener("click", ()=>window.scrollTo({top:0,behavior:"smooth"}));
});

// Split transcript function
function splitTranscript(){
  const inputText = document.getElementById("inputText").value.trim();
  const charLimitInput = document.getElementById("charLimit");
  const charLimit = parseInt(charLimitInput.value);
  const resultsDiv = document.getElementById("results");
  const warningMsg = document.getElementById("warningMsg");

  resultsDiv.innerHTML = "";
  warningMsg.textContent = "";
  charLimitInput.classList.remove("error");

  if(!charLimit || charLimit<50){
    charLimitInput.classList.add("error");
    warningMsg.textContent="⚠ Enter a valid character limit (min 50).";
    charLimitInput.scrollIntoView({behavior:"smooth", block:"center"});
    return;
  }

  if(!inputText){
    warningMsg.textContent="⚠ Paste your transcript first.";
    document.getElementById("inputText").scrollIntoView({behavior:"smooth", block:"center"});
    return;
  }

  let text=inputText.replace(/\s+/g," ").trim();
  let remaining=text, index=1;

  while(remaining.length>0){
    if(remaining.length<=charLimit){ createChunkBox(remaining,index); break; }
    let chunk=remaining.substring(0,charLimit);
    let lastPeriod=chunk.lastIndexOf(".");
    if(lastPeriod!==-1){
      chunk=chunk.substring(0,lastPeriod+1);
      remaining=remaining.substring(lastPeriod+1).trim();
    } else remaining=remaining.substring(charLimit).trim();
    createChunkBox(chunk,index++);
  }
}

// Create paragraph box
function createChunkBox(text,index){
  const results=document.getElementById("results");
  const div=document.createElement("div");
  div.classList.add("chunk");

  const heading=document.createElement("h3");
  heading.textContent=`Paragraph ${index}`;
  div.appendChild(heading);

  const charCount=document.createElement("div");
  charCount.classList.add("char-count");
  charCount.textContent=`Characters: ${text.length}`;
  div.appendChild(charCount);

  const para=document.createElement("p");
  para.textContent=text;
  div.appendChild(para);

  const label=document.createElement("div");
  label.classList.add("chunk-label");
  label.textContent=`Copy Paragraph ${index}`;
  div.appendChild(label);

  const btnGroup=document.createElement("div");
  btnGroup.classList.add("chunk-buttons");

  const copyBtn=document.createElement("button");
  copyBtn.textContent="Copy";
  copyBtn.classList.add("copy-btn");
  copyBtn.addEventListener("click", ()=>{
    navigator.clipboard.writeText(text).then(()=>{
      copyBtn.textContent="Copied!";
      div.classList.add("copied");
      setTimeout(()=>{ copyBtn.textContent="Copy"; div.classList.remove("copied"); },2000);
    });
  });
  btnGroup.appendChild(copyBtn);

  const shareBtn=document.createElement("button");
  shareBtn.textContent="Share";
  shareBtn.classList.add("share-btn");
  shareBtn.addEventListener("click", async ()=>{
    if(navigator.share){ try{ await navigator.share({text}); }catch(e){console.log("Cancelled");} }
    else alert("Sharing not supported.");
  });
  btnGroup.appendChild(shareBtn);

  div.appendChild(btnGroup);
  results.appendChild(div);
}
