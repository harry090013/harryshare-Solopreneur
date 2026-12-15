const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const POSTS_BATCH_1 = [
  {
    slug: 'viet-prompt-cho-ai-khong-can-cong-thuc-dai-dong-4-cau-hoi',
    categorySlug: 'cong-nghe-ai',
    date: new Date('2026-12-21T00:00:00.000Z'),
    title: 'Viết prompt cho AI không cần công thức dài dòng: 4 câu hỏi mình luôn đặt ra trước khi gõ lệnh',
    description:
      'Thay vì lưu hàng trăm câu lệnh mẫu phức tạp rồi chẳng bao giờ dùng hết, chỉ cần trả lời rõ 4 câu hỏi ngắn trước khi nhắn cho AI là chất lượng đầu ra đã khác hẳn.',
    coverImage: '/images/tet2027/01-viet-prompt-ai-4-cau-hoi.webp',
    readTime: 5,
    views: 192,
    likes: 21,
    shares: 4,
    content: `Trên mạng bây giờ có rất nhiều bài chia sẻ kiểu *"Bộ 500 câu prompt đỉnh cao"*, nhưng thú thật mình thấy phần lớn những câu lệnh sao chép sẵn lại cho ra kết quả khá chung chung và cứng nhắc.

Sau hơn một năm làm việc hằng ngày với AI — từ lập trình tính năng, kiểm tra tài liệu đến lên khung nội dung — mình nhận ra một điều rất đơn giản: **AI không cần câu lệnh hoa mỹ, AI chỉ cần bạn diễn đạt rõ ràng như đang giao việc cho một cộng sự mới vào nhóm.**

Trước khi gõ bất kỳ yêu cầu nào dài hơn 2 dòng, mình luôn tự trả lời nhanh 4 câu hỏi sau:

## 1. Bối cảnh thật của việc này là gì?
Đừng chỉ nói *"Viết giúp tôi một email gửi khách hàng"*. Hãy nói rõ: khách hàng này là ai, hai bên đã làm việc tới bước nào, và điều gì đang cần làm rõ. Chỉ thêm 2 câu bối cảnh là AI đã loại bỏ được 80% câu chữ sáo rỗng.

## 2. Kết quả đầu ra dùng để làm gì?
Đầu ra để gửi Zalo nhanh cho đối tác sẽ hoàn toàn khác với đầu ra để đăng lên website hay đưa vào báo cáo PDF. Nói rõ định dạng mong muốn (đoạn ngắn 5 dòng, bảng so sánh 3 cột, hay danh sách gạch đầu dòng) giúp bạn đỡ mất công chỉnh lại.

## 3. Ràng buộc và những điều KHÔNG được làm là gì?
Đây là phần nhiều người hay bỏ qua nhất. Ví dụ: *"Không dùng từ ngữ phóng đại bán hàng"*, *"Không tự bịa số liệu nếu không có trong dữ liệu mình đưa"*, *"Giữ ngôn ngữ tiếng Việt tự nhiên, không dịch thô từ tiếng Anh"*. Chỉ cần đặt 2–3 rào chắn rõ ràng, chất lượng câu trả lời tăng lên thấy rõ.

## 4. Mình có một ví dụ mẫu nào gần giống không?
Nếu bạn thích một giọng văn hay một cấu trúc bảng cụ thể, dán kèm 1 đoạn mẫu ngắn khoảng 5–10 dòng. Một ví dụ thật luôn hiệu quả hơn cả trang giấy giải thích lý thuyết.

## Kết lại
Viết prompt giỏi thực chất không phải là một kỹ năng "bí truyền" nào cả — nó chính là **kỹ năng suy nghĩ rõ ràng và giao tiếp mạch lạc**. Khi chính bạn biết rõ mình cần gì, câu lệnh gửi cho AI tự nhiên sẽ ngắn gọn và trúng đích.`,
    comments: [
      {
        authorName: 'Hoàng Minh',
        authorEmail: 'hoangminh.ba@gmail.com',
        content: 'Đúng ý mình luôn, mấy bộ prompt 10 dòng trên mạng copy vào dùng toàn ra văn phong rất giả. Thêm phần "những điều không được làm" hiệu quả thật sự.',
        adminReply: 'Chuẩn luôn Minh ơi! Đặt rõ ranh giới những gì không muốn AI viết ra là cách nhanh nhất để kéo chất lượng lên.',
      },
      {
        authorName: 'Kim Ngân',
        authorEmail: 'kimngan.hr@gmail.com',
        content: 'Cảm ơn bài viết gọn và dễ áp dụng ngay. Mình hay quên đưa ví dụ mẫu nên phải sửa đi sửa lại mấy lần.',
        adminReply: 'Ngân cứ thử đính kèm 1 đoạn mẫu nhỏ ở lần tới xem, tiết kiệm được nhiều thời gian chỉnh sửa lắm đó!',
      },
    ],
  },
  {
    slug: 'cua-hang-doi-qua-bang-sao-tu-kiem-tren-wiszy-bai-hoc-tich-luy',
    categorySlug: 'wiszy',
    date: new Date('2026-12-23T00:00:00.000Z'),
    title: 'Cửa hàng đổi quà bằng sao tự kiếm trên Wiszy: Dạy trẻ bài học nhỏ về tích lũy và lựa chọn',
    description:
      'Không nạp tiền, không mua bán bằng tiền thật — Cửa hàng trên Wiszy chỉ dùng những ngôi sao học sinh tự tích lũy qua việc ôn bài đều đặn để trẻ học cách chờ đợi và chọn thứ mình thật sự thích.',
    coverImage: '/images/wiszy/wiszy-cua-hang-sao-cover.webp',
    readTime: 5,
    views: 178,
    likes: 19,
    shares: 3,
    content: `Khi làm tính năng **Cửa hàng** cho học sinh trên [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), điều đầu tiên mình cam kết với chính mình là: **tuyệt đối không có nút nạp tiền hay mua vật phẩm bằng tiền thật**.

Mọi ngôi sao trong Cửa hàng đều chỉ có một cách duy nhất để có được: con hoàn thành bài học, ôn tập trắc nghiệm, điểm danh đều đặn hoặc được thầy cô, bố mẹ khen thưởng.

## 1. Cảm giác tự hào với những ngôi sao tự kiếm được
Trẻ tiểu học rất thích cảm giác mình làm được một việc có ích và nhìn thấy thành quả rõ ràng. Khi hoàn thành xong một chặng ôn tập và thấy số sao trong túi tăng lên, các con không chỉ vui vì có sao mà còn hiểu mối liên hệ rất tự nhiên giữa **cố gắng** và **thành quả**.

## 2. Học cách trì hoãn sự thỏa mãn để đổi món đồ lớn hơn
Trong Cửa hàng Wiszy, có những vật phẩm nhỏ cần ít sao, nhưng cũng có những khung ảnh đại diện hay phụ kiện đặc biệt đòi hỏi con phải tích lũy trong nhiều ngày liền.

![Giao diện chọn vật phẩm bằng sao tích lũy trong Cửa hàng Wiszy](/images/wiszy/wiszy-cua-hang-chon-vat-pham.webp)

Rất nhiều phụ huynh kể lại một chi tiết dễ thương: thay vì có bao nhiêu tiêu hết bấy nhiêu, các bé bắt đầu tự tính nhẩm *"Con còn thiếu 15 sao nữa, tối nay con làm thêm 2 bài Toán để đủ đổi món này"*. Một bài học nhỏ về **tích lũy và biết lựa chọn** đến với trẻ nhẹ nhàng mà chẳng cần bài giảng lý thuyết nào.

## Kết lại
Một tính năng nhỏ nếu được đặt đúng triết lý giáo dục có thể mang lại nhiều hơn niềm vui thoáng qua. Với Wiszy, mỗi ngôi sao trẻ tích được là một dấu mốc nhắc con rằng: sự kiên trì mỗi ngày luôn mang lại quả ngọt.`,
    comments: [
      {
        authorName: 'Chị Mỹ Hạnh',
        authorEmail: 'myhanh.mom@gmail.com',
        content: 'Rất thích nguyên tắc không có nút nạp tiền trong app học của trẻ em. Con tự học để tích sao đổi phụ kiện nhân vật vừa an toàn vừa giúp bé biết tiết kiệm.',
        adminReply: 'Dạ cảm ơn chị Hạnh! Mình muốn Wiszy giữ đúng sự trong sáng của môi trường học tập cho các bạn nhỏ ạ.',
      },
      {
        authorName: 'Thầy Quốc Trung',
        authorEmail: 'quoctrung.gv@gmail.com',
        content: 'Kết hợp sao cô tặng trên lớp với cửa hàng đổi đồ này làm mấy bé hào hứng phát biểu hẳn lên.',
        adminReply: 'Dạ đúng rồi thầy Trung, khi sao trên lớp và sao tự học ở nhà nối liền với nhau thì động lực của các con bền hơn nhiều ạ.',
      },
    ],
  },
  {
    slug: 'mot-ngay-giang-sinh-lam-viec-cham-lai-nghi-ngoi-khong-ay-nay',
    categorySlug: 'hanh-trinh-lam-nghe',
    date: new Date('2026-12-25T00:00:00.000Z'),
    title: 'Một ngày Giáng Sinh làm việc chậm lại: Học cách nghỉ ngơi mà không thấy áy náy khi tự làm chủ',
    description:
      'Một trong những căn bệnh thầm lặng của người làm Solopreneur là cảm giác tội lỗi mỗi khi rời khỏi bàn phím. Nhân ngày 25/12, vài dòng tự nhắc mình về nghệ thuật nghỉ ngơi tử tế.',
    coverImage: '/images/tet2027/03-giang-sinh-nghi-ngoi-khong-ay-nay.webp',
    readTime: 4,
    views: 184,
    likes: 23,
    shares: 4,
    content: `Hồi còn đi làm văn phòng, cứ tới ngày lễ hay cuối tuần là mình đóng máy tính rất gọn gàng, tâm trí tách hẳn khỏi công việc. Nhưng từ ngày chuyển sang làm Solopreneur (tự làm chủ một mình), có một cảm giác rất lạ xuất hiện: **hễ nghỉ ngơi một buổi là trong đầu lại lởn vởn cảm giác áy náy**.

Dù chẳng có ai thúc giục, mình vẫn tự hỏi: *"Hôm nay mình không code thêm tính năng nào, không viết thêm bài nào, liệu có đang chậm lại so với người khác không?"*.

## 1. Làm việc liên tục không đồng nghĩa với tiến bộ liên tục
Phải mất một thời gian dài tự quan sát bản thân, mình mới nhận ra sự thật ngược lại: những quyết định tệ nhất, những đoạn code nhiều lỗi nhất và những bài viết khô khan nhất của mình đều ra đời vào những ngày **đầu óc đã mệt nhưng vẫn cố ngồi trước màn hình**.

Khi không cho mình một khoảng nghỉ trọn vẹn, mình rơi vào trạng thái "nửa làm nửa chơi": ngồi làm thì không tập trung, mà đi chơi với gia đình thì đầu óc vẫn nghĩ về danh sách việc chưa xong.

## 2. Nghỉ ngơi cũng là một phần của kế hoạch làm nghề
Năm nay, mình tập coi những ngày nghỉ lễ như Giáng Sinh hôm nay là một phần bắt buộc của lịch làm việc — giống như việc thay nhớt cho xe sau một chặng đường dài vậy.

* Gấp laptop lại từ sớm, không mở hộp thư hay bảng thống kê.
* Ra ngoài uống một ly nước ấm, đi dạo chậm hoặc ngồi ăn một bữa cơm trọn vẹn với người thân.
* Chấp nhận rằng thế giới sẽ không sụp đổ nếu mình tạm dừng một ngày.

Chúc bạn một mùa Giáng Sinh an lành và thật nhiều bình yên. Nếu cả năm qua bạn đã cố gắng nhiều rồi, hôm nay cho phép mình nghỉ ngơi trọn vẹn mà không cần áy náy nhé.`,
    comments: [
      {
        authorName: 'Anh Tuấn',
        authorEmail: 'anhtuan.solo@gmail.com',
        content: 'Đúng tâm trạng của dân tự làm chủ luôn. Đi cafe ngày lễ mà tay vẫn hay mở điện thoại check việc. Cảm ơn lời nhắc nhẹ nhàng đúng ngày 25/12.',
        adminReply: 'Chúc Tuấn Giáng Sinh ấm áp nhé! Hôm nay cứ cất điện thoại sang một bên tận hưởng trọn vẹn một ngày thôi.',
      },
      {
        authorName: 'Bích Ngọc',
        authorEmail: 'bichngoc.pm@gmail.com',
        content: 'Thích câu "nghỉ ngơi cũng là một phần của kế hoạch làm nghề". Đọc thấy nhẹ lòng hẳn.',
        adminReply: 'Cảm ơn Ngọc đã ghé đọc, chúc bạn cuối tuần thật thư thái nhé!',
      },
    ],
  },
  {
    slug: 'vi-sao-luon-giu-trang-huong-dan-su-dung-ngan-gon-cho-moi-san-pham',
    categorySlug: 'tu-duy-san-pham',
    date: new Date('2026-12-27T00:00:00.000Z'),
    title: 'Vì sao mình luôn giữ một trang "Hướng dẫn sử dụng" thật ngắn gọn cho mọi sản phẩm?',
    description:
      'Nếu một sản phẩm cần người dùng đọc 20 trang tài liệu mới biết cách bấm nút đầu tiên thì vấn đề thường nằm ở thiết kế. Vài kinh nghiệm tối giản trải nghiệm từ HarryShare và Wiszy.',
    coverImage: '/images/tet2027/04-huong-dan-su-dung-ngan-gon.webp',
    readTime: 5,
    views: 169,
    likes: 18,
    shares: 3,
    content: `Có một câu nói rất hay trong ngành thiết kế sản phẩm: **giao diện người dùng cũng giống như một câu chuyện cười — nếu phải giải thích quá dài dòng thì nghĩa là nó chưa ổn.**

Mình thấm câu này nhất trong quá trình làm cả các công cụ miễn phí trên [HarryShare](/du-an-tai-nguyen) lẫn phần mềm giáo dục [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac).

## 1. Người dùng thật hiếm khi đọc hết hướng dẫn dài
Khi một giáo viên mở phần mềm lên lúc 9 giờ tối để soạn đề cho tiết học sáng mai, hoặc một bạn nhân viên văn phòng cần gộp gấp 3 file PDF để gửi sếp — họ không có thời gian đọc một cuốn cẩm nang 15 trang. Họ chỉ muốn mở lên, thấy ngay nút cần bấm và ra kết quả trong 1 phút.

## 2. Viết hướng dẫn ngắn là cách tốt nhất để kiểm tra lại sản phẩm
Mỗi khi mình định viết hướng dẫn cho một tính năng mới, nếu thấy phải viết tới 6–7 bước phức tạp kèm đầy ghi chú kiểu *"Lưu ý bấm nút A trước rồi mới mở tab B..."*, mình sẽ dừng việc viết hướng dẫn lại và quay ngược vào code để **sửa lại giao diện cho đơn giản hơn**.

Một trang hướng dẫn tốt với mình chỉ cần 3 thứ:
1. **1 câu nói rõ công cụ này giải quyết việc gì.**
2. **3 bước thao tác chính** (kèm đúng 1 ảnh chụp màn hình thật nếu cần).
3. **Mục hỏi nhanh những tình huống hay gặp nhất** (ví dụ: file dung lượng lớn thì xử lý thế nào, lỡ xóa nhầm thì lấy lại ở đâu).

## Kết lại
Giữ hướng dẫn sử dụng ngắn gọn không phải vì lười viết, mà vì mình muốn dồn công sức vào việc làm sản phẩm **đủ trực quan để ai mở lên cũng tự hiểu được ngay**.`,
    comments: [
      {
        authorName: 'Gia Huy',
        authorEmail: 'giahuy.ux@gmail.com',
        content: 'Mẹo quay ngược lại sửa UI khi thấy phải viết hướng dẫn quá 5 bước cực kỳ chuẩn! Áp dụng cách này sản phẩm gọn đi rõ rệt.',
        adminReply: 'Đúng rồi Huy! Nhiều lúc chính khâu viết tài liệu hướng dẫn lại giúp mình phát hiện ra luồng thao tác đang bị rườm rà.',
      },
      {
        authorName: 'Thanh Tâm',
        authorEmail: 'thanhtam.edu@gmail.com',
        content: 'Mình là giáo viên, công nhận sợ nhất mấy phần mềm bắt xem video hướng dẫn 45 phút mới biết cách tạo lớp.',
        adminReply: 'Cảm ơn cô Tâm chia sẻ góc nhìn thật nhé, đó cũng là lý do mình luôn cố gắng rút gọn từng bước trên Wiszy.',
      },
    ],
  },
  {
    slug: 'dau-solo-va-dau-truong-on-bai-tren-wiszy-thi-dua-vui-ve',
    categorySlug: 'wiszy',
    date: new Date('2026-12-28T00:00:00.000Z'),
    title: 'Đấu Solo và Đấu trường ôn bài trên Wiszy: Biến 10 phút ôn thi cuối kỳ thành màn thi đua vui vẻ',
    description:
      'Cuối tháng 12 là mùa ôn thi học kỳ 1 căng thẳng của học sinh tiểu học. Chia sẻ cách mình thiết kế Đấu trường và Đấu Solo 1v1 trên Wiszy để trẻ ôn kiến thức mà vẫn cười vui.',
    coverImage: '/images/wiszy/wiszy-dau-truong-cover.webp',
    readTime: 5,
    views: 186,
    likes: 20,
    shares: 4,
    content: `Tuần cuối tháng 12 luôn là thời điểm học sinh tiểu học bước vào đợt ôn thi học kỳ 1. Nhìn nhiều bé phải ngồi ôm tập đề cương dày cộp mỗi tối, làm đi làm lại những câu hỏi cũ đến mức uể oải, mình nghĩ mãi: **làm sao để 10 phút ôn bài mỗi tối trở nên nhẹ nhàng và có chút hào hứng hơn?**

Đó là lý do nhóm tính năng **Đấu Trường** và **Đấu Solo** ra đời trên [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac).

## 1. Trận đấu ngắn 1v1 tập trung vào đúng kiến thức đang học
Thay vì làm một bài kiểm tra kéo dài 45 phút gây mệt, chế độ **Đấu Solo** ghép hai bạn nhỏ cùng khối lớp vào một ván đấu nhanh chỉ vài câu hỏi trắc nghiệm ngắn.

![Màn hình trận đấu Solo ôn bài trực tiếp trên Wiszy](/images/wiszy/wiszy-dau-solo-tran-dau.webp)

Câu hỏi bám sát đúng chương trình Toán, Tiếng Việt, Tiếng Anh đang học. Trẻ vừa tập phản xạ đọc đề nhanh, vừa tập trung cao độ trong vài phút ngắn ngủi mà không có cảm giác bị "ép học".

## 2. Thắng hay thua đều có động lực ôn tiếp
Chi tiết mình để ý kỹ nhất nằm ở màn hình **Kết quả trận đấu**: dù thắng hay thua, hệ thống đều ghi nhận sự cố gắng của bé, hiển thị lại rõ câu nào làm đúng và câu nào cần xem lại.

![Màn hình kết quả sau trận đấu Solo trên Wiszy](/images/wiszy/wiszy-dau-solo-ket-qua.webp)

Nhờ vậy, nếu lỡ thua một câu, phản ứng tự nhiên của trẻ không phải là buồn bã bỏ cuộc, mà là *"A, câu này con biết chỗ sai rồi, cho con đấu lại một ván nữa!"*. Vô tình, con tự giác ôn lại đúng phần kiến thức mình còn hổng lúc nào không hay.

## Kết lại
Ôn thi cuối kỳ không nhất thiết phải gắn liền với nước mắt hay áp lực. Chỉ cần đổi hình thức một chút cho hợp tâm lý lứa tuổi, 10 phút ôn bài mỗi tối có thể trở thành khoảng thời gian trẻ mong chờ nhất trong ngày.`,
    comments: [
      {
        authorName: 'Chị Thu Trang',
        authorEmail: 'thutrang.mom2@gmail.com',
        content: 'Bé nhà mình tuần này đang ôn thi học kỳ 1, cho con làm vài ván Đấu Solo buổi tối thấy hào hứng hẳn, không còn uể oải như lúc làm đề giấy nữa.',
        adminReply: 'Nghe chị Trang kể mà vui quá ạ! Chúc bé nhà mình ôn thi nhẹ nhàng và làm bài thật tự tin nhé chị.',
      },
      {
        authorName: 'Thầy Hoàng Long',
        authorEmail: 'hoanglong.th@gmail.com',
        content: 'Điểm cộng lớn là xem lại được câu sai ngay sau trận đấu, như vậy mới thật sự là học chứ không phải chơi cho vui.',
        adminReply: 'Dạ đúng rồi thầy Long, khâu xem lại câu sai ngay lúc còn nhớ đề là lúc học sinh nhớ lâu nhất ạ.',
      },
    ],
  },
  {
    slug: 'don-dep-ngoi-nha-so-truoc-them-nam-moi-5-viec-nho',
    categorySlug: 'thuong-hieu-ca-nhan',
    date: new Date('2026-12-30T00:00:00.000Z'),
    title: 'Dọn dẹp "ngôi nhà số" trước thềm năm mới: 5 việc nhỏ giúp website và hồ sơ cá nhân gọn gàng hơn',
    description:
      'Trước khi bước sang 2027, dành đúng 1 tiếng đồng hồ dọn lại website cá nhân, trang giới thiệu và các đường dẫn cũ để đón khách ghé thăm với diện mạo chỉn chu nhất.',
    coverImage: '/images/tet2027/06-don-dep-ngoi-nha-so-cuoi-nam.webp',
    readTime: 5,
    views: 194,
    likes: 22,
    shares: 5,
    content: `Cuối năm ai cũng có thói quen dọn dẹp bàn làm việc, nhà cửa cho tinh tươm trước thềm năm mới. Nhưng với người làm nghề tự do hay Solopreneur, có một nơi khác cũng rất cần được "quét bụi" mỗi cuối tháng 12: **ngôi nhà số** (website cá nhân, trang giới thiệu, bio mạng xã hội).

Dưới đây là checklist 5 việc nhỏ mình tự làm mỗi dịp 30/12 — chỉ tốn khoảng 1 tiếng nhưng hiệu quả thấy rõ:

## 1. Đọc lại trang "Giới thiệu" xem còn đúng với hiện tại không
Rất nhiều website cá nhân vẫn để thông tin từ 2 năm trước: dịch vụ cũ không còn làm, tuổi tác hay cột mốc chưa cập nhật, đường dẫn cũ đã hỏng. Hãy sửa lại thật ngắn gọn để phản ánh đúng con người và công việc hiện tại của bạn.

## 2. Rà soát các liên kết hỏng và nút bấm lỗi
Bấm thử lại các nút quan trọng nhất: nút Liên hệ, nút tải tài nguyên miễn phí, nút xem sản phẩm. Một đường link báo lỗi 404 ngay trên trang chủ dễ làm giảm thiện cảm hơn mình tưởng rất nhiều.

## 3. Gom lại danh mục bài viết cho dễ tìm
Sau một năm viết đều, các chuyên mục dễ bị dàn trải. Hãy gom những bài cùng một dự án hay chủ đề trọng tâm về chung một nhóm để người mới ghé thăm có thể đọc liền mạch.

## 4. Sao lưu toàn bộ dữ liệu quan trọng
Tải về bản sao lưu cơ sở dữ liệu bài viết, hình ảnh gốc và danh sách tài nguyên. Làm nghề một mình, sự an tâm về dữ liệu luôn đáng giá hơn mọi thứ.

## 5. Xóa bớt những thứ không còn phù hợp
Đừng ngại ẩn hoặc bỏ đi những công cụ thử nghiệm chạy chưa ổn định, hay những bài viết cũ không còn đúng với giá trị bạn theo đuổi. Một ngôi nhà gọn gàng luôn dễ bước vào hơn một căn phòng chật cứng đồ cũ.

Chúc bạn có một buổi tối cuối năm 2026 thật nhẹ nhàng và sẵn sàng đón năm mới với một không gian số thật sạch sẽ!`,
    comments: [
      {
        authorName: 'Hải Yến',
        authorEmail: 'haiyen.brand@gmail.com',
        content: 'Đúng lúc mình đang định ngồi rà lại portfolio cuối năm! Mục số 1 đọc lại trang Giới thiệu chuẩn quá, web mình vẫn để thông tin từ tận 2024.',
        adminReply: 'Dành 30 phút cập nhật lại trang Giới thiệu là thấy website như mới luôn đó Yến ơi!',
      },
      {
        authorName: 'Đức Thịnh',
        authorEmail: 'ducthinh.dev@gmail.com',
        content: 'Checklist 5 mục rất thực tế, đặc biệt là bước sao lưu dữ liệu cuối năm — nhiều anh em làm web cá nhân hay quên bước này.',
        adminReply: 'Cảm ơn Thịnh! Backup xong cất vào ổ cứng riêng là ăn Tết yên tâm hẳn.',
      },
    ],
  },
  {
    slug: 'chao-2027-thay-vi-10-muc-tieu-lon-chi-chon-3-nhip-song-giu-vung',
    categorySlug: 'hanh-trinh-lam-nghe',
    date: new Date('2027-01-01T00:00:00.000Z'),
    title: 'Chào 2027: Thay vì đặt 10 mục tiêu lớn, năm nay mình chỉ chọn 3 nhịp sống cần giữ vững',
    description:
      'Ngày đầu tiên của năm mới 2027, mình không viết danh sách mục tiêu dài dằng dặc nữa — chỉ giữ đúng 3 nhịp sống nhỏ nhưng có thể duy trì bền bỉ suốt 365 ngày.',
    coverImage: '/images/tet2027/07-chao-2027-3-nhip-song-giu-vung.webp',
    readTime: 4,
    views: 215,
    likes: 28,
    shares: 6,
    content: `Chúc mừng năm mới 2027!

Mấy năm trước, cứ sáng mùng 1 Tết Dương lịch là mình mở sổ ra viết một danh sách dài 10 mục tiêu rất hoành tráng: doanh thu phải tăng bao nhiêu lần, phải ra mắt bao nhiêu dự án mới, phải đọc hết bao nhiêu cuốn sách... Nhưng rồi nhìn lại, phần lớn những danh sách quá tham lam đó đều bắt đầu chùng xuống từ giữa tháng 2.

Bước sang năm 2027, mình đổi cách tiếp cận. Thay vì chạy theo những con số lớn gây áp lực, mình chỉ chọn đúng **3 nhịp sống nhỏ** để giữ vững suốt cả năm:

## 1. Nhịp sức khỏe: Ngủ đủ giấc và vận động nhẹ mỗi ngày
Làm việc tự do không có ai nhắc giờ tan tầm. Năm nay mình đặt nguyên tắc rõ hơn: không đánh đổi giấc ngủ lấy 2 tiếng code khuya, giữ thói quen đi bộ hoặc tập nhẹ mỗi ngày để đầu óc luôn tỉnh táo.

## 2. Nhịp tạo giá trị: Đều đặn chia sẻ thật và chăm chút từng chi tiết nhỏ
Dù là một bài viết trên [HarryShare](/chia-se), một công cụ miễn phí hay một tính năng mới trên [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình muốn giữ nguyên tiêu chuẩn: **làm ít lại cũng được, nhưng cái nào đưa ra cho mọi người dùng phải thật sự sạch sẽ và hữu ích.**

## 3. Nhịp kết nối: Dành thời gian trọn vẹn cho gia đình và những cuộc trò chuyện thật
Công việc rồi sẽ luôn còn đó, nhưng thời gian bên người thân thì trôi rất nhanh. Năm 2027, mình muốn khi đã rời khỏi bàn làm việc là thực sự hiện diện trọn vẹn với những người xung quanh.

Chúc bạn một năm 2027 bình an, vững vàng và nhiều niềm vui từ những bước đi nhỏ mỗi ngày!`,
    comments: [
      {
        authorName: 'Thanh Bình',
        authorEmail: 'thanhbinh.2027@gmail.com',
        content: 'Chúc mừng năm mới Hiếu nhé! Đọc sáng mùng 1 thấy rất ấm áp và thực tế, năm nay mình cũng bỏ kiểu lập 10 KPI rồi bỏ dở.',
        adminReply: 'Chúc Bình năm mới 2027 thật nhiều sức khỏe và bình an nhé! Cứ giữ 2–3 nhịp sống tốt là cả năm tự khắc khởi sắc.',
      },
      {
        authorName: 'Ngọc Trâm',
        authorEmail: 'ngoctram.hr@gmail.com',
        content: 'Thích nhất nhịp số 1 và số 3. Chúc HarryShare và Wiszy năm 2027 tiếp tục mang lại nhiều giá trị thật cho mọi người!',
        adminReply: 'Cảm ơn Trâm rất nhiều, chúc bạn và gia đình một năm mới vạn sự hanh thông nhé!',
      },
    ],
  },
  {
    slug: 'tu-dong-hoa-viec-nho-2027-viec-nao-de-may-viec-nao-giu-tay',
    categorySlug: 'cong-nghe-ai',
    date: new Date('2027-01-03T00:00:00.000Z'),
    title: 'Tự động hóa việc nhỏ trong 2027: Đâu là những đầu việc nên để máy làm, đâu là việc nên giữ lại làm bằng tay?',
    description:
      'Tự động hóa giúp người làm một mình tiết kiệm hàng giờ mỗi tuần, nhưng tự động hóa nhầm chỗ lại làm mất đi sự chân thành. Cách mình phân loại công việc trong năm mới.',
    coverImage: '/images/tet2027/08-tu-dong-hoa-va-hoi-am-con-nguoi.webp',
    readTime: 5,
    views: 181,
    likes: 19,
    shares: 4,
    content: `Mỗi khi nhắc tới tự động hóa (automation), nhiều người hay nghĩ phải xây những hệ thống thật phức tạp chạy hàng chục bước nối tiếp nhau. Thực tế với một Solopreneur, giá trị lớn nhất của tự động hóa lại nằm ở việc **giải phóng mình khỏi những thao tác lặp đi lặp lại nhàm chán** để dành thời gian cho việc cần tư duy.

Nhưng sau một thời gian thử tự động hóa gần như mọi thứ, mình nhận ra có một ranh giới rất rõ giữa **việc nên để máy làm** và **việc nhất định phải làm bằng tay**.

## 1. Những việc nên giao hẳn cho máy móc & script
* **Xử lý file & hình ảnh:** Nén ảnh sang WebP, cắt khung chuẩn 16:9, chuyển đổi định dạng PDF/Word, tách âm thanh từ video.
* **Kiểm tra kỹ thuật & sao lưu:** Chạy kiểm tra lỗi code tự động trước khi đẩy lên web, sao lưu cơ sở dữ liệu định kỳ.
* **Phân loại dữ liệu thô:** Đọc bảng tính Excel, trích xuất danh sách câu hỏi từ tài liệu PDF dài.

Điểm chung của nhóm việc này là có quy tắc rõ ràng, lặp đi lặp lại và **không cần cảm xúc**. Máy làm nhanh hơn, chính xác hơn và không bao giờ than mệt.

## 2. Những việc nhất định phải giữ lại hơi ấm con người
* **Trả lời tin nhắn, bình luận và hỗ trợ người dùng:** Một câu phản hồi ngắn nhưng đúng trọng tâm, viết bằng tay luôn tạo thiện cảm gấp nhiều lần một câu trả lời tự động dài dòng.
* **Kể câu chuyện và góc nhìn cá nhân:** Bài viết chỉ đáng đọc khi có trải nghiệm thật của chính người viết.
* **Lắng nghe phản hồi sản phẩm:** Ngồi trò chuyện trực tiếp với một giáo viên hay một người dùng thật luôn cho mình nhiều ý tưởng đắt giá hơn mọi báo cáo tự động.

## Kết lại
Tự động hóa giỏi không phải là thay thế hoàn toàn con người, mà là **để máy gánh phần cơ học, còn con người giữ lại phần tử tế và sâu sắc nhất trong công việc của mình**.`,
    comments: [
      {
        authorName: 'Văn Nam',
        authorEmail: 'vannam.ops@gmail.com',
        content: 'Rất đúng! Mình ghét nhất nhắn tin hỏi một sản phẩm mà gặp chatbot trả lời vòng vo không giải quyết được vấn đề. Để máy xử lý hậu cần, còn giao tiếp vẫn nên có người thật.',
        adminReply: 'Chuẩn luôn Nam ơi! Cảm giác có người thật đọc và phản hồi luôn là điểm cộng rất lớn trong thời đại AI này.',
      },
      {
        authorName: 'Minh Thư',
        authorEmail: 'minhthu.admin@gmail.com',
        content: 'Nhờ đọc các bài chia sẻ trên HarryShare mình cũng bắt đầu tự động hóa khâu nén ảnh với kiểm tra file văn phòng, đỡ tốn biết bao thời gian.',
        adminReply: 'Mừng quá Thư ơi! Cứ tự động hóa từng việc nhỏ lặp đi lặp lại mỗi tuần là cuối tháng dư ra cả ngày làm việc đó.',
      },
    ],
  },
  {
    slug: 'tu-luc-co-giao-bai-den-luc-con-nop-bai-trong-3-cu-cham-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2027-01-04T00:00:00.000Z'),
    title: 'Từ lúc cô giao bài đến lúc con nộp bài trong 3 cú chạm: Cách mình tinh gọn luồng "Nhận bài giáo viên giao" trên Wiszy',
    description:
      'Với học sinh lớp 2–5, mỗi bước thao tác thừa là một lần các con phải gọi bố mẹ ra bấm giúp. Câu chuyện rút gọn luồng nhận và hoàn thành bài cô giao trên Wiszy.',
    coverImage: '/images/wiszy/wiszy-nhan-bai-giao-cover.webp',
    readTime: 5,
    views: 175,
    likes: 18,
    shares: 3,
    content: `Một trong những điều khiến nhiều phụ huynh ngại khi con học bài tập online là cảnh tối nào cũng phải ngồi kè kè bên cạnh để... tìm xem bài cô giao nằm ở mục nào.

Nếu một ứng dụng học tập bắt học sinh tiểu học phải vào lớp, mở mục thông báo, copy mã bài, rồi quay lại dán vào ô tìm kiếm thì chắc chắn các bạn nhỏ lớp 2, lớp 3 sẽ lúng túng ngay.

Khi thiết kế luồng **Nhận bài giáo viên giao** trên [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình đặt ra tiêu chuẩn đúng **3 cú chạm**:

## 1. Mở lên là thấy ngay bài cô vừa giao
Ngay khi giáo viên giao một bài trắc nghiệm hay bài học cho lớp, bài đó lập tức hiện nổi bật với nhãn rõ ràng ngay trong danh sách bài của học sinh, kèm thông báo nhỏ gọn. Bé không cần nhớ mã bài hay tìm kiếm lòng vòng.

## 2. Giao diện làm bài tập trung, không gây rối mắt
Khi bấm vào bài được giao, toàn bộ màn hình chỉ xoay quanh từng câu hỏi rõ chữ, đáp án to dễ bấm trên cả máy tính bảng lẫn điện thoại.

## 3. Hoàn thành bài và nhận phản hồi tức thì
Ngay khi bấm nộp bài, học sinh nhìn thấy ngay kết quả, số sao thưởng đạt được và xem lại được những câu cần lưu ý, đồng thời kết quả tự động gửi về bảng theo dõi của giáo viên.

![Màn hình Hoàn thành bài được giáo viên giao trên Wiszy](/images/wiszy/wiszy-hoan-thanh-bai-giao.webp)

## Kết lại
Giảm bớt được 3–4 bước bấm thừa nghe có vẻ là chi tiết kỹ thuật nhỏ, nhưng nó lại mang tới một thay đổi rất lớn trong gia đình: **trẻ có thể tự chủ hoàn thành bài cô giao mà bố mẹ không cần phải ngồi tìm giúp từng bước nữa.**`,
    comments: [
      {
        authorName: 'Chị Kiều Oanh',
        authorEmail: 'kieuoanh.mom@gmail.com',
        content: 'Nhất trí luôn! Mình từng đau đầu vì mấy trang học online bắt nhập mã phòng rồi chọn lớp lằng nhằng, tối nào con cũng gọi mẹ ra mở giúp.',
        adminReply: 'Dạ đúng nỗi khổ của nhiều phụ huynh đó chị Oanh! Rút gọn xuống 3 cú chạm để các bé lớp 2 tự mở làm được là mục tiêu hàng đầu của mình.',
      },
      {
        authorName: 'Cô Ngọc Bích',
        authorEmail: 'ngocbich.th@gmail.com',
        content: 'Bên giáo viên giao xong là bên học sinh hiện lên ngay, đỡ phải nhắn lại nhiều lần trên nhóm Zalo lớp.',
        adminReply: 'Dạ cảm ơn cô Bích, nhóm Zalo lớp cũng đỡ bị trôi tin nhắn bài tập hơn nhiều ạ!',
      },
    ],
  },
  {
    slug: 'lam-cong-cu-mien-phi-tren-website-ca-nhan-co-lo-khong',
    categorySlug: 'tu-duy-san-pham',
    date: new Date('2027-01-06T00:00:00.000Z'),
    title: 'Làm công cụ miễn phí trên website cá nhân có "lỗ" không? Góc nhìn thật về giá trị cho đi trước',
    description:
      'Bỏ công sức viết loạt công cụ nén ảnh, tách nền, tạo QR, chuyển đổi file miễn phí mà không gắn quảng cáo rác — nhìn ngắn hạn tưởng lỗ, nhưng nhìn dài hạn lại là khoản đầu tư rất lời.',
    coverImage: '/images/tet2027/10-lam-cong-cu-mien-phi-co-lo-khong.webp',
    readTime: 5,
    views: 198,
    likes: 23,
    shares: 5,
    content: `Trên [HarryShare](/du-an-tai-nguyen), mình dành hẳn một khu vực cho các **công cụ miễn phí**: Nén ảnh, Đổi ảnh sang WebP, Tách nền ảnh, Tạo mã QR, Đếm từ và gần đây nhất là bộ Chuyển đổi File & Media. Tất cả đều không thu phí, không bắt đăng ký tài khoản và không chèn quảng cáo bật nhảy.

Có vài người bạn làm kinh doanh từng hỏi mình rất thẳng: *"Bỏ thời gian code và bảo trì mấy công cụ miễn phí đó mà không đặt quảng cáo thì có bị lỗ không?"*.

## 1. Nếu tính theo tiền thu về ngay trong tuần thì... đúng là không có
Mỗi công cụ đều tốn công thiết kế, kiểm thử kỹ trên trình duyệt, sửa lỗi khi có người góp ý. Nếu chỉ nhìn vào bảng thu chi trong ngắn hạn thì rõ ràng chẳng có đồng doanh thu trực tiếp nào chảy về từ một lượt nén ảnh hay gộp file PDF.

## 2. Nhưng có 3 "khoản lãi" rất lớn mà quảng cáo không mua được
* **Lãi về tay nghề:** Chính những bài toán kỹ thuật khi làm công cụ miễn phí (như xử lý PDF, tối ưu ảnh WebP, gọi AI tách phụ đề) lại giúp tay nghề làm sản phẩm của mình sắc bén hơn hẳn.
* **Lãi về sự tin cậy:** Khi một người lạ ghé vào dùng thử một công cụ miễn phí trên web bạn, thấy nó nhanh, sạch và không làm phiền họ — họ lập tức có thiện cảm và nhớ tên website của bạn.
* **Lãi về cộng đồng thật:** Rất nhiều người biết đến bài viết của mình hoặc sản phẩm Wiszy bắt đầu từ việc họ lưu bookmark một công cụ nhỏ trên HarryShare để dùng hằng ngày.

## Kết lại
Với mình, cho đi trước bằng những công cụ nhỏ nhưng làm tử tế chưa bao giờ là "lỗ". Nó giống như việc bạn dọn một bình trà mát đặt ngay trước hiên nhà vậy — ai đi ngang thấy tiện thì ghé dùng, và những người hợp duyên sẽ tự ở lại trò chuyện lâu dài.`,
    comments: [
      {
        authorName: 'Quang Vinh',
        authorEmail: 'quangvinh.seo@gmail.com',
        content: 'Mình chính là người biết tới HarryShare từ công cụ đổi ảnh WebP và tách nền đây! Web chạy mượt, không quảng cáo pop-up khó chịu nên mình ghim thẳng trên thanh bookmark.',
        adminReply: 'Cảm ơn Vinh đã ghim bookmark nhé! Nghe vậy là thấy công sức bỏ ra quá xứng đáng rồi.',
      },
      {
        authorName: 'Bảo Châu',
        authorEmail: 'baochau.mkt@gmail.com',
        content: 'Thích hình ảnh "bình trà mát trước hiên nhà". Cách làm marketing tự nhiên và bền vững nhất chính là tạo ra thứ thực sự có ích.',
        adminReply: 'Cảm ơn Châu nhiều nhé, làm sản phẩm tử tế thì người dùng sẽ tự cảm nhận được thôi.',
      },
    ],
  },
  {
    slug: 'khi-ai-giup-tu-xay-micro-tool-ca-nhan-cho-cong-viec-hang-ngay',
    categorySlug: 'cong-nghe-ai',
    date: new Date('2027-01-08T00:00:00.000Z'),
    title: 'Khi AI giúp người không chuyên tự xây công cụ phục vụ công việc: Cơ hội lớn nhất không phải làm phần mềm bán cho cả thế giới',
    description:
      'Thay vì mơ xây một ứng dụng khổng lồ cạnh tranh với các ông lớn, xu hướng thực tế nhất năm 2027 là dùng AI tự tạo những "micro-tool" nhỏ giải quyết đúng 1 việc lặp đi lặp lại mỗi ngày.',
    coverImage: '/images/tet2027/11-ai-va-cong-cu-nho-ca-nhan.webp',
    readTime: 5,
    views: 189,
    likes: 20,
    shares: 4,
    content: `Từ khi các trợ lý AI viết code trở nên phổ biến, rất nhiều người háo hức nghĩ tới chuyện tự xây một ứng dụng thật to để bán cho hàng trăm nghìn người dùng. Ý tưởng đó nghe rất hấp dẫn, nhưng thực tế phần mềm thương mại đại trà đòi hỏi rất nhiều thứ ngoài code: hạ tầng, bảo mật, chăm sóc khách hàng, marketing...

Trong khi đó, có một cơ hội gần gũi và thiết thực hơn rất nhiều mà nhiều người lại bỏ qua: **xây các "micro-tool" (công cụ siêu nhỏ) giải quyết đúng 1 nỗi đau hằng ngày của chính mình hoặc nhóm nhỏ xung quanh.**

## 1. Micro-tool trông như thế nào?
Nó không cần trang đăng nhập cầu kỳ, không cần hệ thống thanh toán phức tạp. Đôi khi nó chỉ là:
* Một trang web nhỏ giúp đổi nhanh 50 tấm ảnh sản phẩm sang kích thước chuẩn 16:9 và đóng khung gọn gàng.
* Một công cụ đọc file báo cáo Excel cuối tháng của cửa hàng và gom tổng hợp trong 3 giây.
* Một tiện ích cắt ghép file PDF hay tạo phụ đề SRT ngắn cho video công việc.

## 2. Vì sao làm công cụ nhỏ lại dễ thành công hơn?
* **Hiểu rõ bài toán nhất:** Vì chính bạn là người dùng đầu tiên, bạn biết rõ từng chỗ khó chịu nhất cần giải quyết.
* **Thời gian hoàn thiện tính bằng buổi, không phải bằng năm:** Làm xong là áp dụng ngay vào công việc để thấy tiết kiệm thời gian ngay lập tức.
* **Dễ mở rộng dần nếu có nhu cầu thật:** Rất nhiều sản phẩm tốt bắt đầu từ một công cụ nhỏ phục vụ đúng 5–10 người quen, rồi mới lớn dần lên.

## Kết lại
Nếu bạn muốn tận dụng AI thực tế nhất trong năm 2027, đừng vội tìm ý tưởng tỷ đô. Hãy nhìn ngay vào công việc sáng nay của bạn: có thao tác nào nhàm chán mà tuần nào bạn cũng phải làm đi làm lại không? Hãy thử nhờ AI cùng bạn viết một công cụ nhỏ xử lý đúng việc đó trước.`,
    comments: [
      {
        authorName: 'Trung Hiếu',
        authorEmail: 'trunghieu.acc@gmail.com',
        content: 'Mình làm kế toán, cuối tuần rồi vừa nhờ AI viết một trang HTML nhỏ chạy ngay trên máy để lọc đối chiếu 2 file CSV hóa đơn, tiết kiệm gần 2 tiếng mỗi tuần luôn!',
        adminReply: 'Quá đỉnh luôn Hiếu ơi! Đúng tinh thần micro-tool thực chiến: nhỏ gọn, giải đúng 1 nỗi đau thật và tiết kiệm thời gian ngay lập tức.',
      },
      {
        authorName: 'Lan Phương',
        authorEmail: 'lanphuong.ops@gmail.com',
        content: 'Góc nhìn rất tỉnh táo, đỡ bị áp lực phải làm sản phẩm gì quá lớn lao.',
        adminReply: 'Cảm ơn Phương nhé, bắt đầu từ những việc nhỏ xung quanh mình luôn là con đường bền nhất.',
      },
    ],
  },
  {
    slug: 'hoc-bai-truc-quan-truoc-khi-lam-trac-nghiem-tren-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2027-01-10T00:00:00.000Z'),
    title: 'Học bài trực quan trước khi làm trắc nghiệm: Vì sao trên Wiszy luôn đặt "Bài học" đi cùng "Bài tập"?',
    description:
      'Nếu chỉ cho học sinh làm trắc nghiệm ngay lập tức, nhiều bé dễ rơi vào thói quen khoanh bừa theo cảm tính. Chia sẻ lý do mình luôn giữ mục Bài học trực quan song hành cùng Trắc nghiệm trên Wiszy.',
    coverImage: '/images/wiszy/wiszy-bai-hoc-truc-quan-cover.webp',
    readTime: 4,
    views: 171,
    likes: 18,
    shares: 3,
    content: `Trắc nghiệm online có ưu điểm rất lớn là chấm điểm nhanh và tạo cảm giác tương tác ngay lập tức. Nhưng nó cũng có một mặt trái mà nhiều thầy cô tiểu học từng nhắc mình: **nếu học sinh chưa nắm ý chính đã lao vào làm trắc nghiệm, các con rất dễ bấm chọn đại A, B, C cho xong.**

Bởi vậy, trong cấu trúc học tập của [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình luôn đặt mục **Bài học** đứng song hành ngay cạnh **Trắc nghiệm**.

## 1. Tóm gọn trọng tâm để trẻ đọc trong 3–5 phút
Mỗi bài học được trình bày thoáng, chữ rõ ràng, chia thành các ý ngắn vừa sức đọc của học sinh tiểu học thay vì bê nguyên những đoạn văn dài đặc chữ. Trước khi vào phần luyện tập, bé lướt qua lại khái niệm chính, ví dụ minh họa hoặc từ vựng trọng tâm chỉ trong vài phút.

## 2. Hoàn thành bài học để tạo đà bước sang phần luyện tập
Khi đọc xong và bấm hoàn thành bài học, hệ thống ghi nhận tiến độ rõ ràng và khích lệ nhẹ nhàng để bé chuyển tiếp tự nhiên sang phần bài tập trắc nghiệm ngay sau đó.

![Màn hình ghi nhận Hoàn thành bài học trên Wiszy](/images/wiszy/wiszy-hoan-thanh-bai-hoc.webp)

## Kết lại
Hiểu trước rồi mới luyện tập luôn giúp kiến thức đọng lại lâu hơn rất nhiều so với việc khoanh đúng nhờ may mắn. Một chút chậm lại ở phần **Bài học** chính là nền tảng để trẻ tự tin hơn mỗi khi bước vào giờ kiểm tra trên lớp.`,
    comments: [
      {
        authorName: 'Cô Hồng Nhung',
        authorEmail: 'hongnhung.gv@gmail.com',
        content: 'Rất đồng ý! Nhiều bé ở nhà cứ mở đề trắc nghiệm lên bấm đại vài lượt cho thuộc đáp án chứ không hiểu bản chất. Có phần tóm tắt bài học ngắn trước khi làm bài tập chuẩn sư phạm hơn nhiều.',
        adminReply: 'Dạ cảm ơn cô Nhung đã xác nhận từ kinh nghiệm đứng lớp ạ! Mình cũng mong giữ đúng trình tự hiểu bản chất rồi mới luyện tập.',
      },
      {
        authorName: 'Chị Thảo Nguyên',
        authorEmail: 'thaonguyen.ph@gmail.com',
        content: 'Bố cục bài học thoáng, ít chữ dày nên bé nhà mình chịu tự đọc trước khi làm bài tập lắm.',
        adminReply: 'Cảm ơn chị Nguyên đã chia sẻ phản hồi thực tế của bé ạ!',
      },
    ],
  },
];

async function main() {
  const categories = await prisma.category.findMany({ where: { type: 'post' } });
  const catMap = new Map(categories.map((c) => [c.slug, c.id]));

  for (const item of POSTS_BATCH_1) {
    const categoryId = catMap.get(item.categorySlug);
    if (!categoryId) throw new Error(`Missing category: ${item.categorySlug}`);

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
        await prisma.comment.create({
          data: {
            postId: post.id,
            authorName: c.authorName,
            authorEmail: c.authorEmail,
            content: c.content,
            approved: true,
            adminReply: c.adminReply,
            createdAt: new Date(item.date.getTime() + (idx + 1) * 4 * 60 * 60 * 1000),
          },
        });
      }
    }

    console.log('Batch1 Scheduled:', post.date.toISOString().slice(0, 10), '|', item.categorySlug, '|', post.slug);
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
