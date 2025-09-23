const camposFormulario = document.querySelectorAll('.campo')
const botaoEnviar = document.querySelector('.btn') 

botaoEnviar.addEventListener('click', (evento) => {
    evento.preventDefault()

    camposFormulario.forEach((input) => {
        if (input.value !== '') {
            input.style.border = '1px solid green';
            input.nextElementSibling.style.display = 'none'
        }else{
            input.style.border = '1px solid red';
            input.nextElementSibling.style.display = 'block'
        }})
})


// ----- OUTRA FORMA DE FAZER A VALIDAÇÃO -----

// const formulario = document.getElementById("formulario")
// const nomeInput = document.querySelector('.nome')
// const emailInput = document.querySelector('.email')
// const telefoneInput = document.querySelector('.telefone')
// const mensagemInput = document.querySelector('.mensagem')
// const informe = document.querySelectorAll('.informe') 

// formulario.addEventListener('submit', (evento) => {
//         evento.preventDefault() 
//         validarCampos()
// })

// function validarCampos() {
//     nomeInput.addEventListener('change', validarCampos);
//     if(nomeInput.value !== '') {
//         nomeInput.style.border = '1px solid green';
//         informe[0].style.display = 'none'

//     }else{
//         nomeInput.style.border = '1px solid red';
//         informe[0].style.display = 'block'
//     }

//     emailInput.addEventListener('change', validarCampos);

//     if(emailInput.value !== '') {
//         emailInput.style.border = '1px solid green';
//         informe[1].style.display = 'none'

//     }else{
//         emailInput.style.border = '1px solid red';
//         informe[1].style.display = 'block'
//     }

//     telefoneInput.addEventListener('change', validarCampos);

//     if(telefoneInput.value !== '') {
//         telefoneInput.style.border = '1px solid green';
//         informe[2].style.display = 'none'

//     }else{
//         telefoneInput.style.border = '1px solid red';
//         informe[2].style.display = 'block'
//     }   

//     mensagemInput.addEventListener('change', validarCampos);
//     if(mensagemInput.value !== '') {
//         mensagemInput.style.border = '1px solid green';
//         informe[3].style.display = 'none'

//     }else{
//         mensagemInput.style.border = '1px solid red';
//         informe[3].style.display = 'block'
// }

// }
