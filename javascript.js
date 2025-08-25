let next = document.querySelector('.next')
let prev = document.querySelector('.prev')

next.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').prepend(items[items.length - 1]) // here the length of items = 6
})

// Nếu trang bị nhúng trong iframe -> tự thoát ra
    if (window.top !== window.self) {
      window.top.location = window.location;
    }
	

// 👉 Tự động chạy mỗi 4 giây (4000 ms)
setInterval(function(){
    let items = document.querySelectorAll('.item');
    document.querySelector('.slide').appendChild(items[0]);
}, 4000);