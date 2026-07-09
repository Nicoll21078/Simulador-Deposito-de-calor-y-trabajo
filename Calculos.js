// ======================================================
// calculos.js - Simulador
// Motor de cálculos termodinámicos
// ======================================================

class Estado{

    constructor(P,V,T,U){

        this.P = Number(P);
        this.V = Number(V);
        this.T = Number(T);
        this.U = Number(U);

    }

}

class ResultadoProceso{

    constructor(tipo,dU,W,Q){

        this.tipo = tipo;
        this.dU = dU;
        this.W = W;
        this.Q = Q;

    }

}

function calcularDeltaU(e1,e2){
    return e2.U - e1.U;
}

function procesoIsobarico(e1,e2){

    const dU = calcularDeltaU(e1,e2);
    const W = e1.P * (e2.V - e1.V);
    const Q = dU + W;

    return new ResultadoProceso("Isobárico",dU,W,Q);

}

function procesoIsocorico(e1,e2){

    const dU = calcularDeltaU(e1,e2);

    return new ResultadoProceso("Isocórico",dU,0,dU);

}

function procesoAdiabatico(e1,e2){

    const dU = calcularDeltaU(e1,e2);
    const W = -dU;

    return new ResultadoProceso("Adiabático",dU,W,0);

}

function procesoIsotermico(e1,e2){

    const W = e1.P * (e2.V - e1.V);

    return new ResultadoProceso("Isotérmico",0,W,W);

}

function resolverProceso(tipo,e1,e2){

    switch(tipo){

        case "Isobárico":
            return procesoIsobarico(e1,e2);

        case "Isocórico":
            return procesoIsocorico(e1,e2);

        case "Adiabático":
            return procesoAdiabatico(e1,e2);

        case "Isotérmico":
            return procesoIsotermico(e1,e2);

        default:
            throw new Error("Tipo de proceso no reconocido: " + tipo);

    }

}