let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

function calcularSaldo(){
    let total = 0;
    movimientos.forEach(m => {
        total += m.cantidad;
    });
    return total;
}

function mostrarDatos(){
    let saldo = calcularSaldo();
    document.getElementById("saldo").innerText = "$" + saldo;

    let lista = document.getElementById("listaMovimientos");
    let tabla = "<table><tr><th>Tipo</th><th>Cantidad</th></tr>";

    movimientos.forEach(m => {
        tabla += `
            <tr>
                <td>${m.tipo}</td>
                <td>$${m.cantidad}</td>
            </tr>
        `;
    });

    tabla += "</table>";
    lista.innerHTML = tabla;
}

document.getElementById("btnDepositar").addEventListener("click", ()=>{
    let monto = parseInt(document.getElementById("montoDeposito").value);

    movimientos.push({
        tipo:"deposito",
        cantidad:monto
    });

    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    mostrarDatos();
});

document.getElementById("btnRetirar").addEventListener("click", ()=>{
    let monto = parseInt(document.getElementById("montoRetiro").value);
    let saldo = calcularSaldo();

    if(monto > saldo){
        alert("No hay dinero suficiente");
        return;
    }

    movimientos.push({
        tipo:"retiro",
        cantidad: -monto
    });

    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    mostrarDatos();
});

document.addEventListener("DOMContentLoaded", mostrarDatos);
