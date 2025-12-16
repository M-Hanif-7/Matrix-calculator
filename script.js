
function val(id) {
    return Number(document.getElementById(id).value) || 0;
}

function set(id, v) {
    document.getElementById(id).value = v;
}

// ADD
function add() {
    for (let i = 1; i <= 9; i++) {
        set("r" + i, val("a" + i) + val("b" + i));
    }
}

// SUBTRACT
function subtract() {
    for (let i = 1; i <= 9; i++) {
        set("r" + i, val("a" + i) - val("b" + i));
    }
}

// MULTIPLY (100% correct)
function multiply() {

    let A = [
        [val("a1"), val("a2"), val("a3")],
        [val("a4"), val("a5"), val("a6")],
        [val("a7"), val("a8"), val("a9")]
    ];

    let B = [
        [val("b1"), val("b2"), val("b3")],
        [val("b4"), val("b5"), val("b6")],
        [val("b7"), val("b8"), val("b9")]
    ];

    let R = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                R[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    set("r1", R[0][0]); set("r2", R[0][1]); set("r3", R[0][2]);
    set("r4", R[1][0]); set("r5", R[1][1]); set("r6", R[1][2]);
    set("r7", R[2][0]); set("r8", R[2][1]); set("r9", R[2][2]);
}
