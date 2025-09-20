document.getElementById("myform").addEventListener('submit', (e) => {
    e.preventDefault();
    const Eerror = document.getElementById("Eerror");
    const Emailadd = document.getElementById("emailadd").value;
    const subscribe = document.getElementById('subscribe');

    let formIsValid = true;

    const emailRegex = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]");
    if(!emailRegex.test(Emailadd) || Emailadd === ''){
        Eerror.textContent = `valid email requirred`;
        document.getElementById("emailadd").style.borderColor = 'hsl(4, 100%, 67%)';
        
        document.getElementById("emailadd").style.backgroundColor = 'hsla(4, 81%, 71%, 0.95)';
        document.querySelector("emailadd[placeholder]").style.Color = 'hsl(4, 100%, 67%)';

        formIsValid = false;
    }    

    if(!formIsValid){
        return false;
    }
    else{
        document.getElementById("thanks").style.display = 'flex';
        document.getElementById("content").style.display = 'none';
        return true;
    }
});

document.getElementById("dismiss").addEventListener('click', () => {
     document.getElementById("thanks").style.display = 'none';
        document.getElementById("content").style.display = 'flex';
    document.getElementById("emailadd").value = '';
     Eerror.textContent = '';
        document.getElementById("emailadd").style.borderColor = ''
        
        document.getElementById("emailadd").style.backgroundColor = '';
        document.querySelector("emailadd[placeholder]").style.Color = '';


})