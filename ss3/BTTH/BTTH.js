let password = "";
let count = 0;
let loginSuccess = false;

while (count < 3) {
    password = prompt("Nhập mật khẩu đăng nhập:");
    if (password === "admin123") {
        console.log("Đăng nhập thành công");
        loginSuccess = true;
        break;
    } else {
        count++;
        console.log("Sai mật khẩu");
    }
}

if (!loginSuccess) {
    console.log("Hệ thống bị khóa");
} else {
    while (true) {
        let menu = prompt(
            "MENU" +
            "1. Nhập lô sách mới" +
            "2. Vẽ sơ đồ kệ sách" +
            "3. Thoát" +
            "Chọn chức năng (1-3):"
        );

        if (menu === "1") {
            let n = Number(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
            let total = 0;

            for (let i = 1; i <= n; i++) {
                let price = Number(prompt(`Nhập giá tiền cuốn sách thứ ${i}`));
                if (price <= 0) {
                    console.log("Giá không hợp lệ, bỏ qua");
                    continue;
                }
                total += price;
            }

            console.log(`Tổng giá trị nhập kho đợt này là: ${total}`);
        }

        else if (menu === "2") {
            for (let area = 1; area <= 3; area++) {
                for (let shelf = 1; shelf <= 5; shelf++) {
                    if (area === 2 && shelf === 3) {
                        console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)");
                        continue;
                    }
                    console.log(`Khu vực ${area} - Kệ ${shelf}`);
                }
            }
        }

        else if (menu === "3") {
            console.log("Hẹn gặp lại!");
            break;
        }

        else {
            console.log("Lựa chọn không hợp lệ");
        }
    }
}

