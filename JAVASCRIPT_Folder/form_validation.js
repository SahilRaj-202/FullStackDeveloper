let nm=document.querySelector("#name");
let form=document.querySelector('form');
let hide=document.querySelector('#hide');

form.addEventListener('submit',function(det)
{
    det.preventDefault();
    if(nm.value.length<=2)
    {
        hide.style.display='initial'
    }
    else{
        
        hide.style.display='none';
    }
});