import { Page, Box, Text } from "zmp-ui";

export default function Home() {
  return (
    <Page style={{ background: "#F5E6D3" }}>
      
      {/* HEADER */}
      <Box p={4}>
        <Text.Title size="large">🧋 Cing Hu Tang</Text.Title>
        <Text size="small">Ngon từ trân châu - đậm vị tình thân</Text>
      </Box>

      {/* BANNER */}
      <Box
        style={{
          margin: 16,
          padding: 20,
          borderRadius: 20,
          background: "linear-gradient(135deg, #6B3E26, #2B1B17)",
          color: "white",
        }}
      >
        <Text.Title>🔥 Mua 1 Tặng 1</Text.Title>
        <Text>Áp dụng hôm nay</Text>
      </Box>

      {/* MENU GRID */}
      <Box
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          padding: 16,
        }}
      >
        {[
          { name: "Đặt hàng", icon: "🧋" },
          { name: "Ưu đãi", icon: "🎁" },
          { name: "Thành viên", icon: "👤" },
          { name: "Chơi game", icon: "🎮" },
        ].map((item, i) => (
          <Box
            key={i}
            style={{
              background: "white",
              padding: 20,
              borderRadius: 20,
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              transition: "0.2s",
            }}
          >
            <Text style={{ fontSize: 30 }}>{item.icon}</Text>
            <Text>{item.name}</Text>
          </Box>
        ))}
      </Box>

      {/* BEST SELLER */}
      <Box p={4}>
        <Text.Title size="small">🔥 Bán chạy</Text.Title>

        <Box
          style={{
            display: "flex",
            overflowX: "scroll",
            gap: 12,
            marginTop: 12,
          }}
        >
          {["Trà sữa nướng", "Matcha", "Oolong"].map((item, i) => (
            <Box
              key={i}
              style={{
                minWidth: 120,
                background: "white",
                padding: 12,
                borderRadius: 16,
              }}
            >
              <Text>{item}</Text>
              <Text size="small">39k</Text>
            </Box>
          ))}
        </Box>
      </Box>
    </Page>
  );
}