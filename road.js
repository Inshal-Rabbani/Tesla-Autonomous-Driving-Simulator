"use strict";
const $=id=>document.getElementById(id);
const c=$("road").getContext("2d");
let scenario="slow", timer=null, grid, offset=0;
const mint="#79f4d0", orange="#ffb17c";
function rect(x,y,w,h,color,r=0){
  c.fillStyle=color; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill();
}
function car(x,y,color){
  c.save();c.translate(x,y);
  rect(-48,-68,96,151,"#08111c99",22);
  for(const a of [-1,1])for(const b of [-1,1])rect(a*41-6,b*39-17,12,34,"#070e18",5);
  rect(-41,-75,82,150,color,21);
  rect(-33,-41,66,92,"#142334",16);
  rect(-29,-14,58,46,color,10);
  for(const a of [-27,27]){
    rect(a-8,-68,16,8,"#fcf9db",4);
    rect(a-9,60,18,8,"#bf3b48",3);
  }
  c.restore();
}
function draw(gap,action){
  c.save();c.scale(2,2);
  rect(0,0,540,450,"#102032");
  for(let i=0;i<540;i+=17)for(let j=0;j<450;j+=17)rect(i,j,1.5,1.5,"#365168");
  rect(80,0,380,450,"#222f41");rect(206,0,128,450,"#2a3a4d");
  for(const x of [82,455])rect(x,0,3,450,"#8ea0b4");
  for(const x of [206,332])for(let y=offset-55;y<450;y+=55)rect(x,y,2,26,"#7c92a8");
  c.scale(.5,.5);
  if(!$("left").checked) car(292,610,"#94a4c4");
  if(!$("right").checked) car(788,610,"#94a4c4");
  const pos=574-gap*1.42, dx=action==="steer_left"?-248:action==="steer_right"?248:0;
  if(scenario==="pedestrian"){
    for(let i=0;i<8;i++)rect(436+i*28,pos-35,15,70,"#485c72");
    rect(522,pos-34,36,68,orange,16);rect(520,pos-20,40,40,"#feebbb",20);
  }else car(540,pos,orange);
  rect(490,680,100,154,mint+"28",24);car(540,753,mint);
  const stop=action.includes("stop")||action==="brake";
  c.beginPath();c.moveTo(540,659);
  if(dx)c.bezierCurveTo(540,550,540+dx,591,540+dx,434);
  else c.lineTo(540,stop?644:463);
  c.lineWidth=9;c.strokeStyle=stop?orange:mint;c.stroke();
  if(stop)rect(483,639,114,10,orange,4);
  else{c.beginPath();c.moveTo(519+dx,dx?456:485);c.lineTo(540+dx,dx?429:458);c.lineTo(561+dx,dx?456:485);c.stroke()}
  c.translate(98,490);c.rotate(-Math.PI/2);c.font="bold 25px monospace";c.fillStyle="#b9cadc";c.fillText("SENSOR VIEW",0,0);c.restore();
}
function render(){
  if(!grid)return;
  const gap=+$("dist").value;
  const key=scenario+"-"+Number($("left").checked)+Number($("right").checked)+"-"+gap;
  const [action,source,detail]=grid[key];
  $("gap").textContent=gap+" px";
  $("level").textContent=source.replaceAll("_"," ")+"   /   Decision";
  $("choice").textContent=action.replaceAll("_"," ");
  $("detail").textContent=detail.replaceAll("_"," ");
  draw(gap,action);
}
function pause(){
  clearInterval(timer);timer=null;$("run").textContent="Play approach";
}
for(const button of $("pick").children)button.onclick=()=>{
  scenario=button.dataset.event;
  for(const b of $("pick").children)b.setAttribute("aria-pressed",b===button);
  render();
};
$("dist").oninput=()=>{pause();render()};
$("left").onchange=$("right").onchange=render;
$("run").onclick=()=>{
  if(timer)return pause();
  $("dist").value=320;render();$("run").textContent="Pause";
  timer=setInterval(()=>{
    const d=+$("dist").value;
    $("dist").value=d-5;offset=(offset+5)%55;render();
    if(d<=25)pause();
  },115);
};
fetch("decisions.json").then(r=>r.json()).then(data=>{
  grid=data;render();$("run").disabled=false;
}).catch(()=>{$("choice").textContent="Data unavailable";$("detail").textContent="Serve this folder over HTTP to read decisions.json."});
