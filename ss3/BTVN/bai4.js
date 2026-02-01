let inventory = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");
let count = 0;
let count1 = 0;
let count2 = 0;
let count3 = 0;
let totalBook = 0;

while (inventory ==="có") {
    let id = prompt("nhập mã sách");
    let nameBook = prompt("tên sách");
    let quanlity = Number(prompt("số lương thực tế đang có trong kho"));
    let status = Number(prompt("tình trạng sách(1.binh thường 2.mất)"));
    if (status === 2) {
        count++;
    }else if (status === 1 && quanlity === 0) {
        count1++;
        totalBook++;
    }else if (status === 1 && quanlity >= 10) {
        count2++;
        totalBook++;
    }else if (status === 1 && quanlity >= 1 && quanlity <= 9){
        count3++;
        totalBook++;
    }
    inventory = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");
}
if(inventory === "không"){
    console.log(`Tổng số sách kiểm kê: ${totalBook}`);
    console.log(`Tổng số sách mất: ${count}`);
    console.log(`Tổng số sách hết hàng: ${count1} `);
}