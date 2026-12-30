(() => {
  "use strict";
  const C = window.THIEP;
  const $ = (id) => document.getElementById(id);
  const tatCa = (s, f) => document.querySelectorAll(s).forEach(f);
  const it = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const THU = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const MUI = "+07:00";

  /* ---- Tiện ích ---- */
  const the = (ten, lop, ...con) => {
    const e = document.createElement(ten);
    if (lop) e.className = lop;
    e.append(...con.filter((c) => c != null && c !== ""));
    return e;
  };
  const nut = (lop, chu, f) => { const b = the("button", lop, chu); b.type = "button"; b.addEventListener("click", f); return b; };
  const NS = "http://www.w3.org/2000/svg";
  const svg = (ten, tt, ...con) => { const e = document.createElementNS(NS, ten); for (const k in tt) e.setAttribute(k, tt[k]); e.append(...con); return e; };
  const hinh = (id) => svg("svg", { "aria-hidden": "true" }, svg("use", { href: "#" + id }));
  const tim = () => { return svg("svg", { viewBox: "0 0 24 24", class: "dau-tim", "aria-hidden": "true" }, svg("path", { d: "M12 20.5C5.5 15.8 2.5 12.2 2.5 8.7 2.5 5.9 4.6 4 7 4c2.1 0 3.9 1.2 5 3 1.1-1.8 2.9-3 5-3 2.4 0 4.5 1.9 4.5 4.7 0 3.5-3 7.1-9.5 11.8z" })); }; // không dùng ký tự ♥ vì iPhone đổi thành emoji
  const hoac = (v, muc) => v || the("span", "can-dien", "Cần điền: " + muc);
  const hai = (n) => String(n).padStart(2, "0");
  const docNgay = (s) => new Date(s + "T00:00:00Z");
  const iso = (d) => d.toISOString().slice(0, 10);
  const congNgay = (d, n) => new Date(+d + n * 864e5);
  const chuNgay = (d, noi = ".") => [hai(d.getUTCDate()), hai(d.getUTCMonth() + 1), d.getUTCFullYear()].join(noi);
  const homNay = () => docNgay(iso(new Date(Date.now() + 7 * 36e5)));
  const CUOI = docNgay(C.ngayCuoi), DOI = `${C.chuRe} và ${C.coDau}`;
  const chep = async (chu, n) => {
    const cu = n.textContent;
    try { await navigator.clipboard.writeText(chu); n.textContent = "Đã chép"; } catch { n.textContent = "Bạn chép tay giúp nhé"; }
    setTimeout(() => { n.textContent = cu; }, 2500);
  };
  // Khung ảnh: có ảnh thì dùng, chưa có thì hiện hình vẽ kèm nhãn "Cần điền"
  const MAU = { doi: "images/mau-doi.svg", re: "images/mau-chu-re.svg", dau: "images/mau-co-dau.svg" };
  const khung = (src, muc, mau = "doi") => {
    const i = the("img");
    i.src = src || MAU[mau]; i.alt = src ? muc : "Hình minh hoạ tạm"; i.draggable = false;
    return the("div", "anh", i, src ? null : hoac("", muc));
  };

  const am = (() => {
    const DR = Math.PI / 180, F = Math.floor;
    const jd = (d) => Math.round(+d / 864e5) + 2440588;
    const soc = (k) => {
      const T = k / 1236.85, T2 = T * T, T3 = T2 * T;
      let j = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
      j += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * DR);
      const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
      const Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
      const f = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
      const s = (x) => Math.sin(x * DR);
      const c = (0.1734 - 0.000393 * T) * s(M) + 0.0021 * s(2 * M) - 0.4068 * s(Mp) + 0.0161 * s(2 * Mp)
        - 0.0004 * s(3 * Mp) + 0.0104 * s(2 * f) - 0.0051 * s(M + Mp) - 0.0074 * s(M - Mp)
        + 0.0004 * s(2 * f + M) - 0.0004 * s(2 * f - M) - 0.0006 * s(2 * f + Mp) + 0.001 * s(2 * f - Mp) + 0.0005 * s(2 * Mp + M);
      const dt = -0.000278 + 0.000265 * T + 0.000262 * T2;
      return F(j + c - dt + 0.5 + 7 / 24);
    };
    const cung = (n) => {
      const T = (n - 0.5 - 7 / 24 - 2451545) / 36525, T2 = T * T;
      const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2;
      let L = 280.46645 + 36000.76983 * T + 0.0003032 * T2 + (1.9146 - 0.004817 * T) * Math.sin(M * DR)
        + 0.019993 * Math.sin(2 * M * DR) + 0.00029 * Math.sin(3 * M * DR);
      L *= DR; L -= 2 * Math.PI * F(L / (2 * Math.PI));
      return F((L / Math.PI) * 6);
    };
    const thang11 = (nam) => {
      const k = F((jd(new Date(Date.UTC(nam, 11, 31))) - 2415021) / 29.530588853);
      const n = soc(k);
      return cung(n) >= 9 ? soc(k - 1) : n;
    };
    const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    return (d) => {
      const n = jd(d), y = d.getUTCFullYear();
      const k = F((n - 2415021.076998695) / 29.530588853);
      let dau = soc(k + 1);
      if (dau > n) dau = soc(k);
      let a = thang11(y), b = a, nam;
      if (a >= dau) { nam = y; a = thang11(y - 1); } else { nam = y + 1; b = thang11(y + 1); }
      const lech = F((dau - a) / 29);
      let thang = lech + 11, nhuan = false;
      if (b - a > 365) {
        const k0 = F((a - 2415021.076998695) / 29.530588853 + 0.5);
        let i = 1, cu, v = cung(soc(k0 + 1));
        do { cu = v; i++; v = cung(soc(k0 + i)); } while (v !== cu && i < 14);
        const viTri = i - 1;
        if (lech >= viTri) { thang = lech + 10; nhuan = lech === viTri; }
      }
      if (thang > 12) thang -= 12;
      if (thang >= 11 && lech < 4) nam -= 1;
      return {
        ngay: n - dau + 1, thang, nhuan,
        nam: CAN[(nam + 6) % 10] + " " + CHI[(nam + 8) % 12],
        canChiNgay: CAN[(n + 9) % 10] + " " + CHI[(n + 1) % 12],
      };
    };
  })();

  const chuAm = (d) => { const a = am(d); return `Nhằm ngày ${a.ngay} tháng ${a.thang}${a.nhuan ? " nhuận" : ""} năm ${a.nam}`; };

  /* ---- Tem ---- */
  const TEM = {
    in: ["In ảnh", "i-in", "Mở thiệp bằng tấm ảnh đầu tiên", "#bia"], ngay: ["Ngày cưới", "i-lich", "Tìm đúng ngày cưới trên lịch", ".lich"],
    ghep: ["Ghép ảnh", "i-ghep", "Kéo hai mảnh về bên nhau", "#ghep"], mau: ["Pha màu", "i-mau", "Xoay ba núm trả lại màu gốc", "#pha"],
    to: ["Tơ hồng", "i-tim", "Gỡ cho các sợi chỉ hết chéo", ".ban"], am: ["Hồi âm", "i-thu", "Báo cho chúng mình biết bạn có đến", "#form"],
  };
  const KHO = "thiep-tem";
  let co = new Set();
  try { co = new Set(JSON.parse(localStorage.getItem(KHO) || "[]").filter((k) => TEM[k])); } catch { /* không lưu được thì thôi */ }
  let henBao;
  const bao = (...nd) => { $("bao").replaceChildren(...nd); $("bao").classList.add("hien"); clearTimeout(henBao); henBao = setTimeout(() => $("bao").classList.remove("hien"), 2800); };
  const cuonToi = (n, block = "center") => n.scrollIntoView({ block, behavior: it ? "auto" : "smooth" });
  const veTem = () => {
    const ds = Object.entries(TEM);
    $("tem").replaceChildren(...ds.map(([k, [ten, h]]) => the("li", co.has(k) ? "co" : "", the("i", "", hinh(h)), ten)));
    $("theTem").firstChild.replaceChildren(the("em", "", "Thẻ tem "), `${co.size}/6`);
    $("theTem").lastChild.replaceChildren(...ds.map(([k]) => the("i", co.has(k) ? "co" : "")));
    $("dsTem").replaceChildren(...ds.map(([k, [ten, h, chu, noi]]) => the("li", co.has(k) ? "co" : "", the("i", "", hinh(h)), the("div", "", the("h3", "", ten), the("p", "", chu)),
      co.has(k) ? the("span", "tick", "✓") : nut("choi", "Tới chơi", () => { $("bangTem").close(); cuonToi(document.querySelector(noi)); }))));
    $("nhacTem").textContent = co.size === 6 ? "Đủ tem rồi, mời bạn in ảnh" : `Thêm ${6 - co.size} tem nữa để mở ảnh bí mật`;
    $("nutBiMat").disabled = co.size < 6;
  };
  const nhanTem = (k) => {
    if (co.has(k)) return;
    co.add(k); veTem();
    try { localStorage.setItem(KHO, JSON.stringify([...co])); } catch { /* như trên */ }
    bao(the("i", "", hinh(TEM[k][1])), the("span", "", "Bạn nhận tem ", the("b", "", TEM[k][0]), ` · ${co.size}/6`));
    if (!it) $("theTem").animate([{ transform: "rotate(5deg) scale(1)" }, { transform: "rotate(-5deg) scale(1.2)", offset: 0.4 }, { transform: "rotate(5deg) scale(1)" }], { duration: 650, easing: "ease-out" });
  };
  veTem();
  // Rời bìa thì thẻ tem thu nhỏ để không che chữ, có tem mới thì chỉ nảy lên
  const thuThe = () => ["theTem", "nutNhac"].forEach((id) => $(id).classList.toggle("nho", scrollY > innerHeight * 0.4));
  addEventListener("scroll", thuThe, { passive: true });
  $("theTem").addEventListener("click", () => $("bangTem").showModal());

  /* ---- Bụi sáng và hình vẽ trôi chậm hơn trang khi cuộn ---- */
  const NGOI = "M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z";
  const saoNho = (lop) => svg("svg", { viewBox: "0 0 24 24", class: lop, "aria-hidden": "true" }, svg("path", { d: NGOI }));
  tatCa(".lap", (e) => e.append(saoNho("")));
  if (!it) {
    tatCa("main section", (k) => {
      const lop = the("span", "bui"), trong = the("span");
      trong.dataset.px = ".1"; lop.setAttribute("aria-hidden", "true"); lop.append(trong);
      for (let i = 0; i < 9; i++) {
        const h = the("i"), c = 1.4 + Math.random() * 3.8;
        h.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${c}px;height:${c}px;opacity:${0.25 + Math.random() * 0.5}`;
        trong.append(h);
      }
      k.prepend(lop);
    });
    if ("IntersectionObserver" in window) {
      const nhin = new IntersectionObserver((ds) => ds.forEach((d) => d.target.classList.toggle("xa", !d.isIntersecting)), { rootMargin: "80px 0px" });
      tatCa("main section", (k) => nhin.observe(k));
    }
    // Trôi lệch khi cuộn chỉ bật trên máy có chuột: điện thoại phải vẽ lại cả phần ở mỗi nhịp cuộn
    const troi = !matchMedia("(hover:hover)").matches ? [] : [...document.querySelectorAll("[data-px]")].map((n) => ({ n, k: n.closest("section"), px: Number(n.dataset.px) }));
    let cho1 = false;
    const dat = () => {
      cho1 = false;
      troi.forEach((o) => { const r = o.k.getBoundingClientRect(); if (r.bottom > -50 && r.top < innerHeight + 50) o.n.style.translate = `0 ${(-r.top * o.px).toFixed(1)}px`; });
    };
    if (troi.length) addEventListener("scroll", () => { if (!cho1) { cho1 = true; requestAnimationFrame(dat); } }, { passive: true });
  }

  /* ---- Chữ dùng chung ---- */
  const khach = (new URLSearchParams(location.search).get("khach") || "").trim().slice(0, 60);
  const maKhach = (/^[GT]\d{1,4}$/.exec(new URLSearchParams(location.search).get("ma") || "") || [""])[0]; // mã trong Google Sheet, để ghép hồi âm đúng người
  const tenDu = (k) => (C.tenDayDu && C.tenDayDu[k]) || C[k];
  tatCa("[data-ten]", (e) => { e.textContent = tenDu(e.dataset.ten); });
  tatCa("[data-t]", (e) => { e.textContent = C[e.dataset.t]; });
  tatCa("[data-khach]", (e) => { e.textContent = khach || "Bạn"; });
  tatCa("[data-viet-tat]", (e) => { e.textContent = `${C.chuRe[0]} & ${C.coDau[0]}`; });
  tatCa("[data-ngay-cham]", (e) => { e.textContent = chuNgay(CUOI, " · "); });

  /* ---- Bìa: in ảnh ---- */
  const goc = document.documentElement, bia = $("bia");
  goc.classList.add("khoa");
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  scrollTo(0, 0);
  $("anhIn").append(khung(C.anhChinh, "ảnh cưới chính"), the("figcaption", "", `K & L   ${chuNgay(CUOI)}`));
  $("nutIn").addEventListener("click", async () => {
    if (bia.classList.contains("mo")) return;
    const a = $("anhIn");
    bia.classList.add("mo", "dang-in");
    if (!it) {
      // vé bay lên khe máy
      $("nutIn").animate([{ transform: getComputedStyle($("nutIn")).transform, opacity: 1 }, { transform: "translateY(-9.5rem) scaleY(.35)", opacity: 0 }], { duration: 560, easing: "cubic-bezier(.5,0,.8,.6)", fill: "forwards" });
      await cho(420);
      // Máy in từng lớp mực: vàng, rồi thêm hồng, rồi thêm xanh. Mỗi lượt ảnh thò ra rồi rút vào
      const RUT = "translateY(-104%)";
      for (const [lop, ra, di, ve] of [["muc-1", "translateY(-50%)", 820, 560], ["muc-2", "translateY(-44%)", 900, 560], ["", "translateY(0)", 1500, 0]]) {
        a.className = "anh-in " + lop;
        await a.animate([{ transform: RUT }, { transform: ra }], { duration: di, easing: "cubic-bezier(.3,0,.4,1)", fill: "forwards" }).finished;
        if (!ve) break;
        await cho(110);
        await a.animate([{ transform: ra }, { transform: RUT }], { duration: ve, easing: "cubic-bezier(.5,0,.5,1)", fill: "forwards" }).finished;
        await cho(130);
      }
    }
    // Bỏ trạng thái "nằm trong máy" trước rồi mới huỷ chuyển động, để ảnh không nhảy
    bia.classList.remove("dang-in");
    a.getAnimations().forEach((x) => x.cancel());
    bia.classList.add("in-xong");
    goc.classList.remove("khoa");
    $("thanh").hidden = false;
    $("theTem").hidden = false;
    nhanTem("in");
  });

  /* ---- Thư ---- */
  const suKien = C.suKien.map((s) => ({ ...s, ngay: s.ngay || C.ngayCuoi }));
  // "Ông Phêrô Tạ Quang Điện" -> "Ông" một dòng, tên một dòng không ngắt
  const tachTen = (v) => { const m = /^(Ông|Bà)\s+(.+)$/.exec(v || ""); return m ? [m[1], the("span", "ten-lien", m[2])] : null; };
  [["Nhà trai", C.nhaTrai], ["Nhà gái", C.nhaGai]].forEach(([t, n]) =>
    $("chaMe").append(the("div", "", the("p", "nhan", t), the("p", "", ...(tachTen(n.cha) || [hoac(n.cha, "tên cha")])), the("p", "", ...(tachTen(n.me) || [hoac(n.me, "tên mẹ")])))));
  suKien.forEach((s) => {
    const d = docNgay(s.ngay);
    $("thuBuoi").append(the("div", "hang", the("h3", "", s.ten),
      the("div", "ngay-gio",
        the("p", "", the("strong", "", hoac(s.gio, "giờ")), the("span", "", THU[d.getUTCDay()])),
        the("b", "", String(d.getUTCDate())),
        the("p", "", the("strong", "", `Tháng ${d.getUTCMonth() + 1}`), the("span", "", String(d.getUTCFullYear())))),
      the("p", "", chuAm(d)), the("p", "noi", hoac([s.noi, s.diaChi].filter(Boolean).join(", "), "địa điểm"))));
  });

  const SAO = "M12 2.5l2.8 6.2 6.7.7-5 4.5 1.4 6.6L12 17.1l-5.9 3.4 1.4-6.6-5-4.5 6.7-.7z";

  /* ---- Lịch lò xo: hai tuần cuối cùng, ba ngày một hàng ---- */
  $("tenThang").append(`Tháng ${CUOI.getUTCMonth() + 1} `, the("em", "", String(CUOI.getUTCFullYear())));
  for (let i = 2; i >= 0; i--) $("oLich").append(the("div", "t", THU[congNgay(CUOI, -i).getUTCDay()]));
  const nhacLich = $("nhacLich");
  [9, 8, 7, 2, 1, 0].forEach((lui) => {
    const d = congNgay(CUOI, -lui), so = String(d.getUTCDate());
    const buoi = suKien.find((s) => s.ngay === iso(d)), tenBuoi = buoi && (buoi.trenLich || buoi.ten);
    const o = nut("o" + (lui ? "" : " cuoi"), the("span", "so", so), () => {
      if (o.classList.contains("dung")) return;
      if (lui && buoi) { // ngày có lễ hoặc tiệc: nhắc giờ, không tính là chạm nhầm
        if (!$("oLich").querySelector(".dung")) nhacLich.textContent = `Ngày ${so} là ${tenBuoi[0].toLowerCase()}${tenBuoi.slice(1)}${buoi.gio ? ", " + buoi.gio : ""}. Còn ngày cưới là hôm nào nhỉ?`;
        return;
      }
      if (lui) { // chạm nhầm: ô rung nhẹ
        o.classList.remove("nham"); void o.offsetWidth; o.classList.add("nham");
        if (!$("oLich").querySelector(".dung")) nhacLich.textContent = "Chưa phải đâu, bạn thử lại nhé";
        return;
      }
      o.classList.add("dung");
      nhacLich.replaceChildren(the("span", "nhan-dung", "Chính xác ✓"), buoi ? ` ${tenBuoi}${buoi.gio ? ", " + buoi.gio : ""}, hẹn bạn nhé!` : " hẹn bạn hôm ấy nhé!");
      nhanTem("ngay");
    });
    o.setAttribute("aria-label", `Ngày ${so} tháng ${d.getUTCMonth() + 1}${tenBuoi ? ", " + tenBuoi : ""}`);
    if (!lui) {
      const hop = the("span", "hop", the("b", "", so), the("small", "", THU[d.getUTCDay()]), the("em", "", "ngày cưới ", tim()));
      const sao = svg("svg", { viewBox: "0 0 24 24", class: "sao", "aria-hidden": "true" }, svg("path", { d: SAO }));
      const vong = svg("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", class: "vong", "aria-hidden": "true" },
        svg("path", { pathLength: 1, d: "M62 7C30 1 6 22 6 51c0 28 20 44 47 43 28-1 43-22 41-48C92 20 70 6 40 11" }));
      if (tenBuoi) o.append(the("span", "tay", tenBuoi));
      o.append(hop, sao, vong);
    } else if (lui === 9 || lui === 7) {
      const k = khung(C.album[lui === 9 ? 0 : 1]?.anh || C.anhChinh, "ảnh");
      if (lui === 7) k.classList.add("b");
      o.append(k);
    } else {
      o.append(the("span", "tay", tenBuoi || { 8: "Mong từng ngày", 2: "2 ngày nữa", 1: "Mai là cưới" }[lui]));
      if (lui !== 1) o.append(svg("svg", { viewBox: "0 0 24 24", class: lui === 8 ? "ve-sao" : "ve-sao vang", "aria-hidden": "true" }, svg("path", { d: SAO })));
    }
    $("oLich").append(o);
  });

  /* ---- Đếm ngược và lưu lịch ---- */
  const gioDau = suKien.filter((s) => s.ngay === C.ngayCuoi && s.gio).map((s) => s.gio.padStart(5, "0")).sort()[0];
  const moc = new Date(`${C.ngayCuoi}T${gioDau || "00:00"}:00${MUI}`);
  const oDem = ["Ngày", "Giờ", "Phút", "Giây"].map((t) => { const b = the("b"); $("dem").append(the("div", "", b, the("span", "", t))); return b; });
  const dem = () => {
    const s = Math.max(0, Math.floor((moc - Date.now()) / 1000));
    [Math.floor(s / 86400), hai(Math.floor((s % 86400) / 3600)), hai(Math.floor((s % 3600) / 60)), hai(s % 60)].forEach((v, i) => { oDem[i].textContent = v; });
    const con = Math.round((CUOI - homNay()) / 864e5);
    if (con <= 0) $("h-dem").textContent = con === 0 ? "Hôm nay là ngày cưới" : "Chúng mình đã về chung nhà";
  };
  dem(); setInterval(dem, 1000);

  const taiLich = (ds) => {
    const thoat = (s) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
    const utc = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const so = (d) => iso(d).replace(/-/g, "");
    const muc = ds.map((s) => {
      const ten = `SUMMARY:${thoat(`${s.ten} ${DOI}`)}`, noi = [s.noi, s.diaChi].filter(Boolean).join(", ");
      const n = docNgay(s.ngay);
      const gio = s.gio ? new Date(`${s.ngay}T${s.gio.padStart(5, "0")}:00${MUI}`) : null;
      return [gio ? `DTSTART:${utc(gio)}` : `DTSTART;VALUE=DATE:${so(n)}`, gio ? `DTEND:${utc(new Date(+gio + 72e5))}` : `DTEND;VALUE=DATE:${so(congNgay(n, 1))}`, ten, ...(noi ? [`LOCATION:${thoat(noi)}`] : [])];
    });
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Thiep cuoi//VI",
      ...muc.flatMap((x, i) => ["BEGIN:VEVENT", `UID:thiep-${ds[i].ngay}-${encodeURIComponent(ds[i].ten)}`, `DTSTAMP:${utc(new Date())}`, ...x, "END:VEVENT"]), "END:VCALENDAR"].join("\r\n");
    const l = the("a");
    l.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    l.download = "ngay-cuoi.ics"; l.click();
    setTimeout(() => URL.revokeObjectURL(l.href), 1e4);
  };
  $("luuLich").addEventListener("click", () => {
    const g = suKien.filter((s) => s.gio);
    taiLich(g.length ? g : [{ ten: "Đám cưới", ngay: C.ngayCuoi }]);
  });

  /* ---- Cô dâu, chú rể, câu chuyện ---- */
  const polaroid = (k, chu) => the("figure", "polaroid", k, the("figcaption", "", chu));
  const conCua = (v, muc) => { const t = tachTen(v); return t ? [t[0].toLowerCase(), t[1]] : [hoac(v, muc)]; };
  [["Chú rể", tenDu("chuRe"), C.nhaTrai, C.chanDung.chuRe, "re"], ["Cô dâu", tenDu("coDau"), C.nhaGai, C.chanDung.coDau, "dau"]].forEach(([vai, ten, nha, x, mau]) =>
    $("doi").append(the("div", "", polaroid(khung(x.anh, "ảnh " + vai.toLowerCase(), mau), vai), the("p", "nhan", vai), the("h3", "", ten),
      the("p", "", "Con ", ...conCua(nha.cha, "tên cha"), " và ", ...conCua(nha.me, "tên mẹ")),
      x.gioiThieu ? the("p", "tay", x.gioiThieu) : "")));
  $("h-chuyen").append(C.chuyen.tieuDe || "Hành trình của hai đứa");
  $("chuyen").append(polaroid(khung(C.chuyen.anh, "ảnh"), C.chuyen.chuThich || "ngày ấy"),
    ...C.chuyen.doan.map((d, i) => the("p", d ? "" : "trong", hoac(d, `chuyện của hai bạn, đoạn ${i + 1}`))), the("p", "tay do", DOI));

  /* ---- Trò gỡ tơ hồng ---- */
  (() => {
    const s = $("toHong");
    // Gỡ xong các cúc xếp thành hình trái tim. 0 và 2 là hai cúc lớn mang tên hai bạn
    const TIM = [[105, 72], [160, 116], [215, 72], [268, 142], [236, 220], [160, 288], [84, 220], [52, 142]];
    const canh = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [1, 5], [0, 6], [2, 4]];
    const dau = [[166,83],[53,207],[203,160],[252,220],[242,103],[83,124],[178,263],[115,235]];
    const LON = { 0: C.chuRe[0], 2: C.coDau[0] };
    let xong = false, luot = 0, ban = false;

    const mau = (id, a, b, c) => svg("radialGradient", { id, cx: ".35", cy: ".28", r: ".8" }, svg("stop", { offset: 0, "stop-color": a }), svg("stop", { offset: ".55", "stop-color": b }), svg("stop", { offset: 1, "stop-color": c }));
    const long = svg("polygon", { class: "long-tim", points: TIM.join(" ") });
    const lop = svg("g", {}), diem = svg("g", { class: "cho-cheo" }), nhom = svg("g", {});
    const soi = canh.map(() => { const g = svg("g", { class: "soi" }, ...["bong", "than-soi", "xoan"].map((c) => svg("line", { class: c }))); lop.append(g); return g; });
    const tay = svg("g", { class: "ban-tay" }, svg("path", { d: "M-1 0c-4-1-6 3-5 7l5 19-7-5c-5-3-9 2-5 6l15 17c7 7 22 5 26-4 4-10 4-16 2-23-1-5-7-5-8-1-1-6-8-6-9-1-1-6-8-6-9-1L4 3C3 1 1 0-1 0z" }));
    s.append(svg("defs", {}, mau("cucGo", "#efd6a4", "#c79c5b", "#8d6331"), mau("cucDo", "#c0405a", "#8a1730", "#4a0714")), long, lop, diem, nhom);
    // Canh theo nét chữ thật chứ không theo khung chữ, để K và L nằm đúng tâm cúc
    const canGiua = (t, chu) => {
      const m = document.createElement("canvas").getContext("2d");
      const dat = () => {
        m.font = '500 22px "Playfair Display",Georgia,serif'; m.textAlign = "center";
        const b = m.measureText(chu);
        t.setAttribute("x", (b.actualBoundingBoxLeft - b.actualBoundingBoxRight) / 2);
        t.setAttribute("y", (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2);
      };
      dat(); document.fonts?.load('500 22px "Playfair Display"', chu).then(dat, () => {});
    };
    const cuc = dau.map((_, i) => {
      const chu = LON[i], r = chu ? 21 : 13;
      const g = svg("g", { class: "cuc", tabindex: 0, role: "button", "aria-label": `Cúc ${chu || i + 1}, dùng phím mũi tên để di chuyển` },
        svg("circle", { r: 27, fill: "transparent", class: "cham" }), svg("circle", { r, cx: 2.5, cy: 4, fill: "#5a2a1a", opacity: 0.3 }),
        svg("circle", { r, fill: `url(#${chu ? "cucDo" : "cucGo"})` }), svg("circle", { r: r - 3.5, fill: "none", stroke: chu ? "#e6c987" : "#8d6331", "stroke-width": 1 }));
      if (chu) { const t = svg("text", { "text-anchor": "middle", fill: "#fff6de", "font-size": 22, "font-weight": 500, "font-family": "Playfair Display,Georgia,serif" }); t.textContent = chu; g.append(t); canGiua(t, chu); }
      else [[-3.5, -3.5], [3.5, -3.5], [-3.5, 3.5], [3.5, 3.5]].forEach(([x, y]) => g.append(svg("circle", { cx: x, cy: y, r: 1.8, fill: "#4a2c10" })));
      nhom.append(g);
      return g;
    });
    s.append(tay);
    tay.setAttribute("transform", `translate(${dau[1][0] + 6},${dau[1][1] + 4})`);

    const phia = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const giao = (d, [a, b], [c, e]) => { // điểm cắt của hai sợi, hoặc null
      if (a === c || a === e || b === c || b === e) return null;
      const [A, B, P, Q] = [d[a], d[b], d[c], d[e]], u = phia(P, Q, A), v = phia(P, Q, B);
      if (u * v >= 0 || phia(A, B, P) * phia(A, B, Q) >= 0) return null;
      const t = u / (u - v);
      return [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
    };
    const cacCho = (d) => { const r = []; canh.forEach((x, i) => { for (let j = i + 1; j < canh.length; j++) { const p = giao(d, x, canh[j]); if (p) r.push(p); } }); return r; };
    const ve = () => {
      canh.forEach(([a, b], i) => [...soi[i].children].forEach((l) => { l.setAttribute("x1", dau[a][0]); l.setAttribute("y1", dau[a][1]); l.setAttribute("x2", dau[b][0]); l.setAttribute("y2", dau[b][1]); }));
      cuc.forEach((g, i) => g.setAttribute("transform", `translate(${dau[i]})`));
      const cho = cacCho(dau);
      diem.replaceChildren(...cho.map(([cx, cy]) => svg("circle", { cx, cy, r: 6.5 })));
      return cho.length;
    };
    const chuSo = (n) => { $("soCheo").textContent = n ? `Còn ${n} chỗ chéo` : "Duyên đã nối ✓"; $("soLuot").textContent = `Lượt kéo ${luot}`; };
    // Đưa các cúc về chỗ mới một cách êm
    const truot = (dich, ms) => new Promise((ok) => {
      const tu = dau.map((p) => [...p]), t0 = performance.now();
      const dat = (k) => { Object.entries(dich).forEach(([i, p]) => { dau[i] = [0, 1].map((c) => tu[i][c] + (p[c] - tu[i][c]) * k); }); ve(); };
      let het = false;
      const ket = () => { if (!het) { het = true; dat(1); ok(); } };
      if (it) { ket(); return; }
      setTimeout(ket, ms + 80);
      const b = (t) => { if (het) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); dat(1 - (1 - k) ** 3); if (k < 1) requestAnimationFrame(b); else ket(); };
      requestAnimationFrame(b);
    });
    const QUE = [
      ["Duyên lành gõ cửa", "Người thương của bạn có khi đang ngồi ngay bàn bên. Nhớ cười thật tươi nhé."],
      ["Nhà có tin vui", "Uống cạn ly rượu mừng, năm nay việc gì cũng suôn sẻ."],
      ["Có đôi có cặp", "Đang một mình thì sắp có đôi, đang có đôi thì càng thêm thương."],
      ["Lộc đầy tay", "Ăn thêm miếng bánh cưới, may mắn theo bạn suốt cả năm."],
    ];
    const kiem = async () => {
      const n = ve(); chuSo(n);
      if (n || xong) return;
      xong = true; $("goiY").disabled = true;
      s.classList.add("xong");
      await truot({ ...TIM }, 900);
      s.classList.add("tim-day");
      const [ten, chu] = QUE[Math.floor(Math.random() * QUE.length)];
      const la = the("div", "la-que", the("p", "nhan tron", "Quẻ duyên của bạn"), the("h3", "", ten), the("p", "", chu), the("p", "tay do", DOI));
      $("inQue").querySelector(".khe-que").replaceChildren(la);
      $("inQue").hidden = false;
      if (!it) la.animate([{ transform: "translateY(-110%)" }, { transform: "none" }], { duration: 1500, delay: 500, fill: "backwards", easing: "cubic-bezier(.25,.1,.3,1)" });
      nhanTem("to");
    };
    const cham = () => s.classList.add("da-cham");
    const dat = (i, x, y) => { dau[i] = [Math.max(24, Math.min(296, x)), Math.max(24, Math.min(296, y))]; };
    cuc.forEach((g, i) => {
      let di = false;
      g.addEventListener("pointerdown", (e) => { if (xong || ban) return; cham(); di = false; g.setPointerCapture(e.pointerId); g.classList.add("cam"); });
      g.addEventListener("pointermove", (e) => {
        if (xong || !g.hasPointerCapture(e.pointerId)) return;
        const r = s.getBoundingClientRect();
        di = true; dat(i, (e.clientX - r.left) * 320 / r.width, (e.clientY - r.top) * 320 / r.height); chuSo(ve());
      });
      const tha = () => { if (!g.classList.contains("cam")) return; g.classList.remove("cam"); if (di) { luot++; kiem(); } };
      g.addEventListener("pointerup", tha); g.addEventListener("pointercancel", tha);
      g.addEventListener("keydown", (e) => {
        const m = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
        if (m && !xong && !ban) { e.preventDefault(); cham(); luot++; dat(i, dau[i][0] + m[0], dau[i][1] + m[1]); kiem(); }
      });
    });
    // Gợi ý: đưa về đúng chỗ chiếc cúc giúp bớt được nhiều chỗ chéo nhất
    $("goiY").addEventListener("click", async () => {
      if (ban || xong) return;
      cham();
      const con = TIM.map((p, i) => i).filter((i) => Math.hypot(dau[i][0] - TIM[i][0], dau[i][1] - TIM[i][1]) > 1)
        .map((i) => [cacCho(dau.map((p, k) => (k === i ? TIM[i] : p))).length, i]).sort((a, b) => a[0] - b[0]);
      if (!con.length) return;
      ban = true; luot++;
      await truot({ [con[0][1]]: TIM[con[0][1]] }, 450);
      ban = false; kiem();
    });
    chuSo(ve());
  })();

  /* ---- Vé mời ---- */
  const mui = () => svg("svg", { viewBox: "0 0 24 12", class: "mui", "aria-hidden": "true" }, svg("path", { d: "M1 6h21M17 1.5 22 6l-5 4.5" }));
  suKien.forEach((s, i) => {
    const d = docNgay(s.ngay), dd = [s.noi, s.diaChi].filter(Boolean).join(", ");
    let duong;
    if (s.diaChi || s.banDo) {
      duong = the("a", "nut-ve dam", "Chỉ đường", mui());
      duong.href = s.banDo || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(dd);
      duong.target = "_blank"; duong.rel = "noopener";
    } else { duong = nut("nut-ve dam", "Chỉ đường", () => bao("Chưa có địa chỉ để chỉ đường")); duong.append(mui()); }
    const luu = nut("nut-ve", "Lưu lịch", () => taiLich([s])); luu.append(mui());
    $("suKien").append(the("article", "ve-moi",
      the("div", "cuong", the("small", "", "Vé mời"), the("b", "", hoac(s.gio, "giờ")), the("i", "", "No." + hai(i + 1))),
      the("div", "than", the("h3", "", s.ten), the("p", "n", the("span", "", THU[d.getUTCDay()]), " · ", the("b", "", chuNgay(d))), the("p", "al", chuAm(d)),
        the("p", "dd", hoac(s.noi, "tên địa điểm")), the("p", "dc", hoac(s.diaChi, "địa chỉ")), the("div", "nut-hang", duong, luu))));
  });

  /* ---- Lịch trình ---- */
  // Kéo ngang bằng chuột trên máy tính (điện thoại thì vuốt sẵn)
  const keoNgang = (e) => {
    let x0 = null, s0 = 0, daKeo = false;
    e.addEventListener("pointerdown", (v) => { daKeo = false; if (v.pointerType === "mouse" && v.button === 0) { x0 = v.clientX; s0 = e.scrollLeft; } });
    addEventListener("pointermove", (v) => {
      if (x0 === null) return;
      if (Math.abs(v.clientX - x0) > 5) { daKeo = true; e.classList.add("dang-keo"); }
      if (daKeo) e.scrollLeft = s0 - (v.clientX - x0);
    });
    const tha = () => { x0 = null; e.classList.remove("dang-keo"); };
    addEventListener("pointerup", tha); addEventListener("pointercancel", tha);
    e.addEventListener("click", (v) => { if (daKeo) { v.preventDefault(); v.stopPropagation(); daKeo = false; } }, true);
    e.addEventListener("dragstart", (v) => v.preventDefault());
  };
  const TIM_DAY = "M12 20.5C5.5 15.8 2.5 12.2 2.5 8.7 2.5 5.9 4.6 4 7 4c2.1 0 3.9 1.2 5 3 1.1-1.8 2.9-3 5-3 2.4 0 4.5 1.9 4.5 4.7 0 3.5-3 7.1-9.5 11.8z";
  const veTim = (lop) => svg("svg", { viewBox: "0 0 24 24", class: lop, "aria-hidden": "true" }, svg("path", { d: TIM_DAY }));
  C.lichTrinh.forEach((m) => {
    const o = the("div", "muc");
    const tim = nut("tim", veTim("trai-tim"), () => {
      const bat = tim.getAttribute("aria-pressed") !== "true";
      tim.setAttribute("aria-pressed", bat);
      if (!bat || it) return;
      for (let i = 0; i < 6; i++) {
        const t = veTim("tim-bay"); tim.parentElement.append(t);
        const x = Math.random() * 56 - 34;
        t.animate([{ transform: "scale(.4)", opacity: 1 }, { transform: `translate(${x}px,${-85 - Math.random() * 35}px) scale(1.2)`, opacity: 0 }],
          { duration: 1100, delay: i * 80, easing: "cubic-bezier(.2,.6,.4,1)", fill: "both" });
        setTimeout(() => t.remove(), 1800);
      }
    });
    tim.setAttribute("aria-label", "Thả tim cho " + m.viec); tim.setAttribute("aria-pressed", "false");
    o.append(the("span", "g", hoac(m.gio, "giờ")), the("div", "khung-tim", khung(m.anh, "ảnh"), tim), the("h3", "", m.viec), the("p", "", m.moTa || ""));
    $("lichTrinh").append(o);
  });
  keoNgang($("lichTrinh"));
  (() => { // khung giờ tự tính từ mục đầu tới mục cuối
    const g = C.lichTrinh.map((m) => m.gio).filter(Boolean);
    if (g.length < 2) { $("khungGio").append(hoac("", "giờ bắt đầu và kết thúc")); return; }
    const phut = (t) => { const [h, p] = t.split(":").map(Number); return h * 60 + (p || 0); };
    const dai = Math.round((phut(g[g.length - 1]) - phut(g[0])) / 30) / 2;
    $("khungGio").append(the("b", "", `${g[0]} – ${g[g.length - 1]}`), dai > 0 ? the("span", "", `chừng ${String(dai).replace(".", ",")} giờ vui cùng nhau`) : "");
  })();

  /* ---- Album ---- */
  const xem = $("xemAnh"), coAnh = C.album.map((x, i) => ({ anh: x.anh || MAU.doi, chuThich: x.anh ? x.chuThich : `Cần điền: ảnh ${i + 1}` }));
  let boAnh = [], dang = 0;
  const hien = (i, huong = 0) => {
    dang = (i + boAnh.length) % boAnh.length;
    const x = boAnh[dang], im = xem.querySelector("img");
    im.src = x.anh; im.alt = x.chuThich || `Ảnh cưới ${dang + 1}`;
    xem.querySelector("figcaption").textContent = x.chuThich || "";
    $("soAnh").textContent = `${dang + 1} / ${boAnh.length}`;
    xem.querySelectorAll("[data-di]").forEach((b) => { b.hidden = boAnh.length < 2; });
    if (!it) xem.querySelector("figure").animate([{ transform: huong ? `translateX(${huong * 60}%)` : "scale(.92)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.3,1)" });
  };
  const moAnh = (bo, i) => { boAnh = bo; xem.showModal(); hien(i); };
  (() => { // vuốt trái phải để đổi ảnh
    const f = xem.querySelector("figure"); let x0 = null;
    f.addEventListener("pointerdown", (e) => { x0 = e.clientX; f.setPointerCapture(e.pointerId); });
    f.addEventListener("pointermove", (e) => { if (x0 !== null) f.style.transform = `translateX(${e.clientX - x0}px)`; });
    const tha = (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; f.style.transform = ""; if (Math.abs(d) > 45 && boAnh.length > 1) hien(dang + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); };
    f.addEventListener("pointerup", tha); f.addEventListener("pointercancel", () => { x0 = null; f.style.transform = ""; });
  })();
  // Cuộn phim lặp vô hạn: ba lượt ảnh giống nhau, trôi hết một lượt thì nhảy về mà mắt không nhận ra
  (() => {
    const cuon = $("album"), day = the("div", "day-phim"), n = C.album.length;
    if (!n) { cuon.parentElement.hidden = true; return; }
    const moiLuot = Math.max(1, Math.ceil(5 / n)), MOT = n * moiLuot * 144; // mỗi khung 138px cộng khe 6px
    for (let l = 0; l < moiLuot * 3; l++) C.album.forEach((x, i) => {
      const k = khung(x.anh, "ảnh " + (i + 1)), phu = l !== moiLuot;
      const o = nut("khung-phim", k, () => moAnh(coAnh, i));
      o.setAttribute("aria-label", x.chuThich || `Xem ảnh ${i + 1}`);
      if (phu) { o.setAttribute("aria-hidden", "true"); o.tabIndex = -1; }
      day.append(o);
    });
    cuon.append(day);
    keoNgang(cuon);
    let p = MOT * 1.5, nghi = 0, thay = false, truoc = 0;
    cuon.scrollLeft = p;
    const dungLai = () => { nghi = performance.now() + 2000; };
    ["pointerdown", "touchmove", "wheel", "focusin"].forEach((s) => cuon.addEventListener(s, dungLai, { passive: true }));
    const chayPhim = (t) => {
      if (!thay) return;
      const dt = Math.min(60, t - truoc); truoc = t;
      const thuc = cuon.scrollLeft;
      if (Math.abs(thuc - p) > 2) p = thuc; // khách vừa vuốt
      const khoa = cuon.classList.contains("dang-keo");
      if (!it && !khoa && t > nghi) p -= dt * 0.027;
      if (!khoa && (p < MOT * 0.5 || p > MOT * 2)) p += p < MOT ? MOT : -MOT;
      if (Math.abs(thuc - p) > 0.3) cuon.scrollLeft = p;
      requestAnimationFrame(chayPhim);
    };
    new IntersectionObserver(([d]) => {
      const cu = thay; thay = d.isIntersecting;
      if (thay && !cu) { truoc = performance.now(); requestAnimationFrame(chayPhim); }
    }).observe(cuon);
  })();
  $("xemAlbum").textContent = `Xem cả album · ${coAnh.length} ảnh`;
  $("xemAlbum").hidden = !coAnh.length;
  $("xemAlbum").addEventListener("click", () => moAnh(coAnh, 0));
  xem.addEventListener("click", (e) => { const n = e.target.closest("[data-di]"); if (n) hien(dang + Number(n.dataset.di), Number(n.dataset.di)); });
  xem.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") hien(dang - 1, -1); if (e.key === "ArrowRight") hien(dang + 1, 1); });
  tatCa("dialog", (d) => d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-dong]")) d.close(); }));

  /* ---- Trò ghép ảnh: hai mảnh ăn khớp bằng một nấc tròn ---- */
  const anhTro = C.anhTroChoi || C.anhChinh;
  (() => {
    const g = $("ghep");
    const manh = (lop) => { const i = the("i"); i.style.backgroundImage = `url("${anhTro || MAU.doi}")`; return the("div", "manh " + lop, i); };
    const T = manh("trai"), P = manh("phai"), khungVang = the("div", "khung-vang", the("i", "loang"));
    P.tabIndex = 0; P.setAttribute("role", "button"); P.setAttribute("aria-label", "Mảnh bên phải, kéo sang trái hoặc nhấn Enter để ghép");
    g.append(T, P, khungVang);
    const XA = [74, 28];
    let x = XA[0], y = XA[1], bd = null, xong = false;
    const dat = () => { P.style.transform = `translate(${x}px,${y}px) rotate(${6 * Math.min(1, Math.hypot(x, y) / 60)}deg)`; };
    const dung = () => {
      const W = Math.round(Math.min(232, g.clientWidth * 0.62)), H = Math.round(W / 1.4), m = W / 2, c = H / 2, r = H * 0.1, n = r * 0.62;
      g.style.setProperty("--w", W + "px"); g.style.setProperty("--h", H + "px");
      T.firstChild.style.clipPath = `path("M0 0H${m}V${c - n}A${r} ${r} 0 1 1 ${m} ${c + n}V${H}H0Z")`;
      P.firstChild.style.clipPath = `path("M${m} 0H${W}V${H}H${m}V${c + n}A${r} ${r} 0 1 0 ${m} ${c - n}Z")`;
    };
    dung(); dat(); addEventListener("resize", dung);
    const khop = () => {
      xong = true; x = y = 0; P.classList.add("ve-cho"); dat(); g.classList.add("xong");
      $("nhacGhep").textContent = "Vừa khít! Từ nay chung một khung hình";
      if (!it) {
        [[-4, -7, 30], [97, 3, 22], [95, 93, 34], [1, 91, 20], [46, -8, 18], [102, 48, 22], [27, 101, 17], [72, -6, 24], [64, 100, 26], [-5, 42, 20]].forEach(([l, t, c], i) => {
          const o = saoNho("lanh"); o.style.cssText = `left:${l}%;top:${t}%;width:${c}px;height:${c}px;animation-delay:${0.6 + (i * 0.37) % 2}s`; khungVang.append(o);
        });
        for (let i = 0; i < 12; i++) {
          const o = veTim("no-tim"); g.append(o);
          const goc1 = (i / 12) * Math.PI * 2, xa = 110 + Math.random() * 50;
          o.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: `translate(calc(-50% + ${Math.cos(goc1) * xa}px),calc(-50% + ${Math.sin(goc1) * xa * 0.8}px)) scale(1)`, opacity: 0 }], { duration: 1100, delay: 450, fill: "both", easing: "cubic-bezier(.2,.7,.4,1)" });
          setTimeout(() => o.remove(), 1700);
        }
      }
      nhanTem("ghep");
    };
    P.addEventListener("pointerdown", (e) => { if (!xong) { P.setPointerCapture(e.pointerId); P.classList.add("cam"); bd = [e.clientX - x, e.clientY - y]; } });
    P.addEventListener("pointermove", (e) => {
      if (!bd || xong) return;
      x = Math.max(-90, Math.min(110, e.clientX - bd[0])); y = Math.max(-60, Math.min(80, e.clientY - bd[1])); dat();
    });
    const tha = () => { if (!bd) return; bd = null; P.classList.remove("cam"); if (!xong && Math.hypot(x, y) < 26) khop(); };
    P.addEventListener("pointerup", tha); P.addEventListener("pointercancel", tha);
    P.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !xong) { e.preventDefault(); khop(); } });
  })();

  /* ---- Trò pha màu: ba núm về vạch thẳng đứng là đúng màu ---- */
  (() => {
    const k = khung(anhTro, "ảnh chính"), chu = the("figcaption", "");
    $("pha").append(k, chu);
    const cuc = svg("svg", { width: 0, height: 0, style: "position:absolute", "aria-hidden": "true" }, svg("radialGradient", { id: "dong", cx: ".35", cy: ".3", r: ".85" },
      svg("stop", { offset: 0, "stop-color": "#fdf0c4" }), svg("stop", { offset: ".35", "stop-color": "#dfb967" }), svg("stop", { offset: ".75", "stop-color": "#9b7029" }), svg("stop", { offset: 1, "stop-color": "#573a10" })));
    $("num").before(cuc);
    const RONG = 130, diem2 = (g, r) => [50 + r * Math.sin(g * Math.PI / 180), 50 - r * Math.cos(g * Math.PI / 180)].map((v) => v.toFixed(2)).join(" ");
    const tt = [["Vàng", "#e2b93b", 82], ["Hồng", "#d9578c", -40], ["Xanh", "#3f93b5", 34]].map(([ten, mau, a]) => {
      const lop = the("i"); lop.style.background = mau; k.append(lop);
      let vach = ""; for (let g = -120; g <= 120; g += 15) vach += `M${diem2(g, 38)}L${diem2(g, g % 60 ? 42 : 44)}`;
      const kim = svg("g", { class: "kim" }, svg("circle", { cx: 50, cy: 50, r: 28, fill: "#6d4c17" }), svg("circle", { cx: 50, cy: 50, r: 26.5, fill: "url(#dong)" }),
        svg("circle", { cx: 50, cy: 50, r: 23.5, fill: "none", stroke: "#6d4c17", "stroke-width": 2.5, "stroke-dasharray": "1.5 2.2", opacity: ".7" }),
        svg("circle", { cx: 50, cy: 50, r: 16, fill: "url(#dong)", stroke: "#8c6722", "stroke-width": ".8" }), svg("path", { d: "M50 26v14", stroke: "#4a1420", "stroke-width": 4, "stroke-linecap": "round" }));
      const n = the("div", "nut-xoay", svg("svg", { viewBox: "0 0 100 100", "aria-hidden": "true" },
        svg("path", { d: `M${diem2(-RONG, 46)}A46 46 0 1 1 ${diem2(RONG, 46)}`, fill: "none", stroke: mau, "stroke-width": 4, "stroke-linecap": "round" }),
        svg("path", { d: vach, stroke: "#7a5a22", "stroke-width": 1.3 }), svg("ellipse", { cx: 52, cy: 56, rx: 30, ry: 29, fill: "#3a1a06", opacity: ".25" }), kim));
      n.tabIndex = 0; n.setAttribute("role", "slider");
      n.setAttribute("aria-label", "Núm màu " + ten.toLowerCase()); n.setAttribute("aria-valuemin", -RONG); n.setAttribute("aria-valuemax", RONG);
      $("num").append(the("div", "", n, ten));
      return { ten: ten.toLowerCase(), lop, kim, n, a };
    });
    let xong = false;
    const ve = () => {
      let tong = 0;
      tt.forEach((o) => {
        const lech = Math.abs(o.a) / RONG; tong += lech;
        o.lop.style.opacity = lech * 0.95;
        o.kim.style.transform = `rotate(${o.a}deg)`; o.n.setAttribute("aria-valuenow", Math.round(o.a));
      });
      const pt = xong ? 100 : Math.min(99, Math.round(100 * (1 - tong / 3)));
      chu.replaceChildren(...(xong ? ["đúng màu rồi ", tim()] : [`vẫn hơi ám ${tt.reduce((a, b) => (Math.abs(b.a) > Math.abs(a.a) ? b : a)).ten}…`]));
      $("khop").textContent = xong ? "Khớp màu 100%, tay nghề xịn quá!" : `Khớp màu ${pt}%`; $("thanhKhop").style.width = pt + "%";
    };
    const kiem = () => {
      if (!xong && tt.every((o) => Math.abs(o.a) < 11)) { xong = true; tt.forEach((o) => { o.a = 0; }); $("num").parentElement.classList.add("dung-mau"); nhanTem("mau"); }
      ve();
    };
    tt.forEach((o) => {
      let cu = null;
      const g = (e) => { const r = o.n.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
      const quay = (d) => { o.a = Math.max(-RONG, Math.min(RONG, o.a + d)); };
      o.n.addEventListener("pointerdown", (e) => { if (!xong) { o.n.setPointerCapture(e.pointerId); cu = g(e); } });
      o.n.addEventListener("pointermove", (e) => { if (cu === null) return; const m = g(e); quay(((m - cu + 540) % 360) - 180); cu = m; ve(); });
      const tha = () => { if (cu === null) return; cu = null; kiem(); };
      o.n.addEventListener("pointerup", tha); o.n.addEventListener("pointercancel", tha);
      o.n.addEventListener("keydown", (e) => {
        const d = { ArrowLeft: -6, ArrowDown: -6, ArrowRight: 6, ArrowUp: 6 }[e.key];
        if (d && !xong) { e.preventDefault(); quay(d); kiem(); }
      });
    });
    ve();
  })();

  /* ---- Trang phục, lời chúc ---- */
  if (C.trangPhuc.length) {
    $("anhMac").append(khung(C.anhChinh, "ảnh"));
    C.trangPhuc.forEach((m) => { const i = the("i"); i.style.setProperty("--m", m.mau); $("mau").append(the("li", "", i, m.ten)); });
  } else $("kTrangPhuc").hidden = true;
  // Sổ lưu bút: các lời chúc trôi lên rồi mờ đi, chạm giữ để dừng, nút bên dưới mở đủ danh sách
  let dsChuc = [...C.loiChuc], chayChuc = null, dungLai = false, thayChuc = true;
  const theChuc = (l) => the("div", "giay-chuc", the("p", "", l.chu), the("p", "tay do", l.ten));
  const veChuc = () => {
    const o = $("loiChuc"), n = $("nutChuc");
    chayChuc = null;
    o.classList.remove("troi"); o.style.height = "";
    n.hidden = !dsChuc.length;
    if (!dsChuc.length) { o.replaceChildren(the("div", "giay-chuc trong", "Lời chúc của bạn bè và người thân sẽ được dán ở đây.")); return; }
    n.textContent = `Xem tất cả · ${dsChuc.length} lời chúc`;
    const khoi = dsChuc.slice(0, 30).map((l) => the("div", "mieng", theChuc(l)));
    o.replaceChildren(...khoi);
    if (it || khoi.length < 3) { o.replaceChildren(...khoi.slice(0, 3)); return; } // một, hai lời chúc thì dán yên, chạy sẽ có lúc trống khung
    o.classList.add("troi");
    let cao = khoi.map((k) => k.offsetHeight);
    const lon = Math.max(...cao), mot = cao.reduce((t, c) => t + c, 0);
    const H = Math.min(420, Math.max(210, mot - lon));
    // Ít lời chúc thì lặp lại cho đủ dài, để khung không có lúc nào trống
    const lan = Math.ceil((H + lon) / mot);
    for (let i = 1; i < lan; i++) dsChuc.slice(0, 30).forEach((l) => { const k = the("div", "mieng", theChuc(l)); k.setAttribute("aria-hidden", "true"); khoi.push(k); o.append(k); });
    cao = Array.from({ length: lan }, () => cao).flat();
    o.style.height = H + "px";
    let y = 0;
    const cho = cao.map((c) => (y += c) - c);
    chayChuc = { khoi, cao, cho, H, L: mot * lan, lon, di: 0 };
    datChuc();
  };
  const datChuc = () => {
    const { khoi, cao, cho, H, L, lon, di } = chayChuc;
    khoi.forEach((k, i) => {
      const y = ((cho[i] - di + lon) % L + L) % L - lon; // từ -lon tới L - lon, ra khỏi mép trên thì vòng xuống dưới
      const mo = Math.max(0, Math.min(1, (H - y) / 80, (y + cao[i]) / 80));
      k.style.transform = `translate3d(0,${y.toFixed(2)}px,0)`;
      k.style.opacity = mo.toFixed(3);
      k.style.visibility = mo ? "" : "hidden";
    });
  };
  let lucChuc = 0;
  const nhipChuc = (t) => {
    const d = Math.min(50, t - lucChuc); lucChuc = t;
    if (chayChuc && !dungLai && thayChuc) { chayChuc.di = (chayChuc.di + d * 0.026) % chayChuc.L; datChuc(); }
    if (thayChuc) requestAnimationFrame(nhipChuc);
  };
  if (!it) {
    requestAnimationFrame(nhipChuc);
    if ("IntersectionObserver" in window) new IntersectionObserver((e) => {
      const truoc = thayChuc; thayChuc = e[e.length - 1].isIntersecting;
      if (thayChuc && !truoc) requestAnimationFrame(nhipChuc);
    }).observe($("loiChuc"));
  }
  const dungChuc = (d) => { dungLai = d; };
  $("loiChuc").addEventListener("pointerdown", () => dungChuc(true));
  ["pointerup", "pointercancel"].forEach((t) => addEventListener(t, () => dungChuc(false)));
  $("loiChuc").addEventListener("mouseenter", () => dungChuc(true));
  $("loiChuc").addEventListener("mouseleave", () => dungChuc(false));
  $("nutChuc").addEventListener("click", () => {
    $("h-dsChuc").textContent = `${dsChuc.length} lời chúc`;
    $("dsChuc").replaceChildren(...dsChuc.map(theChuc)); $("bangChuc").showModal(); $("bangChuc").scrollTop = 0;
  });
  const danChuc = (chu, ten) => { dsChuc = [{ chu, ten }, ...dsChuc.filter((l) => l.chu !== chu || l.ten !== ten)]; veChuc(); };
  veChuc();
  let rongChuc = 0; // chữ xuống dòng khác đi khi đổi bề ngang, hoặc khi thiệp vừa mở, nên phải đo lại
  if ("ResizeObserver" in window) new ResizeObserver((e) => { const r = Math.round(e[0].contentRect.width); if (r && r !== rongChuc) { rongChuc = r; veChuc(); } }).observe($("loiChuc"));
  document.fonts?.ready.then(veChuc);
  // Mở thiệp với ?thu=1 để xem sổ lưu bút chạy bằng lời chúc mẫu, không đụng tới Google Sheet
  const xemThu = new URLSearchParams(location.search).get("thu") === "1";
  if (xemThu) {
    dsChuc = [
      ["Chúc hai em trăm năm hạnh phúc, sớm có tin vui nhé!", "Khách mẫu 1"],
      ["Cưới vui nha hai bạn!", "Khách mẫu 2"],
      ["Từ ngày đi tình nguyện chung tới giờ, cuối cùng cũng được ăn cưới hai đứa. Chúc hai bạn luôn thương nhau, nhường nhau và cùng nhau đi thật nhiều nơi.", "Khách mẫu 3"],
      ["Mừng hạnh phúc hai cháu. Cô chú sẽ có mặt thật sớm!", "Khách mẫu 4"],
      ["Thương hai đứa nhiều lắm.", "Khách mẫu 5"],
      ["Chúc cô dâu chú rể ngày cưới thật vui, nhớ chụp với tụi mình một tấm nha.", "Khách mẫu 6"],
      ["Trăm năm tình viên mãn, bạc đầu nghĩa phu thê.", "Khách mẫu 7"],
      ["Hẹn gặp hai bạn ở tiệc cưới!", "Khách mẫu 8"],
    ].map(([chu, ten]) => ({ chu, ten }));
    veChuc();
  } else if (C.noiNhanXacNhan) fetch(C.noiNhanXacNhan).then((r) => r.json()).then((j) => {
    if (!Array.isArray(j.loiChuc)) return;
    const co = new Set(dsChuc.map((l) => l.ten + "|" + l.chu));
    dsChuc = [...dsChuc, ...j.loiChuc.filter((l) => l.ten && l.chu && !co.has(l.ten + "|" + l.chu))]; veChuc();
  }).catch(() => {}); // không tải được thì vẫn giữ lời nhắn mặc định

  /* ---- Hồi âm ---- */
  const form = $("form"), kq = $("ketQua");
  $("ghiChuXN").append("Bạn hồi âm giúp để chúng mình đón tiếp chu đáo, trước ngày ", hoac(C.hanXacNhan, "hạn hồi âm"));
  if (khach) form.ten.value = khach;
  const tron = (cho2, ten, ds) => ds.forEach((v, i) => {
    const o = the("input"); o.type = "radio"; o.name = ten; o.value = v; o.defaultChecked = !i;
    $(cho2).append(the("label", "", o, the("span", "", String(v))));
  });
  tron("soNguoi", "soNguoi", [1, 2, 3, 4, 5]); tron("treEm", "treEm", [0, 1, 2, 3, 4]);
  const capNhat = () => { // chọn "Mình sẽ đến" thì mở thêm câu hỏi
    const den = form.thamDu.value === "Có";
    $("moRong").classList.toggle("mo", den); $("moRong").inert = !den;
  };
  form.addEventListener("change", capNhat); capNhat();
  const chuaGui = (chu, d) => {
    const nd = `Hồi âm dự cưới ${DOI}\nTên: ${d.ten}\nTham dự: ${d.thamDu}\nKhách của: ${d.khachCua || "không ghi"}\nNgười lớn: ${d.soNguoi}\nTrẻ em: ${d.treEm}\nQuan hệ: ${d.quanHe || "không ghi"}\nCần chuẩn bị: ${d.yeuCau || "không"}\nLời nhắn: ${d.loiNhan || "không có"}`;
    const n = nut("vien", "Chép nội dung", () => chep(nd, n));
    kq.className = "ket-qua"; kq.replaceChildren(the("p", "", chu), n);
    kq.scrollIntoView({ block: "center" });
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = { ten: "", thamDu: "", khachCua: "", soNguoi: "0", treEm: "0", quanHe: "", loiNhan: "", ...Object.fromEntries(new FormData(form)) };
    d.ma = maKhach;
    d.yeuCau = new FormData(form).getAll("yeuCau").join(", ");
    if (d.thamDu === "Không") Object.assign(d, { soNguoi: "0", treEm: "0", quanHe: "", yeuCau: "" });
    if (!C.noiNhanXacNhan) { chuaGui(`Hồi âm chưa được gửi, vì thiệp chưa có nơi nhận. Bạn chép nội dung rồi nhắn cho ${C.chuRe} hoặc ${C.coDau} nhé.`, d); return; }
    const n = form.querySelector("[type=submit]");
    n.disabled = true; n.textContent = "Đang gửi"; $("xacNhan").classList.add("dang-in");
    try {
      const r = await fetch(C.noiNhanXacNhan, { method: "POST", body: new URLSearchParams(d), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error(r.status);
      const j = await r.json(); // Apps Script báo lỗi bằng trang HTML mã 200, nên phải đọc được JSON
      if (j.ok === false) throw new Error("tu choi");
      kq.className = "ket-qua xong"; kq.replaceChildren(the("p", "", `Đã gửi hồi âm. Cảm ơn ${d.ten}!`));
      if (d.thamDu === "Có") {
        const ngay = docNgay(suKien.find((x) => x.cua && x.cua === d.khachCua)?.ngay || C.ngayCuoi); // khách nhà gái thì vé in ngày tiệc nhà gái
        const v = the("div", "", the("p", "nhan tron", "Vé mời"), the("b", "", d.ten), the("p", "", `${THU[ngay.getUTCDay()]}, ${chuNgay(ngay)}`));
        $("veRa").replaceChildren(v); $("veRa").hidden = false; $("nhacVe").textContent = "Vé của bạn đây, hẹn gặp nhé";
        $("xacNhan").scrollIntoView();
        if (!it) v.animate([{ transform: "translateY(-100%)" }, { transform: "none" }], { duration: 1500, delay: 600, fill: "backwards", easing: "cubic-bezier(.25,.1,.3,1)" });
      }
      if (d.loiNhan.trim()) danChuc(d.loiNhan.trim(), d.ten);
      nhanTem("am");
      form.reset(); capNhat();
    } catch { chuaGui("Hồi âm chưa gửi được. Bạn kiểm tra mạng rồi gửi lại, hoặc chép nội dung và nhắn trực tiếp cho chúng mình.", d); }
    finally { n.disabled = false; n.textContent = "Gửi hồi âm"; $("xacNhan").classList.remove("dang-in"); }
  });

  /* ---- Mừng cưới, ảnh bí mật ---- */
  C.mungCuoi.forEach((m) => {
    const t = the("div", "tk", the("h3", "", "Mừng " + m.cua));
    if (m.qr) { const i = the("img"); i.src = m.qr; i.alt = "Mã QR mừng cưới của " + m.cua; t.append(i); } else t.append(hoac("", "ảnh mã QR"));
    t.append(the("p", "", hoac(m.nganHang, "ngân hàng")), the("p", "stk", hoac(m.soTaiKhoan, "số tài khoản")), the("p", "", hoac(m.chuTaiKhoan, "tên chủ tài khoản")));
    if (m.soTaiKhoan) { const n = nut("vien be", "Chép số tài khoản", () => chep(m.soTaiKhoan, n)); t.append(n); }
    $("liXi").append(t);
  });
  if (!C.hienMungCuoi) { $("mungCuoi").hidden = true; $("nutQua").hidden = true; }
  tatCa("[data-mo-qua]", (b) => b.addEventListener("click", () => $("hopQua").showModal()));
  $("nutBiMat").addEventListener("click", () => {
    const p = polaroid(khung(C.anhBiMat, "ảnh bí mật"), the("span", "", "tặng riêng bạn ", tim()));
    $("inMat").querySelector(".khe-mat").replaceChildren(p);
    $("inMat").hidden = false; $("nutBiMat").hidden = true; $("nhacTem").textContent = "Cảm ơn bạn đã chơi hết các trò!";
    cuonToi($("inMat"));
    if (!it) { $("inMat").classList.add("dang-in"); p.animate([{ transform: "translateY(-103%)" }, { transform: "none" }], { duration: 2000, delay: 500, fill: "backwards", easing: "cubic-bezier(.25,.1,.3,1)" }).finished.then(() => $("inMat").classList.remove("dang-in")); }
  });

  /* ---- Hiện dần khi cuộn tới ---- */
  if (!it && "IntersectionObserver" in window) {
    const theo = new IntersectionObserver((ds) => ds.forEach((d) => { if (d.isIntersecting) { d.target.classList.add("toi"); theo.unobserve(d.target); } }), { rootMargin: "0px 0px -8% 0px" });
    tatCa("#noiDung section > *, .tro > *", (e) => { if (e.classList.contains("tro") || e.classList.contains("bui")) return; e.classList.add("hien-dan"); e.style.setProperty("--tre", Math.min(4, [...e.parentElement.children].indexOf(e) - 1) * 80 + "ms"); theo.observe(e); });
  }

  /* ---- Tự chạy ---- */
  let chay = 0;
  const veNutChay = () => {
    $("tuChay").querySelector("path").setAttribute("d", chay ? "M7 5h4v14H7zM14 5h4v14h-4z" : "M8 5l11 7-11 7z");
    $("tuChay").lastChild.textContent = chay ? "Dừng lại" : "Tự chạy";
  };
  veNutChay();
  const dung = () => { if (!chay) return; cancelAnimationFrame(chay); chay = 0; goc.classList.remove("chay"); $("tuChay").classList.add("gon"); veNutChay(); };
  $("tuChay").addEventListener("click", () => {
    if (chay) { dung(); return; }
    goc.classList.add("chay"); $("tuChay").classList.remove("gon");
    let y = scrollY, cu = performance.now();
    const b = (t) => {
      y += Math.min(100, t - cu) * 0.062; cu = t; scrollTo(0, y);
      if (y + innerHeight >= goc.scrollHeight - 1) { dung(); return; }
      chay = requestAnimationFrame(b);
    };
    chay = requestAnimationFrame(b); veNutChay();
  });
  // Đang điền hồi âm thì cất thanh nút đi cho đỡ che
  if ("IntersectionObserver" in window) new IntersectionObserver(([d]) => ["thanh", "nutNhac"].forEach((id) => $(id).classList.toggle("cat", d.isIntersecting)), { rootMargin: "-45% 0px -45% 0px" }).observe($("xacNhan"));
  ["wheel", "touchstart", "keydown"].forEach((s) => addEventListener(s, (e) => { if (!e.target.closest?.("#tuChay")) dung(); }, { passive: true }));

  /* ---- Nhạc: đĩa than ở góc trái (chỉ khi có file) ---- */
  if (C.nhac) {
    const dia = $("nutNhac"), nhac = new Audio(C.nhac);
    let khachTat = false, tamAn = false;
    nhac.loop = true; nhac.volume = 0.6;
    dia.hidden = false;
    dia.querySelector("b").textContent = C.chuRe[0] + C.coDau[0];
    dia.classList.toggle("cao", !!C.hienMungCuoi);
    const ve = () => { dia.setAttribute("aria-pressed", !nhac.paused); if (!nhac.paused) dia.classList.remove("moi"); };
    nhac.addEventListener("play", ve); nhac.addEventListener("pause", ve);
    nhac.addEventListener("error", () => { dia.hidden = true; });
    // Trình duyệt thường chặn nhạc khi khách chưa chạm gì: thử phát ngay, bị chặn thì phát ở lần chạm đầu tiên
    const CHAM = ["pointerup", "click", "keydown"];
    const chamDau = (e) => { if (!e.target.closest?.("#nutNhac")) phat(); };
    const phat = () => nhac.play().then(() => CHAM.forEach((t) => removeEventListener(t, chamDau, true)))
      .catch(() => { if (!khachTat && nhac.paused) dia.classList.add("moi"); });
    CHAM.forEach((t) => addEventListener(t, chamDau, true));
    phat();
    dia.addEventListener("click", () => {
      khachTat = !nhac.paused;
      if (khachTat) nhac.pause(); else phat();
    });
    // Khách khoá máy hoặc sang ứng dụng khác thì dừng, quay lại thì phát tiếp
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { tamAn = !nhac.paused; nhac.pause(); } else if (tamAn && !khachTat) phat();
    });
  }
})();
