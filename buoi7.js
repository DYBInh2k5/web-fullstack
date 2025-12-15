function kiemTraForm() {
    const ten = document.getElementById("ten").value.trim();
    const email = document.getElementById("email").value.trim();
    const matkhau = document.getElementById("matkhau").value.trim();
    const xacnhan = document.getElementById("xacnhan").value.trim();
    const thongbao = document.getElementById("thongbao");

    // Xóa thông báo cũ
    thongbao.style.color = "red";
    thongbao.innerText = "";

    // Kiểm tra tên
    if (ten === "") {
        thongbao.innerText = "Vui lòng nhập tên!";
        return false;
    }

    // Kiểm tra email
    if (!email.includes("@") || !email.includes(".")) {
        thongbao.innerText = "Email không hợp lệ!";
        return false;
    }

    // Kiểm tra độ mạnh của mật khẩu
    const coChuInHoa = /[A-Z]/.test(matkhau);     // có ít nhất 1 chữ in hoa
    const coKyTuDacBiet = /[!@#$%^&*(),.?":{}|<>]/.test(matkhau); // có ký tự đặc biệt

    if (matkhau.length < 6) {
        thongbao.innerText = "Mật khẩu phải có ít nhất 6 ký tự!";
        return false;
    }
    if (!coChuInHoa) {
        thongbao.innerText = "Mật khẩu phải chứa ít nhất 1 chữ in hoa!";
        return false;
    }
    if (!coKyTuDacBiet) {
        thongbao.innerText = "Mật khẩu phải chứa ít nhất 1 ký tự đặc biệt!";
        return false;
    }

    // Kiểm tra xác nhận mật khẩu
    if (matkhau !== xacnhan) {
        thongbao.innerText = "Mật khẩu xác nhận không trùng khớp!";
        return false;
    }

    // Thành công
    thongbao.style.color = "green";
    thongbao.innerText = "Đăng ký thành công 🎉!";
    return false; // Không reload trang
}
