function doiMau() {
    const mauNgauNhien = "#" + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = mauNgauNhien;
}


function demKyTu() {
    const chuoi = document.getElementById("noidung").value;
    document.getElementById("ketqua").innerText = chuoi.length + " ký tự";
}


function capNhatDongHo() {
    const thoiGian = new Date();
    document.getElementById("dongho").innerText = thoiGian.toLocaleTimeString();
}
setInterval(capNhatDongHo, 1000);
