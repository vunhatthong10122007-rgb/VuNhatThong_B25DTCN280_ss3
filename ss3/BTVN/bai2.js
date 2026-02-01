let bookReturns = Number(prompt("Hôm nay có bao nhiêu lượt trả sách?")); 
let count = 0;
let i = 1;
while (i<=bookReturns) {
    
    prompt("tên người trả sách:");
    prompt("tên sách:");
    let day = Number(prompt("số ngày mượn thực tế(từ 1 trở lên):"));
    
    while (day<1) {
        day = Number(prompt("số ngày mượn thực tế(từ 1 trở lên):"));
    }

    if (day <= 14) {
        console.log("trả đúng hạn");
    }else if(day>=15 && day<21){
        console.log( "Trả muộn nhẹ" + "Phạt nhắc nhở");
        count++;
    }else if(day >= 21){
        console.log("Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
    }else{
        console.log("không hợp lệ vui lòng nhập lại");
        count++;
    }
    i++;
}
console.log(`tổng số lượt trả sách ${bookReturns}`);
console.log(`số lượt trả sách muộn: ${count}`);

