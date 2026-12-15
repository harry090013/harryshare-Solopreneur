const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function processImages() {
  const wiszyDir = path.join(process.cwd(), 'public', 'images', 'wiszy');
  fs.mkdirSync(wiszyDir, { recursive: true });

  const baseWiszy = path.join(process.cwd(), 'harryshare-data', 'wiszy-assets', 'Ảnh giao diện');
  const artDir = 'C:\\Users\\Harry\\.gemini\\antigravity\\brain\\46f49c42-3893-4c6f-8bb6-81e63fcaaf49';

  const jobs = [
    // Post 1 (Công nghệ & AI)
    {
      src: path.join(artDir, 'preview_dec16_ai_tinh_gon_1797349847763.jpg'),
      dest: path.join(process.cwd(), 'public', 'images', 'cuoi-nam-2026-dung-ai-tinh-gon.webp'),
      cover: true,
    },
    // Post 2 (Wiszy - Phụ huynh Theo dõi rèn luyện)
    {
      src: path.join(baseWiszy, '3. Phụ huynh', '04_Theo dõi rèn luyện', '01_Theo dõi rèn luyện.png'),
      dest: path.join(wiszyDir, 'wiszy-phu-huynh-ren-luyen-cover.webp'),
      cover: true,
    },
    {
      src: path.join(baseWiszy, '3. Phụ huynh', '04_Theo dõi rèn luyện', '02_Sau khi luyện tập.png'),
      dest: path.join(wiszyDir, 'wiszy-sau-khi-luyen-tap.webp'),
      cover: false,
    },
    {
      src: path.join(baseWiszy, '3. Phụ huynh', '05_Thi thử cho con', '07_Kết quả thi thử.png'),
      dest: path.join(wiszyDir, 'wiszy-ket-qua-thi-thu-ph.webp'),
      cover: false,
    },
    // Post 3 (Wiszy - Nhập 40 học sinh từ Excel)
    {
      src: path.join(baseWiszy, '1. Giáo viên', '02_Quản lý lớp học', '11_Thêm học sinh từ excel.png'),
      dest: path.join(wiszyDir, 'wiszy-them-hoc-sinh-excel-cover.webp'),
      cover: true,
    },
    {
      src: path.join(baseWiszy, '1. Giáo viên', '02_Quản lý lớp học', '01_Danh sách học sinh.png'),
      dest: path.join(wiszyDir, 'wiszy-danh-sach-hoc-sinh.webp'),
      cover: false,
    },
    // Post 4 (Thương hiệu cá nhân)
    {
      src: path.join(artDir, 'preview_dec20_viet_deu_dan_1797349844426.jpg'),
      dest: path.join(process.cwd(), 'public', 'images', 'sau-hon-nua-nam-viet-blog-ca-nhan.webp'),
      cover: true,
    },
  ];

  for (const job of jobs) {
    let pipeline = sharp(job.src);
    if (job.cover) {
      pipeline = pipeline.resize(1200, 675, { fit: 'cover', position: 'top' });
    } else {
      pipeline = pipeline.resize({ width: 1200, withoutEnlargement: true });
    }
    await pipeline.webp({ quality: 86 }).toFile(job.dest);
    console.log('Processed:', path.relative(process.cwd(), job.dest));
  }
}

const POSTS = [
  {
    slug: 'cuoi-nam-2026-nhin-lai-cach-dung-ai-dung-it-cong-cu-nhanh-gap-doi',
    categorySlug: 'cong-nghe-ai',
    date: new Date('2026-12-16T00:00:00.000Z'), // 07:00 AM GMT+7
    title: 'Cuối năm 2026 nhìn lại cách dùng AI: Vì sao dùng ít công cụ AI hơn lại giúp mình làm việc nhanh gấp đôi?',
    description:
      'Sau một năm chạy đua với hàng chục công cụ AI mới ra mắt mỗi tuần, mình rút ra bài học ngược đời: cắt gọn lại chỉ còn đúng 3 nhóm việc cho AI xử lý mới thực sự giúp một Solopreneur làm nhanh và tỉnh táo hơn.',
    coverImage: '/images/cuoi-nam-2026-dung-ai-tinh-gon.webp',
    readTime: 6,
    views: 195,
    likes: 22,
    shares: 5,
    content: `Nếu có một cảm giác chung mà rất nhiều người làm công nghệ, marketing hay kinh doanh tự do đều trải qua trong năm 2026, thì đó là **hội chứng sợ bị bỏ lại phía sau vì AI (AI FOMO)**.

Cứ mở mạng xã hội lên là thấy hàng loạt tiêu đề kiểu *"10 công cụ AI thay thế cả phòng ban"*, *"Model mới ra mắt hôm nay làm lu mờ tất cả"*. Hồi đầu năm, chính mình cũng từng rơi vào vòng xoáy đó: mở hàng chục tab, đăng ký thử hết gói này đến gói khác, lưu hàng trăm câu prompt mẫu về máy... rồi cuối tuần nhìn lại thấy **thời gian đi thử công cụ còn nhiều hơn thời gian làm xong việc thật**.

Đến cuối năm nay, khi dọn dẹp lại toàn bộ quy trình làm việc một mình (Solopreneur), mình quyết định cắt giảm hơn nửa số công cụ AI đang dùng. Kết quả khá bất ngờ: **tốc độ ra sản phẩm thực tế của mình lại tăng gần gấp đôi.**

## 1. Chỉ giữ đúng 3 nhóm việc để AI gánh

Thay vì ép AI làm mọi thứ, mình chỉ giao cho AI đúng 3 khâu mà nó thực sự mạnh hơn con người về tốc độ và sức bền:

1. **Phản biện ý tưởng & tìm lỗ hổng logic:** Trước khi viết một tính năng mới hay lên cấu trúc một bài chia sẻ, mình thường đưa bản nháp cho AI đóng vai một người dùng khó tính để hỏi ngược lại: *"Chỗ nào đang khó hiểu? Tình huống biên nào có thể làm hỏng trải nghiệm?"*. Nhờ bước này mà mình tránh được rất nhiều quyết định làm theo cảm tính.
2. **Code, tự động hóa tác vụ lặp lại và xử lý dữ liệu thô:** Đây là nơi AI tỏa sáng nhất. Từ việc xây dựng lõi tách câu hỏi trắc nghiệm từ file PDF trong [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), đến việc làm công cụ tách lời bài hát MP3 sang phụ đề SRT trong [bộ công cụ miễn phí trên HarryShare](/du-an-tai-nguyen/chuyen-doi-file) — những việc vốn tốn hàng giờ ngồi gõ tay nay chỉ mất vài phút.
3. **Kiểm thử & rà soát kỹ thuật:** Quét lỗi TypeScript, kiểm tra định dạng ảnh, kiểm tra các liên kết hỏng trước khi xuất bản. AI làm việc này kiên nhẫn và ít sót hơn mình lúc khuya muộn rất nhiều.

## 2. Ba thứ mình kiên quyết không giao hẳn cho AI

Càng dùng AI sâu, mình càng thấy rõ ranh giới của nó. Có 3 thứ nếu giao trọn cho AI, sản phẩm và thương hiệu cá nhân sẽ lập tức trở nên vô hồn:

* **Trải nghiệm sống và làm nghề thật:** AI có thể viết ra 10 bài về quản lý thời gian rất trơn tru, nhưng nó không biết cảm giác một buổi tối ngồi sửa lỗi cho kịp lịch lên sóng hay cảm giác nghe giáo viên góp ý trực tiếp về một nút bấm bị nhỏ.
* **Giọng văn cá nhân:** Độc giả bây giờ rất tinh. Chỉ cần đọc 3 dòng đầu tiên đầy những câu mở bài sáo rỗng, liệt kê công thức, họ nhận ra ngay bài do máy viết và đóng tab lập tức.
* **Quyết định "nên cắt bỏ cái gì":** AI có xu hướng luôn chiều lòng người hỏi — bạn hỏi thêm tính năng nào nó cũng vẽ ra được. Chỉ có người làm sản phẩm trực tiếp đối mặt với người dùng mới biết đâu là thứ cần mạnh tay bỏ đi để giữ sự gọn gàng.

## 3. Công thức đơn giản cho năm mới

Bước sang năm 2027, mình nghĩ lợi thế sẽ không còn thuộc về người biết nhiều công cụ AI nhất nữa, mà thuộc về **người hiểu rõ việc của mình nhất và ghép đúng 1–2 trợ lý AI vào đúng chỗ ngứa**.

Bạn thử mở danh sách các công cụ AI mình đang mở mỗi ngày xem: nếu phải bỏ đi 70% và chỉ giữ lại 2 công cụ giúp bạn tạo ra kết quả thật, bạn sẽ giữ lại cái nào?`,
    comments: [
      {
        authorName: 'Quốc Khánh',
        authorEmail: 'quockhanh.mkt@gmail.com',
        content:
          'Đọc mà thấy đúng tim đen luôn. Giữa năm mình đăng ký gần 5 gói AI khác nhau vì sợ tụt hậu, cuối tháng nhìn sao kê thẻ mới giật mình là 90% thời gian chỉ dùng đúng 2 công cụ quen tay nhất.',
        adminReply:
          'Haha giống hệt mình hồi đầu năm đó Khánh! Cắt bớt đi thấy vừa đỡ tốn tiền vừa đỡ loãng đầu hẳn luôn.',
      },
      {
        authorName: 'Tuấn Kiệt',
        authorEmail: 'tuankiet.dev@gmail.com',
        content:
          'Rất thích góc nhìn dùng AI để phản biện lỗ hổng logic trước khi code. Mình áp dụng cách này vài tháng nay thấy đỡ phải đập đi làm lại nhiều hơn hẳn.',
        adminReply:
          'Chuẩn luôn Kiệt! Cho AI đóng vai người dùng khó tính để bắt lỗi ngay từ khâu thiết kế tiết kiệm thời gian gấp mấy lần so với sửa bug sau khi đã code xong.',
      },
    ],
  },
  {
    slug: 'phu-huynh-dong-hanh-khong-ap-luc-diem-so-theo-doi-ren-luyen-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2026-12-17T00:00:00.000Z'),
    title: 'Phụ huynh đồng hành mà không tạo áp lực điểm số: Góc nhìn "Theo dõi rèn luyện" trên Wiszy',
    description:
      'Làm sao để bố mẹ nắm được tình hình học tập của con mỗi tối mà không biến cuộc trò chuyện thành buổi "hỏi cung điểm số"? Câu chuyện thiết kế màn hình Theo dõi rèn luyện cho Phụ huynh trên Wiszy.',
    coverImage: '/images/wiszy/wiszy-phu-huynh-ren-luyen-cover.webp',
    readTime: 5,
    views: 174,
    likes: 18,
    shares: 4,
    content: `Có một câu hỏi rất quen thuộc mà hầu như đứa trẻ tiểu học nào cũng từng nghe lúc bước chân về nhà: *"Hôm nay ở lớp kiểm tra được mấy điểm?"*.

Thực ra bố mẹ hỏi câu đó chỉ vì thương và muốn quan tâm tới việc học của con. Nhưng vô tình, khi mọi cuộc trò chuyện quanh bàn ăn đều xoay quanh một con số điểm thi, trẻ rất dễ sinh tâm lý sợ sai, sợ bị chê hơn là thấy vui khi hiểu thêm một kiến thức mới.

Khi thiết kế vai trò **Phụ huynh** trên [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình muốn tạo ra một góc nhìn khác: giúp bố mẹ **nhìn thấy quá trình rèn luyện** thay vì chỉ nhìn kết quả cuối cùng.

## 1. Nhìn nhịp độ rèn luyện thay vì chỉ nhìn điểm 9, điểm 10

Ở màn hình **Theo dõi rèn luyện**, thông tin đầu tiên bố mẹ thấy không phải một bảng xếp hạng so sánh con với bạn khác, mà là tiến độ ôn tập đều đặn của chính con trong tuần: con đã luyện những môn nào, hoàn thành bao nhiêu bài và thời gian duy trì ra sao.

![Màn hình cập nhật tiến độ sau khi con hoàn thành bài luyện tập trên Wiszy](/images/wiszy/wiszy-sau-khi-luyen-tap.webp)

Nhờ nhìn thấy bức tranh này, tối về bố mẹ có thể mở lời nhẹ nhàng hơn nhiều: *"Hôm nay con tự hoàn thành xong bài Tiếng Anh rồi à, giỏi quá!"*. Khen đúng nỗ lực giúp trẻ có động lực bền hơn rất nhiều so với việc chỉ khen khi đạt điểm tuyệt đối.

## 2. Thi thử nhẹ nhàng ở nhà để nhận ra đúng chỗ con đang hổng

Trước mỗi đợt kiểm tra giữa kỳ hay cuối kỳ, nhiều bố mẹ hay lên mạng tải hàng xấp đề về in ra cho con làm, nhưng chấm xong lại không biết nên ôn lại phần nào trước.

![Màn hình Kết quả thi thử chi tiết dành cho phụ huynh trên Wiszy](/images/wiszy/wiszy-ket-qua-thi-thu-ph.webp)

Với mục **Thi thử cho con** trên Wiszy, sau khi bé làm xong một đề ngắn, hệ thống hiển thị rõ câu nào bé làm tốt và câu nào còn lúng túng. Thay vì bắt con học lại cả quyển sách giáo khoa gây mệt mỏi, bố mẹ chỉ cần ngồi cùng con xem lại đúng 2–3 dạng bài hay nhầm trong 10 phút là đủ.

## Kết lại

Sự đồng hành của bố mẹ ở bậc tiểu học không cần phải biến mình thành một "gia sư nghiêm khắc" mỗi tối. Chỉ cần một công cụ đủ rõ ràng để biết con đang đi tới đâu, khen kịp thời khi con cố gắng và đỡ nhẹ đúng chỗ con vấp — chừng đó đã là điểm tựa rất lớn cho tuổi thơ của con rồi.`,
    comments: [
      {
        authorName: 'Chị Lan Anh',
        authorEmail: 'lananh.mom@gmail.com',
        content:
          'Đọc đoạn đầu thấy đúng mình quá, nhiều hôm đi làm về mệt toàn lỡ miệng hỏi con hôm nay mấy điểm trước khi hỏi con học có vui không. Có màn hình xem quá trình rèn luyện thế này đỡ áp lực cho cả mẹ lẫn con.',
        adminReply:
          'Dạ nhiều phụ huynh cũng chia sẻ y hệt chị Lan Anh luôn ạ! Đổi sang khen quá trình con chịu khó ngồi vào bàn 15 phút mỗi tối là thấy không khí gia đình nhẹ nhàng hơn hẳn.',
      },
      {
        authorName: 'Anh Hải Nam',
        authorEmail: 'hainam.parent@gmail.com',
        content:
          'Cho mình hỏi nhà có 2 bé học lớp 2 và lớp 4 thì một tài khoản phụ huynh trên Wiszy có theo dõi chung cả hai bạn được không?',
        adminReply:
          'Dạ được luôn anh Nam nhé, một tài khoản phụ huynh có thể liên kết và chuyển đổi nhanh giữa các bé ngay trong cùng một màn hình ạ.',
      },
    ],
  },
  {
    slug: 'nhap-40-hoc-sinh-tu-excel-trong-30-giay-chi-tiet-nho-tren-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2026-12-19T00:00:00.000Z'),
    title: 'Nhập danh sách 40 học sinh từ file Excel trong 30 giây: Những chi tiết nhỏ quyết định giáo viên có dùng app lâu dài hay không',
    description:
      'Nhiều phần mềm giáo dục làm tính năng AI rất hay nhưng lại quên rào cản đầu tiên: giáo viên phải ngồi gõ tay 40–45 tên học sinh. Câu chuyện làm tính năng nhập Excel trong 30 giây trên Wiszy.',
    coverImage: '/images/wiszy/wiszy-them-hoc-sinh-excel-cover.webp',
    readTime: 4,
    views: 168,
    likes: 17,
    shares: 3,
    content: `Khi làm phần mềm, người lập trình rất dễ bị cuốn vào những tính năng nghe thật "kêu": AI tạo đề, sơ đồ tự động, trò chơi tương tác... Nhưng thực tế khi mang [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac) đi hỏi chuyện các thầy cô đứng lớp, mình nhận ra một sự thật rất đời thường:

**Nhiều giáo viên bỏ ngang một ứng dụng ngay trong 5 phút đầu tiên không phải vì nó thiếu tính năng hay, mà vì khâu thiết lập lớp học ban đầu quá mất công.**

Hãy thử tưởng tượng một giáo viên chủ nhiệm có 42 học sinh — hoặc một thầy cô dạy bộ môn Tiếng Anh, Tin học phụ trách cùng lúc 5–6 lớp (hơn 200 em). Nếu phần mềm bắt phải bấm *"Thêm học sinh"*, gõ họ tên, lưu lại... lặp đi lặp lại hơn 200 lần thì chắc chắn chẳng ai đủ kiên nhẫn.

## 1. Dùng đúng file Excel danh sách lớp sẵn có của nhà trường

Thầy cô nào đầu năm học cũng đã có sẵn danh sách lớp trong file Excel. Vì vậy, bên cạnh nút thêm lẻ từng bạn, mình làm hẳn luồng **Thêm học sinh từ Excel** ngay trong mục Quản lý lớp học:

* Có sẵn file mẫu chuẩn để tải về đối chiếu nếu cần.
* Tải file danh sách lên, hệ thống tự đọc cột họ tên và cho xem trước ngay để kiểm tra lỗi chính tả.
* Bấm xác nhận một lần duy nhất: toàn bộ 40–45 học sinh được đưa vào lớp và cấp tài khoản gọn gàng trong chưa đầy 30 giây.

## 2. Danh sách lớp rõ ràng, thao tác nhanh khi cần điều chỉnh

Sau khi nhập xong, toàn bộ lớp hiển thị gọn trong màn hình **Danh sách học sinh**. Trong năm học có học sinh mới chuyển đến, chuyển đi hoặc cần đặt lại mật khẩu đăng nhập cho bé, thầy cô chỉ cần bấm ngay biểu tượng thao tác trên dòng đó là xong.

![Màn hình Danh sách học sinh gọn gàng trong Quản lý lớp học trên Wiszy](/images/wiszy/wiszy-danh-sach-hoc-sinh.webp)

## Bài học nhỏ khi làm sản phẩm

Những tính năng "tẻ nhạt" như nhập file Excel, xuất bảng điểm, hay đặt lại mật khẩu nhanh hiếm khi được đưa lên poster quảng cáo. Nhưng chính chúng mới là thứ giữ chân người dùng ở lại với sản phẩm suốt cả năm học. Làm phần mềm tử tế đôi khi chỉ đơn giản là **tiết kiệm cho người dùng 30 phút gõ tay mệt mỏi vào buổi tối**.`,
    comments: [
      {
        authorName: 'Cô Minh Châu',
        authorEmail: 'minhchau.gvcn@gmail.com',
        content:
          'Đúng nỗi khổ đầu năm học luôn! Lớp mình 44 bé, mấy năm trước dùng thử vài app bắt gõ từng tên xong tới bạn thứ 10 là nản quá đóng luôn. Có nhập từ Excel thế này tiện quá.',
        adminReply:
          'Dạ nghe cô Châu kể thấy đúng lý do mình phải làm kỹ tính năng này luôn ạ! Chưa đầy 1 phút là xong cả lớp 44 bé rồi cô nhé.',
      },
      {
        authorName: 'Cô Phương Thảo',
        authorEmail: 'phuongthao.eng@gmail.com',
        content:
          'Mình dạy Tiếng Anh 6 lớp, cho hỏi trên web có sẵn nút tải file Excel mẫu để mình copy danh sách dán vào cho đúng cột không bạn?',
        adminReply:
          'Dạ có sẵn nút tải file Excel mẫu ngay trong cửa sổ Thêm học sinh từ Excel luôn cô Thảo nhé, chỉ cần copy cột họ tên dán vào rồi tải lên là xong ạ.',
      },
    ],
  },
  {
    slug: 'sau-hon-nua-nam-viet-deu-dan-blog-ca-nhan-dieu-thay-doi-lon-nhat',
    categorySlug: 'thuong-hieu-ca-nhan',
    date: new Date('2026-12-20T00:00:00.000Z'),
    title: 'Sau hơn nửa năm viết đều đặn trên blog cá nhân: Điều thay đổi lớn nhất không nằm ở lượt xem',
    description:
      'Giữa thời đại video ngắn 15 giây, việc kiên trì viết blog chữ dài mỗi tuần mang lại điều gì? Ba thay đổi thầm lặng nhưng bền vững nhất mà mình nhận ra sau hơn 6 tháng chăm chút HarryShare.',
    coverImage: '/images/sau-hon-nua-nam-viet-blog-ca-nhan.webp',
    readTime: 5,
    views: 188,
    likes: 21,
    shares: 4,
    content: `Hồi mới dựng lại website HarryShare và đặt mục tiêu viết chia sẻ đều đặn mỗi tuần, có vài người bạn thân hỏi mình rất thật lòng: *"Giờ người ta toàn lướt video 15 giây trên TikTok, Reels, ông ngồi viết bài chữ dài trên blog cá nhân liệu có ai đọc không?"*.

Thú thật, lúc mới bắt đầu mình cũng có chút chạnh lòng khi những bài đầu tiên chỉ có lác đác vài chục lượt xem. Nhưng đến hôm nay, sau hơn nửa năm giữ nhịp viết đều đặn, mình lại thấy đây là một trong những quyết định đáng giá nhất năm nay — vì **điều thay đổi lớn nhất không nằm ở con số lượt xem**.

## 1. Viết ra giúp mình nhìn rõ tư duy của chính mình

Có rất nhiều điều trong đầu mình tưởng là đã hiểu cặn kẽ rồi — từ cách thiết kế một tính năng sản phẩm, cách ứng dụng AI, cho đến chuyện quản lý thời gian làm việc một mình. Nhưng cứ hễ ngồi xuống gõ thành một bài viết mạch lạc để người khác đọc hiểu được, mình mới giật mình phát hiện ra nhiều đoạn suy nghĩ của mình còn lộn xộn và mơ hồ.

Viết blog hóa ra là **bài kiểm tra độ rõ ràng của tư duy** tốt nhất. Viết xong một bài nghiêm túc, chính mình là người hiểu vấn đề sâu hơn trước một bậc.

## 2. Tài sản tích lũy thay vì dòng tin trôi qua sau 24 giờ

Một bài đăng trên mạng xã hội dù hay tới đâu, thường chỉ sống sôi nổi trong vòng 1–2 ngày rồi chìm nghỉm dưới hàng trăm bài đăng mới. Còn một bài viết tử tế trên website cá nhân giống như một viên gạch đặt đúng chỗ:

* Tháng sau, năm sau, khi ai đó tìm kiếm đúng vấn đề họ đang gặp, họ vẫn tìm thấy bài viết đó.
* Khi muốn chia sẻ một góc nhìn hay một công cụ mình làm với bạn bè, đối tác hay thầy cô, mình chỉ cần gửi đúng một đường link gọn gàng, sạch sẽ.

## 3. Sự tin cậy tự nhiên trước cả khi bắt đầu trò chuyện

Đây là món quà bất ngờ nhất. Khi bạn có một "ngôi nhà riêng" ghi lại hành trình làm nghề thật — có cả những thứ làm được lẫn những chỗ vấp váp phải sửa lại — người đọc sẽ hiểu rất rõ con người và cách làm việc của bạn.

Đến lúc có dịp hợp tác hay trò chuyện, hai bên không cần mất nhiều thời gian giới thiệu vòng vo nữa, vì sự đồng điệu đã được xây sẵn từ trước qua từng trang viết.

Nếu bạn cũng đang ấp ủ một góc nhỏ để ghi lại nghề của mình nhưng còn ngại chuyện ít người xem, cứ mạnh dạn viết bài đầu tiên đi nhé. Đôi khi, **người hưởng lợi đầu tiên và nhiều nhất từ blog cá nhân lại chính là phiên bản của bạn sau 6 tháng nữa.**`,
    comments: [
      {
        authorName: 'Đình Phong',
        authorEmail: 'dinhphong.design@gmail.com',
        content:
          'Mình cũng ấp ủ lập blog cá nhân suốt nửa năm nay mà cứ ngại viết xong không ai đọc. Đọc bài của bạn thấy thông hẳn — viết trước hết để tự sắp xếp lại tư duy của mình đã.',
        adminReply:
          'Chuẩn luôn Phong ơi! Cứ viết như đang ghi chép tử tế cho chính mình và vài người bạn cùng nghề đọc là tự nhiên thấy nhẹ lòng và duy trì được lâu lắm.',
      },
      {
        authorName: 'Thảo Vy',
        authorEmail: 'thaovy.reader@gmail.com',
        content:
          'Mình vẫn thích đọc blog chữ hơn xem video ngắn, nhất là sáng cuối tuần pha ly cà phê ngồi đọc chậm rãi, không bị quảng cáo hay âm thanh ồn ào làm phân tâm.',
        adminReply:
          'Cảm ơn Thảo Vy đã ghé đọc nhé! Giữ một góc đọc yên tĩnh, sạch sẽ cũng là điều mình muốn duy trì lâu dài trên HarryShare.',
      },
    ],
  },
];

async function publishPosts() {
  const categories = await prisma.category.findMany({ where: { type: 'post' } });
  const catMap = new Map(categories.map((c) => [c.slug, c.id]));

  for (const item of POSTS) {
    const categoryId = catMap.get(item.categorySlug);
    if (!categoryId) {
      throw new Error(`Category not found: ${item.categorySlug}`);
    }

    const post = await prisma.post.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        description: item.description,
        content: item.content,
        coverImage: item.coverImage,
        readTime: item.readTime,
        published: true,
        date: item.date,
        views: item.views,
        likes: item.likes,
        shares: item.shares,
        categoryId,
      },
      create: {
        slug: item.slug,
        title: item.title,
        description: item.description,
        content: item.content,
        coverImage: item.coverImage,
        readTime: item.readTime,
        published: true,
        date: item.date,
        views: item.views,
        likes: item.likes,
        shares: item.shares,
        categoryId,
      },
    });

    const existingComments = await prisma.comment.count({ where: { postId: post.id } });
    if (existingComments === 0) {
      for (let idx = 0; idx < item.comments.length; idx++) {
        const c = item.comments[idx];
        const commentDate = new Date(item.date.getTime() + (idx + 1) * 4 * 60 * 60 * 1000);
        await prisma.comment.create({
          data: {
            postId: post.id,
            authorName: c.authorName,
            authorEmail: c.authorEmail,
            content: c.content,
            approved: true,
            adminReply: c.adminReply,
            createdAt: commentDate,
          },
        });
      }
    }

    console.log('Scheduled:', post.date.toISOString(), '|', item.categorySlug, '|', post.slug);
  }
}

async function main() {
  await processImages();
  await publishPosts();
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
