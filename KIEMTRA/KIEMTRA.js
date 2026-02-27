let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuot không day Logitech", price: 45, category: "Phụ kien", inStock: true },
{ id: "P03", name: "Ban phím Cơ Keychron", price: 95, category: "Phụ kien", inStock: false },
{ id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phu kien", inStock: true }
];

const productP03 = products.find(products => products.id == "P03")
console.log(productP03);

const allValidProduct = products.every(products => products.price > 0);
console.log(allValidProduct ?  "Dữ liệu bảng giá hợp lệ" : "Phát hiện sản phẩm chưa cập nhật giá");
