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
    // Post 2 (Wiszy - Quản lý lớp học & Phần thưởng)
    {
      src: path.join(baseWiszy, '1. Giáo viên', '02_Quản lý lớp học', '06_Tab Phần thưởng.png'),
      dest: path.join(wiszyDir, 'wiszy-phan-thuong-cover.webp'),
      cover: true,
    },
    {
      src: path.join(baseWiszy, '1. Giáo viên', '02_Quản lý lớp học', '09_Tặng sao xp level.png'),
      dest: path.join(wiszyDir, 'wiszy-tang-sao-xp.webp'),
      cover: false,
    },
    {
      src: path.join(baseWiszy, '1. Giáo viên', '02_Quản lý lớp học', '04_Tab Tổ.png'),
      dest: path.join(wiszyDir, 'wiszy-chia-to.webp'),
      cover: false,
    },
    // Post 3 (Wiszy - Bản đồ nhiệm vụ & Điểm danh)
    {
      src: path.join(baseWiszy, '2. Học sinh', '02_Trang chủ', '05_Nhiệm vụ (bản đồ).png'),
      dest: path.join(wiszyDir, 'wiszy-ban-do-nhiem-vu-cover.webp'),
      cover: true,
    },
    {
      src: path.join(baseWiszy, '2. Học sinh', '02_Trang chủ', '04_Điểm danh hằng ngày.png'),
      dest: path.join(wiszyDir, 'wiszy-diem-danh-hang-ngay.webp'),
      cover: false,
    },
    {
      src: path.join(baseWiszy, '2. Học sinh', '02_Trang chủ', '01_Trang chủ.png'),
      dest: path.join(wiszyDir, 'wiszy-trang-chu-hoc-sinh.webp'),
      cover: false,
    },
    // Post 4 (Hành trình làm nghề - Tháng 12)
    {
      src: path.join(artDir, 'preview_dec13_nam_solopreneur_1796048343379.jpg'),
      dest: path.join(process.cwd(), 'public', 'images', 'thang-12-nhin-lai-mot-nam-solopreneur.webp'),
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
    slug: 'cai-gi-khong-duoc-thi-bo-bai-hoc-lam-bo-cong-cu-chuyen-doi-file',
    categorySlug: 'tu-duy-san-pham',
    date: new Date('2026-12-07T00:00:00.000Z'), // 07:00 AM GMT+7
    title: '"Cái gì làm không tới nơi tới chốn thì bỏ, không ráng": Bài học từ lần tự xây bộ công cụ chuyển đổi file miễn phí',
    description:
      'Hậu trường tự viết Trung tâm Chuyển đổi File & Media miễn phí trên HarryShare: từ việc sửa lại lõi PDF sang Word cho giữ đúng định dạng đến quyết định cắt bỏ tính năng không ổn định để giữ trải nghiệm sạch sẽ.',
    coverImage: '/images/thumb-chuyen-doi-file.webp',
    readTime: 6,
    views: 185,
    likes: 19,
    shares: 4,
    content: `Tuần rồi mình vừa bổ sung thêm một tiện ích mới vào mục [Công cụ miễn phí trên HarryShare](/du-an-tai-nguyen/chuyen-doi-file): **Trung tâm Chuyển đổi File & Media Đa Năng**.

Ban đầu, ý tưởng trong đầu mình khá tham lam. Mình muốn gom tất cả những thao tác hay dùng nhất khi làm việc văn phòng và sáng tạo nội dung vào chung một trang: đổi **PDF ↔ Word**, gộp/tách trang PDF, chuyển ảnh sang PDF, tách lời bài hát từ **MP3 sang phụ đề SRT**, thậm chí nhét luôn cả **tải MP3 trực tiếp từ YouTube**.

Nhưng đến lúc bắt tay vào làm và kiểm thử từng nút bấm một, mình lại học được một bài học làm sản phẩm rất đáng nhớ.

## 1. "Chạy được" và "dùng được thật" là hai chuyện rất khác nhau

Ở phiên bản nháp đầu tiên của tính năng **PDF → Word**, code chạy không báo lỗi, bấm nút là tải được file \`.docx\` về máy. Nhìn qua thì tưởng xong rồi.

Nhưng khi mở file Word ra kiểm tra thực tế thì... mất sạch định dạng. Tiêu đề bị biến thành chữ thường, bảng biểu rớt dòng lộn xộn, cả trang văn bản thành một mảng chữ đều nhau tăm tắp. Nếu người dùng tải về mà phải ngồi căn chỉnh lại từ đầu thì thà họ copy-paste tay cho nhanh.

Mình buộc phải dừng lại và viết lại toàn bộ lõi đọc PDF:

* Đo lại cỡ chữ thực tế của từng đoạn để phân cấp **Tiêu đề H1, H2, H3** và tự gộp tiêu đề nhiều dòng.
* Giữ lại **in đậm, in nghiêng, căn giữa / căn phải**, thụt đầu dòng và danh sách bullet.
* Tự động gộp các dòng văn bản bị ngắt cứng thành đoạn văn liền mạch để mở lên Word là sửa được ngay.
* Nhận diện các cột thẳng hàng để dựng lại thành **bảng biểu thật** có viền, đồng thời thêm riêng chế độ **Giữ nguyên 100% bố cục** cho những file CV thiết kế phức tạp hoặc file ảnh scan.

Làm kỹ hơn một chút, thời gian tốn thêm gấp đôi, nhưng lúc mở file kết quả ra nhìn thấy hợp đồng tiếng Việt 6 trang vẫn giữ nguyên cấu trúc bảng và tiêu đề thì cảm giác hoàn toàn khác.

## 2. Biết dừng đúng lúc với những thứ bị giới hạn hạ tầng

Bài học thứ hai đến từ tính năng **tải MP3 từ YouTube**. Website HarryShare đang chạy gọn nhẹ trên hạ tầng Serverless của Vercel. Khi kiểm thử thực tế, YouTube chặn thẳng toàn bộ các yêu cầu tải stream từ dải IP trung tâm dữ liệu.

Lúc đó mình đứng trước hai lựa chọn:

1. Cố gắng "chữa cháy" bằng cách tìm các API miễn phí trôi nổi bên ngoài — hôm nay chạy, ngày mai chết, người dùng bấm vào báo lỗi liên tục.
2. Thuê thêm một máy chủ riêng chỉ để gánh một tính năng phụ không phải trọng tâm.

Cuối cùng mình chọn phương án thứ ba, cũng là câu mình tự nhắc bản thân nhiều nhất khi làm sản phẩm cá nhân: **cái gì làm không tới nơi tới chốn thì bỏ, không ráng.**

Mình gỡ bỏ hoàn toàn lời hứa tải MP3 từ YouTube, thay tab đó bằng hai tiện ích chạy thật 100% và ổn định lâu dài: **Tách âm thanh từ Video có sẵn (MP4/WebM/MOV → WAV)** ngay trên trình duyệt và **Lấy ảnh bìa Full HD từ link YouTube**.

## 3. Ít hơn nhưng chắc tay hơn

Khi tự làm sản phẩm một mình (Solopreneur), cám dỗ lớn nhất là muốn nhồi thật nhiều tính năng để nhìn trang giới thiệu cho "hoành tráng". Nhưng trải nghiệm của người dùng lại rất thực tế: chỉ cần **một nút bấm lỗi hoặc một lời hứa không làm được**, niềm tin với toàn bộ 4–5 tính năng tốt còn lại cũng tụt theo.

Giờ thì bộ công cụ tại [/du-an-tai-nguyen/chuyen-doi-file](/du-an-tai-nguyen/chuyen-doi-file) gọn gàng hơn nhiều:

* **PDF ↔ Word (.docx)** và **Gộp / Tách / Ảnh ↔ PDF**: xử lý 100% ngay trên trình duyệt, không gửi tài liệu cá nhân lên máy chủ.
* **MP3 → Lyric SRT**: có cả chế độ AI tự động lẫn chế độ nghe và bấm mốc thời gian thủ công miễn phí.
* **Tách âm thanh Video & Chuyển đổi CSV / JSON / Markdown**: bấm vào là ra kết quả ngay.

Nếu bạn đang làm một sản phẩm hay dịch vụ của riêng mình, thử rà lại xem có tính năng nào mình đang "ráng giữ" dù biết nó chạy chưa ổn không. Đôi khi cắt bớt đi một thứ chập chờn lại là cách nhanh nhất để nâng chất lượng cả sản phẩm lên một bậc.`,
    comments: [
      {
        authorName: 'Minh Quân',
        authorEmail: 'minhquan.ops@gmail.com',
        content:
          'Mình vừa thử tính năng gộp PDF và đổi file hợp đồng PDF sang Word, xử lý ngay trên máy không phải upload lên server lạ thấy yên tâm hẳn. Rất đồng tình với quan điểm tính năng nào chưa chắc thì cắt bỏ.',
        adminReply:
          'Cảm ơn Quân đã dùng thử nhé! Tài liệu hợp đồng hay giấy tờ cá nhân xử lý cục bộ trên trình duyệt là ưu tiên số 1 của mình khi làm công cụ này.',
      },
      {
        authorName: 'Hoàng Yến',
        authorEmail: 'hoangyen.content@gmail.com',
        content:
          'Mình thích nhất mục tách âm thanh từ video MP4 sang WAV với tạo SRT thủ công. Mấy lần làm clip ngắn toàn phải cài phần mềm nặng, giờ mở trình duyệt xử lý vài giây là xong.',
        adminReply:
          'Nghe Yến dùng thấy tiện là mình mừng rồi! Nếu trong quá trình dùng có định dạng nào cần thêm cứ nhắn mình bổ sung dần nhé.',
      },
    ],
  },
  {
    slug: 'tang-sao-chia-to-doi-phan-thuong-quan-ly-lop-hoc-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2026-12-09T00:00:00.000Z'),
    title: 'Tặng sao, chia tổ và đổi phần thưởng trên lớp: Cách biến quản lý lớp học thành động lực tự giác trên Wiszy',
    description:
      'Làm sao để việc chấm thi đua, cộng điểm tổ và khen thưởng học sinh tiểu học đỡ mất công ghi sổ mà trẻ lại hào hứng giữ nề nếp? Chia sẻ cách mình thiết kế nhóm tính năng Quản lý lớp học trên Wiszy.',
    coverImage: '/images/wiszy/wiszy-phan-thuong-cover.webp',
    readTime: 5,
    views: 172,
    likes: 18,
    shares: 3,
    content: `Hồi nói chuyện với một vài thầy cô tiểu học trước khi làm [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình nhận ra một chuyện rất thú vị: phần tốn nhiều năng lượng nhất trong một buổi dạy không phải lúc nào cũng là soạn giáo án, mà thường là **giữ nề nếp và chấm thi đua lớp học**.

Cô nào cũng có sổ theo dõi, bảng dán sticker hoặc phiếu khen. Nhưng cuối tuần tổng kết lại rất dễ rơi rớt phiếu, nhầm điểm tổ, hoặc bận quá quên cộng sao cho một bạn vừa phát biểu tốt hồi đầu giờ. Với trẻ con lớp 1 đến lớp 5, chỉ cần một lời khen bị quên mất là các con hụt hẫng ngay.

## 1. Chia tổ rõ ràng để nuôi tinh thần đồng đội

Thay vì chỉ quản lý từng học sinh rời rạc, trong mục **Quản lý lớp học** trên Wiszy, mình thiết kế riêng một **Tab Tổ** để thầy cô gom học sinh theo đúng sơ đồ bàn ngồi trên lớp.

![Giao diện Tab Tổ trong Quản lý lớp học trên Wiszy](/images/wiszy/wiszy-chia-to.webp)

Khi điểm số gắn với cả tổ, tự nhiên các bạn trong nhóm sẽ nhắc nhở nhau nhẹ nhàng hơn: bạn nào quên mang vở, bạn nào nói chuyện riêng thì cả tổ cùng nhắc để giữ sao chung. Thầy cô đỡ phải lớn tiếng mà lớp vẫn vào nề nếp.

## 2. Tặng sao & XP ngay trong tiết học chỉ với 1–2 cú chạm

Một nguyên tắc mình giữ xuyên suốt khi thiết kế giao diện cho giáo viên là **không được làm gián đoạn nhịp giảng bài**. Nếu muốn cộng 1 sao cho học sinh mà phải mở 4–5 màn hình thì chắc chắn thầy cô sẽ bỏ sau 2 ngày.

![Cửa sổ tặng sao và XP nhanh cho học sinh trên Wiszy](/images/wiszy/wiszy-tang-sao-xp.webp)

Trên Wiszy, ngay tại danh sách lớp, giáo viên có thể bấm tặng nhanh sao hoặc điểm kinh nghiệm (XP) kèm lý do ngắn gọn (*phát biểu xây dựng bài, giữ trật tự tốt, giúp đỡ bạn...*). Số sao lập tức đồng bộ sang tài khoản của học sinh để tối về con mở lên khoe với bố mẹ.

## 3. Tab Phần thưởng: Không cần quà đắt tiền, chỉ cần đúng thứ trẻ thích

Điều mình thích nhất ở nhóm tính năng này là **Tab Phần thưởng**. Thay vì cố định sẵn vài món quà cứng nhắc, thầy cô được tự tạo danh sách phần thưởng phù hợp với văn hóa lớp mình và đặt mốc sao tương ứng:

* **10 sao:** Chọn chỗ ngồi yêu thích trong 1 buổi học.
* **15 sao:** Miễn 1 lần trực nhật hoặc làm "trợ giảng nhí" giúp cô phát vở.
* **25 sao:** Nhận 1 món quà nhỏ hoặc thư khen gửi về cho bố mẹ.

Mỗi lần học sinh đổi thưởng đều được lưu lại trong **Lịch sử trao thưởng** minh bạch, không còn cảnh tranh cãi "cô ơi tuần trước con đổi rồi hay chưa".

## Kết lại

Công nghệ trong lớp học không thay thế sự ân cần của thầy cô, nhưng nó có thể gánh bớt phần ghi chép lặt vặt để sự ghi nhận đến với học trò **kịp thời và công bằng hơn**. Khi nỗ lực nhỏ mỗi ngày đều được nhìn thấy, trẻ sẽ tự giác cố gắng mà chẳng cần ai phải thúc ép.`,
    comments: [
      {
        authorName: 'Cô Thu Hằng',
        authorEmail: 'thuhang.tieuhoc@gmail.com',
        content:
          'Mình rất ưng ý tưởng tự đặt phần thưởng không tốn chi phí như "được chọn chỗ ngồi 1 buổi" hay "làm tổ trưởng 1 ngày". Mấy bé lớp 3 mê mấy đặc quyền nhỏ này lắm, có khi còn thích hơn cả kẹo bánh.',
        adminReply:
          'Dạ đúng rồi cô Hằng! Các bạn nhỏ thích nhất cảm giác được công nhận và có một chút "đặc quyền" vui vui trước cả lớp.',
      },
      {
        authorName: 'Thầy Đức Anh',
        authorEmail: 'ducanh.gv@gmail.com',
        content:
          'Nhìn giao diện gọn ghẽ quá. Cho mình hỏi lúc tổng kết cuối tuần có xem lại được lịch sử cộng sao từng bạn không bạn?',
        adminReply:
          'Dạ có đầy đủ lịch sử trao thưởng và biến động sao của từng học sinh luôn thầy nhé, cuối tuần mở ra tổng kết nhanh lắm ạ.',
      },
    ],
  },
  {
    slug: 'ban-do-nhiem-vu-diem-danh-moi-ngay-gamification-vua-du-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2026-12-11T00:00:00.000Z'),
    title: 'Bản đồ nhiệm vụ và điểm danh mỗi ngày: Gamification vừa đủ để trẻ thích học mà không bị cuốn vào "nghiện game"',
    description:
      'Làm sao ứng dụng trò chơi hóa (gamification) vào app học tập tiểu học để trẻ hào hứng ôn bài mỗi tối nhưng vẫn giữ được sự tập trung và không lệ thuộc màn hình? Góc nhìn thiết kế từ Wiszy.',
    coverImage: '/images/wiszy/wiszy-ban-do-nhiem-vu-cover.webp',
    readTime: 5,
    views: 168,
    likes: 17,
    shares: 3,
    content: `Khi nhắc đến cụm từ *gamification* (trò chơi hóa) trong giáo dục, nhiều phụ huynh mình trò chuyện cùng vừa thích lại vừa lo.

Thích vì có chút yếu tố trò chơi thì con đỡ sợ học, tự giác ngồi vào bàn hơn. Nhưng lo vì hiện nay không ít ứng dụng học tập lại bê nguyên cơ chế gây nghiện của game thương mại vào: vòng quay may rủi, hiệu ứng chớp nháy liên tục, thông báo giục giã, bảng xếp hạng cạnh tranh gay gắt. Kết quả là trẻ chỉ chăm chăm mở app để "cày quà" chứ chẳng nhớ nổi kiến thức vừa học.

Lúc thiết kế giao diện học sinh cho [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình đặt ra một nguyên tắc rõ ràng: **gamification chỉ là gia vị vừa đủ để trẻ bắt đầu dễ dàng, không bao giờ được lấn át việc học.**

## 1. Màn hình Trang chủ gọn mắt, mở lên là biết cần làm gì

Trẻ tiểu học rất dễ bị phân tâm nếu màn hình có quá nhiều nút bấm và banner quảng cáo. Vì vậy trang chủ học sinh trên Wiszy được giữ rất thoáng: phía trên là thông tin cơ bản và tiến độ hôm nay, bên dưới là các lối vào trực tiếp tới bài học, bài trắc nghiệm và nhiệm vụ.

![Giao diện Trang chủ học sinh tối giản trên Wiszy](/images/wiszy/wiszy-trang-chu-hoc-sinh.webp)

Không có pop-up mời mua gói, không có quảng cáo bên thứ ba xen ngang. Một bé lớp 2 chỉ cần hướng dẫn đúng 1 lần là tự biết bấm vào đâu để làm bài cô giao.

## 2. Bản đồ nhiệm vụ: Chia mục tiêu lớn thành từng chặng nhỏ

Thay vì đưa cho trẻ một danh sách dài dằng dặc toàn chữ, **Bản đồ nhiệm vụ** trực quan hóa lộ trình học thành từng chặng ngắn. Hoàn thành xong một bài luyện tập hay một thử thách nhỏ là mở khóa được điểm tiếp theo trên bản đồ.

Cách làm này giúp trẻ có cảm giác tiến bộ rõ ràng sau mỗi **10–15 phút học tập trung**, không bị ngợp trước khối lượng kiến thức của cả học kỳ.

## 3. Điểm danh hằng ngày để nuôi thói quen nhỏ

Mình cũng thêm một ô **Điểm danh hằng ngày** rất nhẹ nhàng. Không phạt nặng nếu lỡ quên một ngày, không dọa mất hết thành tích — chỉ đơn giản là một lời chúc nhỏ và vài ngôi sao khích lệ khi con duy trì được thói quen vào ôn bài đều đặn.

![Màn hình Điểm danh hằng ngày nhẹ nhàng trên Wiszy](/images/wiszy/wiszy-diem-danh-hang-ngay.webp)

## Kết lại

Một ứng dụng học tập tốt cho trẻ em không nên cố giữ trẻ dán mắt vào màn hình càng lâu càng tốt. Ngược lại, thành công lớn nhất với mình là khi con mở Wiszy lên **15 phút mỗi tối**, hoàn thành xong chặng nhiệm vụ của ngày hôm đó với tâm trạng vui vẻ, rồi tự giác gấp máy lại đi chơi hoặc đọc sách giấy cùng gia đình.`,
    comments: [
      {
        authorName: 'Chị Ngọc Mai',
        authorEmail: 'ngocmai.phuhuynh@gmail.com',
        content:
          'Rất thích quan điểm "15 phút mỗi tối rồi gấp máy lại". Mình sợ nhất mấy app học mà cứ nhảy quảng cáo với vòng quay trúng thưởng làm con học thì ít mà nghịch thì nhiều.',
        adminReply:
          'Cảm ơn chị Mai đã đồng cảm ạ! Khi làm cho các bạn nhỏ, mình luôn tự hỏi nếu là con mình dùng thì mình có yên tâm để bé tự mở máy học không.',
      },
      {
        authorName: 'Cô Thanh Thảo',
        authorEmail: 'thanhthao.tht@gmail.com',
        content:
          'Giao diện bản đồ nhìn rõ ràng và dịu mắt quá, các bé lớp 2 nhà mình chắc chắn thích kiểu đi từng chặng nhỏ thế này.',
        adminReply:
          'Dạ cảm ơn cô Thảo! Mong là bản đồ nhiệm vụ sẽ giúp các bạn nhỏ lớp cô thêm hào hứng mỗi tối ôn bài ạ.',
      },
    ],
  },
  {
    slug: 'thang-12-nhin-lai-mot-nam-solopreneur-giu-nhip-do-ben-bi',
    categorySlug: 'hanh-trinh-lam-nghe',
    date: new Date('2026-12-13T00:00:00.000Z'),
    title: 'Tháng 12 nhìn lại một năm làm Solopreneur: Thứ đáng giữ nhất không phải số dự án, mà là nhịp độ làm việc bền bỉ',
    description:
      'Giữa tháng 12 ngồi chậm lại nhìn một năm tự làm chủ công việc: bỏ bớt áp lực ôm đồm, giữ nhịp xuất bản đều đặn và 3 câu hỏi nhẹ nhàng để tự rà soát trước khi bước sang năm mới.',
    coverImage: '/images/thang-12-nhin-lai-mot-nam-solopreneur.webp',
    readTime: 6,
    views: 205,
    likes: 24,
    shares: 5,
    content: `Bước sang giữa tháng 12, không khí xung quanh bắt đầu có cảm giác vội vã rất quen thuộc. Ai cũng tất bật chốt sổ cuối năm, tổng kết KPI, liệt kê những mục tiêu hồi tháng 1 đặt ra mà vẫn còn dang dở.

Mấy năm trước, cứ tới tầm này là mình hay rơi vào trạng thái sốt ruột. Nhìn danh sách ý tưởng còn dài, mình lại tự trách sao năm nay chưa làm kịp thêm dự án A, chưa ra mắt kịp tính năng B.

Nhưng năm nay ngồi chậm lại bên tách trà nóng, mình nhìn mọi thứ khác đi một chút.

## 1. Cạm bẫy của những cú bứt tốc quá sức

Làm Solopreneur (tự làm chủ một mình) có một đặc sản rất dễ gặp: **làm việc theo cảm hứng**. Có những tuần năng lượng lên cao, mình thức khuya code liên tục 12–14 tiếng, viết liền mấy bài, lên kế hoạch cho cả quý. Rồi ngay tuần sau đó thì tụt pin hoàn toàn, nhìn vào màn hình không muốn gõ thêm dòng nào.

Sau nhiều lần lên xuống như vậy, mình mới thấm: **một tuần làm việc điên cuồng không bao giờ thắng nổi 50 tuần làm việc đều đặn, vừa sức.**

Những kết quả mình thấy hài lòng nhất trong năm nay — từ việc duy trì blog chia sẻ thật đều đặn mỗi tuần, hoàn thiện từng chi tiết nhỏ cho Wiszy, đến việc dọn dẹp lại website cá nhân gọn gàng hơn — đều không đến từ một đêm thức trắng nào cả. Chúng đến từ việc ngày nào cũng chịu khó tiến thêm một đoạn ngắn.

## 2. Học cách nói "không" với chính ý tưởng của mình

Làm một mình thì không có sếp giao việc, nhưng chính mình lại hay trở thành "người sếp khó tính nhất" vì cứ liên tục đẻ thêm ý tưởng mới.

Năm nay mình tập được một thói quen khá hay: mỗi khi nảy ra một ý tưởng mới, mình không lao vào làm ngay mà ghi vào sổ chờ 1 tuần. Hơn một nửa số ý tưởng sau 7 ngày nhìn lại thấy... không làm cũng chẳng sao.

Nhờ biết dừng và cắt bớt những thứ lan man, mình còn đủ năng lượng để chăm chút những việc thực sự quan trọng — cái nào đã làm thì cố gắng làm cho sạch, cho tử tế.

## 3. Ba câu hỏi nhẹ nhàng cho những ngày cuối năm

Thay vì viết một bản kế hoạch năm mới dài 5 trang đầy áp lực, tháng 12 này mình chỉ ngồi trả lời gọn 3 câu hỏi:

1. **Việc gì trong năm qua mang lại giá trị thật và khiến mình thấy vui khi làm?** (Giữ lại và đào sâu thêm.)
2. **Việc gì đang ngốn nhiều thời gian nhưng hiệu quả thấp hoặc khiến mình mệt mỏi?** (Mạnh dạn cắt bớt hoặc làm đơn giản lại.)
3. **Nhịp sinh hoạt và làm việc nào mình có thể duy trì bền bỉ thêm 12 tháng nữa mà không bị kiệt sức?**

Chúc bạn có một buổi Chủ Nhật tháng 12 thật nhẹ nhàng. Nếu năm nay có vài mục tiêu chưa kịp hoàn thành hết, cũng không sao cả — miễn là bạn vẫn còn giữ được sức khỏe, sự tỉnh táo và một nhịp bước vững vàng để đi tiếp sang năm mới.`,
    comments: [
      {
        authorName: 'Trung Kiên',
        authorEmail: 'trungkien.freelance@gmail.com',
        content:
          'Đọc bài sáng Chủ Nhật thấy nhẹ đầu hẳn. Mình làm freelancer năm nay cũng hay bị kiểu tuần làm 14 tiếng xong tuần sau tụt mood không muốn đụng vào máy. Đúng là giữ được nhịp đều mới là khó nhất.',
        adminReply:
          'Đồng cảm với Kiên lắm! Cứ giữ một nhịp vừa sức mà ngày nào cũng tiến một chút, cuối năm nhìn lại bất ngờ vì đi được xa hơn mình tưởng nhiều đó.',
      },
      {
        authorName: 'Phương Linh',
        authorEmail: 'phuonglinh.writer@gmail.com',
        content:
          'Mình thích mẹo "ghi ý tưởng vào sổ chờ 7 ngày". Nhiều lúc mình cũng hay bị cuốn theo ý tưởng mới rồi bỏ dở việc đang làm dở dang.',
        adminReply:
          'Thử áp dụng xem sao nhé Linh, 7 ngày là khoảng lặng cực kỳ hiệu quả để lọc ra đâu là việc thật sự đáng làm.',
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
