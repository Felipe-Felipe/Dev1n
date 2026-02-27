// let valorcompra ={
//     produto:"Carinho de fricção",
//     preco: 50.75,
//     desconto: 0.1,
//     total: "",
// };

// valorcompra= +(valorcompra.preco * valorcompra.desconto);
// //console.log valorcompra.total.toLocaleSt
// let moeda=10
// console.log(moeda.toLocaleString("pt-BR,"{style: "currency",currency:"BRL"}))
// console.log(moeda.toLocaleString("pt-BR,"{style: "currency",currency:"BRL"}))
// //.

// Fetch API CEP 
let cep= "06170470"


async function consultarCEP(cep) {
    const url = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json()
    console.log(url)
}

consultarCEP(cep);