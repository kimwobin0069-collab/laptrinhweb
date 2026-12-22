import { Lesson } from '../types/lesson';

export const cssLessons: Lesson[] = [
  {
    id: 'css-1',
    track: 'css',
    order: 1,
    title: 'Khái quát về CSS',
    slug: 'khai-quat-ve-css',
    description: 'Khám phá thế giới CSS (Cascading Style Sheets), tìm hiểu cú pháp cơ bản gồm bộ chọn, thuộc tính, giá trị và cách CSS biến đổi giao diện web.',
    estimatedMinutes: 15,
    objectives: [
      'Hiểu rõ CSS là gì và tại sao web hiện đại bắt buộc phải có CSS.',
      'Nắm vững cú pháp cơ bản của một quy tắc CSS: Bộ chọn (Selector), Thuộc tính (Property) và Giá trị (Value).',
      'Phân biệt rõ ràng vai trò của HTML (nội dung) và CSS (hình thức trình bày).'
    ],
    sections: [
      {
        id: 'css-la-gi',
        title: '1. CSS là gì và tại sao cần có CSS?',
        paragraphs: [
          'CSS viết tắt của Cascading Style Sheets (Bảng định kiểu xếp tầng). Nếu như HTML đóng vai trò dựng khung xương (tiêu đề, đoạn văn, bảng biểu, ảnh), thì CSS chính là lớp da thịt, trang phục, màu sắc và phong cách làm cho trang web trở nên đẹp mắt, cuốn hút và chuyên nghiệp.',
          'Nếu không có CSS, mọi trang web trên thế giới đều sẽ trông như một tài liệu Word thô sơ với nền trắng, chữ đen nhàm chán và các hình ảnh nằm xếp dọc lộn xộn.'
        ]
      },
      {
        id: 'cu-phap-css',
        title: '2. Cấu trúc ngữ pháp cơ bản của một quy tắc CSS',
        paragraphs: [
          'Một quy tắc CSS (CSS Rule) bao gồm 2 phần cốt lõi: Bộ chọn (Selector) và Khối khai báo (Declaration Block):',
          'Cú pháp mẫu:',
          'bo_chon { thuoc_tinh: gia_tri; }'
        ],
        bulletPoints: [
          'Bộ chọn (Selector): Chỉ định phần tử HTML nào sẽ được áp dụng kiểu dáng (ví dụ: h1, p, a).',
          'Thuộc tính (Property): Đặc điểm thẩm mỹ bạn muốn thay đổi (ví dụ: color, font-size, background-color).',
          'Giá trị (Value): Thiết lập cụ thể cho thuộc tính đó (ví dụ: blue, 24px, #ffffff).',
          'Dấu hai chấm (:): Ngăn cách giữa thuộc tính và giá trị.',
          'Dấu chấm phẩy (;): BẮT BUỘC đặt ở cuối mỗi khai báo để ngăn cách các thuộc tính với nhau.',
          'Cặp ngoặc nhọn { ... }: Bao bọc toàn bộ các khai báo dành cho bộ chọn đó.'
        ],
        callout: {
          type: 'warning',
          title: 'Lỗi cú pháp phổ biến nhất',
          content: 'Quên dấu chấm phẩy (;) ở cuối dòng là lỗi kinh điển nhất của học sinh khi mới học CSS, khiến trình duyệt bỏ qua toàn bộ các thuộc tính viết ngay sau đó.'
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-css-co-ban',
        title: 'Ví dụ: Quy tắc CSS đầu tiên',
        description: 'Định dạng màu chữ xanh dương và cỡ chữ lớn cho tiêu đề h1.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Ví dụ CSS cơ bản</title>
  <style>
    /* Đây là chú thích trong CSS */
    h1 {
      color: #1d4ed8;            /* Màu chữ xanh dương đậm */
      font-family: sans-serif;   /* Phông chữ không chân hiện đại */
      text-align: center;        /* Căn lề giữa trang */
    }
    p {
      color: #475569;            /* Màu xám thanh lịch */
      font-size: 18px;           /* Cỡ chữ 18 pixel */
      line-height: 1.6;          /* Giãn dòng dễ đọc */
    }
  </style>
</head>
<body>
  <h1>Chào mừng bạn đến với thế giới CSS!</h1>
  <p>Nhờ có CSS, trang web không còn là những dòng chữ đen trắng buồn tẻ mà đã khoác lên mình màu sắc và bố cục hài hòa.</p>
</body>
</html>`,
        explanation: 'Nhìn vào khối <style>: Ta đã chọn phần tử <h1> để tô màu xanh (#1d4ed8) và căn giữa; chọn <p> để đổi màu chữ xám và giãn dòng.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Quên dấu chấm phẩy (;) ở cuối câu lệnh CSS.',
        cause: 'Viết color: red font-size: 16px; (thiếu dấu ; sau red).',
        solution: 'Luôn kết thúc mỗi thuộc tính bằng dấu chấm phẩy (;).'
      },
      {
        mistake: 'Dùng dấu hai chấm (:) thay vì dấu chấm phẩy ở cuối dòng.',
        cause: 'Nhầm lẫn giữa dấu ngăn cách tên thuộc tính và dấu kết thúc dòng.',
        solution: 'Quy tắc: Tên_thuộc_tính : Giá_trị ;'
      }
    ],
    keyTakeaways: [
      'CSS chịu trách nhiệm toàn bộ về mặt thẩm mỹ, màu sắc và bố cục của trang web.',
      'Cú pháp CSS: Selector { Property: Value; }.',
      'Mỗi khai báo CSS phải kết thúc bằng dấu chấm phẩy (;).'
    ]
  },
  {
    id: 'css-2',
    track: 'css',
    order: 2,
    title: 'Cách tổ chức mã lệnh CSS',
    slug: 'cach-to-chuc-ma-lenh-css',
    description: 'So sánh 3 phương pháp chèn CSS vào trang web: Inline CSS, Internal CSS và External CSS. Hiểu rõ khi nào nên dùng và thứ tự ưu tiên áp dụng.',
    estimatedMinutes: 20,
    objectives: [
      'Nắm vững 3 phương pháp đưa mã CSS vào tài liệu HTML: Inline, Internal và External.',
      'So sánh ưu và nhược điểm của từng phương pháp trong các tình huống thực tế.',
      'Hiểu lý do vì sao External CSS là tiêu chuẩn tối ưu trong phát triển web chuyên nghiệp.'
    ],
    sections: [
      {
        id: 'ba-phuong-phap-css',
        title: '1. Ba cách tổ chức mã lệnh CSS',
        paragraphs: [
          'Bạn có thể đưa các quy tắc CSS vào tài liệu web theo một trong 3 cách sau:'
        ],
        bulletPoints: [
          '1. Inline CSS (Nội dòng): Viết trực tiếp mã CSS vào thuộc tính style của từng thẻ HTML cụ thể. Ví dụ: <h1 style="color: blue;">Xin chào</h1>.',
          '2. Internal CSS (Nội bộ): Viết toàn bộ quy tắc CSS vào bên trong cặp thẻ <style> đặt trong phần <head> của file HTML.',
          '3. External CSS (Rời bên ngoài): Viết mã CSS vào một tệp tin độc lập có phần mở rộng .css (ví dụ: style.css), sau đó liên kết vào trang HTML bằng thẻ <link rel="stylesheet" href="style.css"> đặt trong <head>.'
        ]
      },
      {
        id: 'so-sanh-va-khi-nao-dung',
        title: '2. So sánh và thời điểm sử dụng từng phương pháp',
        paragraphs: [
          'Dưới đây là bảng phân tích chi tiết giúp học sinh lựa chọn đúng phương pháp:'
        ],
        table: {
          caption: 'So sánh 3 cách tổ chức mã CSS',
          headers: ['Phương pháp', 'Ưu điểm', 'Nhược điểm', 'Khi nào nên dùng?'],
          rows: [
            ['Inline CSS', 'Nhanh, chỉ áp dụng cho riêng 1 phần tử', 'Khó quản lý, trùng lặp mã, làm bẩn mã HTML', 'Thử nghiệm nhanh 1 kiểu dáng hoặc dùng trong email HTML'],
            ['Internal CSS', 'Áp dụng cho toàn bộ trang hiện tại, không cần tạo thêm file ngoài', 'Không tái sử dụng được cho các trang khác trong cùng website', 'Website chỉ có đúng 1 trang đơn lẻ hoặc bài kiểm tra nhỏ'],
            ['External CSS', 'Tái sử dụng cho hàng trăm trang, tải trang nhanh hơn nhờ bộ nhớ đệm (Cache)', 'Cần quản lý thêm tệp tin .css rời', 'Tiêu chuẩn BẮT BUỘC cho mọi dự án website thực tế']
          ]
        },
        callout: {
          type: 'note',
          title: 'Lời khuyên cho học sinh',
          content: 'Trong các dự án thực tế, bạn hãy luôn tách riêng file HTML (chứa cấu trúc) và file style.css (chứa kiểu dáng). Việc này giúp mã nguồn sạch sẽ, dễ chấm điểm và dễ dàng bảo trì.'
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-external-internal-css',
        title: 'Ví dụ minh họa Internal CSS và liên kết External CSS',
        description: 'Cấu trúc đặt thẻ <link> và thẻ <style> trong phần <head>.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Ví dụ tổ chức mã CSS</title>
  
  <!-- Cách 1: Liên kết file CSS bên ngoài (External CSS) -->
  <!-- <link rel="stylesheet" href="css/style.css"> -->

  <!-- Cách 2: Viết CSS nội bộ (Internal CSS) -->
  <style>
    body {
      background-color: #f8fafc;
      font-family: Arial, sans-serif;
      padding: 20px;
    }
    .hop-thong-bao {
      background: white;
      border-left: 4px solid #3b82f6;
      padding: 15px;
      border-radius: 6px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
  </style>
</head>
<body>
  <div class="hop-thong-bao">
    <!-- Cách 3: Inline CSS trực tiếp trên thẻ -->
    <h3 style="color: #1e40af; margin-top: 0;">Thông báo từ CLB Tin học</h3>
    <p>Nội dung này được định dạng kết hợp giữa Internal CSS và Inline CSS.</p>
  </div>
</body>
</html>`,
        explanation: 'Khối thông báo được vẽ viền xanh và bóng mờ nhờ Internal CSS, còn tiêu đề h3 được chỉnh màu trực tiếp bằng thuộc tính style inline.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Quên thuộc tính rel="stylesheet" khi dùng thẻ <link> để chèn file CSS.',
        cause: 'Chỉ viết <link href="style.css"> mà thiếu rel="stylesheet".',
        solution: 'Nếu thiếu rel="stylesheet", trình duyệt sẽ không biết đây là tệp bảng kiểu CSS và sẽ không áp dụng giao diện.'
      },
      {
        mistake: 'Lạm dụng Inline CSS cho mọi thẻ HTML trong bài làm.',
        cause: 'Tiện tay viết luôn style="" vào từng thẻ.',
        solution: 'Khi muốn đổi màu trang web từ xanh sang đỏ, bạn sẽ phải vào sửa hàng trăm thẻ. Hãy gom vào file style.css.'
      }
    ],
    keyTakeaways: [
      'Có 3 cách chèn CSS: Inline (thuộc tính style), Internal (thẻ <style>), External (file .css rời liên kết qua thẻ <link>).',
      'External CSS là cách làm chuẩn mực và chuyên nghiệp nhất trong thực tế.',
      'Thẻ <link rel="stylesheet" href="..."> luôn được đặt bên trong phần <head>.'
    ]
  },
  {
    id: 'css-3',
    track: 'css',
    order: 3,
    title: 'Định kiểu font chữ, văn bản và đơn vị đo',
    slug: 'dinh-kieu-font-chu-va-van-ban',
    description: 'Làm chủ các thuộc tính typography (font-family, font-size, font-weight, color, text-align, line-height, text-decoration) cùng hệ thống đơn vị đo tuyệt đối (px, pt, cm, mm, in) và đơn vị đo tương đối (%, em, rem, vw, vh).',
    estimatedMinutes: 30,
    objectives: [
      'Sử dụng chính xác các thuộc tính định kiểu chữ: font-family, font-size, font-weight, font-style.',
      'Làm chủ các thuộc tính căn chỉnh văn bản: color, text-align, line-height, text-decoration.',
      'Phân biệt và vận dụng đúng đơn vị đo tuyệt đối (px, pt, cm, mm, in) và đơn vị đo tương đối (%, em, rem, vw, vh).',
      'Thiết lập danh sách phông chữ dự phòng (Fallback Fonts) hỗ trợ tiếng Việt mượt mà.'
    ],
    sections: [
      {
        id: 'nhom-thuoc-tinh-font',
        title: '1. Nhóm thuộc tính về phông chữ (Font Properties)',
        paragraphs: [
          'Chữ viết là nội dung quan trọng nhất trên mọi trang web giáo dục. CSS cung cấp bộ công cụ mạnh mẽ để tùy biến chữ:'
        ],
        bulletPoints: [
          'font-family: Tên phông chữ (ví dụ: Arial, "Times New Roman", sans-serif). Luôn đặt các phông dự phòng phía sau cách nhau bằng dấu phẩy.',
          'font-size: Kích thước chữ (đơn vị thông dụng: px, rem, em). Cỡ chữ chuẩn cho nội dung bài đọc thường từ 16px đến 18px.',
          'font-weight: Độ đậm của chữ (normal - bình thường 400, bold - in đậm 700).',
          'font-style: Kiểu chữ (normal - thẳng đứng, italic - in nghiêng).'
        ],
        example: {
          id: 'mini-css-font',
          title: 'Ví dụ: Thử nghiệm các thuộc tính phông chữ',
          caption: 'So sánh phông chữ có chân (serif), không chân (sans-serif), độ đậm và kiểu nghiêng:',
          code: `<style>
  .chu-khong-chan { font-family: 'Segoe UI', Arial, sans-serif; font-size: 18px; font-weight: 700; }
  .chu-co-chan { font-family: 'Times New Roman', Georgia, serif; font-size: 18px; font-style: italic; }
  .chu-ma-lenh { font-family: 'Courier New', monospace; font-size: 15px; background: #f1f5f9; padding: 4px 8px; }
</style>

<p class="chu-khong-chan">Tiêu đề hiện đại dùng phông sans-serif in đậm (700).</p>
<p class="chu-co-chan">Trích dẫn văn học dùng phông serif in nghiêng (italic).</p>
<p class="chu-ma-lenh">console.log("Đoạn mã dùng phông monospace đều nét");</p>`,
          explanation: 'Mỗi họ phông chữ tạo sắc thái khác nhau: sans-serif gọn gàng cho giao diện web, serif cổ điển như sách báo, còn monospace có độ rộng ký tự bằng nhau phù hợp cho mã nguồn.'
        }
      },
      {
        id: 'nhom-thuoc-tinh-text',
        title: '2. Nhóm thuộc tính về văn bản (Text Properties)',
        paragraphs: [
          'Định dạng khối văn bản giúp bài viết thoáng đãng và dễ tiếp thu hơn rất nhiều:'
        ],
        table: {
          caption: 'Các thuộc tính căn chỉnh văn bản cốt lõi',
          headers: ['Thuộc tính', 'Giá trị mẫu', 'Mô tả tác dụng'],
          rows: [
            ['color', '#1e293b, rgb(30, 41, 59), blue', 'Màu sắc của chữ'],
            ['text-align', 'left, center, right, justify', 'Căn lề chữ (trái, giữa, phải, căn đều hai bên)'],
            ['line-height', '1.5, 1.6, 24px', 'Khoảng cách giữa các dòng chữ (rất quan trọng để tránh dính chữ)'],
            ['text-decoration', 'none, underline, line-through', 'Gạch chân hoặc xóa gạch chân mặc định của liên kết'],
            ['letter-spacing', '0.5px, 1px', 'Khoảng cách giãn giữa các ký tự chữ']
          ]
        },
        example: {
          id: 'mini-css-text',
          title: 'Ví dụ: Căn lề, giãn dòng và trang trí văn bản',
          caption: 'Quan sát tác dụng của text-align, line-height, text-decoration và letter-spacing:',
          code: `<style>
  .tieu-de-mau { text-align: center; color: #1d4ed8; letter-spacing: 1px; text-transform: uppercase; }
  .doan-doc { line-height: 1.7; text-align: justify; color: #334155; }
  .gia-cu { text-decoration: line-through; color: #94a3b8; }
  .khong-gach { text-decoration: none; color: #0284c7; font-weight: bold; }
</style>

<h3 class="tieu-de-mau">Thông báo học tập</h3>
<p class="doan-doc">
  Nhờ có thuộc tính <strong>line-height: 1.7</strong> và <strong>text-align: justify</strong>, đoạn văn bản dài được giãn dòng thoáng mắt và căn thẳng hai lề trái phải gọn gàng.
</p>
<p>Học phí ưu đãi: <span class="gia-cu">500.000đ</span> → <strong>Miễn phí cho học sinh</strong> | <a href="#" class="khong-gach">Xem chi tiết</a></p>`,
          explanation: 'text-decoration: line-through dùng để gạch ngang giá cũ, còn text-decoration: none xóa bỏ đường gạch chân mặc định của thẻ <a>.'
        },
        callout: {
          type: 'tip',
          title: 'Quy tắc vàng về line-height',
          content: 'Đối với các đoạn văn dài của học liệu, hãy luôn đặt line-height: 1.6 (gấp 1.6 lần cỡ chữ). Khoảng cách này đã được các nhà nghiên cứu chứng minh là giúp mắt người đọc không bị mỏi khi nhìn màn hình lâu.'
        }
      },
      {
        id: 'don-vi-do-tuyet-doi-tuong-doi',
        title: '3. Đơn vị đo tuyệt đối và đơn vị đo tương đối trong CSS',
        paragraphs: [
          'Khi khai báo kích thước cho chữ (`font-size`), chiều rộng (`width`), chiều cao (`height`), khoảng đệm (`padding`) hay lề (`margin`), CSS cung cấp hai nhóm đơn vị đo chính: **Đơn vị đo tuyệt đối** (kích thước cố định) và **Đơn vị đo tương đối** (tự co giãn theo ngữ cảnh).'
        ],
        tables: [
          {
            caption: 'Nhóm 1: Đơn vị đo tuyệt đối (Absolute Units) — Kích thước cố định',
            headers: ['Đơn vị', 'Tên đầy đủ', 'Quy đổi & Đặc điểm', 'Trường hợp sử dụng'],
            rows: [
              ['`px`', 'Pixel (Điểm ảnh)', '`1px = 1/96 inch` — kích thước cố định trên màn hình', 'Phổ biến nhất cho viền (`border: 1px`), bo góc (`border-radius`), bóng đổ'],
              ['`pt`', 'Point (Điểm in ấn)', '`1pt = 1/72 inch` (quen thuộc trong Microsoft Word)', 'Dùng cho tài liệu định dạng bản in (`@media print`)'],
              ['`pc`', 'Pica', '`1pc = 12pt`', 'Ít dùng trên web, chủ yếu trong chế bản in ấn'],
              ['`cm` / `mm`', 'Centimet / Milimet', 'Đơn vị đo độ dài vật lý ngoài thực tế (`1cm = 10mm`)', 'Thiết kế phiếu in hoặc chứng nhận cần đúng kích thước giấy A4'],
              ['`in`', 'Inch', '`1in = 2.54cm = 96px`', 'Đo lường kích thước trang in chuẩn quốc tế']
            ]
          },
          {
            caption: 'Nhóm 2: Đơn vị đo tương đối (Relative Units) — Co giãn linh hoạt',
            headers: ['Đơn vị', 'Phụ thuộc vào đâu?', 'Ý nghĩa thực tế', 'Trường hợp sử dụng'],
            rows: [
              ['`%`', 'Kích thước phần tử cha trực tiếp', '`width: 50%` nghĩa là rộng bằng một nửa khung cha', 'Chia tỷ lệ chiều rộng cột, ảnh co giãn theo khung chứa'],
              ['`em`', 'Cỡ chữ (`font-size`) của phần tử cha (hoặc chính nó)', 'Nếu cha có `font-size: 20px` thì `1.5em = 30px`', 'Khoảng đệm `padding`/`margin` tỷ lệ theo cỡ chữ của nút bấm'],
              ['`rem`', 'Cỡ chữ gốc của thẻ `<html>` (Root em)', 'Mặc định trình duyệt `<html>` là `16px`, nên `1rem = 16px`, `1.5rem = 24px`', 'Khuyên dùng cho `font-size` và khoảng cách toàn trang để không bị nhân dồn'],
              ['`vw`', 'Chiều rộng khung nhìn trình duyệt (Viewport Width)', '`1vw = 1%` chiều rộng cửa sổ (`100vw` = trọn chiều ngang)', 'Tiêu đề co giãn theo màn hình, banner toàn chiều ngang'],
              ['`vh`', 'Chiều cao khung nhìn trình duyệt (Viewport Height)', '`1vh = 1%` chiều cao cửa sổ (`100vh` = cao bằng trọn màn hình)', 'Phần mở đầu (Hero section) cao đúng 1 màn hình (`min-height: 100vh`)']
            ]
          }
        ],
        example: {
          id: 'mini-css-units',
          title: 'Ví dụ: So sánh px, em, rem, % và vw trong thực tế',
          caption: 'Quan sát sự khác biệt giữa đơn vị cố định (px) và các đơn vị tương đối (rem, em, %, vw):',
          code: `<style>
  html { font-size: 16px; } /* Gốc 1rem = 16px */
  .hop-cha {
    width: 80%;             /* Luôn chiếm 80% chiều ngang màn hình */
    font-size: 20px;        /* Cỡ chữ của cha là 20px */
    background: #eff6ff;
    border: 2px solid #3b82f6;
    padding: 1rem;          /* = 16px (theo thẻ html) */
    border-radius: 8px;     /* Đơn vị tuyệt đối px cho bo góc */
  }
  .chu-px { font-size: 16px; }
  .chu-rem { font-size: 1.25rem; color: #1d4ed8; } /* = 1.25 * 16px = 20px (theo html) */
  .chu-em { font-size: 1.25em; color: #059669; }   /* = 1.25 * 20px = 25px (theo .hop-cha) */
  .thanh-tien-do {
    width: 60%;             /* 60% chiều rộng của .hop-cha */
    height: 12px;
    background: #2563eb;
    margin-top: 8px;
  }
  .tieu-de-vw { font-size: 3vw; color: #7c3aed; margin-top: 12px; }
</style>

<div class="hop-cha">
  <p class="chu-px">Chữ cố định 16px (tuyệt đối)</p>
  <p class="chu-rem">Chữ 1.25rem = 20px (tính theo thẻ gốc html 16px)</p>
  <p class="chu-em">Chữ 1.25em = 25px (tính theo cỡ chữ 20px của .hop-cha!)</p>
  <div class="thanh-tien-do" title="60% chiều rộng khung cha"></div>
</div>
<p class="tieu-de-vw">Chữ dùng 3vw (thử kéo giãn cửa sổ để thấy chữ tự to/nhỏ theo!)</p>`,
          explanation: 'Cùng hệ số 1.25 nhưng 1.25rem bằng 20px (vì tính theo html = 16px), còn 1.25em lại vọt lên 25px (vì tính theo .hop-cha = 20px). Khung .hop-cha rộng 80% và thanh tiến độ rộng 60% sẽ tự co giãn mượt theo kích thước cửa sổ.'
        },
        callout: {
          type: 'tip',
          title: 'Mẹo chọn đơn vị đo chuẩn chuyên nghiệp',
          content: '- Dùng `px` cho các chi tiết sắc nét không cần phóng to: `border: 1px`, `border-radius: 8px`, `box-shadow`.\n- Dùng `rem` cho `font-size`, `padding`, `margin` để toàn bộ giao diện phóng to/thu nhỏ đồng bộ khi người dùng chỉnh cỡ chữ trình duyệt.\n- Dùng `%`, `vw`, `vh` cho chiều rộng/cao của bố cục để trang web hiển thị đẹp trên cả laptop lẫn điện thoại.'
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-font-van-ban',
        title: 'Ví dụ: Thiết kế đoạn văn bản chuẩn xuất bản',
        description: 'Áp dụng phông chữ hiện đại, màu sắc tương phản cao và giãn dòng thoáng mắt.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Ví dụ định dạng văn bản</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f8fafc;
      padding: 20px;
    }
    .tieu-de {
      color: #1e3a8a;
      font-size: 26px;
      font-weight: 700;
      text-align: center;
      letter-spacing: -0.5px;
      margin-bottom: 8px;
    }
    .doan-van {
      color: #334155;
      font-size: 16px;
      line-height: 1.7;
      text-align: justify;
      max-width: 600px;
      margin: 0 auto;
    }
    .nhan-manh {
      color: #dc2626;
      font-weight: 600;
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <h2 class="tieu-de">Bí quyết tự học Lập trình Web hiệu quả</h2>
  <p class="doan-van">
    Để trở thành một lập trình viên giỏi, học sinh không chỉ đọc lý thuyết suông mà phải 
    <span class="nhan-manh">tự tay gõ mã lệnh</span> mỗi ngày. 
    Việc quan sát mã chạy thực tế và tự sửa các lỗi phát sinh sẽ giúp bạn ghi nhớ cú pháp lâu hơn rất nhiều so với việc chỉ học vẹt.
  </p>
</body>
</html>`,
        explanation: 'Nhìn vào đoạn văn: Phông chữ Segoe UI thanh mảnh, căn đều hai bên (justify) và giãn dòng 1.7 rất chuyên nghiệp.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Tên phông chữ có dấu khoảng trắng mà không đặt trong dấu ngoặc kép (ví dụ: font-family: Times New Roman;).',
        cause: 'Trình duyệt sẽ hiểu nhầm Times là phông chữ riêng và New là từ khóa khác.',
        solution: 'Tên phông có khoảng trắng bắt buộc phải đặt trong dấu ngoặc kép: font-family: "Times New Roman", serif;'
      },
      {
        mistake: 'Đặt line-height quá hẹp (ví dụ: line-height: 1;).',
        cause: 'Làm các dòng chữ dính sát vào nhau, các chữ có dấu mũ như "ô", "ê" bị đè lên dòng trên.',
        solution: 'Nên đặt line-height từ 1.5 đến 1.7 cho nội dung bài viết.'
      },
      {
        mistake: 'Nhầm lẫn giữa đơn vị tương đối `em` và `rem` khi lồng nhiều thẻ.',
        cause: '`em` tính theo cỡ chữ của thẻ cha nên nếu lồng 3 cấp cùng `1.5em`, chữ sẽ phóng to thành `1.5 × 1.5 × 1.5 = 3.375` lần.',
        solution: 'Dùng `rem` cho cỡ chữ tổng thể để luôn quy chiếu thống nhất về thẻ gốc `<html>`.'
      }
    ],
    keyTakeaways: [
      'font-family quy định kiểu chữ, luôn kèm phông chữ dự phòng generic (sans-serif hoặc serif) ở cuối.',
      'line-height từ 1.5 đến 1.7 giúp bài viết thoáng đãng và dễ đọc.',
      'Đơn vị đo tuyệt đối (`px`, `pt`, `cm`, `mm`, `in`) giữ kích thước cố định; đơn vị đo tương đối (`%`, `em`, `rem`, `vw`, `vh`) tự co giãn theo thẻ cha, gốc `<html>` hoặc khung nhìn trình duyệt.'
    ]
  },
  {
    id: 'css-4',
    track: 'css',
    order: 4,
    title: 'Định kiểu đường viền, vùng đệm, lề và nền',
    slug: 'dinh-kieu-duong-vien-vung-dem-le-va-nen',
    description: 'Khám phá mô hình hộp CSS Box Model (Content, Padding, Border, Margin), chuẩn hóa box-sizing: border-box và tùy biến màu nền background.',
    estimatedMinutes: 25,
    objectives: [
      'Hiểu sâu sắc 4 lớp của mô hình hộp CSS Box Model: Content, Padding, Border, Margin.',
      'Nắm vững và luôn áp dụng box-sizing: border-box để kiểm soát kích thước chính xác.',
      'Sử dụng thành thạo các thuộc tính border, border-radius bo góc và các kiểu background.'
    ],
    sections: [
      {
        id: 'css-box-model',
        title: '1. Mô hình hộp CSS Box Model là gì?',
        paragraphs: [
          'Trong CSS, mọi phần tử HTML đều được trình duyệt xem như một chiếc hộp hình chữ nhật. Chiếc hộp đó được cấu thành từ 4 lớp đồng tâm tính từ trong ra ngoài:'
        ],
        bulletPoints: [
          '1. Content (Nội dung): Vùng chứa văn bản hoặc hình ảnh thực sự của phần tử.',
          '2. Padding (Vùng đệm): Khoảng cách trống từ nội dung đến đường viền bên trong.',
          '3. Border (Đường viền): Lớp viền bao quanh phần đệm và nội dung.',
          '4. Margin (Lề ngoài): Khoảng cách trống bên ngoài đường viền, dùng để đẩy các phần tử lân cận ra xa.'
        ]
      },
      {
        id: 'box-sizing-border-box',
        title: '2. Cứu tinh của lập trình viên: box-sizing: border-box',
        paragraphs: [
          'Theo cách tính mặc định cũ (content-box): Chiều rộng thực tế = width + padding trái/phải + border trái/phải. Điều này khiến khi bạn đặt width: 100px nhưng thêm padding: 10px thì chiếc hộp bị phình to thành 120px, làm tràn màn hình.',
          'Để giải quyết triệt để vấn đề này, lập trình viên hiện đại luôn áp dụng box-sizing: border-box. Khi đó, dù bạn có tăng padding hay border bao nhiêu, tổng kích thước phần tử vẫn giữ nguyên đúng bằng giá trị width bạn đã khai báo.'
        ],
        callout: {
          type: 'note',
          title: 'Quy tắc reset toàn cục bắt buộc',
          content: 'Mọi dự án web hiện đại luôn có dòng mã mở đầu: * { box-sizing: border-box; } để kích hoạt cách tính kích thước thông minh này.'
        }
      },
      {
        id: 'border-va-background',
        title: '3. Định kiểu Border và Background',
        paragraphs: [
          'Cú pháp ngắn gọn của border: border: độ_dày kiểu_viền màu_sắc (ví dụ: border: 2px solid #2563eb;).',
          'Bo tròn góc: Thuộc tính border-radius: 8px; (nếu muốn hình tròn hoàn hảo thì đặt 50%).',
          'Định dạng nền: background-color để tô màu nền, background-image: url(...) để chèn ảnh nền.'
        ]
      }
    ],
    codeExamples: [
      {
        id: 'vd-box-model',
        title: 'Ví dụ: Trực quan hóa 4 lớp của Box Model',
        description: 'Tạo thẻ bài viết (Card) có đầy đủ padding, border bo góc và margin.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Ví dụ CSS Box Model</title>
  <style>
    * {
      box-sizing: border-box;
    }
    body {
      background-color: #e2e8f0;
      padding: 30px;
      font-family: sans-serif;
    }
    .the-bai-hoc {
      background-color: #ffffff; /* Nền trắng */
      width: 100%;
      max-width: 400px;
      margin: 0 auto;            /* Căn giữa trang web bằng margin */
      padding: 24px;             /* Vùng đệm cách lề trong 24px */
      border: 2px solid #3b82f6; /* Viền xanh dày 2px */
      border-radius: 12px;       /* Bo góc tròn 12px */
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    }
    .the-bai-hoc h3 {
      margin-top: 0;
      color: #1e40af;
    }
    .the-bai-hoc p {
      color: #475569;
      line-height: 1.5;
      margin-bottom: 0;
    }
  </style>
</head>
<body>
  <div class="the-bai-hoc">
    <h3>Thẻ Bài Học Mẫu (Card)</h3>
    <p>Chiếc hộp này có nền trắng, viền xanh 2px, bo góc 12px và khoảng đệm bên trong 24px giúp chữ không bị chạm sát vào đường viền.</p>
  </div>
</body>
</html>`,
        explanation: 'Nhìn vào thẻ bài học: Khoảng cách giữa chữ và viền xanh chính là padding; khoảng cách từ viền xanh ra rìa trang màu xám chính là margin.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Nhầm lẫn giữa Padding (vùng đệm trong) và Margin (lề khoảng cách ngoài).',
        cause: 'Cả hai đều tạo khoảng cách trống.',
        solution: 'Padding nằm BÊN TRONG đường viền (làm nền nở rộng); Margin nằm BÊN NGOÀI đường viền (đẩy các vật khác ra xa).'
      },
      {
        mistake: 'Quên khai báo kiểu viền (style: solid/dashed) khi đặt border.',
        cause: 'Chỉ viết border: 2px red;.',
        solution: 'Bắt buộc phải có kiểu viền (như solid - nét liền) thì viền mới hiện ra: border: 2px solid red;.'
      }
    ],
    keyTakeaways: [
      'CSS Box Model gồm 4 lớp: Content -> Padding -> Border -> Margin.',
      'Luôn khai báo * { box-sizing: border-box; } để kích thước hộp được tính toán chuẩn xác.',
      'margin: 0 auto là công thức kinh điển để căn giữa một khối có giới hạn chiều rộng max-width.'
    ]
  },
  {
    id: 'css-5',
    track: 'css',
    order: 5,
    title: 'Định kiểu bằng bộ chọn',
    slug: 'dinh-kieu-bang-bo-chon',
    description: 'Làm chủ bộ chọn thẻ, Class (.class) và ID (#id), bộ chọn kết hợp, lớp giả (Pseudo-classes), lớp neo (Anchor Pseudo-classes & :target), cùng nguyên tắc tính mức độ ưu tiên (Specificity).',
    estimatedMinutes: 30,
    objectives: [
      'Phân biệt và sử dụng linh hoạt bộ chọn thẻ, bộ chọn lớp (.class) và bộ chọn định danh (#id).',
      'Viết được bộ chọn gom nhóm và bộ chọn phân cấp kết hợp (con cháu, con trực tiếp, anh em liền kề).',
      'Vận dụng lớp giả (:hover, :focus, :nth-child, :checked) và lớp neo (:link, :visited, :hover, :active, :target) cùng phân biệt với phần tử giả (::before, ::after).',
      'Tính toán chính xác mức độ ưu tiên (Specificity) và quy tắc xếp tầng (Cascading) khi xảy ra xung đột CSS.'
    ],
    sections: [
      {
        id: 'id-va-class',
        title: '1. Bộ chọn thẻ, Class (.class) và ID (#id)',
        paragraphs: [
          'Bộ chọn (Selector) là chiếc chìa khóa giúp CSS chọn chính xác phần tử HTML nào cần áp dụng kiểu dáng. Ba bộ chọn nền tảng quan trọng nhất gồm bộ chọn thẻ, **Class** và **ID**:'
        ],
        table: {
          caption: 'So sánh Bộ chọn thẻ, Class (.class) và ID (#id)',
          headers: ['Loại bộ chọn', 'Cú pháp CSS', 'Cách gắn vào HTML', 'Quy tắc & Mục đích sử dụng'],
          rows: [
            ['Bộ chọn thẻ', '`p`, `h1`, `div`', '`<p>...</p>`', 'Áp dụng cho TẤT CẢ các thẻ HTML cùng tên trên trang (ưu tiên thấp: 1 điểm)'],
            ['Bộ chọn Class', '`.ten-lop` (dấu chấm `.`)', '`class="ten-lop"`', 'Tái sử dụng cho NHIỀU phần tử khác nhau. Một thẻ có thể gắn nhiều class cách nhau bằng dấu cách (ví dụ `class="nut nut-xanh"`). (10 điểm)'],
            ['Bộ chọn ID', '`#ten-id` (dấu thăng `#`)', '`id="ten-id"`', 'Định danh DUY NHẤT cho 1 phần tử trên toàn trang web, đồng thời làm điểm neo cho liên kết `#ten-id`. (100 điểm)']
          ]
        },
        example: {
          id: 'mini-css-id-class',
          title: 'Ví dụ: Phân biệt Thẻ, nhiều Class và ID duy nhất',
          caption: 'Quan sát cách gắn nhiều class lên cùng một thẻ và dùng #id cho khối đặc biệt:',
          code: `<style>
  /* 1. Bộ chọn thẻ: áp dụng chung cho mọi đoạn văn */
  p { color: #475569; font-family: sans-serif; }

  /* 2. Bộ chọn Class: dùng lại nhiều lần, ghép được nhiều class */
  .hop-thong-tin { padding: 10px 14px; border-radius: 8px; border: 1px solid #cbd5e1; margin-bottom: 8px; }
  .nen-xanh { background-color: #eff6ff; border-color: #3b82f6; color: #1e40af; }
  .chu-dam { font-weight: bold; }

  /* 3. Bộ chọn ID: chỉ dùng cho duy nhất 1 phần tử trên trang */
  #bang-chinh {
    background-color: #fef3c7;
    border-left: 5px solid #d97706;
    color: #92400e;
  }
</style>

<p>Đoạn 1: Chỉ chịu tác động của bộ chọn thẻ p.</p>
<p class="hop-thong-tin">Đoạn 2: Dùng 1 class (.hop-thong-tin).</p>
<p class="hop-thong-tin nen-xanh chu-dam">Đoạn 3: Kết hợp 3 class cùng lúc (.hop-thong-tin .nen-xanh .chu-dam).</p>
<p id="bang-chinh" class="hop-thong-tin">Đoạn 4: Dùng ID duy nhất (#bang-chinh) kết hợp khung .hop-thong-tin.</p>`,
          explanation: 'Một thẻ HTML có thể nhận nhiều class (ví dụ class="hop-thong-tin nen-xanh chu-dam") để ghép nhiều kiểu dáng lại với nhau. Ngược lại, mỗi giá trị id chỉ được xuất hiện đúng 1 lần trên trang.'
        }
      },
      {
        id: 'cac-bo-chon-co-ban',
        title: '2. Bộ chọn gom nhóm và bộ chọn kết hợp (Combinators)',
        paragraphs: [
          'Ngoài chọn đơn lẻ, CSS cho phép bạn kết hợp nhiều bộ chọn để nhắm trúng phần tử theo mối quan hệ cha - con hoặc anh em trong cây HTML:'
        ],
        table: {
          caption: 'Bảng các bộ chọn kết hợp thường dùng',
          headers: ['Tên bộ chọn', 'Cú pháp', 'Ý nghĩa', 'Ví dụ'],
          rows: [
            ['Gom nhóm', '`A, B`', 'Áp dụng chung kiểu cho nhiều bộ chọn', '`h1, h2, .tieu-de { color: navy; }`'],
            ['Lồng điều kiện', '`the.lop`', 'Thẻ đó VÀ phải có class tương ứng', '`p.canh-bao { color: red; }`'],
            ['Con cháu (Descendant)', '`cha con`', 'Mọi phần tử con/cháu nằm bên trong `cha`', '`.menu a { text-decoration: none; }`'],
            ['Con trực tiếp (Child)', '`cha > con`', 'Chỉ phần tử con CẤP 1 trực tiếp của `cha`', '`.hop > p { font-weight: bold; }`'],
            ['Anh em liền kề', '`A + B`', 'Phần tử `B` đứng ngay liền sau `A` cùng cấp', '`h3 + p { color: #0369a1; }`']
          ]
        },
        example: {
          id: 'mini-css-combinators',
          title: 'Ví dụ: Bộ chọn con cháu ( ), con trực tiếp (>) và liền kề (+)',
          caption: 'Phân biệt thẻ <p> là con trực tiếp của .khung với thẻ <p> nằm lồng sâu bên trong:',
          code: `<style>
  .khung > p { color: #16a34a; font-weight: bold; } /* Chỉ p là con trực tiếp của .khung */
  .khung span { background: #fef08a; padding: 2px 4px; } /* Mọi span bên trong .khung */
  h4 + p { border-left: 3px solid #2563eb; padding-left: 8px; } /* p đứng ngay sau h4 */
</style>

<div class="khung">
  <h4>Tiêu đề mục</h4>
  <p>Đoạn A: Con trực tiếp của .khung VÀ đứng ngay sau h4 (chữ xanh lá + viền trái).</p>
  <div>
    <p>Đoạn B: Nằm lồng trong div con nên KHÔNG phải con trực tiếp của .khung, nhưng <span>chữ span này</span> vẫn nhận nền vàng!</p>
  </div>
</div>`,
          explanation: 'Bộ chọn `.khung > p` chỉ tác động lên Đoạn A (con cấp 1), bỏ qua Đoạn B (cháu). Trong khi `.khung span` tác động tới mọi `<span>` ở bất kỳ độ sâu nào bên trong `.khung`.'
        }
      },
      {
        id: 'lop-gia-pseudo-classes',
        title: '3. Lớp giả (Pseudo-classes)',
        paragraphs: [
          '**Lớp giả (Pseudo-class)** bắt đầu bằng **một dấu hai chấm** (`:`) đặt ngay sau bộ chọn (`bo_chon:ten_lop_gia`). Nó dùng để định kiểu cho phần tử khi ở một **trạng thái tương tác đặc biệt** hoặc **vị trí cụ thể** trong cấu trúc HTML mà bạn không cần thêm class thủ công.'
        ],
        table: {
          caption: 'Các lớp giả (Pseudo-classes) phổ biến nhất trong CSS',
          headers: ['Lớp giả', 'Nhóm', 'Khi nào được kích hoạt?'],
          rows: [
            ['`:hover`', 'Tương tác', 'Khi người dùng rê con trỏ chuột lên phần tử'],
            ['`:focus`', 'Tương tác', 'Khi ô nhập liệu hoặc nút đang nhận tiêu điểm (click hoặc phím Tab)'],
            ['`:active`', 'Tương tác', 'Khoảnh khắc người dùng đang bấm giữ chuột vào phần tử'],
            ['`:checked`', 'Biểu mẫu', 'Khi ô `<input type="checkbox">` hoặc `radio` đang được tích chọn'],
            ['`:first-child` / `:last-child`', 'Vị trí con', 'Phần tử con đầu tiên hoặc cuối cùng trong cùng một thẻ cha'],
            ['`:nth-child(even/odd/n)`', 'Vị trí con', 'Các phần tử con ở vị trí chẵn (`even`), lẻ (`odd`) hoặc thứ `n`'],
            ['`:not(bo_chon)`', 'Loại trừ', 'Chọn các phần tử KHÔNG khớp với bộ chọn bên trong ngoặc']
          ]
        },
        example: {
          id: 'mini-css-pseudo-classes',
          title: 'Ví dụ: Lớp giả tương tác (:hover, :focus, :checked) và vị trí (:first-child, :nth-child)',
          caption: 'Thử rê chuột vào từng dòng danh sách, bấm vào ô nhập và tích vào ô chọn để xem lớp giả hoạt động:',
          code: `<style>
  .ds-hoc-sinh li { padding: 6px 10px; transition: background 0.2s; }
  .ds-hoc-sinh li:first-child { font-weight: bold; color: #1d4ed8; }
  .ds-hoc-sinh li:nth-child(even) { background-color: #f1f5f9; }
  .ds-hoc-sinh li:hover { background-color: #dbeafe; cursor: pointer; }

  .o-nhap { padding: 6px 10px; border: 2px solid #cbd5e1; border-radius: 6px; outline: none; }
  .o-nhap:focus { border-color: #2563eb; background-color: #eff6ff; }

  input[type="checkbox"]:checked + span { color: #16a34a; font-weight: bold; text-decoration: line-through; }
</style>

<ul class="ds-hoc-sinh">
  <li>1. Minh Anh (:first-child — luôn in đậm xanh)</li>
  <li>2. Gia Bảo (:nth-child(even) — hàng chẵn nền xám)</li>
  <li>3. Thảo Vy (rê chuột để thấy :hover)</li>
  <li>4. Đức Huy (hàng chẵn nền xám)</li>
</ul>
<p><input class="o-nhap" type="text" placeholder="Bấm vào để thử :focus..."></p>
<label><input type="checkbox"> <span>Hoàn thành bài tập CSS (:checked)</span></label>`,
          explanation: 'Chỉ cần một dấu hai chấm `:`, CSS tự động bắt trạng thái `:hover`, `:focus`, `:checked` và tự nhận biết hàng đầu tiên (`:first-child`), hàng chẵn (`:nth-child(even)`) mà HTML không cần khai báo thêm class.'
        },
        callout: {
          type: 'info',
          title: 'Phân biệt Lớp giả (:) và Phần tử giả (::)',
          content: 'Bên cạnh lớp giả dùng **1 dấu hai chấm** (`:`) như `:hover`, `:nth-child(2)`, CSS còn có **Phần tử giả (Pseudo-element)** dùng **2 dấu hai chấm** (`::`) để định kiểu một phần nội dung hoặc chèn nội dung trang trí mà không có trong HTML, ví dụ: `p::first-letter` (chữ cái đầu to lên), `p::first-line` (dòng đầu tiên), `::selection` (màu khi bôi đen chữ), `::before` và `::after` (chèn ký hiệu trước/sau nội dung).'
        }
      },
      {
        id: 'lop-neo-anchor',
        title: '4. Lớp neo (Anchor Pseudo-classes & :target)',
        paragraphs: [
          'Trong HTML, thẻ <a> viết tắt của Anchor (thẻ neo) và `#id` dùng để tạo liên kết neo trong trang. Trong CSS, nhóm **lớp neo** gồm các lớp giả chuyên biệt dành cho trạng thái thẻ neo `<a>` và điểm neo `:target`:',
          '1. **Các lớp giả trạng thái thẻ neo** <a> **(Anchor Pseudo-classes)**: `:link` (chưa từng truy cập), `:visited` (đã từng nhấp vào), `:hover` (rê chuột qua), `:active` (đang nhấn giữ). Bắt buộc viết đúng thứ tự **LoVe HAte** (`:link` → `:visited` → `:hover` → `:active`).',
          '2. **Lớp neo điểm đích** `:target`: Khi người dùng bấm vào một liên kết neo (như `href="#chuong-2"`), phần tử có `id="chuong-2"` trở thành mục tiêu đang được neo tới và khớp với bộ chọn `:target` để tự động làm nổi bật vùng nội dung đó!'
        ],
        table: {
          caption: 'Bảng các lớp neo (Anchor Pseudo-classes & :target)',
          headers: ['Lớp neo', 'Ý nghĩa', 'Ví dụ áp dụng'],
          rows: [
            ['`a:link`', 'Liên kết neo chưa từng được bấm truy cập', '`a:link { color: #2563eb; }`'],
            ['`a:visited`', 'Liên kết neo đã từng được mở trước đó', '`a:visited { color: #7c3aed; }`'],
            ['`a:hover`', 'Khi rê con trỏ chuột lên liên kết neo', '`a:hover { color: #dc2626; }`'],
            ['`a:active`', 'Tại thời điểm đang nhấn giữ chuột vào liên kết', '`a:active { color: #f59e0b; }`'],
            ['`:target`', 'Phần tử có `id` khớp với `#id` đang được neo tới trên URL', '`.muc:target { background: #fef9c3; }`']
          ]
        },
        example: {
          id: 'mini-css-anchor-target',
          title: 'Ví dụ: Lớp neo thẻ <a> (LoVe HAte) và điểm neo :target',
          caption: 'Bấm vào các liên kết neo bên dưới để quan sát cả màu thẻ <a> lẫn khung đích :target tự động phát sáng:',
          code: `<style>
  /* 1. Lớp giả thẻ neo theo đúng thứ tự LoVe HAte */
  .link-neo:link { color: #2563eb; text-decoration: none; font-weight: 600; }
  .link-neo:visited { color: #7c3aed; }
  .link-neo:hover { color: #dc2626; text-decoration: underline; }
  .link-neo:active { color: #d97706; }

  /* 2. Lớp giả :target làm nổi bật đúng mục đang được neo tới */
  .vung-noi-dung { padding: 10px 14px; margin-top: 8px; border: 1px solid #cbd5e1; border-radius: 8px; }
  .vung-noi-dung:target {
    background-color: #fef9c3;
    border: 2px solid #eab308;
  }
</style>

<p>
  Chuyển nhanh tới:
  <a class="link-neo" href="#muc-a">Mục A</a> |
  <a class="link-neo" href="#muc-b">Mục B</a>
</p>

<div id="muc-a" class="vung-noi-dung"><strong>Mục A:</strong> Nội dung giới thiệu chung.</div>
<div id="muc-b" class="vung-noi-dung"><strong>Mục B:</strong> Nội dung phần bài tập CSS.</div>`,
          explanation: 'Các liên kết tuân thủ thứ tự LoVe HAte (`:link` → `:visited` → `:hover` → `:active`). Khi bạn bấm vào "Mục B", `#muc-b` khớp với `.vung-noi-dung:target` và ngay lập tức đổi sang nền vàng nổi bật.'
        }
      },
      {
        id: 'do-uu-tien-specificity',
        title: '5. Mức độ ưu tiên (Specificity) và Xung đột CSS',
        paragraphs: [
          'Khi có hai hoặc nhiều quy tắc CSS cùng tác động lên một phần tử và chỉnh cùng một thuộc tính (ví dụ một bên bảo chữ đỏ, một bên bảo chữ xanh), trình duyệt sẽ quyết định quy tắc chiến thắng dựa vào **Mức độ ưu tiên (Specificity)**.',
          'Trình duyệt tính điểm độ ưu tiên theo thứ bậc từ cao xuống thấp như bảng dưới đây:'
        ],
        table: {
          caption: 'Thứ tự mức độ ưu tiên (Specificity) từ cao xuống thấp',
          headers: ['Thứ bậc', 'Loại bộ chọn / Cách viết', 'Trọng số minh họa', 'Ví dụ'],
          rows: [
            ['1 (Cao nhất)', 'Từ khóa `!important`', 'Ghi đè đặc biệt (tránh lạm dụng)', '`color: red !important;`'],
            ['2', 'Inline CSS (`style="..."`)', '1000 điểm `(1,0,0,0)`', '`<p style="color: green;">`'],
            ['3', 'ID Selector (`#id`)', '100 điểm `(0,1,0,0)`', '`#tieu-de { color: purple; }`'],
            ['4', 'Class (`.class`), Lớp giả (`:hover`), Thuộc tính (`[type]`)', '10 điểm `(0,0,1,0)`', '`.noi-bat { color: blue; }`'],
            ['5', 'Thẻ HTML (`p`, `h1`) & Phần tử giả (`::before`)', '1 điểm `(0,0,0,1)`', '`p { color: gray; }`'],
            ['6 (Thấp nhất)', 'Bộ chọn toàn cục (`*`) & Kế thừa từ thẻ cha', '0 điểm `(0,0,0,0)`', '`* { box-sizing: border-box; }`']
          ]
        },
        bulletPoints: [
          'Cộng dồn độ ưu tiên khi kết hợp: Ví dụ `#header .menu a` có 1 ID + 1 Class + 1 Thẻ = `100 + 10 + 1 = 111` điểm, mạnh hơn `.menu a` (`10 + 1 = 11` điểm).',
          'Quy tắc xếp tầng (Cascading): Nếu hai quy tắc có **cùng số điểm ưu tiên**, quy tắc nào được viết **SAU CÙNG** trong tệp CSS sẽ chiến thắng.',
          'Quy tắc kế thừa (Inheritance): Thẻ con tự thừa hưởng các thuộc tính chữ (như `color`, `font-family`) từ thẻ cha nếu không có quy tắc riêng ghi đè.'
        ],
        example: {
          id: 'mini-css-specificity',
          title: 'Ví dụ: Thử thách "Đoạn chữ này sẽ có màu gì?"',
          caption: 'Cùng một thẻ <p> chịu 4 quy tắc CSS xung đột nhau — quan sát quy tắc điểm cao nhất chiến thắng:',
          code: `<style>
  /* Viết ở dưới cùng nhưng chỉ dùng bộ chọn thẻ (1 điểm) */
  #doan-thu-nghiem { color: #7c3aed; } /* 100 điểm: ID */
  p.chu-xanh       { color: #2563eb; } /* 11 điểm: 1 thẻ + 1 class */
  .chu-xanh        { color: #059669; } /* 10 điểm: 1 class */
  p                { color: #dc2626; } /* 1 điểm: 1 thẻ (dù viết cuối vẫn thua!) */
</style>

<p id="doan-thu-nghiem" class="chu-xanh">
  1. Đoạn này có màu TÍM (#7c3aed) vì #id (100 điểm) thắng cả .class (10 điểm) và p (1 điểm).
</p>
<p class="chu-xanh">
  2. Đoạn này có màu XANH DƯƠNG (#2563eb) vì p.chu-xanh (11 điểm) thắng .chu-xanh (10 điểm).
</p>
<p id="doan-inline" class="chu-xanh" style="color: #ea580c;">
  3. Đoạn này có màu CAM (#ea580c) vì Inline style (1000 điểm) thắng cả #id!
</p>`,
          explanation: 'Dù thẻ `p` màu đỏ được viết ở dòng cuối cùng, nó chỉ có 1 điểm nên không thắng nổi `.chu-xanh` (10 điểm), `p.chu-xanh` (11 điểm), `#doan-thu-nghiem` (100 điểm) hay Inline `style="..."` (1000 điểm)!'
        },
        callout: {
          type: 'warning',
          title: 'Tránh lạm dụng !important',
          content: 'Từ khóa !important có thể ghi đè mọi thứ nhưng sẽ phá vỡ quy luật tự nhiên của CSS và làm mã nguồn cực kỳ khó sửa về sau. Hãy giải quyết xung đột bằng cách tăng độ cụ thể của bộ chọn Class thay vì dùng !important.'
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-bo-chon-nang-cao',
        title: 'Ví dụ: Phân biệt tác dụng của các loại bộ chọn',
        description: 'Quan sát cách class, id và bộ chọn con cháu áp dụng lên danh sách và nút bấm.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Ví dụ bộ chọn CSS</title>
  <style>
    /* 1. Bộ chọn thẻ: áp dụng cho tất cả thẻ p */
    p {
      color: #64748b;
      font-size: 15px;
    }

    /* 2. Bộ chọn class: có thể dùng lại nhiều nơi */
    .noi-bat {
      color: #0369a1;
      font-weight: bold;
    }

    /* 3. Bộ chọn con cháu: chỉ thẻ a nằm TRONG thẻ có class menu */
    .menu a {
      color: #16a34a;
      text-decoration: none;
      font-weight: 600;
    }

    /* 4. Bộ chọn giả trạng thái hover */
    .menu a:hover {
      color: #15803d;
      text-decoration: underline;
    }

    /* 5. Bộ chọn ID: duy nhất cho nút đặc biệt */
    #nut-gui {
      background-color: #2563eb;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <p>Đoạn văn thông thường có màu xám.</p>
  <p class="noi-bat">Đoạn văn này có class .noi-bat nên chữ đậm và có màu xanh lam!</p>

  <div class="menu">
    <p>Thanh điều hướng: <a href="#">Trang chủ</a> | <a href="#">Bài học</a></p>
  </div>

  <button id="nut-gui">Nút bấm đặc biệt (#nut-gui)</button>
</body>
</html>`,
        explanation: 'Thử rê chuột vào các liên kết "Trang chủ", "Bài học" để thấy hiệu ứng đổi màu và hiện gạch chân của trạng thái :hover.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Đặt tên class hoặc id trùng nhau một cách vô tội vạ.',
        cause: 'Nghĩ rằng id cũng giống như class.',
        solution: 'Ghi nhớ: Class (.ten-lop) dùng cho NHIỀU phần tử giống nhau; ID (#ten-id) chỉ được dùng DUY NHẤT một lần trên một trang.'
      },
      {
        mistake: 'Quên dấu chấm (.) khi gọi class hoặc quên dấu thăng (#) khi gọi id trong CSS.',
        cause: 'Gõ ten-lop { ... } thay vì .ten-lop { ... }.',
        solution: 'Nếu thiếu dấu chấm, trình duyệt sẽ coi đó là tên thẻ HTML <ten-lop> và không áp dụng được.'
      },
      {
        mistake: 'Nghĩ rằng quy tắc CSS viết ở cuối tệp luôn luôn thắng quy tắc viết ở trên.',
        cause: 'Quên xét điểm mức độ ưu tiên (Specificity) giữa ID, Class và Thẻ.',
        solution: 'Quy tắc viết sau chỉ thắng khi hai bộ chọn có CÙNG điểm ưu tiên. Một `#id` (100 điểm) viết ở đầu tệp vẫn thắng thẻ `p` (1 điểm) viết ở cuối tệp.'
      }
    ],
    keyTakeaways: [
      'Dùng class (.) cho các thành phần tái sử dụng nhiều nơi (nút bấm, thẻ card) và có thể gắn nhiều class lên cùng 1 thẻ; dùng id (#) cho thành phần duy nhất trên trang.',
      'Lớp giả dùng 1 dấu hai chấm (`:hover`, `:focus`, `:nth-child`) để chọn theo trạng thái/vị trí; lớp neo (`:link`, `:visited`, `:hover`, `:active`, `:target`) định kiểu cho thẻ neo <a> và điểm neo `#id`.',
      'Thứ tự ưu tiên từ cao xuống thấp: Inline (1000) > ID (100) > Class/Lớp giả (10) > Thẻ HTML/Phần tử giả (1).'
    ]
  },
  {
    id: 'css-6',
    track: 'css',
    order: 6,
    title: 'Định kiểu siêu liên kết',
    slug: 'dinh-kieu-sieu-lien-ket',
    description: 'Thiết lập các trạng thái liên kết :link, :visited, :hover, :focus, :active, nguyên tắc LoVe HAte và kỹ thuật biến thẻ a thành nút bấm chuyên nghiệp.',
    estimatedMinutes: 20,
    objectives: [
      'Hiểu rõ 5 trạng thái vòng đời của một siêu liên kết: :link, :visited, :hover, :focus, :active.',
      'Nắm vững quy tắc thứ tự khai báo chuẩn: LoVe HAte (Link - Visited - Hover - Active).',
      'Thiết kế nút bấm (Button Link) đẹp mắt với CSS bằng hiệu ứng chuyển động mượt transition.'
    ],
    sections: [
      {
        id: 'cac-trang-thai-link',
        title: '1. Năm trạng thái tương tác của thẻ neo <a>',
        paragraphs: [
          'Thẻ liên kết <a> (thẻ neo) là phần tử tương tác nhiều nhất trên web. CSS cung cấp các **lớp neo** (lớp giả cho thẻ neo) giúp thay đổi hình thức theo từng trạng thái tương tác của người dùng:'
        ],
        bulletPoints: [
          'a:link: Trạng thái liên kết bình thường khi chưa từng được nhấp chuột.',
          'a:visited: Trạng thái liên kết đã từng được người dùng truy cập trước đó (mặc định trình duyệt đổi sang màu tím).',
          'a:hover: Khi người dùng rê con trỏ chuột lướt qua liên kết.',
          'a:focus: Khi liên kết được chọn bằng bàn phím (nhấn phím Tab) - cực kỳ quan trọng cho tiêu chuẩn tiếp cận.',
          'a:active: Khoảnh khắc người dùng đang nhấn giữ chuột xuống trên liên kết.'
        ],
        example: {
          id: 'mini-css-link-states',
          title: 'Ví dụ: Các trạng thái lớp neo :link, :visited, :hover, :focus, :active',
          caption: 'Rê chuột, bấm phím Tab và nhấn giữ chuột lên liên kết để kiểm tra 5 trạng thái:',
          code: `<style>
  .lien-ket-mau:link { color: #2563eb; text-decoration: none; font-weight: 600; }
  .lien-ket-mau:visited { color: #7c3aed; }
  .lien-ket-mau:hover { color: #dc2626; text-decoration: underline; }
  .lien-ket-mau:focus { outline: 2px solid #f59e0b; outline-offset: 3px; border-radius: 3px; }
  .lien-ket-mau:active { color: #ffffff; background-color: #dc2626; padding: 2px 6px; }
</style>

<p>Hãy tương tác với liên kết sau: <a href="#test-link" class="lien-ket-mau">Khám phá bài học CSS</a></p>`,
          explanation: 'Khi rê chuột, chữ chuyển đỏ có gạch chân (`:hover`); khi bấm Tab, khung viền cam hiện lên (`:focus`); khi nhấn giữ chuột, nền đỏ chữ trắng xuất hiện (`:active`).'
        }
      },
      {
        id: 'quy-tac-love-hate',
        title: '2. Quy tắc thứ tự LoVe HAte và lớp neo :target',
        paragraphs: [
          'Để các trạng thái của thẻ neo hoạt động chính xác và không bị đè nhau, bạn BẮT BUỘC phải viết các quy tắc CSS theo đúng thứ tự kinh điển sau:',
          '1. L - :link',
          '2. V - :visited',
          '3. H - :hover',
          '4. A - :active',
          'Mẹo ghi nhớ từ tiếng Anh: LoVe HAte (Yêu - Ghét). Nếu bạn viết :hover trước :link, trạng thái hover sẽ bị mất tác dụng hoàn toàn! Ngoài ra, khi làm liên kết neo trong trang (`href="#muc-2"`), bạn có thể kết hợp lớp giả `:target` để làm sáng mục đích khi người dùng nhảy tới.'
        ],
        example: {
          id: 'mini-css-link-target',
          title: 'Ví dụ: Kết hợp liên kết neo #id với lớp giả :target',
          caption: 'Bấm vào một liên kết ở mục lục để thấy khung nội dung đích tự động sáng lên nhờ :target:',
          code: `<style>
  .muc-luc a:link, .muc-luc a:visited { color: #0369a1; text-decoration: none; margin-right: 10px; }
  .muc-luc a:hover { color: #0284c7; text-decoration: underline; }
  .ghi-chu { padding: 10px 14px; border: 1px solid #e2e8f0; border-radius: 8px; margin-top: 8px; }
  .ghi-chu:target { background-color: #ecfeff; border-color: #06b6d4; }
</style>

<div class="muc-luc">
  <a href="#luu-y-1">Xem Lưu ý 1</a>
  <a href="#luu-y-2">Xem Lưu ý 2</a>
</div>
<div id="luu-y-1" class="ghi-chu"><strong>Lưu ý 1:</strong> Đặt :link và :visited trước :hover và :active.</div>
<div id="luu-y-2" class="ghi-chu"><strong>Lưu ý 2:</strong> Lớp neo :target tự chọn phần tử có id trùng với #id trên địa chỉ.</div>`,
          explanation: 'Kết hợp bộ chọn lớp neo trên `<a>` cùng `:target` trên phần tử có `id` giúp điều hướng nội bộ vừa rõ ràng vừa trực quan.'
        },
        callout: {
          type: 'tip',
          title: 'Xóa gạch chân liên kết',
          content: 'Thẻ <a> mặc định có đường gạch chân màu xanh lam rất thô. Trong thiết kế hiện đại, ta dùng text-decoration: none; để xóa nó đi và chỉ hiện gạch chân khi người dùng rê chuột vào (:hover).'
        }
      },
      {
        id: 'bien-a-thanh-nut',
        title: '3. Biến liên kết thành nút bấm (Button Link) với transition',
        paragraphs: [
          'Bằng cách thêm padding, background-color, border-radius và display: inline-block, bạn có thể biến bất kỳ thẻ <a> nào thành một nút bấm tuyệt đẹp.',
          'Đặc biệt, thuộc tính transition: all 0.2s ease giúp màu sắc chuyển đổi êm ái, mượt mà thay vì giật cục.'
        ],
        example: {
          id: 'mini-css-link-button',
          title: 'Ví dụ: Biến thẻ <a> thành nút bấm hiện đại',
          caption: 'Dùng display: inline-block và transition để tạo nút bấm mượt mà từ thẻ liên kết:',
          code: `<style>
  .nut-link {
    display: inline-block;
    background-color: #059669;
    color: #ffffff;
    text-decoration: none;
    padding: 10px 18px;
    border-radius: 8px;
    font-weight: 600;
    transition: background-color 0.2s ease, transform 0.2s ease;
  }
  .nut-link:hover { background-color: #047857; transform: translateY(-2px); }
  .nut-link:active { transform: translateY(0); }
</style>

<a href="#bat-dau" class="nut-link">Đăng ký tham gia CLB →</a>`,
          explanation: 'Thuộc tính `display: inline-block` cho phép thẻ `<a>` nhận đầy đủ `padding` bốn chiều và hiệu ứng `transform` khi hover/active.'
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-dinh-kieu-link',
        title: 'Ví dụ: Thiết kế nút bấm hành động (CTA Button) từ thẻ <a>',
        description: 'Quan sát hiệu ứng đổi màu êm dịu khi rê chuột (:hover) và cảm giác nhấn lún xuống (:active).',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Định kiểu liên kết</title>
  <style>
    body { font-family: sans-serif; padding: 25px; }
    
    /* Liên kết dạng chữ trong bài viết */
    .link-van-ban {
      color: #2563eb;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s ease;
    }
    .link-van-ban:hover {
      color: #1d4ed8;
      text-decoration: underline;
    }

    /* Liên kết biến thành nút bấm sang trọng */
    .nut-bam {
      display: inline-block;
      background-color: #2563eb;
      color: #ffffff;
      text-decoration: none;
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: 600;
      box-shadow: 0 2px 4px rgba(37, 99, 235, 0.2);
      transition: all 0.2s ease;
    }
    /* Khi rê chuột qua nút */
    .nut-bam:hover {
      background-color: #1d4ed8;
      transform: translateY(-2px); /* Nhẹ nhàng nổi lên 2px */
      box-shadow: 0 4px 8px rgba(37, 99, 235, 0.3);
    }
    /* Khi đang bấm giữ chuột */
    .nut-bam:active {
      transform: translateY(0);    /* Trở về vị trí cũ tạo cảm giác nhấn */
    }
  </style>
</head>
<body>
  <h3>1. Liên kết văn bản thông thường</h3>
  <p>Đọc thêm tài liệu tại <a href="#" class="link-van-ban">Cổng thông tin Giáo dục THPT</a>.</p>

  <h3>2. Nút bấm kêu gọi hành động (Call To Action)</h3>
  <a href="#" class="nut-bam">Bắt đầu học ngay →</a>
</body>
</html>`,
        explanation: 'Hãy thử rê chuột và nhấp thử vào nút "Bắt đầu học ngay": Bạn sẽ thấy nút nhô lên nhẹ khi hover và lún xuống khi bấm chuột.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Khai báo sai thứ tự LoVe HAte khiến hiệu ứng :hover không xuất hiện.',
        cause: 'Viết a:hover trước a:link hoặc a:visited.',
        solution: 'Luôn tuân thủ thứ tự: :link -> :visited -> :hover -> :active.'
      },
      {
        mistake: 'Quên thuộc tính display: inline-block khi biến thẻ <a> thành nút.',
        cause: 'Thẻ <a> mặc định là phần tử inline nên không nhận chuẩn xác padding dọc và margin trên dưới.',
        solution: 'Thêm display: inline-block; để thẻ nhận đầy đủ kích thước padding và hiệu ứng transform.'
      }
    ],
    keyTakeaways: [
      'Ghi nhớ thần chú thứ tự khai báo: LoVe HAte (:link -> :visited -> :hover -> :active).',
      'Dùng text-decoration: none; để xóa gạch chân mặc định.',
      'Sử dụng transition để các hiệu ứng hover chuyển màu mượt mà, chuyên nghiệp.'
    ]
  },
  {
    id: 'css-7',
    track: 'css',
    order: 7,
    title: 'Định kiểu danh sách',
    slug: 'dinh-kieu-danh-sach',
    description: 'Xóa bỏ dấu chấm tròn mặc định với list-style-type: none, xóa padding thừa và biến danh sách thẻ ul thành thanh điều hướng ngang đẹp mắt.',
    estimatedMinutes: 20,
    objectives: [
      'Tùy biến biểu tượng gạch đầu dòng với thuộc tính list-style-type.',
      'Xóa bỏ khoảng cách thụt lề mặc định của thẻ <ul> bằng margin và padding: 0.',
      'Xây dựng thanh điều hướng (Navigation Bar) dạng ngang chuyên nghiệp từ danh sách <ul>.'
    ],
    sections: [
      {
        id: 'list-style-type',
        title: '1. Tùy biến dấu đầu dòng: list-style-type',
        paragraphs: [
          'Thẻ <ul> và <ol> có thể thay đổi kiểu ký hiệu hiển thị ở đầu mỗi mục thông qua thuộc tính list-style-type:'
        ],
        bulletPoints: [
          'disc: Dấu chấm tròn đặc (mặc định của <ul>).',
          'circle: Vòng tròn rỗng.',
          'square: Ô vuông nhỏ đặc.',
          'decimal: Đánh số 1, 2, 3 (mặc định của <ol>).',
          'none: ẨN HOÀN TOÀN dấu đầu dòng (đây là giá trị phổ biến nhất khi dùng làm menu).'
        ]
      },
      {
        id: 'menu-ngang-tu-ul',
        title: '2. Tạo thanh điều hướng (Menu) ngang từ danh sách <ul>',
        paragraphs: [
          'Tại sao các lập trình viên chuyên nghiệp luôn dùng thẻ <ul> để làm menu trang web? Vì về mặt ngữ nghĩa (Semantics), menu chính là một "danh sách các đường liên kết".',
          'Quy trình chuẩn để biến <ul> thành menu ngang:',
          '1. Đặt list-style: none; để bỏ các dấu chấm tròn.',
          '2. Đặt margin: 0; padding: 0; để xóa khoảng thụt lề mặc định của trình duyệt.',
          '3. Áp dụng display: flex; trên thẻ <ul> để các mục con <li> tự động xếp thành hàng ngang.'
        ]
      }
    ],
    codeExamples: [
      {
        id: 'vd-menu-ngang',
        title: 'Ví dụ: Thanh điều hướng trang web hoàn chỉnh',
        description: 'Chuyển đổi danh sách <ul> thành thanh Menu ngang với hiệu ứng đổi màu khi chọn.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Menu điều hướng ngang</title>
  <style>
    body { font-family: sans-serif; margin: 0; padding: 20px; background: #f1f5f9; }
    
    /* Thanh menu cha */
    .thanh-menu {
      background-color: #1e40af; /* Xanh dương đậm */
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    /* Danh sách ul */
    .danh-sach-menu {
      list-style-type: none; /* Bỏ chấm tròn */
      margin: 0;
      padding: 0;
      display: flex;         /* Xếp thành hàng ngang */
    }
    
    /* Từng liên kết trong menu */
    .danh-sach-menu li a {
      display: block;
      color: #ffffff;
      text-decoration: none;
      padding: 14px 20px;
      font-weight: 500;
      transition: background-color 0.2s;
    }
    
    /* Hiệu ứng khi rê chuột */
    .danh-sach-menu li a:hover {
      background-color: #1d4ed8;
    }
    
    /* Mục đang được chọn kích hoạt */
    .danh-sach-menu li a.active {
      background-color: #0f172a; /* Xanh đen */
      border-bottom: 3px solid #60a5fa;
    }
  </style>
</head>
<body>
  <nav class="thanh-menu">
    <ul class="danh-sach-menu">
      <li><a href="#" class="active">Trang chủ</a></li>
      <li><a href="#">Giới thiệu</a></li>
      <li><a href="#">Khóa học HTML</a></li>
      <li><a href="#">Khóa học CSS</a></li>
      <li><a href="#">Liên hệ</a></li>
    </ul>
  </nav>
</body>
</html>`,
        explanation: 'Nhìn vào mã nguồn: Danh sách <ul> đã hoàn toàn biến mất dấu chấm tròn và xếp thẳng hàng ngang thành một thanh menu vô cùng bắt mắt.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Quên reset margin: 0; padding: 0; trên thẻ <ul> khiến menu bị thụt lề sang phải.',
        cause: 'Mọi trình duyệt mặc định đặt padding-left: 40px cho thẻ <ul>.',
        solution: 'Luôn viết margin: 0; padding: 0; trên danh sách khi làm menu.'
      }
    ],
    keyTakeaways: [
      'list-style-type: none giúp loại bỏ hoàn toàn các dấu đầu dòng mặc định.',
      'Sử dụng display: flex trên thẻ <ul> là phương pháp hiện đại và nhanh nhất để dàn menu hàng ngang.',
      'Luôn bọc menu trong thẻ ngữ nghĩa <nav> để chuẩn hóa cấu trúc.'
    ]
  },
  {
    id: 'css-8',
    track: 'css',
    order: 8,
    title: 'Định kiểu bảng',
    slug: 'dinh-kieu-bang',
    description: 'Biến bảng HTML thô kệch thành bảng số liệu chuyên nghiệp: border-collapse, padding ô, kẻ sọc ngựa vằn zebra striping và khung cuộn chống tràn mobile.',
    estimatedMinutes: 20,
    objectives: [
      'Khắc phục viền đôi mặc định xấu xí của bảng bằng border-collapse: collapse.',
      'Tạo hiệu ứng kẻ sọc so le (Zebra Striping) bằng bộ chọn giả lập :nth-child(even).',
      'Định kiểu responsive cuộn ngang để bảng không làm vỡ màn hình điện thoại.'
    ],
    sections: [
      {
        id: 'border-collapse',
        title: '1. Cứu tinh của bảng: border-collapse: collapse',
        paragraphs: [
          'Theo mặc định của HTML, các ô bảng có khoảng trống nhỏ ở giữa, tạo thành các đường viền kép (double border) rất thô.',
          'Thuộc tính border-collapse: collapse; yêu cầu trình duyệt gộp các đường viền sát lại thành một đường viền đơn thanh lịch duy nhất. Đây là thuộc tính luôn luôn phải có khi định kiểu bảng.'
        ]
      },
      {
        id: 'zebra-striping',
        title: '2. Kỹ thuật kẻ sọc so le (Zebra Striping)',
        paragraphs: [
          'Đối với các bảng có hàng chục hàng dữ liệu, người đọc rất dễ bị hoa mắt nhìn nhầm từ hàng này sang hàng khác.',
          'Để khắc phục, ta áp dụng màu nền xen kẽ (Zebra Striping) bằng bộ chọn CSS cực kỳ tiện lợi:',
          'tbody tr:nth-child(even) { background-color: #f8fafc; }',
          '(Áp dụng màu xám nhẹ cho các hàng chẵn 2, 4, 6, 8...).'
        ]
      },
      {
        id: 'bang-responsive-mobile',
        title: '3. Chống tràn bảng trên màn hình điện thoại di động',
        paragraphs: [
          'Bảng dữ liệu nhiều cột thường rất rộng. Nếu mở trên điện thoại, bảng sẽ đè tràn ra ngoài màn hình.',
          'Giải pháp tiêu chuẩn: Gói thẻ <table> bên trong một thẻ <div style="overflow-x: auto;">. Khi màn hình nhỏ, phần bảng sẽ xuất hiện thanh cuộn ngang mềm mại mà không làm vỡ toàn bộ trang web.'
        ]
      }
    ],
    codeExamples: [
      {
        id: 'vd-dinh-kieu-bang',
        title: 'Ví dụ: Bảng điểm danh học sinh hiện đại',
        description: 'Bảng hoàn chỉnh với tiêu đề xanh, kẻ sọc xen kẽ và hiệu ứng rê chuột nổi bật từng hàng.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Bảng điểm đẹp với CSS</title>
  <style>
    body { font-family: sans-serif; padding: 20px; background: #f8fafc; }
    
    /* Vùng chứa cuộn ngang chống tràn mobile */
    .bang-cuon-wrapper {
      overflow-x: auto;
      border-radius: 8px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
    }
    
    table {
      width: 100%;
      border-collapse: collapse; /* Gộp viền đơn */
      background: white;
      font-size: 15px;
    }
    
    th, td {
      padding: 12px 16px;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }
    
    /* Hàng tiêu đề chính */
    th {
      background-color: #2563eb;
      color: white;
      font-weight: 600;
      text-transform: uppercase;
      font-size: 13px;
      letter-spacing: 0.5px;
    }
    
    /* Kẻ sọc ngựa vằn xen kẽ */
    tbody tr:nth-child(even) {
      background-color: #f8fafc;
    }
    
    /* Hiệu ứng rê chuột highlight hàng */
    tbody tr:hover {
      background-color: #eff6ff;
    }
  </style>
</head>
<body>
  <h2>DANH SÁCH THÀNH VIÊN ĐỘI TUYỂN TIN HỌC</h2>
  <div class="bang-cuon-wrapper">
    <table>
      <thead>
        <tr>
          <th>STT</th>
          <th>Họ và Tên</th>
          <th>Lớp</th>
          <th>Điểm Lý Thuyết</th>
          <th>Điểm Thực Hành</th>
          <th>Kết Quả</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Nguyễn Văn An</td>
          <td>12A1</td>
          <td>9.5</td>
          <td>10.0</td>
          <td><strong>Đạt</strong></td>
        </tr>
        <tr>
          <td>2</td>
          <td>Trần Thị Mai</td>
          <td>12A2</td>
          <td>9.0</td>
          <td>9.5</td>
          <td><strong>Đạt</strong></td>
        </tr>
        <tr>
          <td>3</td>
          <td>Lê Hoàng Long</td>
          <td>12A1</td>
          <td>8.5</td>
          <td>9.0</td>
          <td><strong>Đạt</strong></td>
        </tr>
      </tbody>
    </table>
  </div>
</body>
</html>`,
        explanation: 'Nhìn vào bảng: Viền đơn thanh thoát, hàng tiêu đề màu xanh chữ trắng nổi bật và khi rê chuột qua từng hàng sẽ đổi sang màu xanh nhạt rất dịu mắt.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Quên thuộc tính border-collapse: collapse; làm bảng có 2 viền song song nhau.',
        cause: 'Mặc định của trình duyệt là border-collapse: separate.',
        solution: 'Luôn khai báo border-collapse: collapse; đầu tiên khi định dạng bảng.'
      }
    ],
    keyTakeaways: [
      'border-collapse: collapse là thuộc tính bắt buộc số một của bảng.',
      'Sử dụng :nth-child(even) để tự động tạo kẻ sọc so le giúp bảng dễ theo dõi.',
      'Luôn bọc bảng trong khối overflow-x: auto để hỗ trợ hiển thị mượt mà trên điện thoại.'
    ]
  },
  {
    id: 'css-9',
    track: 'css',
    order: 9,
    title: 'Định kiểu div và bố cục Flexbox',
    slug: 'dinh-kieu-phan-tu-div-de-tao-bo-cuc',
    description: 'Sử dụng khối đa năng div, phân biệt display block/inline/inline-block, làm chủ toàn diện mô hình dàn trang Flexbox (Container & Items: trục chính, trục phụ, flex-direction, justify-content, align-items, flex-wrap, flex, order) và giới thiệu CSS Grid.',
    estimatedMinutes: 30,
    objectives: [
      'Hiểu bản chất của thẻ <div> và phân biệt rõ display: block, inline, inline-block, none.',
      'Nắm vững khái niệm Trục chính (Main Axis) và Trục phụ (Cross Axis) trong Flexbox.',
      'Làm chủ thuộc tính vùng chứa cha (flex-direction, justify-content, align-items, flex-wrap, gap) và phần tử con (flex, align-self, order).',
      'Hiểu cách tạo lưới hai chiều nhanh gọn với CSS Grid thông qua grid-template-columns.'
    ],
    sections: [
      {
        id: 'the-div-va-display',
        title: '1. Thẻ <div> và các chế độ hiển thị (display)',
        paragraphs: [
          'Thẻ <div> (viết tắt của Division) là một phần tử khối thuần túy, dùng để gom nhóm các phần tử và chia vùng bố cục trang web.',
          'Mỗi thẻ HTML đều có thuộc tính display mặc định quy định cách nó chiếm chỗ trên màn hình:'
        ],
        table: {
          caption: 'So sánh các giá trị display cơ bản',
          headers: ['Giá trị', 'Thẻ mặc định tiêu biểu', 'Hành vi hiển thị', 'Đặt được width / height?'],
          rows: [
            ['`block`', '`<div>`, `<p>`, `<h1>`', 'Luôn xuống dòng mới, chiếm hết 100% chiều ngang', 'Có'],
            ['`inline`', '`<span>`, `<a>`, `<strong>`', 'Nằm cùng hàng, chỉ rộng vừa khít nội dung', 'Không'],
            ['`inline-block`', '`(tùy biến bằng CSS)`', 'Nằm cùng hàng như `inline` nhưng chỉnh được kích thước như `block`', 'Có'],
            ['`none`', '`(ẩn phần tử)`', 'Ẩn hoàn toàn phần tử và không chiếm chỗ trên trang', '—']
          ]
        },
        example: {
          id: 'mini-css-display',
          title: 'Ví dụ: So sánh display: block, inline và inline-block',
          caption: 'Quan sát cách 3 hộp thẻ <span> thay đổi hành vi khi đổi giá trị display:',
          code: `<style>
  .box { background: #dbeafe; border: 1px solid #2563eb; padding: 6px; margin: 4px; width: 140px; }
  .d-block { display: block; }
  .d-inline { display: inline; background: #fef3c7; border-color: #d97706; }
  .d-inline-block { display: inline-block; background: #dcfce7; border-color: #16a34a; }
</style>

<span class="box d-block">display: block (rộng 140px, tự xuống dòng)</span>
<span class="box d-inline">display: inline (bỏ qua width 140px)</span>
<span class="box d-inline-block">inline-block 1 (140px)</span>
<span class="box d-inline-block">inline-block 2 (140px)</span>`,
          explanation: 'Các thẻ `inline-block` vừa xếp cạnh nhau trên cùng một hàng, vừa giữ đúng chiều rộng `140px`; còn `inline` phớt lờ thuộc tính `width`.'
        }
      },
      {
        id: 'flexbox-hien-dai',
        title: '2. Flexbox (Phần 1): Trục chính, trục phụ và Vùng chứa cha (Flex Container)',
        paragraphs: [
          'Flexbox (Flexible Box Layout) là mô hình dàn trang 1 chiều linh hoạt nhất hiện nay. Khi khai báo `display: flex;` cho **phần tử cha (Flex Container)**, tất cả phần tử con trực tiếp bên trong trở thành **Flex Items**.',
          'Bí quyết làm chủ Flexbox là hiểu **2 trục tọa độ**: mặc định **Trục chính (Main Axis)** nằm ngang từ trái sang phải (`flex-direction: row`), còn **Trục phụ (Cross Axis)** vuông góc theo chiều dọc từ trên xuống dưới. Nếu đổi `flex-direction: column`, hai trục này hoán đổi cho nhau!'
        ],
        table: {
          caption: 'Các thuộc tính Flexbox cốt lõi trên phần tử cha (Container)',
          headers: ['Thuộc tính', 'Giá trị phổ biến', 'Ý nghĩa'],
          rows: [
            ['`display`', '`flex`, `inline-flex`', 'Kích hoạt chế độ Flexbox cho phần tử cha'],
            ['`flex-direction`', '`row` (ngang), `column` (dọc), `row-reverse`', 'Chọn hướng của Trục chính (hàng ngang hoặc cột dọc)'],
            ['`justify-content`', '`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`', 'Căn chỉnh và phân bổ khoảng trống dọc theo **Trục chính**'],
            ['`align-items`', '`stretch`, `center`, `flex-start`, `flex-end`', 'Căn chỉnh vị trí các phần tử con theo **Trục phụ**'],
            ['`flex-wrap`', '`nowrap` (mặc định), `wrap`', 'Cho phép phần tử con tự rớt xuống dòng khi hết chiều ngang'],
            ['`gap`', '`12px`, `1rem`, `12px 20px`', 'Khoảng cách trống giữa các phần tử con (không cần margin thủ công)']
          ]
        },
        example: {
          id: 'mini-css-flex-container',
          title: 'Ví dụ: Căn chỉnh thanh điều hướng & căn giữa hoàn hảo với Flexbox',
          caption: 'Dùng justify-content: space-between để đẩy 2 nhóm sang 2 đầu và align-items: center để căn giữa dọc:',
          code: `<style>
  .thanh-nav {
    display: flex;
    justify-content: space-between; /* Đẩy logo sang trái, menu sang phải */
    align-items: center;            /* Căn giữa theo chiều dọc */
    flex-wrap: wrap;
    gap: 12px;
    background: #1e3a8a;
    color: white;
    padding: 12px 18px;
    border-radius: 8px;
  }
  .nhom-nut { display: flex; gap: 10px; }
  .nhom-nut span { background: #3b82f6; padding: 6px 12px; border-radius: 6px; font-size: 14px; }

  .khung-giua {
    display: flex;
    justify-content: center; /* Giữa ngang */
    align-items: center;     /* Giữa dọc */
    height: 110px;
    margin-top: 12px;
    background: #eff6ff;
    border: 2px dashed #3b82f6;
    border-radius: 8px;
  }
</style>

<div class="thanh-nav">
  <strong>CLB Tin Học</strong>
  <div class="nhom-nut"><span>Trang chủ</span><span>Bài học</span><span>Liên hệ</span></div>
</div>
<div class="khung-giua"><strong>Căn giữa tuyệt đối ngang & dọc chỉ với 3 dòng Flexbox!</strong></div>`,
          explanation: 'Kết hợp `display: flex`, `justify-content: center` và `align-items: center` là công thức ngắn gọn nhất để căn giữa một khối theo cả chiều ngang lẫn chiều dọc.'
        }
      },
      {
        id: 'flexbox-items',
        title: '3. Flexbox (Phần 2): Co giãn và sắp xếp Phần tử con (Flex Items)',
        paragraphs: [
          'Ngoài việc điều khiển ở thẻ cha, Flexbox còn cho phép bạn đặt thuộc tính trực tiếp lên từng **phần tử con (Flex Item)** để chia tỷ lệ độ rộng, thay đổi thứ tự hoặc căn lề riêng:'
        ],
        table: {
          caption: 'Các thuộc tính Flexbox áp dụng cho phần tử con (Flex Items)',
          headers: ['Thuộc tính', 'Giá trị mẫu', 'Ý nghĩa'],
          rows: [
            ['`flex-grow`', '`0` (mặc định), `1`, `2`', 'Hệ số chia thêm phần không gian trống còn dư (ví dụ `flex-grow: 2` nhận phần dư gấp đôi `1`)'],
            ['`flex-shrink`', '`1` (mặc định), `0`', 'Khả năng co lại khi thiếu chỗ (`0` = giữ nguyên, không cho bị bóp méo)'],
            ['`flex-basis`', '`auto`, `200px`, `30%`', 'Kích thước khởi điểm mong muốn của item trước khi chia khoảng trống'],
            ['`flex` (viết tắt)', '`flex: 1;` hoặc `flex: 1 1 250px;`', 'Gộp `flex-grow`, `flex-shrink` và `flex-basis` trên 1 dòng gọn gàng'],
            ['`align-self`', '`flex-start`, `center`, `flex-end`', 'Cho phép 1 item con tự căn lề riêng theo trục phụ, ghi đè `align-items` của cha'],
            ['`order`', '`-1`, `0` (mặc định), `1`, `2`', 'Đổi thứ tự hiển thị của item mà không cần sửa thứ tự thẻ HTML']
          ]
        },
        example: {
          id: 'mini-css-flex-items',
          title: 'Ví dụ: Chia tỷ lệ cột bằng flex và đổi vị trí bằng order, align-self',
          caption: 'Quan sát cách flex: 2 rộng gấp đôi flex: 1 và order: -1 đưa phần tử lên đầu:',
          code: `<style>
  .hang-flex {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    height: 110px;
    background: #f1f5f9;
    padding: 10px;
    border-radius: 8px;
  }
  .cot { background: #ffffff; border: 1px solid #cbd5e1; padding: 10px; border-radius: 6px; }
  .cot-1 { flex: 1; }
  .cot-2 { flex: 2; background: #dbeafe; border-color: #3b82f6; } /* Rộng gấp đôi .cot-1 */
  .cot-3 { flex: 1; align-self: flex-end; order: -1; background: #fef3c7; border-color: #d97706; }
</style>

<div class="hang-flex">
  <div class="cot cot-1">Cột 1 (flex: 1)</div>
  <div class="cot cot-2">Cột 2 (flex: 2 — chiếm không gian lớn hơn)</div>
  <div class="cot cot-3">Cột 3 (order: -1 lên đầu & align-self: flex-end xuống đáy)</div>
</div>`,
          explanation: 'Dù Cột 3 được viết cuối cùng trong HTML, thuộc tính `order: -1` đã đưa nó lên vị trí đầu tiên bên trái, còn `align-self: flex-end` giúp nó tự hạ xuống đáy khung cha.'
        }
      },
      {
        id: 'gioi-thieu-grid',
        title: '4. Giới thiệu sơ lược CSS Grid (Lưới 2 chiều)',
        paragraphs: [
          'Nếu Flexbox giỏi dàn các phần tử theo 1 chiều (1 hàng hoặc 1 cột tự xuống dòng), thì **CSS Grid** là chuyên gia dàn bố cục cả **hàng và cột cùng lúc (2 chiều)**.',
          'Cú pháp chia lưới 3 cột bằng nhau siêu nhanh: `display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;` (trong đó `1fr` nghĩa là 1 phần bằng nhau của không gian còn lại).'
        ],
        example: {
          id: 'mini-css-grid',
          title: 'Ví dụ: Lưới 3 cột đều nhau với CSS Grid',
          caption: 'Chỉ cần 3 dòng CSS trên phần tử cha để tạo lưới thẻ 2 chiều ngay hàng thẳng lối:',
          code: `<style>
  .luoi-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr); /* 3 cột rộng bằng nhau */
    gap: 12px;
  }
  .o-grid {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-top: 3px solid #0284c7;
    padding: 12px;
    border-radius: 6px;
    text-align: center;
  }
</style>

<div class="luoi-grid">
  <div class="o-grid">Ô 1</div>
  <div class="o-grid">Ô 2</div>
  <div class="o-grid">Ô 3</div>
  <div class="o-grid">Ô 4</div>
  <div class="o-grid">Ô 5</div>
  <div class="o-grid">Ô 6</div>
</div>`,
          explanation: '`repeat(3, 1fr)` tự chia không gian thành 3 cột bằng nhau; khi có 6 phần tử con, CSS Grid tự động xếp thành 2 hàng × 3 cột cân đối.'
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-bo-cuc-flexbox',
        title: 'Ví dụ: Dàn bố cục 3 cột thẻ tính năng bằng Flexbox',
        description: 'Tạo lưới 3 thẻ bài viết tự động dàn đều và căn giữa đẹp mắt.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Bố cục Flexbox</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: sans-serif; padding: 20px; background: #f8fafc; }
    
    /* Vùng chứa cha bật Flexbox */
    .luoi-the {
      display: flex;
      gap: 20px;               /* Khoảng cách giữa 3 cột */
      flex-wrap: wrap;         /* Tự xuống dòng trên màn hình nhỏ */
    }
    
    /* Từng cột con */
    .the-mon-hoc {
      flex: 1 1 250px;         /* Co giãn linh hoạt, rộng tối thiểu 250px */
      background: white;
      padding: 20px;
      border-radius: 8px;
      border-top: 4px solid #2563eb;
      box-shadow: 0 2px 4px rgba(0,0,0,0.06);
    }
    
    .the-mon-hoc h3 { margin-top: 0; color: #1e40af; }
    .the-mon-hoc p { color: #64748b; line-height: 1.5; font-size: 14px; }
  </style>
</head>
<body>
  <h2>LỘ TRÌNH 3 PHÂN HỆ HỌC TẬP</h2>
  <div class="luoi-the">
    <div class="the-mon-hoc">
      <h3>1. HTML Cơ Bản</h3>
      <p>Học cách xây dựng bộ khung, tạo tiêu đề, đoạn văn, bảng biểu và biểu mẫu nhập liệu.</p>
    </div>
    <div class="the-mon-hoc">
      <h3>2. CSS Giao Diện</h3>
      <p>Trang trí màu sắc, căn lề, định kiểu chữ, thiết kế bố cục Flexbox và Responsive.</p>
    </div>
    <div class="the-mon-hoc">
      <h3>3. JavaScript Tương Tác</h3>
      <p>Xử lý sự kiện bấm chuột, kiểm tra dữ liệu form và thay đổi giao diện động qua DOM.</p>
    </div>
  </div>
</body>
</html>`,
        explanation: 'Nhìn vào 3 thẻ: Cả 3 thẻ tự động chia đều khoảng trống và xếp thành hàng ngang nhờ display: flex và gap: 20px.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Dùng thuộc tính float: left; lỗi thời để chia cột.',
        cause: 'Đọc phải các giáo trình cũ từ chục năm trước.',
        solution: 'Hiện nay tuyệt đối dùng display: flex hoặc display: grid để chia cột bố cục, vừa đơn giản vừa không bị lỗi vỡ khung.'
      },
      {
        mistake: 'Bật `display: flex` nhưng quên thêm `flex-wrap: wrap` cho danh sách nhiều thẻ.',
        cause: 'Mặc định Flexbox dùng `flex-wrap: nowrap`, ép mọi phần tử con dính trên một hàng và bị tràn ra ngoài màn hình điện thoại.',
        solution: 'Thêm `flex-wrap: wrap;` (kết hợp `flex: 1 1 250px;`) để các thẻ tự động xuống dòng khi không đủ chỗ.'
      }
    ],
    keyTakeaways: [
      'Thẻ <div> là công cụ cốt lõi để gom nhóm và xây dựng bố cục trang web.',
      'Trong Flexbox: thuộc tính cha (`flex-direction`, `justify-content`, `align-items`, `flex-wrap`, `gap`) điều khiển toàn hàng/cột; thuộc tính con (`flex`, `align-self`, `order`) tinh chỉnh từng item.',
      'CSS Grid (`display: grid; grid-template-columns: ...`) mạnh mẽ khi cần chia lưới 2 chiều cả hàng lẫn cột.'
    ]
  },
  {
    id: 'css-10',
    track: 'css',
    order: 10,
    title: 'Định kiểu biểu mẫu',
    slug: 'dinh-kieu-bieu-mau',
    description: 'Lột xác biểu mẫu HTML: chuẩn hóa ô nhập input, textarea, select, trạng thái :focus viền sáng, thiết kế nút bấm và thông báo lỗi trực quan.',
    estimatedMinutes: 25,
    objectives: [
      'Chuẩn hóa kích thước và đường viền cho các thẻ input, select, textarea.',
      'Làm chủ trạng thái :focus để tạo viền sáng hỗ trợ tiếp cận (Accessibility).',
      'Định kiểu các thông báo lỗi kiểm tra dữ liệu rõ ràng, chuyên nghiệp.'
    ],
    sections: [
      {
        id: 'chuan-hoa-input',
        title: '1. Chuẩn hóa ô nhập liệu: width 100% và padding',
        paragraphs: [
          'Biểu mẫu HTML mặc định có các ô nhập rất ngắn và đường viền chìm 3D cũ kỹ. Để biến thành giao diện hiện đại:',
          '1. Đặt width: 100%; và box-sizing: border-box; để ô nhập lấp đầy chiều rộng vùng chứa.',
          '2. Thêm padding: 10px 14px; để khoảng cách gõ chữ rộng rãi, ngón tay dễ chạm trên điện thoại.',
          '3. Thay viền bằng border: 1px solid #cbd5e1; và border-radius: 6px; bo góc nhẹ nhàng.'
        ]
      },
      {
        id: 'focus-outline',
        title: '2. Trạng thái nhận tiêu điểm: :focus',
        paragraphs: [
          'Khi người dùng nhấp chuột hoặc dùng phím Tab di chuyển vào ô nhập, trình duyệt kích hoạt trạng thái :focus.',
          'Hãy tạo hiệu ứng viền xanh sáng: outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);. Hiệu ứng này giúp người dùng biết ngay mình đang gõ ở ô nào.'
        ],
        callout: {
          type: 'warning',
          title: 'Cấm xóa outline mà không thay thế',
          content: 'Nhiều người viết outline: none; rồi để mặc không làm gì. Điều này khiến người khuyết tật dùng phím Tab hoàn toàn mất dấu không biết con trỏ đang ở đâu!'
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-form-dep',
        title: 'Ví dụ: Form đăng nhập chuẩn thiết kế hiện đại',
        description: 'Bố cục nhãn gọn gàng, ô nhập có focus viền xanh và nút bấm nổi bật.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Biểu mẫu hiện đại</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: sans-serif; background: #f8fafc; padding: 30px; }
    
    .khung-form {
      max-width: 380px;
      margin: 0 auto;
      background: white;
      padding: 24px;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      border: 1px solid #e2e8f0;
    }
    
    .dong-nhap {
      margin-bottom: 16px;
    }
    
    label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      color: #334155;
      margin-bottom: 6px;
    }
    
    input[type="text"], input[type="password"] {
      width: 100%;
      padding: 10px 12px;
      font-size: 15px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      transition: all 0.2s;
    }
    
    /* Hiệu ứng viền sáng khi bấm vào ô */
    input:focus {
      outline: none;
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
    }
    
    button {
      width: 100%;
      background: #2563eb;
      color: white;
      border: none;
      padding: 12px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 6px;
      cursor: pointer;
      transition: background 0.2s;
    }
    button:hover { background: #1d4ed8; }
  </style>
</head>
<body>
  <div class="khung-form">
    <h3 style="margin-top:0; color:#1e293b; text-align:center;">ĐĂNG NHẬP HỆ THỐNG</h3>
    <form onsubmit="alert('Đã nhấn Đăng nhập!'); return false;">
      <div class="dong-nhap">
        <label for="tk">Tài khoản học sinh:</label>
        <input type="text" id="tk" placeholder="Nhập mã học sinh...">
      </div>
      <div class="dong-nhap">
        <label for="mk">Mật khẩu:</label>
        <input type="password" id="mk" placeholder="Nhập mật khẩu...">
      </div>
      <button type="submit">Đăng nhập ngay</button>
    </form>
  </div>
</body>
</html>`,
        explanation: 'Thử nhấp chuột vào ô "Tài khoản học sinh": Bạn sẽ thấy vòng viền sáng xanh (#2563eb) xuất hiện rất tinh tế.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Để nhãn label nằm ngang dính liền với ô input khiến giao diện bị méo khi xem trên điện thoại.',
        cause: 'Mặc định thẻ <label> là phần tử inline.',
        solution: 'Đặt display: block; trên thẻ <label> để nhãn nằm riêng một dòng phía trên ô nhập.'
      }
    ],
    keyTakeaways: [
      'Đặt width: 100% và padding thoải mái cho các ô nhập input/select/textarea.',
      'Tùy biến trạng thái :focus với viền sáng rõ nét để tăng trải nghiệm người dùng.',
      'Sử dụng nhãn label rõ ràng với display: block nằm phía trên ô nhập liệu.'
    ]
  },
  {
    id: 'css-11',
    track: 'css',
    order: 11,
    title: 'Triển khai website lên máy chủ',
    slug: 'trien-khai-website-len-may-chu',
    description: 'Tìm hiểu quy trình đưa website tĩnh lên hosting (GitHub Pages, Netlify, Vercel), chuẩn hóa đường dẫn tài nguyên và các bước kiểm tra sau triển khai.',
    estimatedMinutes: 25,
    objectives: [
      'Phân biệt rõ: Triển khai website (Deploy) là quy trình xuất bản sản phẩm lên mạng Internet, KHÔNG PHẢI là một tính năng hay thuộc tính của CSS.',
      'Nắm vững cấu trúc thư mục chuẩn của website tĩnh trước khi đưa lên máy chủ.',
      'Hiểu quy tắc kiểm tra đường dẫn tương đối để tránh lỗi mất ảnh, mất file CSS khi xuất bản.'
    ],
    sections: [
      {
        id: 'trien-khai-la-gi',
        title: '1. Khái niệm cốt lõi: Triển khai website (Web Deployment) là gì?',
        paragraphs: [
          'Sau khi bạn đã viết xong các file HTML, CSS và JavaScript trên máy tính cá nhân của mình, chỉ có duy nhất bạn mới xem được trang web đó.',
          'Để thầy cô, bạn bè và mọi người khắp nơi trên thế giới có thể truy cập được thông qua một đường link (ví dụ: https://ten-cua-ban.github.io), bạn phải thực hiện bước Triển khai website (Deploy / Publish).',
          'Triển khai là việc sao chép toàn bộ các tệp tin mã nguồn lên một Máy chủ Web (Web Server / Web Hosting) hoạt động 24/7 và kết nối liên tục với Internet.'
        ],
        callout: {
          type: 'warning',
          title: 'Lưu ý phân biệt kiến thức quan trọng',
          content: 'Triển khai website là một BƯỚC QUY TRÌNH KỸ THUẬT trong phát triển phần mềm, hoàn toàn KHÔNG PHẢI là một câu lệnh, thuộc tính hay tính năng của ngôn ngữ CSS.'
        }
      },
      {
        id: 'cau-truc-chuan-tinh',
        title: '2. Cấu trúc thư mục chuẩn trước khi triển khai',
        paragraphs: [
          'Máy chủ web chỉ nhận diện và tự động mở trang web nếu bạn sắp xếp tệp tin đúng quy chuẩn quốc tế sau:'
        ],
        bulletPoints: [
          'index.html: BẮT BUỘC phải nằm ngay ở thư mục gốc (Root folder), không được giấu bên trong bất kỳ thư mục con nào.',
          'css/: Thư mục con chứa các file định dạng như style.css.',
          'js/: Thư mục con chứa các file kịch bản tương tác như app.js.',
          'images/ hoặc img/: Thư mục con chứa hình ảnh, logo, biểu tượng.'
        ]
      },
      {
        id: 'kiem-tra-sau-trien-khai',
        title: '3. Các dịch vụ hosting miễn phí và quy trình kiểm tra',
        paragraphs: [
          'Học sinh THPT có thể xuất bản trang web của mình hoàn toàn miễn phí thông qua các nền tảng lưu trữ tĩnh uy tín hàng đầu thế giới:',
          '1. GitHub Pages: Tích hợp sẵn với kho mã nguồn GitHub, rất phù hợp cho học sinh thực hành.',
          '2. Vercel & Netlify: Chỉ cần kéo thả thư mục dự án là có ngay trang web trực tuyến trong 30 giây.'
        ],
        table: {
          caption: 'Bảng kiểm tra (Checklist) trước và sau khi triển khai',
          headers: ['Hạng mục', 'Cách kiểm tra', 'Nguyên nhân nếu lỗi'],
          rows: [
            ['Trang chủ 404 Not Found', 'Mở đường link chính', 'File trang chủ đặt tên sai (phải là index.html viết thường)'],
            ['Mất toàn bộ màu sắc CSS', 'Trang web trơ trụi chữ đen nền trắng', 'Đường dẫn <link href="..."> bị sai hoặc dùng đường dẫn tuyệt đối ổ C:\\'],
            ['Ảnh bị vỡ logo dấu X đỏ', 'Xem các thẻ <img>', 'Tên tệp ảnh phân biệt chữ hoa/thường (anh1.PNG khác anh1.png trên máy chủ Linux)'],
            ['Lỗi vỡ giao diện trên điện thoại', 'Mở link trên điện thoại', 'Quên thẻ <meta name="viewport" ...> trong phần <head>']
          ]
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-kiem-tra-deploy',
        title: 'Minh họa: Cấu trúc đường dẫn chuẩn an toàn khi triển khai',
        description: 'Ví dụ đường dẫn tương đối chuẩn xác không bao giờ bị hỏng khi đưa lên mạng.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Trang web sẵn sàng triển khai</title>
  
  <!-- ĐÚNG: Đường dẫn tương đối từ thư mục gốc -->
  <!-- <link rel="stylesheet" href="css/style.css"> -->
  
  <!-- SAI: Tuyệt đối không dùng đường dẫn máy tính cá nhân như dưới đây: -->
  <!-- <link rel="stylesheet" href="C:/Users/DELL/Desktop/style.css"> -->
</head>
<body style="font-family: sans-serif; padding: 20px; line-height: 1.6;">
  <h2 style="color: #16a34a;">✓ Trang web đã sẵn sàng đưa lên Hosting!</h2>
  <p>Quy trình kiểm tra 3 bước:</p>
  <ol>
    <li>Tên file chính là <strong>index.html</strong> (chữ thường).</li>
    <li>Đường dẫn ảnh và CSS đều dùng đường dẫn tương đối (ví dụ: <code>css/style.css</code>).</li>
    <li>Đã có thẻ meta viewport để hiển thị đẹp trên điện thoại.</li>
  </ol>
</body>
</html>`,
        explanation: 'Mọi đường dẫn tài nguyên đều phải là đường dẫn tương đối trong dự án để máy chủ web có thể định tuyến chính xác.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Tưởng rằng triển khai web là một câu lệnh CSS.',
        cause: 'Hiểu nhầm tên bài học trong danh mục.',
        solution: 'Ghi nhớ triển khai là việc đưa sản phẩm lên môi trường truy cập Internet, không phải thuộc tính CSS.'
      },
      {
        mistake: 'Đặt tên file ảnh là Logo.PNG nhưng trong mã HTML lại gõ src="images/logo.png".',
        cause: 'Máy chủ web chạy hệ điều hành Linux phân biệt chữ hoa và chữ thường rất nghiêm ngặt.',
        solution: 'Luôn đặt tên mọi tệp tin, thư mục và đường dẫn bằng chữ thường không dấu.'
      }
    ],
    keyTakeaways: [
      'Triển khai website là bước đưa sản phẩm lên máy chủ Internet, không phải tính năng của CSS.',
      'File trang chủ luôn phải là index.html nằm ở thư mục gốc.',
      'Sử dụng đường dẫn tương đối và chữ thường không dấu cho mọi tệp tin để đảm bảo không bị lỗi 404 sau khi triển khai.'
    ]
  },
  {
    id: 'css-12',
    track: 'css',
    order: 12,
    title: 'Giới thiệu các CSS Framework',
    slug: 'gioi-thieu-cac-css-framework',
    description: 'Tìm hiểu CSS Framework là gì, phân biệt hai trường phái Component-based (Bootstrap, Bulma) và Utility-first (Tailwind CSS), cách nhúng nhanh qua CDN và lời khuyên học CSS thuần trước khi dùng framework.',
    estimatedMinutes: 25,
    objectives: [
      'Hiểu rõ CSS Framework là gì, ưu điểm và hạn chế so với việc tự viết CSS thuần.',
      'Phân biệt hai trường phái CSS Framework chính: Component-based (Bootstrap, Bulma) và Utility-first (Tailwind CSS).',
      'Nhận diện cách nhúng nhanh qua CDN và sử dụng các lớp (class) dựng sẵn của Bootstrap 5 và Tailwind CSS.',
      'Nhận thức rõ: Phải nắm vững nền tảng CSS thuần (Box Model, Specificity, đơn vị đo, Flexbox) trước khi dùng framework.'
    ],
    sections: [
      {
        id: 'css-framework-la-gi',
        title: '1. CSS Framework là gì? Tại sao lập trình viên sử dụng Framework?',
        paragraphs: [
          '**CSS Framework** là một bộ thư viện gồm hàng trăm quy tắc CSS (và đôi khi có thêm JavaScript) đã được thiết kế và kiểm thử sẵn. Thay vì phải tự viết lại từ đầu các nút bấm, thanh menu, thẻ card hay lưới chia cột responsive cho mỗi dự án mới, bạn chỉ cần nhúng framework vào và gắn các tên `class` có sẵn vào thẻ HTML.',
          'Ví dụ thực tế: Ngay chính website học liệu lập trình web mà bạn đang xem cũng được xây dựng giao diện bằng framework **Tailwind CSS**!'
        ],
        table: {
          caption: 'So sánh viết CSS thuần (Vanilla CSS) và dùng CSS Framework',
          headers: ['Tiêu chí', 'CSS thuần (Vanilla CSS)', 'CSS Framework (Bootstrap, Tailwind...)'],
          rows: [
            ['Tốc độ tạo giao diện', 'Chậm hơn vì phải tự viết từng thuộc tính cho mọi thành phần', 'Rất nhanh nhờ hệ thống lưới, màu sắc và class dựng sẵn'],
            ['Tính đồng nhất', 'Dễ bị lệch cỡ chữ, màu sắc giữa các trang nếu không quy ước kỹ', 'Đồng bộ sẵn bảng màu, khoảng cách (`rem`), kích thước chuẩn'],
            ['Hiển thị Responsive', 'Tự viết media query hoặc Flexbox/Grid thủ công', 'Hỗ trợ sẵn các tiền tố responsive theo kích thước màn hình'],
            ['Dung lượng & Kiểm soát', 'Nhẹ tuyệt đối, chỉ chứa đúng mã bạn tự viết', 'Có thể nặng hơn nếu nhúng cả thư viện lớn; cần học quy ước tên class'],
            ['Khi nào nên dùng?', 'Khi mới học CSS, làm bài tập nền tảng hoặc trang rất nhỏ', 'Khi xây dựng dự án web nhiều trang, ứng dụng web thực tế hoặc làm việc nhóm']
          ]
        },
        example: {
          id: 'mini-css-framework-concept',
          title: 'Ví dụ: Hiểu bản chất của Framework thông qua bộ class tiện ích tự tạo',
          caption: 'Mọi CSS Framework thực chất đều xuất phát từ việc định nghĩa sẵn các class dùng lại gọn nhẹ như dưới đây:',
          code: `<style>
  /* Giả lập một "mini framework" gồm các lớp tiện ích & thành phần dùng lại */
  .d-flex { display: flex; gap: 12px; flex-wrap: wrap; }
  .card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; flex: 1 1 200px; }
  .btn { display: inline-block; padding: 8px 14px; border-radius: 6px; text-decoration: none; font-weight: 600; }
  .btn-primary { background: #2563eb; color: #ffffff; }
  .btn-success { background: #16a34a; color: #ffffff; }
</style>

<div class="d-flex">
  <div class="card">
    <h4 style="margin-top:0;">Khóa HTML5</h4>
    <a href="#" class="btn btn-primary">Học ngay</a>
  </div>
  <div class="card">
    <h4 style="margin-top:0;">Khóa CSS3</h4>
    <a href="#" class="btn btn-success">Khám phá</a>
  </div>
</div>`,
          explanation: 'Khi gắn `.btn .btn-primary` hay `.d-flex .card`, HTML trở nên cực kỳ ngắn gọn. CSS Framework chính là phiên bản hoàn chỉnh, đồ sộ và chuẩn hóa cao của ý tưởng này.'
        }
      },
      {
        id: 'hai-truong-phai-framework',
        title: '2. Các CSS Framework phổ biến và 2 trường phái thiết kế',
        paragraphs: [
          'Thế giới CSS Framework hiện đại được chia làm hai trường phái chính mà học sinh cần phân biệt:'
        ],
        bulletPoints: [
          '1. **Hướng thành phần dựng sẵn (Component-based)**: Cung cấp sẵn các cụm giao diện hoàn chỉnh như `.btn`, `.card`, `.navbar`, `.modal`, `.alert`. Đại diện tiêu biểu: **Bootstrap**, **Bulma**, **Foundation**.',
          '2. **Hướng lớp tiện ích (Utility-first)**: Mỗi class chỉ làm đúng một nhiệm vụ nhỏ (như `p-4` là padding, `bg-blue-600` là nền xanh, `flex` là Flexbox). Bạn ghép nhiều class nhỏ lại để tự do tạo giao diện riêng không bị rập khuôn. Đại diện tiêu biểu: **Tailwind CSS**.'
        ],
        table: {
          caption: 'Giới thiệu nhanh các CSS Framework nổi bật hiện nay',
          headers: ['Framework', 'Trường phái', 'Đặc điểm nổi bật', 'Phù hợp với'],
          rows: [
            ['**Bootstrap 5**', 'Component-based', 'Phổ biến lâu đời nhất; có hệ thống lưới 12 cột (`row`/`col`), đầy đủ nút, bảng, modal, thanh điều hướng sẵn dùng', 'Học sinh mới làm web nhanh, trang quản trị, bài tập dự án THPT'],
            ['**Tailwind CSS**', 'Utility-first', 'Xu hướng thịnh hành nhất hiện nay; tùy biến giao diện tự do, kích thước bản build cực nhẹ nhờ loại bỏ class không dùng', 'Dự án React, Next.js, web hiện đại thiết kế giao diện riêng'],
            ['**Bulma**', 'Component-based', 'Hoàn toàn bằng CSS thuần (không phụ thuộc JavaScript), cú pháp lớp rất dễ đọc như `.is-primary`, `.columns`', 'Người thích phong cách gọn nhẹ, sạch sẽ dựa trên Flexbox'],
            ['**DaisyUI** (trên Tailwind)', 'Component + Utility', 'Bổ sung các lớp thành phần đẹp như `.btn`, `.card` ngay trên nền Tailwind CSS', 'Kết hợp tốc độ của Bootstrap và sự linh hoạt của Tailwind']
          ]
        }
      },
      {
        id: 'lam-quen-bootstrap',
        title: '3. Làm quen với Bootstrap 5 (Component-based)',
        paragraphs: [
          'Để thử nghiệm **Bootstrap 5** mà không cần cài đặt phần mềm phức tạp, bạn chỉ cần gắn 1 thẻ `<link>` CDN vào bên trong phần `<head>` của tệp HTML.',
          'Bootstrap tổ chức bố cục dựa trên hệ thống lưới 12 cột (`.container` → `.row` → `.col-md-6` hoặc `.col-md-4`) kết hợp sẵn các lớp thành phần như `.btn .btn-primary`, `.alert .alert-info`, `.card`.'
        ],
        example: {
          id: 'mini-css-bootstrap',
          title: 'Ví dụ: Dựng nhanh thông báo, nút bấm và lưới 2 cột bằng Bootstrap 5',
          caption: 'Nhúng Bootstrap 5 qua CDN và sử dụng các class .alert, .btn, .row, .col-md-6 (cần kết nối Internet khi chạy thử):',
          code: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thử nghiệm Bootstrap 5</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light p-4">
  <div class="container">
    <div class="alert alert-primary">Chào mừng bạn đến với Bootstrap 5!</div>
    <div class="row g-3">
      <div class="col-md-6">
        <div class="card p-3 shadow-sm">
          <h5 class="card-title text-primary">Cột 1: Flexbox & Grid</h5>
          <p class="card-text">Hệ thống 12 cột tự chia đều trên máy tính và xếp dọc trên điện thoại.</p>
          <a href="#" class="btn btn-primary btn-sm">Xem chi tiết</a>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card p-3 shadow-sm">
          <h5 class="card-title text-success">Cột 2: Nút bấm sẵn có</h5>
          <p class="card-text">Chỉ cần gắn class .btn và .btn-success là có ngay nút bấm hoàn chỉnh.</p>
          <a href="#" class="btn btn-success btn-sm">Thực hành ngay</a>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`,
          explanation: 'Không cần viết một dòng CSS thủ công nào: `.container`, `.row`, `.col-md-6`, `.card`, `.alert` và `.btn` đều do tệp CSS của Bootstrap 5 cung cấp sẵn.'
        }
      },
      {
        id: 'lam-quen-tailwind',
        title: '4. Làm quen với Tailwind CSS (Utility-first)',
        paragraphs: [
          'Khác với Bootstrap, **Tailwind CSS** không đặt sẵn `.card` hay `.btn`. Thay vào đó, mỗi tên class ánh xạ trực tiếp tới một thuộc tính CSS quen thuộc:',
          '- `p-6` (`padding: 1.5rem`), `gap-4` (`gap: 1rem`), `rounded-xl` (`border-radius: 0.75rem`)',
          '- `flex` (`display: flex`), `items-center` (`align-items: center`), `justify-between` (`justify-content: space-between`)',
          '- `bg-blue-600 text-white hover:bg-blue-700`: thậm chí hỗ trợ cả lớp giả `:hover` ngay trong tên class!'
        ],
        example: {
          id: 'mini-css-tailwind',
          title: 'Ví dụ: Thiết kế thẻ học liệu bằng Tailwind CSS (Play CDN)',
          caption: 'Ghép các utility class trực tiếp trên HTML để tạo thẻ card hiện đại (cần kết nối Internet khi chạy thử):',
          code: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thử nghiệm Tailwind CSS</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-100 p-6 font-sans">
  <div class="max-w-md mx-auto bg-white rounded-2xl shadow-md border border-slate-200 p-6">
    <span class="inline-block bg-sky-100 text-sky-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
      UTILITY-FIRST CSS
    </span>
    <h3 class="text-xl font-bold text-slate-900 mb-2">Khám phá Tailwind CSS</h3>
    <p class="text-slate-600 text-sm leading-relaxed mb-4">
      Mỗi class như <code class="bg-slate-100 px-1 rounded">p-6</code> hay <code class="bg-slate-100 px-1 rounded">rounded-2xl</code> đại diện trực tiếp cho một quy tắc CSS thuần.
    </p>
    <a href="#" class="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
      Bắt đầu khám phá →
    </a>
  </div>
</body>
</html>`,
          explanation: 'Vì từng class của Tailwind (`p-6`, `text-sm`, `rounded-lg`, `hover:bg-blue-700`) ánh xạ trực tiếp từ CSS thuần, người hiểu rõ CSS thuần sẽ đọc và làm chủ Tailwind rất nhanh.'
        }
      },
      {
        id: 'luu-y-khi-dung-framework',
        title: '5. Lời khuyên cho học sinh khi tiếp cận CSS Framework',
        paragraphs: [
          'CSS Framework giúp tiết kiệm rất nhiều thời gian, nhưng bạn cần nắm vững các nguyên tắc sau để không bị "lệ thuộc công cụ":'
        ],
        bulletPoints: [
          'Học chắc CSS thuần trước: Nếu chưa hiểu Box Model, đơn vị `rem`/`%`, Flexbox hay Specificity, khi giao diện bị lệch bạn sẽ không biết cách sửa.',
          'Đọc tài liệu chính thức (Documentation): Mỗi framework đều có trang tra cứu class rất chi tiết (getbootstrap.com, tailwindcss.com, bulma.io).',
          'Chỉ chọn 1 framework cho 1 dự án: Không nên nhúng đồng thời cả Bootstrap và Tailwind vào cùng một trang web để tránh xung đột tên class và tăng dung lượng tải.'
        ],
        callout: {
          type: 'warning',
          title: 'CDN chỉ dùng để học tập & thử nghiệm nhanh',
          content: 'Thẻ `<script src="https://cdn.tailwindcss.com"></script>` của Tailwind Play CDN rất tiện khi học và thử nghiệm. Trong dự án web thực tế đưa lên mạng, lập trình viên sẽ biên dịch qua Vite/PostCSS để chỉ giữ lại đúng các class được dùng, giúp trang web tải cực nhanh.'
        }
      }
    ],
    codeExamples: [
      {
        id: 'vd-css-framework',
        title: 'Ví dụ tổng hợp: Trang giới thiệu CLB Tin học với Bootstrap 5',
        description: 'Kết hợp hệ thống lưới container/row/col-md-4, badge và button của Bootstrap 5 để dựng trang giới thiệu 3 cột hoàn chỉnh.',
        language: 'html',
        runnable: true,
        initialCode: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CLB Lập Trình Web - Bootstrap 5</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
  <nav class="navbar navbar-dark bg-primary mb-4">
    <div class="container">
      <span class="navbar-brand fw-bold">CLB Tin Học THPT</span>
      <span class="badge bg-light text-primary">Bootstrap 5 Demo</span>
    </div>
  </nav>

  <main class="container pb-5">
    <div class="p-4 mb-4 bg-white rounded-3 border shadow-sm">
      <h1 class="h3 fw-bold text-primary">Xây dựng giao diện siêu tốc với CSS Framework</h1>
      <p class="text-secondary mb-3">
        Trang mẫu này sử dụng hệ thống lưới 12 cột và các lớp thành phần có sẵn của Bootstrap 5.
      </p>
      <a href="#lo-trinh" class="btn btn-primary">Xem 3 chặng học tập</a>
    </div>

    <div id="lo-trinh" class="row g-3">
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <span class="badge bg-primary mb-2">Chặng 1</span>
            <h2 class="h5 card-title">HTML5 Cơ Bản</h2>
            <p class="card-text text-muted small">Dựng khung nội dung chuẩn ngữ nghĩa: văn bản, bảng, liên kết và biểu mẫu.</p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <span class="badge bg-info text-dark mb-2">Chặng 2</span>
            <h2 class="h5 card-title">CSS3 & Flexbox</h2>
            <p class="card-text text-muted small">Định kiểu chữ, đơn vị đo, bộ chọn, bố cục Flexbox và làm quen Framework.</p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <span class="badge bg-warning text-dark mb-2">Chặng 3</span>
            <h2 class="h5 card-title">JavaScript DOM</h2>
            <p class="card-text text-muted small">Tạo tương tác động, xử lý sự kiện bấm nút và kiểm tra dữ liệu biểu mẫu.</p>
          </div>
        </div>
      </div>
    </div>
  </main>
</body>
</html>`,
        explanation: 'Với Bootstrap 5, các lớp `.navbar`, `.container`, `.row`, `.col-md-4`, `.card`, `.badge` và `.btn` giúp tạo nhanh một trang có thanh điều hướng, khối giới thiệu và lưới 3 cột tự xếp chồng trên màn hình nhỏ.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Dùng CSS Framework ngay khi chưa hiểu CSS thuần (Box Model, Flexbox, Specificity).',
        cause: 'Tưởng rằng dùng framework là không cần biết CSS gốc.',
        solution: 'Khi gặp lỗi giao diện hoặc muốn sửa một chi tiết nhỏ không có sẵn trong framework, bạn vẫn phải dùng kiến thức CSS thuần để xử lý.'
      },
      {
        mistake: 'Quên thẻ `<meta name="viewport" content="width=device-width, initial-scale=1.0">` khi dùng Bootstrap hoặc Tailwind.',
        cause: 'Sao chép thiếu phần `<head>` của tài liệu HTML5.',
        solution: 'Luôn có thẻ meta viewport để các lớp responsive (`col-md-4`, `md:flex`) nhận diện đúng kích thước màn hình điện thoại.'
      },
      {
        mistake: 'Nhúng cùng lúc nhiều CSS Framework (ví dụ cả Bootstrap lẫn Tailwind) vào cùng một file HTML.',
        cause: 'Thấy framework nào cũng hay nên thêm hết vào `<head>`.',
        solution: 'Mỗi dự án chỉ nên chọn 1 CSS Framework chủ đạo để tránh xung đột tên class (như `.container`, `.collapse`, `.hidden`).'
      }
    ],
    keyTakeaways: [
      'CSS Framework là bộ thư viện định kiểu dựng sẵn giúp xây dựng giao diện nhanh, đồng nhất và chuẩn Responsive.',
      'Hai trường phái lớn: Component-based (Bootstrap, Bulma) dùng các thành phần hoàn chỉnh và Utility-first (Tailwind CSS) ghép các lớp tiện ích nhỏ.',
      'Nắm vững nền tảng CSS thuần (đơn vị đo, độ ưu tiên, Box Model, Flexbox) là chìa khóa để làm chủ mọi CSS Framework.'
    ]
  }
];
