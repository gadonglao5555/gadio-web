# Gadio bản web cho iPhone: hướng dẫn đưa lên mạng và cài vào Màn hình chính

Gadio bản web là một **PWA** (Progressive Web App, tức là trang web có thể "ghim" ra Màn hình chính và mở lên giống như một app). Bạn không phải cài gì qua App Store hay Xcode. Trang chạy bên trong khung cách ly (sandbox) của Safari.

Để mở được trên iPhone, các tệp trong thư mục này phải nằm trên một máy chủ **https** (giao thức web có mã hoá). Cách miễn phí và đơn giản nhất là dùng **GitHub Pages** (dịch vụ chứa trang web tĩnh của GitHub).

---

## 1. Đưa lên GitHub Pages (khoảng 10 phút, làm trên máy tính)

1. Đăng nhập github.com rồi tạo một **repository** (kho mã) mới, đặt tên chẳng hạn `gadio`.
   - Nếu dùng tài khoản GitHub miễn phí thì repository **phải để Public** (công khai) mới bật được Pages. Nghĩa là ai có đường link cũng xem được mã nguồn, kể cả Lá thư và các câu Ánh sáng. Nếu không muốn công khai, bạn cần gói trả phí (GitHub Pro), nhưng ngay cả khi đó trang web vẫn mở công khai. Nguồn: [GitHub Docs – Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
2. Trong repository, bấm **Add file → Upload files**, rồi kéo **toàn bộ nội dung** của thư mục `gadio-pwa` vào (gồm `index.html`, `app.js`, các thư mục `am`, `du`, `fonts`, `icons` và tệp `.nojekyll`). File `index.html` phải nằm ngay ở cấp ngoài cùng. Nếu trang tải lên không nhận cả thư mục, hãy kéo từng thư mục một.
3. Bấm **Commit changes** (lưu thay đổi).
4. Vào **Settings → Pages**. Ở mục *Build and deployment*, chọn **Deploy from a branch**, branch là `main`, thư mục là `/ (root)`, rồi bấm **Save**.
5. Chờ vài phút (GitHub nói có thể mất tới 10 phút). Địa chỉ trang sẽ có dạng `https://<tên-github-của-bạn>.github.io/gadio/`.

> Tệp `.nojekyll` báo GitHub đừng chạy Jekyll (bộ dựng web mặc định của GitHub Pages) và giao nguyên các tệp như bạn tải lên.

## 2. Thêm vào Màn hình chính trên iPhone 16 Pro Max

1. Mở **Safari** (nên dùng Safari, không dùng trình duyệt khác) và vào địa chỉ ở bước 1.5.
2. Bấm nút **Chia sẻ** (trên iOS 26: bấm dấu ba chấm cạnh thanh địa chỉ rồi chọn **Chia sẻ**).
3. Kéo xuống, chọn **Thêm vào Màn hình chính** (Add to Home Screen).
4. Nếu có công tắc **Mở dưới dạng ứng dụng web** (Open as Web App) thì để **bật**, sau đó bấm **Thêm**.
   Nguồn: [MacRumors – iOS 26 web app](https://www.macrumors.com/how-to/save-safari-bookmark-web-app-iphone-home-screen/).
5. Mở Gadio từ biểu tượng trên Màn hình chính. Giao diện sẽ chiếm toàn màn hình, tự chừa chỗ cho Dynamic Island (vùng "đảo" đen trên đỉnh màn hình) và thanh vuốt ở đáy.

Khi đang phát, tên đài sẽ hiện trên màn hình khoá, trong Trung tâm điều khiển và trên Dynamic Island. Phần này dùng **Media Session API** (giao diện lập trình để trang web báo cho hệ điều hành biết mình đang phát gì).

## 3. Có gì trong bản web

| Phần | Có | Ghi chú |
|---|---|---|
| 8 đài: VOH, VOV, Classic FM, France Musique, WQXR, Swiss Classic, Capital, Heart | ✓ | 37 kênh trực tiếp, lấy nguyên từ `Kenh.java` |
| Nghe lại show VOH, VOV, VOV+ và podcast | ✓* | *cần máy chủ của đài cho phép đọc (CORS, xem mục 4) |
| Tìm đài thế giới (radio-browser.info) và thêm vào màn đầu | ✓ | chỉ giữ đài có luồng https |
| 4 đài chọn sẵn (Top Hits, Absolut Relax, Classic Vinyl HD, 1.FM Baroque) | ✓ | 1.FM chỉ có http nên bản web không mở được |
| Ánh sáng: chuông và 46 câu xen giữa lúc nghe, 18 tiếng chuông, chọn số phút | ✓ | tạm dừng radio trong lúc đọc câu (xem mục 4) |
| Tiếng ồn song song: trắng, hồng, nâu, xanh, tím, sóng biển, mưa, binaural, isochronic | ✓ | tự sinh bằng Web Audio; chưa có 15 tiếng thiên nhiên sinh thêm của bản Android |
| Hẹn giờ tắt (15 phút đến 2 giờ, hoặc hết tập) | ✓ | |
| Màn chào với 3.005 câu, Một Lá Thư có chữ chạy theo giọng đọc | ✓ | |
| Yêu thích, sắp xếp đài, ghi chú khi nghe, thống kê nghe, nhớ chỗ nghe dở | ✓ | chỉ lưu trên iPhone này (localStorage, tức bộ nhớ riêng của trang trong Safari) |
| YouTube, giọng đọc VieNeu, ghi âm, ghi radio, tải về nghe offline, sao lưu/đồng bộ, Note thần kỳ, Cạn ráo, video | ✗ | cần quyền sâu của hệ điều hành hoặc mô hình AI chạy trên máy |

## 4. Giới hạn cần biết

- **Chỉ mở được luồng https.** Trang chạy trên https nên Safari chặn luồng http (lỗi *mixed content*, tức trộn nội dung http vào trang https). Hầu hết các kênh đều có sẵn đường https.
- **CORS** (Cross-Origin Resource Sharing, cơ chế để máy chủ cho phép trang web ở tên miền khác đọc dữ liệu của mình). Danh sách tập của VOH, VOV và podcast được đọc thẳng từ máy chủ của đài. Nếu máy chủ không cho phép, app sẽ báo lỗi ngay trong màn show, nhưng nghe trực tiếp vẫn bình thường. Lúc làm bản này, môi trường của mình bị chặn mạng tới các máy chủ đó nên **chưa kiểm tra được trên mạng thật**.
- **Không đổi được âm lượng radio.** Safari trên iOS không cho trang web đổi âm lượng của audio, nên Ánh sáng sẽ *tạm dừng* radio trong lúc đọc câu thay vì hạ nhỏ như bản Android. Âm lượng tiếng ồn thì vẫn chỉnh được.
- **Phát khi khoá màn hình.** Radio thường vẫn phát tiếp khi khoá màn hình. Nhưng nếu đã *tạm dừng* lâu (khoảng 30 giây trở lên), nút Phát trên màn hình khoá có thể không còn tác dụng. Khi đó mở lại Gadio rồi bấm phát ([Apple Developer Forums](https://developer.apple.com/forums/thread/762582)). Tiếng ồn (Web Audio) có thể bị iOS dừng sớm hơn radio.
- **Nút gạt im lặng.** Trang có xin iOS phát theo kiểu "playback" (Audio Session API) để nút gạt im lặng không làm tắt tiếng. Bản iOS cũ hơn có thể chưa hỗ trợ việc này.

## 5. Bảo mật

- Không có tài khoản, quảng cáo hay mã theo dõi nào, và không dùng thư viện bên ngoài. Toàn bộ mã nằm trong `app.js`, `on.js` và `kenh.js`, bạn có thể tự đọc.
- `index.html` khai báo **Content Security Policy** (chính sách bảo mật nội dung): chỉ chạy mã của chính trang này, chỉ nạp âm thanh qua https, không cho nhúng plugin. Nhờ vậy dù một máy chủ đài trả về dữ liệu lạ, trang cũng không chạy mã đó.
- Mọi chữ lấy từ mạng (tên đài, tên tập) đều được "thoát ký tự" (escape) trước khi hiển thị, để không bị chèn mã.
- Trang không xin quyền micro, vị trí hay danh bạ.
- Muốn xoá sạch dữ liệu: bấm biểu tượng khiên ở góc trên màn đầu, chọn **Xoá toàn bộ dữ liệu Gadio trên máy**. Hoặc đơn giản là xoá biểu tượng Gadio khỏi Màn hình chính.

## 6. Thử trên máy tính trước (không bắt buộc)

Trong thư mục này chạy `npx http-server -p 8080` (máy chủ web tạm, cần Node.js), rồi mở `http://localhost:8080`. Nên dùng máy chủ hỗ trợ *Range* (đọc từng đoạn tệp), vì nếu không thì Lá thư không tua được. `python3 -m http.server` không hỗ trợ Range.

## Cấu trúc thư mục

```
index.html            khung trang + chính sách bảo mật
app.css / app.js      giao diện và toàn bộ logic
kenh.js               37 kênh trực tiếp (sinh từ Kenh.java)
on.js                 bộ sinh tiếng ồn
sw.js                 service worker: giữ khung app để mở nhanh khi mạng yếu
manifest.webmanifest  tên, biểu tượng, màu khi ghim ra Màn hình chính
am/                   âm thanh: 46 câu Ánh sáng, 18 tiếng chuông, Lá thư
du/                   dữ liệu: câu, màn chào, danh sách show
fonts/ icons/         phông Lora (giấy phép OFL) và biểu tượng
```
