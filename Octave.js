// ======================================================
// octave.js - Simulador
// Exportación de datos a GNU Octave
// ======================================================

document.addEventListener("DOMContentLoaded",()=>{

    const btn=document.getElementById("btnMatlab");

    if(btn){
        btn.innerHTML='<i class="fa-solid fa-chart-line"></i> Generar Octave';
        btn.addEventListener("click",exportarOctave);
    }

});

function exportarOctave(){

    const estados=[];

    const n=Number(document.getElementById("numeroEstados").value);

    for(let i=1;i<=n;i++){

        estados.push({
            P:Number(document.getElementById("p"+i).value),
            V:Number(document.getElementById("v"+i).value),
            T:Number(document.getElementById("t"+i).value),
            U:Number(document.getElementById("u"+i).value)
        });

    }

    if(estados.some(e=>[e.P,e.V,e.T,e.U].some(Number.isNaN))){
        alert("Complete todos los estados antes de exportar a Octave.");
        return;
    }

    let P=estados.map(e=>e.P);
    let V=estados.map(e=>e.V);

    // Solo se cierra el ciclo P-V cuando el sistema es un ciclo completo (4 estados)
    if(n===4){
        P.push(P[0]);
        V.push(V[0]);
    }

    let texto=`clc;
clear;
close all;

disp("==================================");
disp("           SIMULADOR");
disp("==================================");
disp(" ");

disp("ESTADOS");

P=[${P.join(" ")}];
V=[${V.join(" ")}];

figure(1)
plot(V,P,'-o','LineWidth',2)
grid on

xlabel("Volumen")
ylabel("Presion")
title("Diagrama P-V")

`;

    estados.forEach((e,i)=>{
        texto += `text(${e.V},${e.P},"  Estado ${i+1}")\n`;
    });

    const blob=new Blob([texto],{type:"text/plain"});
    const enlace=document.createElement("a");

    enlace.href=URL.createObjectURL(blob);
    enlace.download="graficaPV.m";

    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);

}