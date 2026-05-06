export default function Menu() {
  const items = [
    { name: "Trà sữa trân châu", price: 30000 },
    { name: "Sữa tươi nướng", price: 35000 },
    { name: "Trà chanh giã tay", price: 25000 },
  ];

  return (
    <div>
      <h2>Menu</h2>
      {items.map((item, index) => (
        <div key={index}>
          <p>{item.name}</p>
          <p>{item.price}đ</p>
          <button>Đặt ngay</button>
        </div>
      ))}
    </div>
  );
}