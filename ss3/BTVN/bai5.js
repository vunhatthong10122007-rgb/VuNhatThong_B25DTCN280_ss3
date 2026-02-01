let choice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");
let count = 0;
let count1 = 0;
let count2 = 0;
let sum = 0;


while (choice === "có") {
    let name = prompt("nhập tên bạn đọc ");
    let id = prompt("nhập mã sác muón đăt");
    let nameBoook = prompt("nhập tên sách");
    let date = Number(prompt("nhập số ngày dự kiến chờ "));
    let prioritize = prompt("nhập chế độ ưu tiên (1 2 3 )")
    if (date > 45) {
        console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
        count++;
        sum++;
    }else if (prioritize === "3") {
        console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        count1++;
        sum++;
    }else if (date <= 30 && prioritize === "2"){
        console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
        count1++;
        sum++;
    }else if (date <= 21 && prioritize === "1"){
        console.log("Đặt trước thành công");       
        count1++;
        sum++;
    }else{
        console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
        count2++;
        sum++;
    }
    choice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");
}
if (choice === "không") {
    console.log(`Tổng số yêu cầu đã xử lý:${sum}`);
    console.log(`Số yêu cầu được đặt trước thành công:${count1}`);
    console.log(`Số yêu cầu bị từ chối:${count}`);
    console.log(`Số yêu cầu chờ xét duyệt:${count2}`);
}