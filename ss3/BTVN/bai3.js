let extend = prompt("có yêu cầu gia hạn mới không? (có/không)");
let count = 0;
let unsuccessful = 0;

while (extend === "có") {
    let name = prompt("tên bạn đọc");
    let book = prompt("tên sách");
    let date = Number(prompt("số ngày đã mượn hiện tại(>=1)"));
    while (date < 1) {
        date = Number(prompt("lỗi! vui lòng nhập lại "));
    }
    let renewalDate = Number(prompt("số ngày gia hạn thêm (>=1)"));
    while (renewalDate < 1) {
        renewalDate = Number(prompt("lỗi! vui lòng nhập lại "));
    }
    extend = prompt("có yêu cầu gia hạn mới không? (có/không)");

    let sum = date + renewalDate;
    if (sum >60) {
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        unsuccessful++;
    } else if(date > 45){
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        unsuccessful++;
    }else if(sum <= 30 || date <=30 ){ 
        console.log("Gia hạn thành công");
        count++;
    }
}
if (extend === "không") {
    console.log(`số lần gia hạn thành công: ${count}`);
    console.log(`số lần gia hạn không thành công: ${unsuccessful}`);
}