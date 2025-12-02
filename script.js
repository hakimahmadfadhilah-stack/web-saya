document.getElementById("tenantForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let kontrakan = document.getElementById("kontrakan").value;
    let lama = parseInt(document.getElementById("lama").value);

    let hargaPerBulan = 650000;
    let total = hargaPerBulan * lama;

    let table = document.getElementById("tenantList");

    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${nama}</td>
        <td>${kontrakan}</td>
        <td>Rp ${hargaPerBulan.toLocaleString()}</td>
        <td>${lama} bulan</td>
        <td>Rp ${total.toLocaleString()}</td>
        <td><button class="delete-btn">Hapus</button></td>
    `;

    table.appendChild(row);

    document.getElementById("tenantForm").reset();

    row.querySelector(".delete-btn").addEventListener("click", function () {
        row.remove();
    });
});
