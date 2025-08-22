let products = [
    {
        img: "./image 22.png",
        Name: "Keyboard",
        coin: 49,
        count: 24,
    },
    {
        img: "./image 23.png",
        Name: "Smartphone",
        coin: 899,
        count: 4,
    },
    {
        img: "./image 24.png",
        Name: "Wireless keyboard",
        coin: 350,
        count: 0,
    },
    {
        img: "./image 25.png",
        Name: "Mouse",
        coin: 359,
        count: 24,
    },
    {
        img: "./image 26.png",
        Name: "Airpods",
        coin: 499,
        count: 11,
    },
    {
        img: "./image 27.png",
        Name: "Powerbank",
        coin: 899,
        count: 5,
    },
    {
        img: "./image 28.png",
        Name: "USB flash drive",
        coin: 299,
        count: 5,
    },
    {
        img: "./image 29.png",
        Name: "Smartphone",
        coin: 3699,
        count: 2,
    },
    {
        img: "./image 30.png",
        Name: "Playstation 5",
        coin: 7499,
        count: "Ishbu tolovga oldindan buyurtma berish mumkin",
    },
    {
        img: "./image 31.png",
        Name: "Yandex Station",
        coin: 1999,
        count: 4,
    },
    {
        img: "./image 32.png",
        Name: "PLanshet",
        coin: 4999,
        count: 24,
    }

]
let magazin1 = document.querySelector('.magazin1')

function renderData() {
    products.map((item, index) => {
        let div = document.createElement('div')
        div.className = 'magazin_block'
        div.innerHTML = `<img src="${item.img}" alt="">
                        <p class="magazin_block_text">${item.Name}</p>
                        <div class="coin">
                            <img src="./Coin 1.png" alt="">
                            <p class="coins">${item.coin}</p>
                        </div>
                        <p class="mavjud">${item.count} qoldi</p>`
        magazin1.append(div)
    })
}
renderData()
let btn = document.querySelector('#btn')
let input = document.querySelector('#input')

function searchData() {
    
}

btn.addEventListener('click', searchData)