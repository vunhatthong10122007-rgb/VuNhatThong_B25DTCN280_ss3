let bookBorrowings = Number(prompt("Hôm nay có bao nhiêu lượt mượn sách?")); 

let count = 0;

let i = 1;


while(i <= bookBorrowings) {

    prompt("nhập tên người mượn");
    prompt("Nhập tên sách");

    let day = Number(prompt("số ngày mượn sách (1-30 ngày):"));

    if (day>14 && day<=30) {
        console.log("Cảnh báo: Thời gian mượn vượt quy định(tối đa 14 ngày)");
    } else if (1 <= day && day<= 14) {
        console.log("Mượn thành công");
        count++;
    } else{
        console.log("không hợp lê vui lòng kiểm tra lại ngày mượn");
    }
    i++;
}

console.log("--- thống kê mượn sách ---");
console.log(`số sách được mượn là : ${count}`);

