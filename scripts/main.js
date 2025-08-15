const container__main_circle = document.querySelector('.main_circle')

const config = {
  lamp_number: 72,
  radius: 150,
}


const rotate_angle = 360 / config.lamp_number;


const create_lamp_html_elements = function () {


  for (let i = 0; i < config.lamp_number; i++) {

    const el = document.createElement('div')
    el.classList.add('lamp')
    el.classList.add(`lamp_${i}`)

    el.style.transform = `translate(-50%, -50%) rotate(${rotate_angle * i}deg) translateY(-${config.radius}px)`

    container__main_circle.appendChild(el)

  }

}


create_lamp_html_elements()


const all_lamps = document.querySelectorAll(".lamp")


let lamp_arr = []

const fill_lamp_arr = function () {
  for (let i = 0; i <= config.lamp_number - 1; i++) {
    const name = `lamp_${i}`
    lamp_arr.push(name)
  }
}

fill_lamp_arr()

console.log(lamp_arr);




const switch_active_lamp = function () {

  let idx = 0

  setInterval(function () {

    all_lamps.forEach(function (item) {
      item.classList.remove('active')
    })

    document.querySelector(`.lamp_${idx}`).classList.add('active')

    idx++

    if (idx >= config.lamp_number) {
      idx = 0
    }

  }, 40)

}

switch_active_lamp()










