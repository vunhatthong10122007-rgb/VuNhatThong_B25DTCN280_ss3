// vòng lặp biết trước số lần lặp
// for( biến khởi tạo; điều kiện vòng lặp thực hiện; cập nhật biến khởi tạo)
for (let i = 0; i < 10; i++) {
    console.log(`hello các con vợ lần thứ ${i}`);
}
// vòng lặp không biết trước số lần lặp
// while và do while .........
// while 

let number = 0;
while (number <= 10) {
    if (number % 2 == 0) {
        console.log(`${number} là số chẵn`);
    }
    number++;
}

let pass;
let count = 0;

while (pass != "123") {
    pass = prompt("nhập mật khẩu");
}