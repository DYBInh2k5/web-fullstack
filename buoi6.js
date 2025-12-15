let mauHienTai = 0;
const mauNen = ["#e6f3ff", "#d1ffd6", "#fff0d1", "#ffe1f0", "#dfe9ff"];

function doiMauNen() {
    mauHienTai = (mauHienTai + 1) % mauNen.length;
    document.body.style.backgroundColor = mauNen[mauHienTai];
}

function doiNoiDung() {
    const tieuDe = document.getElementById("tieude");
    if (tieuDe.innerText === "Chào Võ Duy Bình!") {
        tieuDe.innerText = "Bạn thật ngầu đó, Bình 😎🔥";
    } else {
        tieuDe.innerText = "Chào Võ Duy Bình!";
    }
}

function anAnh() {
    const avatar = document.getElementById("avatar");
    if (avatar.style.display === "none") {
        avatar.style.display = "block";
    } else {
        avatar.style.display = "none";
    }
}
