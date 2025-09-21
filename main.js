const button = document.querySelectorAll('.button')
const output = document.querySelector('#output')

let toggle = true;
let j = 0

output.textContent = "X's turn"

function reset() {
    button.forEach((item) => {
        item.innerHTML = '';
        item.value = false;
        item.outValue = j;
        j++
    })
}

reset()

button.forEach((item) => {
    item.addEventListener('click', () => {

        if (item.value === false) {
            item.innerHTML = toggle ? 'X' : 'O';
            item.outValue = toggle ? 1 : 0
            output.innerHTML = toggle ? "O's turn" : "X's turn";

            item.value = true

            toggle = !toggle;
        }

        for (let a = 0; a < 9; a += 3) {
            if ((button[a].outValue === 1 && button[a + 1].outValue === 1 && button[a + 2].outValue === 1) || (button[a].outValue === 0 && button[a + 1].outValue === 0 && button[a + 2].outValue === 0)) {
                alert(`${item.innerHTML} is Winner`)
                reset()
            }
        }
        for (let a = 0; a < 4; a++) {
            if ((button[a].outValue === 1 && button[a + 3].outValue === 1 && button[a + 6].outValue === 1) || (button[a].outValue === 0 && button[a + 3].outValue === 0 && button[a + 6].outValue === 0)) {
                alert(`${item.innerHTML} is Winner`)
                reset()
            }
        }
        if ((button[0].outValue === 1 && button[4].outValue === 1 && button[8].outValue === 1) || (button[0].outValue === 0 && button[4].outValue === 0 && button[8].outValue === 0)) {
            alert(`${item.innerHTML} is Winner`)
            reset()
        }
        else if ((button[2].outValue === 1 && button[4].outValue === 1 && button[6].outValue === 1) || (button[2].outValue === 0 && button[4].outValue === 0 && button[6].outValue === 0)) {
            alert(`${item.innerHTML} is Winner`)
            reset()
        }
    })
})