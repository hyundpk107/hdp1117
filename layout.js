/* layout.js – chèn header/footer vào mọi trang + tương tác UI cơ bản (tab, chip, modal, menu mobile) */
(function () {
    const links = [
        ["index.html", "Trang chủ"],
        ["movies.html", "Phim"],
        ["showtimes.html", "Lịch chiếu"],
        ["cinemas.html", "Rạp"],
        ["promotions.html", "Khuyến mãi"],
        ["membership.html", "Thành viên"],
        ["my-tickets.html", "Vé của tôi"],
        ["festival.html", "Liên hoan phim"],
        ["feedback.html", "Hỏi đáp"]
    ];

    const here = (location.pathname.split("/").pop() || "index.html");
    const on = h => h === here || (here === "movie-detail.html" && h === "movies.html") || ((here === "seats.html" || here === "checkout.html") && h === "showtimes.html");

    const hdr = document.getElementById("site-header");
    const ftr = document.getElementById("site-footer");

    if (hdr) {
        hdr.outerHTML = `<header class="hdr"><div class="wrap"><a class="logo" href="index.html">CINE<b>MAX</b></a>
    <nav class="nav" id="nav" aria-label="Menu chính">${links.map(([h, t]) => `<a href="${h}" class="${on(h) ? "on" : ""}">${t}</a>`).join("")}</nav>
    <div class="hdr-r"><a class="avatar" href="membership.html" aria-label="Tài khoản">K</a><button class="burger" id="burger" aria-label="Mở menu">☰</button></div></div></header>`;
    }

    if (ftr) {
        ftr.outerHTML = `<footer class="ftr"><div class="wrap"><div class="cols">
    <div><a class="logo" href="index.html">CINE<b>MAX</b></a><p class="mute" style="margin-top:10px">Đặt vé nhanh, chọn ghế yêu thích, không cần xếp hàng.</p></div>
    <div><h3>Khám phá</h3><ul><li>Phim đang chiếu</li><li>Phim sắp chiếu</li><li>Hệ thống rạp</li></ul></div>
    <div><h3>Hỗ trợ</h3><ul><li>Câu hỏi thường gặp</li><li>Liên hệ</li><li>Điều khoản</li></ul></div>
    <div><h3>Nhận tin mới</h3><div class="news" style="justify-content:start"><input placeholder="Email của bạn" aria-label="Email"><button class="btn sm">Đăng ký</button></div></div>
    </div><p class="copy">© 2026 Cinemax. Bản giao diện rỗng – chưa có dữ liệu và luồng đặt vé.</p></div></footer>`;
    }

    document.addEventListener("click", e => {
        const t = e.target;

        if (t.id === "burger") {
            document.getElementById("nav").classList.toggle("open");
        }

        const tab = t.closest(".tabs button,.chips button,.dates button");
        if (tab) {
            tab.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("on"));
            tab.classList.add("on");
        }

        const op = t.closest("[data-open]");
        if (op) {
            const m = document.getElementById(op.dataset.open);
            if (m) m.hidden = false;
        }

        if (t.closest("[data-close]") || t.classList.contains("modal")) {
            t.closest(".modal").hidden = true;
        }

        const st = t.closest(".stars span");
        if (st) {
            const a = [...st.parentElement.children];
            a.forEach((s, i) => s.classList.toggle("on", i <= a.indexOf(st)));
        }
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            document.querySelectorAll(".modal:not([hidden])").forEach(m => m.hidden = true);
        }
    });
})();