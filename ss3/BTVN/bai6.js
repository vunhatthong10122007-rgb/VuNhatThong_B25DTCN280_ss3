let feedback = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");

let total = 0;
let serious = 0;
let medium = 0;
let light = 0;
let suggestion = 0;
let positive = 0;

while (feedback === "có") {
    let name = prompt("Tên bạn đọc");
    while (name === "") {
        name = prompt("Lỗi! Tên bạn đọc không được để trống");
    }

    let cardId = prompt("Mã thẻ bạn đọc (có thể để trống)");

    let type = Number(prompt(
        "Loại phản hồi (1-Khiếu nại, 2-Đề xuất, 3-Phản hồi tích cực)"
    ));

    let level = 0;
    if (type === 1) {
        level = Number(prompt(
            "Mức độ nghiêm trọng (1-Nhẹ, 2-Trung bình, 3-Nghiêm trọng)"
        ));
    }

    let content = prompt("Nội dung ngắn gọn");

    total++;

    if (type === 1 && level === 3) {
        console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
        serious++;
    } 
    else if (type === 1 && level === 2) {
        console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
        medium++;
    } 
    else if (type === 1 && level === 1) {
        console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
        light++;
    } 
    else if (type === 2) {
        console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
        suggestion++;
    } 
    else if (type === 3) {
        console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
        positive++;
    }

    feedback = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");
}

console.log("=== BÁO CÁO CUỐI CA ===");
console.log(`Tổng số phản hồi/khiếu nại đã xử lý: ${total}`);
console.log(`Số khiếu nại nghiêm trọng: ${serious}`);
console.log(`Số khiếu nại trung bình: ${medium}`);
console.log(`Số khiếu nại nhẹ: ${light}`);
console.log(`Số đề xuất cải thiện: ${suggestion}`);
console.log(`Số phản hồi tích cực: ${positive}`);
