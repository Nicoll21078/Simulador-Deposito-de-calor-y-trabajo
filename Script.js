// ======================================================
// script.js - Simulador
// Orquesta la interfaz y usa las funciones de calculos.js
// (los cálculos NO se duplican aquí, solo se invocan)
// ======================================================

const numeroEstados=document.getElementById("numeroEstados");

const resultadoQ=document.getElementById("resultadoQ");
const resultadoW=document.getElementById("resultadoW");
const resultadoDU=document.getElementById("resultadoDU");
const mensaje=document.getElementById("mensaje");

numeroEstados.addEventListener("change",actualizarVista);

document.getElementById("btnResolver").addEventListener("click",resolver);
document.getElementById("btnAnimar").addEventListener("click",animar);
document.getElementById("btnReiniciar").addEventListener("click",()=>location.reload());

// La exportación a Octave la maneja octave.js (evita listeners duplicados en btnMatlab)

function actualizarVista(){

 const n=Number(numeroEstados.value);

 document.getElementById("estado3").style.display=n>=3?"table-row":"none";
 document.getElementById("estado4").style.display=n>=4?"table-row":"none";

 document.getElementById("grupo23").style.display=n>=3?"block":"none";
 document.getElementById("grupo34").style.display=n>=4?"block":"none";
 document.getElementById("grupo41").style.display=n>=4?"block":"none";
}

actualizarVista();

// Define qué pares de estados (y qué proceso los conecta) se deben resolver
// según el número de estados seleccionado.
// n=2 -> 1->2
// n=3 -> 1->2->3 (cadena abierta)
// n=4 -> 1->2->3->4->1 (ciclo cerrado)
function obtenerPares(n){

 if(n===2){
   return [{a:1,b:2,select:"proceso12",fila:"12"}];
 }

 if(n===3){
   return [
     {a:1,b:2,select:"proceso12",fila:"12"},
     {a:2,b:3,select:"proceso23",fila:"23"}
   ];
 }

 return [
   {a:1,b:2,select:"proceso12",fila:"12"},
   {a:2,b:3,select:"proceso23",fila:"23"},
   {a:3,b:4,select:"proceso34",fila:"34"},
   {a:4,b:1,select:"proceso41",fila:"41"}
 ];
}

function leerEstado(indice){

 const P=Number(document.getElementById("p"+indice).value);
 const V=Number(document.getElementById("v"+indice).value);
 const T=Number(document.getElementById("t"+indice).value);
 const U=Number(document.getElementById("u"+indice).value);

 const valido=![P,V,T,U].some(Number.isNaN);

 return {P,V,T,U,valido};
}

function set(id,valor){
 const el=document.getElementById(id);
 if(el)el.textContent=valor;
}

function resolver(){

 const n=Number(numeroEstados.value);
 const pares=obtenerPares(n);

 // Reiniciar la tabla de resultados
 ["12","23","34","41"].forEach(fila=>{
   set("du"+fila,"--");
   set("w"+fila,"--");
   set("q"+fila,"--");
 });

 // Determinar qué estados se necesitan y leerlos/validarlos
 const indicesUsados=new Set();
 pares.forEach(p=>{ indicesUsados.add(p.a); indicesUsados.add(p.b); });

 const estados={};
 let datosCompletos=true;

 indicesUsados.forEach(indice=>{
   const lectura=leerEstado(indice);
   if(!lectura.valido) datosCompletos=false;
   estados[indice]=new Estado(lectura.P,lectura.V,lectura.T,lectura.U);
 });

 if(!datosCompletos){
   alert("Complete los campos P, V, T y U de todos los estados utilizados.");
   return;
 }

 let dUTotal=0;
 let wTotal=0;
 let qTotal=0;
 let detalle="";

 pares.forEach(p=>{

   const tipo=document.getElementById(p.select).value;
   const estadoInicial=estados[p.a];
   const estadoFinal=estados[p.b];

   const resultado=resolverProceso(tipo,estadoInicial,estadoFinal);

   set("du"+p.fila,resultado.dU.toFixed(2));
   set("w"+p.fila,resultado.W.toFixed(2));
   set("q"+p.fila,resultado.Q.toFixed(2));

   dUTotal+=resultado.dU;
   wTotal+=resultado.W;
   qTotal+=resultado.Q;

   detalle+="<br><b>Proceso "+p.a+" → "+p.b+" ("+resultado.tipo+"):</b> "+
   "ΔU="+resultado.dU.toFixed(2)+" kJ, W="+resultado.W.toFixed(2)+" kJ, Q="+resultado.Q.toFixed(2)+" kJ";

 });

 set("duTotal",dUTotal.toFixed(2));
 set("wTotal",wTotal.toFixed(2));
 set("qTotal",qTotal.toFixed(2));

 resultadoDU.textContent=dUTotal.toFixed(2)+" kJ";
 resultadoW.textContent=wTotal.toFixed(2)+" kJ";
 resultadoQ.textContent=qTotal.toFixed(2)+" kJ";

 mensaje.innerHTML="<b>Resultados calculados correctamente.</b>"+detalle+
 "<br><br><b>Totales del sistema:</b> ΔU="+dUTotal.toFixed(2)+" kJ, W="+
 wTotal.toFixed(2)+" kJ, Q="+qTotal.toFixed(2)+" kJ";
}

function animar(){

 const q=parseFloat(resultadoQ.textContent)||0;
 const w=parseFloat(resultadoW.textContent)||0;

 document.getElementById("flechaCalor").textContent=q>=0?"↓↓↓↓":"↑↑↑↑";
 document.getElementById("flechaTrabajo").textContent=w>=0?"→":"←";

 const barra=document.getElementById("barraPiston");

 if(w>0)barra.style.height="80px";
 else if(w<0)barra.style.height="150px";
 else barra.style.height="120px";

 document.getElementById("textoEnergia").textContent="Proceso resuelto correctamente.";
}