//codigo js de la pagina mole.html
//funcion para obtener un intervalo de tiempo 
function getSadInterval(){
    return Date.now()+1000;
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
        requestAnimationFrame(nextFrame);
    }

};