import { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const PASTEL = {
  pink: "#FFB5C8",
  lavender: "#C9B8E8",
  mint: "#B5E8D5",
  peach: "#FFD5B5",
  sky: "#B5D8F7",
  yellow: "#FFF0B5",
  rose: "#FF8FAB",
  purple: "#A594D0",
  green: "#5FBFA0",
  blue: "#4FA3D8",
};

const INITIAL_DATA = [
  { date: "24/02", weight: 52.0 },
  { date: "26/02", weight: 51.1 },
  { date: "28/02", weight: 51.0 },
  { date: "02/03", weight: 49.6 },
  { date: "05/03", weight: 49.2 },
  { date: "08/03", weight: 49.0 },
  { date: "08/03", weight: 49.5 },
  { date: "11/03", weight: 50.5 },
  { date: "13/03", weight: 52.5 },
];

const WATER_GOAL = 8;

function getDayOfWeek(date) {
  const days = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  return days[date.getDay()];
}

function getCalendarDays(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const days = [];
  const startDay = first.getDay();
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let d = 1; d <= last.getDate(); d++) days.push(d);
  return days;
}

const MONTH_VN = [
  "Tháng 1","Tháng 2","Tháng 3","Tháng 4","Tháng 5","Tháng 6",
  "Tháng 7","Tháng 8","Tháng 9","Tháng 10","Tháng 11","Tháng 12",
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "white",
        border: `2px solid ${PASTEL.pink}`,
        borderRadius: 16,
        padding: "10px 18px",
        boxShadow: "0 4px 20px rgba(255,181,200,0.25)",
        fontFamily: "'Nunito', sans-serif",
      }}>
        <p style={{ color: "#999", fontSize: 12, margin: 0 }}>{label}</p>
        <p style={{ color: PASTEL.rose, fontWeight: 800, fontSize: 18, margin: 0 }}>
          {payload[0].value} kg
        </p>
      </div>
    );
  }
  return null;
};

export default function WeightTracker() {
  const today = new Date();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [weightData, setWeightData] = useState(INITIAL_DATA);
  const [newWeight, setNewWeight] = useState("");
  const [height, setHeight] = useState("165");
  const [weightBMI, setWeightBMI] = useState("61");
  const [water, setWater] = useState(3);
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());

  const calDays = useMemo(() => getCalendarDays(calYear, calMonth), [calYear, calMonth]);

  const bmi = useMemo(() => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weightBMI);
    if (!h || !w || h <= 0) return null;
    return (w / (h * h)).toFixed(1);
  }, [height, weightBMI]);

  const bmiCategory = useMemo(() => {
    if (!bmi) return null;
    const b = parseFloat(bmi);
    if (b < 18.5) return { label: "Thiếu cân", color: PASTEL.sky, emoji: "🌧️" };
    if (b < 23) return { label: "Bình thường", color: PASTEL.mint, emoji: "🌸" };
    if (b < 25) return { label: "Thừa cân nhẹ", color: PASTEL.yellow, emoji: "⚡" };
    if (b < 30) return { label: "Thừa cân", color: PASTEL.peach, emoji: "🔥" };
    return { label: "Béo phì", color: PASTEL.pink, emoji: "💪" };
  }, [bmi]);

  const latestWeight = weightData[weightData.length - 1]?.weight;
  const prevWeight = weightData[weightData.length - 2]?.weight;
  const diff = latestWeight && prevWeight ? (latestWeight - prevWeight).toFixed(1) : null;

  const handleAddWeight = () => {
    const w = parseFloat(newWeight);
    if (!w || w < 20 || w > 300) return;
    const d = today;
    const label = `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}`;
    setWeightData([...weightData, { date: label, weight: w }]);
    setNewWeight("");
  };

  const tabs = [
    { id: "dashboard", icon: "🏠", label: "Tổng quan" },
    { id: "log", icon: "✏️", label: "Ghi chép" },
    { id: "bmi", icon: "📊", label: "BMI" },
    { id: "water", icon: "💧", label: "Nước" },
    { id: "calendar", icon: "📅", label: "Lịch" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #FFF0F5 0%, #F0F0FF 40%, #F0FFF8 100%)",
      fontFamily: "'Nunito', 'Quicksand', sans-serif",
      paddingBottom: 80,
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #FFB5C8 0%, #C9B8E8 60%, #B5D8F7 100%)",
        padding: "28px 24px 20px",
        borderRadius: "0 0 32px 32px",
        boxShadow: "0 8px 32px rgba(255,181,200,0.3)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, margin: 0, fontWeight: 600 }}>
              {getDayOfWeek(today)}, {today.getDate()} tháng {today.getMonth()+1}
            </p>
            <h1 style={{ color: "white", fontSize: 26, fontWeight: 900, margin: "4px 0 0", letterSpacing: -0.5 }}>
              GIẢM CÂN ĐÊ 🌷
            </h1>
          </div>
          <div style={{
            background: "rgba(255,255,255,0.3)",
            borderRadius: 16,
            padding: "10px 14px",
            textAlign: "center",
          }}>
            <p style={{ color: "white", fontSize: 24, fontWeight: 900, margin: 0 }}>{latestWeight}</p>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 11, margin: 0, fontWeight: 700 }}>kg hiện tại</p>
          </div>
        </div>

        {/* Quick stats */}
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          {[
            { label: "Thay đổi", value: diff ? `${diff > 0 ? "+" : ""}${diff} kg` : "—", emoji: diff > 0 ? "📈" : "📉" },
            { label: "BMI", value: bmi || "—", emoji: "💗" },
            { label: "Nước", value: `${water}/${WATER_GOAL}`, emoji: "💧" },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1,
              background: "rgba(255,255,255,0.35)",
              borderRadius: 14,
              padding: "8px 10px",
              textAlign: "center",
              backdropFilter: "blur(8px)",
            }}>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.85)", margin: 0, fontWeight: 600 }}>{s.emoji} {s.label}</p>
              <p style={{ fontSize: 15, color: "white", margin: 0, fontWeight: 800 }}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 16px 0" }}>

        {/* DASHBOARD */}
        {activeTab === "dashboard" && (
          <div>
            {/* Chart */}
            <div style={{
              background: "white",
              borderRadius: 24,
              padding: "20px 12px 12px",
              boxShadow: "0 4px 24px rgba(201,184,232,0.15)",
              marginBottom: 16,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingLeft: 8 }}>
                <h2 style={{ fontSize: 16, fontWeight: 800, color: "#444", margin: 0 }}>Biểu đồ cân nặng</h2>
                <span style={{ fontSize: 12, color: "#aaa", fontWeight: 600 }}>kg</span>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={weightData}>
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={PASTEL.rose} />
                      <stop offset="100%" stopColor={PASTEL.purple} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5F0FF" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#bbb", fontFamily: "Nunito" }} axisLine={false} tickLine={false} />
                  <YAxis domain={["auto", "auto"]} tick={{ fontSize: 10, fill: "#bbb", fontFamily: "Nunito" }} axisLine={false} tickLine={false} width={30} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="url(#lineGrad)"
                    strokeWidth={3}
                    dot={{ fill: PASTEL.rose, r: 5, strokeWidth: 2, stroke: "white" }}
                    activeDot={{ r: 7, fill: PASTEL.purple, stroke: "white", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Recent entries */}
            <div style={{
              background: "white",
              borderRadius: 24,
              padding: 20,
              boxShadow: "0 4px 24px rgba(181,216,247,0.15)",
            }}>
              <h2 style={{ fontSize: 16, fontWeight: 800, color: "#444", margin: "0 0 14px" }}>Lịch sử gần đây</h2>
              {[...weightData].reverse().slice(0, 5).map((d, i) => {
                const prev = [...weightData].reverse()[i + 1];
                const change = prev ? d.weight - prev.weight : 0;
                return (
                  <div key={i} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 14px",
                    borderRadius: 14,
                    marginBottom: 8,
                    background: i === 0 ? "linear-gradient(135deg, #FFF0F5, #F5F0FF)" : "#FAFAFA",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 12,
                        background: i === 0 ? "linear-gradient(135deg, #FFB5C8, #C9B8E8)" : "#F0F0F0",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 16,
                      }}>
                        {i === 0 ? "⭐" : "📍"}
                      </div>
                      <span style={{ fontWeight: 700, color: "#555", fontSize: 14 }}>{d.date}</span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ fontWeight: 900, color: "#333", fontSize: 17 }}>{d.weight} kg</span>
                      {change !== 0 && (
                        <span style={{
                          display: "block", fontSize: 11, fontWeight: 700,
                          color: change > 0 ? "#FF8FAB" : "#5FBFA0",
                        }}>
                          {change > 0 ? "+" : ""}{change.toFixed(1)} kg
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* LOG */}
        {activeTab === "log" && (
          <div>
            <div style={{
              background: "white",
              borderRadius: 24,
              padding: 24,
              boxShadow: "0 4px 24px rgba(255,181,200,0.15)",
              marginBottom: 16,
            }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#444", margin: "0 0 6px" }}>
                Ghi cân hôm nay 🌸
              </h2>
              <p style={{ fontSize: 13, color: "#bbb", margin: "0 0 20px", fontWeight: 600 }}>
                {today.getDate()} tháng {today.getMonth()+1}, {today.getFullYear()}
              </p>

              <div style={{ position: "relative", marginBottom: 16 }}>
                <input
                  type="number"
                  value={newWeight}
                  onChange={e => setNewWeight(e.target.value)}
                  placeholder="Nhập cân nặng..."
                  style={{
                    width: "100%", boxSizing: "border-box",
                    padding: "16px 60px 16px 20px",
                    border: `2px solid ${PASTEL.pink}`,
                    borderRadius: 16, fontSize: 18, fontWeight: 800,
                    fontFamily: "Nunito", color: "#444", outline: "none",
                    background: "#FFF8FB",
                  }}
                />
                <span style={{
                  position: "absolute", right: 18, top: "50%",
                  transform: "translateY(-50%)",
                  color: "#ccc", fontWeight: 800, fontSize: 16,
                }}>kg</span>
              </div>

              <button
                onClick={handleAddWeight}
                style={{
                  width: "100%", padding: "16px",
                  background: "linear-gradient(135deg, #FFB5C8, #C9B8E8)",
                  border: "none", borderRadius: 16, cursor: "pointer",
                  color: "white", fontSize: 16, fontWeight: 800,
                  fontFamily: "Nunito",
                  boxShadow: "0 4px 16px rgba(255,143,171,0.35)",
                  transition: "transform 0.15s",
                }}
                onMouseDown={e => e.currentTarget.style.transform = "scale(0.97)"}
                onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
              >
                ✨ Lưu cân nặng
              </button>
            </div>

            {/* All entries */}
            <div style={{ background: "white", borderRadius: 24, padding: 20, boxShadow: "0 4px 24px rgba(181,216,247,0.12)" }}>
              <h2 style={{ fontSize: 16, fontWeight: 800, color: "#444", margin: "0 0 16px" }}>Tất cả lịch sử</h2>
              {[...weightData].reverse().map((d, i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom: i < weightData.length - 1 ? "1px solid #F5F0FF" : "none",
                }}>
                  <span style={{ color: "#888", fontSize: 14, fontWeight: 700 }}>{d.date}</span>
                  <div style={{
                    background: "linear-gradient(135deg, #FFF0F5, #F5F0FF)",
                    padding: "6px 16px", borderRadius: 20,
                  }}>
                    <span style={{ color: PASTEL.rose, fontWeight: 900, fontSize: 15 }}>{d.weight} kg</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BMI */}
        {activeTab === "bmi" && (
          <div>
            <div style={{
              background: "white",
              borderRadius: 24,
              padding: 24,
              boxShadow: "0 4px 24px rgba(201,184,232,0.15)",
              marginBottom: 16,
            }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#444", margin: "0 0 20px" }}>
                Tính chỉ số BMI 📊
              </h2>

              {[
                { label: "Chiều cao (cm)", val: height, set: setHeight, placeholder: "Ví dụ: 165" },
                { label: "Cân nặng (kg)", val: weightBMI, set: setWeightBMI, placeholder: "Ví dụ: 58" },
              ].map((f, i) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, color: "#888", display: "block", marginBottom: 6 }}>
                    {f.label}
                  </label>
                  <input
                    type="number"
                    value={f.val}
                    onChange={e => f.set(e.target.value)}
                    placeholder={f.placeholder}
                    style={{
                      width: "100%", boxSizing: "border-box",
                      padding: "14px 18px",
                      border: `2px solid ${PASTEL.lavender}`,
                      borderRadius: 14, fontSize: 16, fontWeight: 700,
                      fontFamily: "Nunito", color: "#444", outline: "none",
                      background: "#FAF8FF",
                    }}
                  />
                </div>
              ))}

              {bmi && bmiCategory && (
                <div style={{
                  marginTop: 20,
                  padding: 24,
                  borderRadius: 20,
                  background: `linear-gradient(135deg, ${bmiCategory.color}33, ${bmiCategory.color}15)`,
                  border: `2px solid ${bmiCategory.color}`,
                  textAlign: "center",
                }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#888", margin: "0 0 8px" }}>Chỉ số BMI của bạn</p>
                  <p style={{ fontSize: 48, fontWeight: 900, color: "#333", margin: "0 0 6px" }}>{bmi}</p>
                  <div style={{
                    display: "inline-block",
                    background: bmiCategory.color,
                    padding: "6px 18px",
                    borderRadius: 20,
                  }}>
                    <span style={{ fontSize: 15, fontWeight: 800, color: "white" }}>
                      {bmiCategory.emoji} {bmiCategory.label}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* BMI Scale */}
            <div style={{ background: "white", borderRadius: 24, padding: 20, boxShadow: "0 4px 24px rgba(181,228,213,0.12)" }}>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "#444", margin: "0 0 14px" }}>Bảng phân loại BMI</h3>
              {[
                { range: "< 18.5", label: "Thiếu cân", color: PASTEL.sky },
                { range: "18.5 – 22.9", label: "Bình thường", color: PASTEL.mint },
                { range: "23 – 24.9", label: "Thừa cân nhẹ", color: PASTEL.yellow },
                { range: "25 – 29.9", label: "Thừa cân", color: PASTEL.peach },
                { range: "≥ 30", label: "Béo phì", color: PASTEL.pink },
              ].map((row, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 0",
                  borderBottom: i < 4 ? "1px solid #F8F5FF" : "none",
                }}>
                  <div style={{
                    width: 14, height: 14, borderRadius: "50%",
                    background: row.color, flexShrink: 0,
                  }} />
                  <span style={{ fontWeight: 700, color: "#888", fontSize: 13, width: 90 }}>{row.range}</span>
                  <span style={{ fontWeight: 700, color: "#555", fontSize: 13 }}>{row.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WATER */}
        {activeTab === "water" && (
          <div>
            <div style={{
              background: "white",
              borderRadius: 24,
              padding: 24,
              boxShadow: "0 4px 24px rgba(181,216,247,0.2)",
              marginBottom: 16,
              textAlign: "center",
            }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#444", margin: "0 0 6px" }}>
                Theo dõi uống nước 💧
              </h2>
              <p style={{ fontSize: 13, color: "#bbb", margin: "0 0 24px", fontWeight: 600 }}>
                Mục tiêu: {WATER_GOAL} ly / ngày
              </p>

              {/* Big display */}
              <div style={{
                width: 160, height: 160,
                borderRadius: "50%",
                background: `conic-gradient(${PASTEL.sky} 0% ${water/WATER_GOAL*100}%, #F0F8FF ${water/WATER_GOAL*100}% 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
                boxShadow: `0 8px 32px rgba(181,216,247,0.4)`,
                position: "relative",
              }}>
                <div style={{
                  width: 130, height: 130, borderRadius: "50%",
                  background: "white",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontSize: 40, fontWeight: 900, color: PASTEL.blue }}>{water}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#ccc" }}>/ {WATER_GOAL} ly</span>
                </div>
              </div>

              {/* Cups visual */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 24 }}>
                {Array.from({ length: WATER_GOAL }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setWater(i < water ? i : i + 1)}
                    style={{
                      width: 50, height: 58,
                      borderRadius: 14,
                      border: "none",
                      cursor: "pointer",
                      fontSize: 24,
                      background: i < water
                        ? "linear-gradient(180deg, #B5E8FF, #7DCFEE)"
                        : "#F5FBFF",
                      boxShadow: i < water
                        ? "0 4px 12px rgba(125,207,238,0.35)"
                        : "none",
                      transition: "all 0.2s",
                      transform: i < water ? "scale(1.05)" : "scale(1)",
                    }}
                  >
                    {i < water ? "💧" : "🫙"}
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <button
                  onClick={() => setWater(Math.max(0, water - 1))}
                  style={{
                    flex: 1, padding: "14px",
                    background: "#F5F5F5",
                    border: "none", borderRadius: 14, cursor: "pointer",
                    fontSize: 20, fontFamily: "Nunito",
                  }}
                >−</button>
                <button
                  onClick={() => setWater(Math.min(WATER_GOAL, water + 1))}
                  style={{
                    flex: 2, padding: "14px",
                    background: "linear-gradient(135deg, #B5D8F7, #7DCFEE)",
                    border: "none", borderRadius: 14, cursor: "pointer",
                    color: "white", fontSize: 15, fontWeight: 800,
                    fontFamily: "Nunito",
                    boxShadow: "0 4px 16px rgba(181,216,247,0.5)",
                  }}
                >
                  💧 Thêm một ly
                </button>
              </div>

              {water >= WATER_GOAL && (
                <div style={{
                  marginTop: 16,
                  padding: "14px",
                  background: "linear-gradient(135deg, #B5E8D5, #A0DED0)",
                  borderRadius: 16,
                  color: "white",
                  fontWeight: 800,
                  fontSize: 15,
                }}>
                  🎉 Tuyệt vời! Bạn đã đủ nước hôm nay!
                </div>
              )}
            </div>

            <div style={{
              background: "white", borderRadius: 24, padding: 20,
              boxShadow: "0 4px 24px rgba(181,216,247,0.12)",
            }}>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "#444", margin: "0 0 12px" }}>Tại sao cần uống đủ nước? 🌊</h3>
              {[
                "Giúp da căng mịn, rạng rỡ hơn ✨",
                "Hỗ trợ tiêu hoá và trao đổi chất",
                "Duy trì năng lượng và sự tập trung",
                "Hỗ trợ quá trình giảm cân",
              ].map((tip, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "9px 0",
                  borderBottom: i < 3 ? "1px solid #F0F8FF" : "none",
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: "linear-gradient(135deg, #B5D8F7, #7DCFEE)",
                    flexShrink: 0,
                  }} />
                  <span style={{ fontSize: 13, color: "#666", fontWeight: 600 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CALENDAR */}
        {activeTab === "calendar" && (
          <div>
            <div style={{
              background: "white",
              borderRadius: 24,
              padding: 20,
              boxShadow: "0 4px 24px rgba(255,208,181,0.15)",
            }}>
              {/* Month nav */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <button
                  onClick={() => {
                    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
                    else setCalMonth(m => m - 1);
                  }}
                  style={{
                    width: 36, height: 36, borderRadius: 12,
                    background: "#F5F0FF", border: "none", cursor: "pointer",
                    fontSize: 18,
                  }}
                >‹</button>
                <h2 style={{ fontSize: 17, fontWeight: 800, color: "#444", margin: 0 }}>
                  {MONTH_VN[calMonth]} {calYear}
                </h2>
                <button
                  onClick={() => {
                    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
                    else setCalMonth(m => m + 1);
                  }}
                  style={{
                    width: 36, height: 36, borderRadius: 12,
                    background: "#F5F0FF", border: "none", cursor: "pointer",
                    fontSize: 18,
                  }}
                >›</button>
              </div>

              {/* Day headers */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 8 }}>
                {["CN","T2","T3","T4","T5","T6","T7"].map(d => (
                  <div key={d} style={{ textAlign: "center", fontSize: 11, fontWeight: 800, color: "#ccc", padding: "4px 0" }}>
                    {d}
                  </div>
                ))}
              </div>

              {/* Days grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
                {calDays.map((day, i) => {
                  const isToday = day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
                  const isSun = i % 7 === 0;
                  return (
                    <div key={i} style={{
                      aspectRatio: "1",
                      borderRadius: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: isToday
                        ? "linear-gradient(135deg, #FFB5C8, #C9B8E8)"
                        : day ? "#FAF8FF" : "transparent",
                      cursor: day ? "pointer" : "default",
                      boxShadow: isToday ? "0 4px 12px rgba(255,143,171,0.3)" : "none",
                    }}>
                      {day && (
                        <span style={{
                          fontSize: 14,
                          fontWeight: isToday ? 900 : 700,
                          color: isToday ? "white" : isSun ? PASTEL.rose : "#666",
                        }}>
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Logged dates */}
              <div style={{ marginTop: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 800, color: "#888", margin: "0 0 12px" }}>
                  📍 Ngày đã ghi chép ({weightData.length})
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {weightData.map((d, i) => (
                    <div key={i} style={{
                      background: "linear-gradient(135deg, #FFF0F5, #F5F0FF)",
                      border: `1.5px solid ${PASTEL.pink}`,
                      borderRadius: 10,
                      padding: "5px 12px",
                      fontSize: 12,
                      fontWeight: 700,
                      color: PASTEL.rose,
                    }}>
                      {d.date} · {d.weight}kg
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <div style={{
        position: "fixed",
        bottom: 0, left: 0, right: 0,
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,181,200,0.2)",
        display: "flex",
        padding: "8px 0 16px",
      }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px 0",
            }}
          >
            <span style={{
              fontSize: 20,
              filter: activeTab === t.id ? "none" : "grayscale(0.3) opacity(0.5)",
            }}>{t.icon}</span>
            <span style={{
              fontSize: 10,
              fontWeight: 800,
              fontFamily: "Nunito",
              color: activeTab === t.id ? PASTEL.rose : "#ccc",
            }}>{t.label}</span>
            {activeTab === t.id && (
              <div style={{
                width: 20, height: 3, borderRadius: 3,
                background: "linear-gradient(90deg, #FFB5C8, #C9B8E8)",
              }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}