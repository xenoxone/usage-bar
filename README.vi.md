# usage-bar

[English](README.md) · **Tiếng Việt**

Một dải động phía trên khung chat Claude Code, cho biết context và hạn mức còn lại, kèm mascot thuộc một trong tám chủ đề, biết biểu cảm theo việc đang diễn ra.

![usage-bar](docs/hero.svg)

*Hình trong trang này do chính mã của mod vẽ, số liệu là số mẫu.*

## Cài đặt

Trong Claude Code (từ bản 2.1.275):

```
/plugin install usage-bar --marketplace xenoxone/usage-bar
```

Dải được vẽ trong app Claude desktop. Ở terminal chỉ hiện một dòng chữ. Số liệu 5 giờ và tuần cần tài khoản gói thuê bao. Chữ trên dải bằng tiếng Anh.

## Thông tin hiển thị

| Ô | Nội dung |
| --- | --- |
| **Context** | % đã dùng, số token đã dùng trên tổng |
| **5-hour limit** | % đã dùng, giờ reset và thời gian còn lại |
| **Weekly limit** | % đã dùng, lần reset tuần tiếp theo và thời gian còn lại |
| **Nút Compact** | hiện trong ô Context khi context từ 70%, bấm để thu gọn hội thoại |

Màu thanh đổi theo mức dùng: xanh dưới 50%, vàng từ 50%, cam từ 75%, đỏ từ 90%. Hai hạn mức chỉ có phần trăm, Claude Code không cung cấp số token. Số liệu cập nhật sau mỗi lượt và khi hạn mức thay đổi.

Hàng nhỏ dưới ba ô cho biết model, bộ nhớ đệm prompt còn nóng hay không (ngọn lửa kèm thời gian còn lại, hoặc băng khi đã nguội), chi phí ước tính của phiên, thời gian phiên chạy và số lượt. `/usage-bar info off` để ẩn cả hàng, `/usage-bar info <mục>` để bật tắt từng mục.

## Biểu cảm

![biểu cảm](docs/moods.svg)

| Khi nào | Mascot |
| --- | --- |
| đang rảnh | chớp mắt, đung đưa |
| bạn đang gõ | liếc mắt chờ đợi (tùy app có báo phím gõ hay không) |
| Claude đang xử lý | rung, mắt chớp, bánh răng quay |
| trả lời xong | cười và nhún |
| Claude hỏi lại bạn | nghiêng đầu, dấu hỏi |
| lượt bị lỗi | mắt chữ X, cảnh báo |
| bạn khen | mắt trái tim |
| bạn chê | buồn, rơi nước mắt |
| để chờ 45 giây | ngáp, gật gù |

Khen và chê được nhận ra từ một danh sách từ tiếng Việt (có dấu) và tiếng Anh, nên có thể bỏ sót hoặc hiểu nhầm.

## Chủ đề

![themes](docs/themes.svg)

`/usage-bar theme <name>` đổi chủ đề, còn `/usage-bar <tên nhân vật>` chọn thẳng một nhân vật.

| Chủ đề | Nhân vật | Giới tính | Tuổi |
| --- | --- | --- | --- |
| `mecha` (mặc định) | robot, thú cưng và 12 con giáp | có | |
| `anime` | `student`, `maid`, `samurai`, `shiro`, `kaze`, `rin` | có | có |
| `donghua` | `immortal`, `wuxia`, `sovereign` | có | có |
| `chibi` | `bunny`, `panda`, `chef` | có | có |
| `superhero` | `comet`, `volt`, `shade` | có | có |
| `retrogame` | `knight`, `wizard`, `rogue` | có | có |
| `alien` | `grey`, `octo`, `blob`, `crystal` | | |
| `moba` | `duelist`, `rime`, `falconer`, `sage`, `golem`, `voltling` | | |

- **Tuổi:** `/usage-bar age tre|teen|truongthanh|trungnien|laonien`
- **Đen trắng** (anime và donghua): `/usage-bar art dentrang`, quay lại bằng `art mau`

![anime and donghua in color and ink](docs/ink.svg)

## Mascot

![mascot](docs/mascots.svg)

- **Mecha:** `scout`, `titan`, `sentinel`, `mecha-girl`, `mecha-boy`, `mochi`
- **Thú cưng:** `dog`, `cat`, `hamster`, `rabbit`, `bear`, `wolf`, `fox`
- **12 con giáp:** `ty`, `suu`, `dan`, `mao`, `thin`, `ti`, `ngo`, `mui`, `than`, `dau`, `tuat`, `hoi` (hoặc tên tiếng Anh: `rat`, `buffalo`, `tiger`, `cat`, `dragon`, `snake`, `horse`, `goat`, `monkey`, `rooster`, `dog`, `pig`)

Mặc định (`auto`) mascot là con giáp của năm âm lịch hiện tại, tự đổi vào mùng 1 Tết.

## Hiệu ứng nền và thời tiết

![hiệu ứng](docs/effects.svg)

`/usage-bar fx <tên>`: `auto`, `stars` (sao bay), `snow` (tuyết), `rain` (mưa), `bubbles` (bong bóng), `petals` (cánh hoa), `fireflies` (đom đóm), `matrix`, `aurora` (cực quang), `storm` (bão), `lightning` (sét), `sunny` (trời nắng), `tet`, `noel`, `newyear`, `none` (nền tĩnh)

Hiệu ứng thời tiết (trừ tuyết) và lễ hội có màu trời riêng.

## Ngày lễ

![ngày lễ](docs/holidays.svg)

Ở chế độ `fx auto` (mặc định), dải và mascot tự thay đổi theo ngày:

| Dịp | Thời gian | Trang phục (nam / nữ) |
| --- | --- | --- |
| Tết Nguyên đán | 7 ngày trước đến 5 ngày sau | áo dài, khăn đóng / áo dài, mấn |
| Năm mới | 30/12 đến 3/1 | vest, nón tiệc / đầm, vương miện |
| Noel | 15/12 đến 29/12 | đồ ông già Noel / đầm Noel |

Ngày Tết được ghi sẵn đến năm 2035.

## Góc nhìn

![góc nhìn](docs/views.svg)

## Màu và font chữ

![màu và font](docs/looks.svg)

- **Màu:** `midnight`, `ocean`, `sakura`, `forest`, `sunset`, `purple`, `graphite`
- **Font:** `default`, `segoe`, `tech`, `arial`, `verdana`, `tahoma`, `trebuchet`, `century`, `mono`, `cascadia`, `courier`, `round`, `hand`, `serif` (dùng font có sẵn trên máy, thiếu thì tự thay)

## Lệnh

| Lệnh | Tác dụng |
| --- | --- |
| `/usage-bar` | ẩn hoặc hiện dải |
| `/usage-bar list` | xem mọi lựa chọn |
| `/usage-bar info [on\|off\|all]` | hiện/ẩn hàng thông tin phụ (hoặc `thongtin`) |
| `/usage-bar info <mục>` | bật tắt `model`, `cache`, `cost`, `time`, `turns` |
| `/usage-bar auto` | mascot theo con giáp của năm (mặc định) |
| `/usage-bar <mascot>` | chọn mascot hoặc nhân vật |
| `/usage-bar theme <tên>` | mecha, anime, donghua, chibi, superhero, retrogame, alien, moba |
| `/usage-bar age <tên>` | tre, teen, truongthanh, trungnien, laonien |
| `/usage-bar art mau\|dentrang` | màu hoặc đen trắng (anime, donghua) |
| `/usage-bar view gan\|vai\|nua` | cận mặt, đầu và vai, gần nửa thân (hoặc `close`, `bust`, `half`) |
| `/usage-bar gender nam\|nu\|neutral` | dáng và trang phục (hoặc `male`, `female`) |
| `/usage-bar font <tên>` | đổi font |
| `/usage-bar color <tên>` | đổi màu |
| `/usage-bar fx <tên>` | đổi hiệu ứng nền |
| `/usage-bar reset` | về mặc định |

Lựa chọn được nhớ cho các phiên sau.

## Giấy phép

[MIT](LICENSE)
