//codigo js de la pagina mole.html
//puntuacion inicial
let score=0;
//funcion para obtener un intervalo de tiempo 
function getSadInterval(){
    return Date.now()+1000;
}
//funcion para obtener un intervalo de tiempo desaparecido entre 2  a 20 segundos
function getGoneInterval(){
    return Date.now() + Math.floor(Math.random()*18000)+2000;
}
//funcion para obtener un intervalo de tiempo hambriento entre 0  a 5 segundos
function getHungryInterval(){
    return Date.now() + Math.floor(Math.random()*3000)+2000;
}
//funcion para determinar si el topo es rey
function getKingStatus(){
    return Math.random()>0.9;
}
//matriz de elementos de topos
const moles=[
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-0")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-1")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-2")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-3")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-4")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-5")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-6")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-7")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-8")
    },
    {
        status:"sad",
        next:getSadInterval(),
        king:false,
        node:document.getElementById("hole-9")
    },
];
//funcion para actualizar estado del topo
function getNextStatus(mole){
    console.log(mole.status);
    switch(mole.status){

        case "sad":
        case "fed":         
            mole.next=getSadInterval();
            mole.status="leaving";
            if(mole.king){ //si el topo es rey
                mole.node.children[0].src="./img/king-mole-leaving.png";
            }else{
                mole.node.children[0].src="./img/mole-leaving.png";
            }
            break;
        case "leaving":
            mole.next=getGoneInterval();
            mole.status="gone";
            mole.node.children[0].classList.add("gone");
            break;
        case "gone":
            mole.status="hungry";
            mole.king=getKingStatus();//determinar si el topo es rey
            mole.next=getHungryInterval();
            mole.node.children[0].classList.add("hungry");
            mole.node.children[0].classList.remove("gone");
            if(mole.king){
                mole.node.children[0].src="./img/king-mole-hungry.png";
            }else{

                mole.node.children[0].src="./img/mole-hungry.png";
            }
            break;
        case "hungry":
            mole.status="sad";
            mole.next=getSadInterval();
            mole.node.children[0].classList.remove("hungry");
            if(mole.king){
            mole.node.children[0].src="./img/king-mole-sad.png";
            }else{
                mole.node.children[0].src="./img/mole-sad.png";
            }
            break;
    }
}
//funcion para alimentar al topo
function feed(event){
    if(event.target.tagName !== "IMG" || !event.target.classList.contains("hungry")){
        return;
    }
    const mole=moles[parseInt(event.target.dataset.index)];
    mole.status="fed";
    mole.next=getSadInterval();
    mole.node.children[0].classList.remove("hungry");
    if(mole.king){  
        score+=2;//aumentar puntuacion
        mole.node.children[0].src="./img/king-mole-fed.png";
    }else{
        
        mole.node.children[0].src="./img/mole-fed.png";
        score++;//aumentar puntuacion
    }
    document.querySelector(".worm-container").style.width=`${10*score}%`;//actualizar barra de puntuacion
    if(score>=10){//si la puntuacion es mayor o igual a 10
        win();//llamar a la funcion win
    }
   
}
//funcion para mostrar mensaje de ganador
function win(){
    document.querySelector(".bg").classList.add("hide"); //ocultar fondo
    document.querySelector(".win").classList.remove("hide");//mostrar mensaje de ganador
}
//funcion para obtener un intervalo de tiempo
let runAgainAt=Date.now()+100;

function nextFrame(){
   
    const now = Date.now();
    if(runAgainAt <= now){

        for(let i=0;i<moles.length;i++){
            if(moles[i].next<=now){
                getNextStatus(moles[i]);
            }
        }
        runAgainAt=now+100;
    }
    requestAnimationFrame(nextFrame);

};
//añadir un evento click a cada topo
document.querySelector(".bg").addEventListener("click",feed);
//llamar a la funcion nextFrame
nextFrame();