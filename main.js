let second = document.querySelector('.s')
let minutes = document.querySelector('.m')
let hours = document.querySelector('.h')



let getHours = document.querySelector('.hours')
let getMinutes = document.querySelector('.minutes')



function clock() {

let time = new Date()

let sec = time.getSeconds()
let min = time.getMinutes()
let hour = time.getHours() 

second.style.transform = `rotate(${sec * 6}deg)`
minutes.style.transform = `rotate(${min * 6}deg)`
hours.style.transform = `rotate(${hour * 30}deg)`

setTimeout(() => {
    clock()
}, 1000);


getHours.innerHTML = hour < 10 ? '0' + hour : hour   
getMinutes.innerHTML = min < 10 ? '0' + min : min


}


clock()


let tabsItem = document.querySelectorAll('.tabsItem') 

for (let i = 0; i < tabsItem.length; i++) {
    tabsItem[i].addEventListener('click', function() {
        alert('на данный момент эта функция не работает. Мы работаем над этим, и скоро она будет доступна!')
    }); 
}
