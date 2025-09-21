const body = document.querySelector('body')
body.addEventListener('mousemove', (event)=>{
    const xPos = event.offsetX;
    const yPos = event.offsetY;
    const span = document.createElement('span')
    span.style.left = xPos + 'px';
    span.style.top = yPos + 'px';
    const size= Math.random()*100;
    span.style.height = size + 'px';
    span.style.width = size + 'px';
    body.appendChild(span);
    
    setTimeout(() => {
        span.remove();
    }, 3000);


})