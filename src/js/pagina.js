window.addEventListener('scroll', () =>{
 //pegando a header
 const header = document.getElementById('header')
    if(window.scrollY > 0){
        //adicionando a box shadown
        header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
    }else{
        //retirando a box shawdow
        header.style.boxShadow = 'none';
    }

})