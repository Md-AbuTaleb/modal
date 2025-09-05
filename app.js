

const clickBtn = document.getElementById('clickBtn');
const talModal = document.querySelector('.tal-modal');
const closeBtn = document.querySelectorAll('.close-btn');

clickBtn.addEventListener('click', (e) => {
    e.preventDefault();

    talModal.style.opacity = '1';
    talModal.style.visibility = 'visible';
});

    
closeBtn.forEach((item) => {
    item.onclick = (() =>{
        talModal.style.opacity = '0';
        talModal.style.visibility = 'hidden';  
    });
})

console.log(closeBtn);