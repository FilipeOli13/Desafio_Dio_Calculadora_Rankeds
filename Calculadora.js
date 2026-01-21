const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ===============================================================================================================

// ====== PRIMEIRO MÉTODO ======

// function calcular(vitorias, derrotas){

//     const saldo = vitorias - derrotas;

//     let nivel = '';

//     switch(true){
//         case saldo <= 10:
//             nivel = 'Ferro';
//             break;
//         case saldo >= 11 && saldo <= 20:
//             nivel = 'Bronze';
//             break;
//         case saldo >= 21 && saldo <= 50:
//             nivel = 'Prata';
//             break;
//         case saldo >= 51 && saldo <= 80:
//             nivel = 'Ouro';
//             break;
//         case saldo >= 81 && saldo <= 90:
//             nivel = 'Diamante';
//             break;
//         case saldo >= 91 && saldo <= 100:
//             nivel = 'Lendário';
//             break;
//         case saldo >= 101:
//             nivel = 'Imortal';
//             break;
//         default:
//             nivel = '0';
//             break;
//     }

//     if(nivel == '0'){
//         return ['0', '0'];
//     }else{
//         return [saldo, nivel];
//     }

// }

// rl.question('Digite a quantidade de vitórias: ', (qtdVitorias) => {
//     rl.question('Digite a quantidade de derrotas: ', (qtdDerrotas) => {

//         qtdVitorias = parseInt(qtdVitorias);
//         qtdDerrotas = parseInt(qtdDerrotas);

//         const [saldoVitorias, nivel] = calcular(qtdVitorias, qtdDerrotas);

//         if(nivel == '0'){
//             console.log('Digite somente números!');
//         }else{
//             console.log(`O Herói tem saldo de ${saldoVitorias} vitórias, está no nível de ${nivel}`)
//         }

//         rl.close();

//     });
// });

// ===============================================================================================================

// ====== SEGUNDO MÉTODO ======

// function calcular(vitorias, derrotas){

//     const saldo = vitorias - derrotas;

//     return saldo;

// }

// rl.question('Digite a quantidade de vitórias: ', (qtdVitorias) => {
//     rl.question('Digite a quantidade de derrotas: ', (qtdDerrotas) => {

//         qtdVitorias = parseInt(qtdVitorias);
//         qtdDerrotas = parseInt(qtdDerrotas);

//         const saldo = calcular(qtdVitorias, qtdDerrotas);

//         let nivel = '';

//         switch(true){
//             case saldo <= 10:
//                 nivel = 'Ferro';
//                 break;
//             case saldo >= 11 && saldo <= 20:
//                 nivel = 'Bronze';
//                 break;
//             case saldo >= 21 && saldo <= 50:
//                 nivel = 'Prata';
//                 break;
//             case saldo >= 51 && saldo <= 80:
//                 nivel = 'Ouro';
//                 break;
//             case saldo >= 81 && saldo <= 90:
//                 nivel = 'Diamante';
//                 break;
//             case saldo >= 91 && saldo <= 100:
//                 nivel = 'Lendário';
//                 break;
//             case saldo >= 101:
//                 nivel = 'Imortal';
//                 break;
//             default:
//                 nivel = '0';
//                 break;
//         }

//         if(nivel == '0'){
//             console.log('Digite somente números!');
//         }else{
//             console.log(`O Herói tem saldo de ${saldo} vitórias, está no nível de ${nivel}`);
//         }

//         rl.close();

//     });
// });

// ===============================================================================================================

// ====== TERCEIRO MÉTODO ======

function calcular(vitorias, derrotas){

    const saldo = vitorias - derrotas;

    return saldo;

}

function comparar(saldo){

    let nivel = '';

    switch(true){
        case saldo <= 10:
            nivel = 'Ferro';
            break;
        case saldo >= 11 && saldo <= 20:
            nivel = 'Bronze';
            break;
        case saldo >= 21 && saldo <= 50:
            nivel = 'Prata';
            break;
        case saldo >= 51 && saldo <= 80:
            nivel = 'Ouro';
            break;
        case saldo >= 81 && saldo <= 90:
            nivel = 'Diamante';
            break;
        case saldo >= 91 && saldo <= 100:
            nivel = 'Lendário';
            break;
        case saldo >= 101:
            nivel = 'Imortal';
            break;
        default:
            nivel = '0';
            break;
    }

    return nivel;
}

rl.question('Digite a quantidade de vitórias: ', (qtdVitorias) => {
    rl.question('Digite a quantidade de derrotas: ', (qtdDerrotas) => {

        qtdVitorias = parseInt(qtdVitorias);
        qtdDerrotas = parseInt(qtdDerrotas);

        const saldo = calcular(qtdVitorias, qtdDerrotas);
        const nivel = comparar(saldo);

        if(nivel == '0'){
            console.log('Digite somente números!');
        }else{
            console.log(`O Herói tem saldo de ${saldo} vitórias, está no nível de ${nivel}`);
        }

        rl.close();

    });
});