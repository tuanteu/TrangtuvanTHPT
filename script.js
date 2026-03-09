function tuvan10() {
    let v = document.getElementById("lop10").value;
    let kq = document.getElementById("kq10");

    if (v === "tn")
        kq.innerHTML = "👉 Phù hợp lớp TỰ NHIÊN.";
    else if (v === "xh")
        kq.innerHTML = "👉 Phù hợp lớp XÃ HỘI.";
    else
        kq.innerHTML = "⚠️ Vui lòng chọn.";
}
 function getAdvice() {
  const input = document.getElementById("aiInput").value.toLowerCase();
  const result = document.getElementById("result12");

  const checked = [...document.querySelectorAll(".checkbox-group input:checked")]
                  .map(cb => cb.value);

  if (!input && checked.length === 0) {
    result.innerHTML = "⚠️ Vui lòng nhập thông tin.";
    return;
  }

  let advice = "";
  let uni = "";

   // --- CÔNG NGHỆ ---
  if (input.includes("công nghệ") || input.includes("lập trình") || checked.includes("toan")) {
    advice = `
      <div class="advice-box tech">
      💻 <b>CÔNG NGHỆ – KỸ THUẬT</b><br>
      ✔️ Tổ hợp: A00, A01, D07, D10<br>
      ✔️ Ngành: CNTT, AI, Kỹ thuật phần mềm<br>
      ✔️ Phù hợp học sinh mạnh Toán – Lý
      </div>`;
    uni = "ĐH Bách Khoa, ĐH CNTT, ĐH Khoa học Tự nhiên";

   // --- Y DƯỢC ---
  } else if (input.includes("y") || input.includes("bác sĩ") || checked.includes("sinh")) {
    advice = `
      <div class="advice-box med">
      🧬 <b>Y – DƯỢC</b><br>
      ✔️ Tổ hợp: B00<br>
      ✔️ Ngành: Y đa khoa, Điều dưỡng, Dược
      </div>`;
    uni = "ĐH Y Dược TP.HCM, ĐH Y Dược Huế";

   // --- KINH TẾ ---
  } else if (input.includes("kinh tế") || input.includes("marketing") || checked.includes("anh")) {
    advice = `
      <div class="advice-box biz">
      💼 <b>KINH TẾ – MARKETING</b><br>
      ✔️ Tổ hợp: A01, D01, D07<br>
      ✔️ Ngành: Quản trị, Marketing, Logistics
      </div>`;
    uni = "ĐH Kinh tế, ĐH Thương mại";

     // --- XÃ HỘI ---
  } else if (checked.includes("van") || checked.includes("su")) {
    advice = `
      <div class="advice-box social">
      📰 <b>XÃ HỘI – LUẬT – SƯ PHẠM</b><br>
      ✔️ Tổ hợp: C00, D01
      </div>`;
    uni = "ĐH Luật, ĐH Sư phạm";

     // --- THIẾT KẾ - MỸ THUẬT ---
  } else if (input.includes("vẽ") || input.includes("thiết kế") || checked.includes("mythuat")) {
  advice = `
    <div class="advice-box art">
    🎨 <b>THIẾT KẾ – MỸ THUẬT</b><br>
    ✔️ Ngành: Thiết kế đồ họa, Thiết kế nội thất, Kiến trúc<br>
    ✔️ Phù hợp học sinh sáng tạo
    </div>`;
  uni = "ĐH Kiến Trúc, ĐH Mỹ thuật TP.HCM";

    // --- DU LỊCH ---
  } else if (input.includes("du lịch") || input.includes("khám phá")) {
  advice = `
    <div class="advice-box biz">
    ✈️ <b>DU LỊCH – NHÀ HÀNG – KHÁCH SẠN</b><br>
    ✔️ Ngành: Quản trị du lịch, Hướng dẫn viên
    </div>`;
  uni = "ĐH Văn Lang, ĐH Kinh tế TP.HCM";

    // --- NÔNG NGHIỆP ---
  } else if (input.includes("trồng") || input.includes("nông")) {
  advice = `
    <div class="advice-box med">
    🌱 <b>NÔNG NGHIỆP – CÔNG NGHỆ SINH HỌC</b><br>
    ✔️ Ngành: Nông học, Công nghệ sinh học
    </div>`;
  uni = "ĐH Nông Lâm TP.HCM";

     // --- TRUYỀN THÔNG ---
   } else if (input.includes("mc") || input.includes("truyền thông")) {
  advice = `
    <div class="advice-box social">
    🎤 <b>TRUYỀN THÔNG – BÁO CHÍ</b><br>
    ✔️ Ngành: Báo chí, Truyền thông đa phương tiện
    </div>`;
  uni = "ĐH Khoa học Xã hội & Nhân văn";

  } else {
    advice = `
      <div class="advice-box">
      ⭐ <b>Gợi ý chung</b><br>
      Hãy chọn tổ hợp dựa vào môn mạnh nhất.
      </div>`;
    uni = "Nhiều trường Đại học phù hợp";
  }

  const fullResult = advice + `<p><b>🏫 Trường phù hợp:</b> ${uni}</p>`;

  result.innerHTML = fullResult;

  // --- LƯU KẾT QUẢ ---
  localStorage.setItem("aiAdviceTP", fullResult);
}
