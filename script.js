function switchTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab')[tab-1].classList.add('active');

    document.getElementById('task1').classList.toggle('hidden', tab !== 1);
    document.getElementById('task2').classList.toggle('hidden', tab !== 2);
}

function calcTask1() {
    let C = +document.getElementById("C").value;
    let H = +document.getElementById("H").value;
    let S = +document.getElementById("S").value;
    let N = +document.getElementById("N").value || 0;
    let O = +document.getElementById("O").value;
    let W = +document.getElementById("W").value;
    let A = +document.getElementById("A").value;

    let skp = 100 / (100 - W);
    let gkp = 100 / (100 - W - A);

    let H_dry = H * skp;
    let C_dry = C * skp;
    let S_dry = S * skp;
    let N_dry = N * skp;
    let O_dry = O * skp;
    let A_dry = A * skp;

    let H_comb = H * gkp;
    let C_comb = C * gkp;
    let S_comb = S * gkp;
    let N_comb = N * gkp;
    let O_comb = O * gkp;
    let A_comb = 0;

    let Qr_work = 339*C + 1030*H - 108.8*(O - S) - 25*W;
    let Qr_dry  = 339*C_dry + 1030*H_dry - 108.8*(O_dry - S_dry);
    let Qr_comb = 339*C_comb + 1030*H_comb - 108.8*(O_comb - S_comb);

    document.getElementById("res1").textContent = `
Суха маса:
H = ${H_dry.toFixed(2)} %
C = ${C_dry.toFixed(2)} %
S = ${S_dry.toFixed(2)} %
N = ${N_dry.toFixed(2)} %
O = ${O_dry.toFixed(2)} %
A = ${A_dry.toFixed(2)} %

Горюча маса:
H = ${H_comb.toFixed(2)} %
C = ${C_comb.toFixed(2)} %
S = ${S_comb.toFixed(2)} %
N = ${N_comb.toFixed(2)} %
O = ${O_comb.toFixed(2)} %
A = ${A_comb.toFixed(2)} %

Нижча теплота згоряння:
Робоча маса: Qr = ${Qr_work.toFixed(4)} МДж/кг
Суха маса: Qr = ${Qr_dry.toFixed(4)} МДж/кг
Горюча маса: Qr = ${Qr_comb.toFixed(4)} МДж/кг
    `;
}

function calcTask2() {
    let C = parseFloat(document.getElementById("C2").value);
    let H = parseFloat(document.getElementById("H2").value);
    let O = parseFloat(document.getElementById("O2").value);
    let S = parseFloat(document.getElementById("S2").value);
    let Qr_comb = parseFloat(document.getElementById("Qr2").value);
    let W = parseFloat(document.getElementById("W2").value);
    let A = parseFloat(document.getElementById("A2").value);
    let V = parseFloat(document.getElementById("V2").value);

    let factor = (100 - W - A)/100;

    let Cw = C * factor;
    let Hw = H * factor;
    let Ow = O * factor;
    let Sw = S * factor;
    let Aw = A * factor;
    let Vw = V * factor;

    let Qr_work = Qr_comb * factor - 0.025 * W;

    document.getElementById("res2").textContent = `
Робоча маса мазуту:
C = ${Cw.toFixed(2)} %
H = ${Hw.toFixed(2)} %
O = ${Ow.toFixed(2)} %
S = ${Sw.toFixed(2)} %
A = ${Aw.toFixed(2)} %
V = ${Vw.toFixed(2)} мг/кг

Нижча теплота згоряння:
Qr = ${Qr_work.toFixed(4)} МДж/кг
    `;
}