const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const POSTS_BATCH_2 = [
  {
    slug: 'ke-ve-loi-sai-vua-sua-thay-vi-chi-khoe-thanh-qua-xay-uy-tin',
    categorySlug: 'thuong-hieu-ca-nhan',
    date: new Date('2027-01-11T00:00:00.000Z'),
    title: 'Kể về lỗi sai mình vừa sửa thay vì chỉ khoe thành quả: Cách xây uy tín bền vững nhất',
    description:
      'Trên mạng xã hội ai cũng dễ khoe những con số đẹp, nhưng chính những lần dám kể thẳng một lỗi sai mình vừa nhận ra và sửa lại mới là thứ tạo ra sự tin cậy lâu dài.',
    coverImage: '/images/tet2027/13-ke-ve-loi-sai-xay-uy-tin.webp',
    readTime: 5,
    views: 193,
    likes: 22,
    shares: 4,
    content: `Lướt mạng xã hội mỗi ngày, chúng ta rất dễ có cảm giác ai xung quanh cũng đang làm mọi thứ suôn sẻ tuyệt đối: dự án nào cũng thành công, sản phẩm nào cũng hoàn hảo ngay từ ngày đầu ra mắt.

Trước đây mình cũng từng ngại nói về những chỗ làm chưa tốt trên sản phẩm của mình vì sợ người đọc đánh giá là thiếu chuyên nghiệp. Nhưng rồi sau vài lần viết thật về những lỗi nhỏ mình vừa tự dọn dẹp trên website, hay chuyện phải viết lại lõi chuyển đổi PDF vì bản đầu mất định dạng, mình lại thấy điều hoàn toàn ngược lại: **chính những bài viết kể thật chuyện vấp váp và cách sửa sai lại nhận được sự tin tưởng lớn nhất.**

## 1. Người đọc đủ tinh để biết không ai hoàn hảo
Một sản phẩm mới ra đời hay một người tự làm nghề một mình chắc chắn sẽ có lúc thiếu sót. Khi bạn chỉ kể toàn chuyện đẹp, người xem sẽ giữ một khoảng cách đề phòng. Nhưng khi bạn thẳng thắn chỉ ra chỗ mình từng làm chưa tới và cho thấy cách bạn sửa nó nghiêm túc ra sao, họ nhìn thấy **trách nhiệm** của người làm nghề.

## 2. Kể lỗi sai không phải để than vãn, mà để chia sẻ bài học
Có một ranh giới rõ giữa việc kể lể bi quan và chia sẻ thẳng thắn:
* Nói rõ vấn đề thực tế là gì.
* Chia sẻ cách mình kiểm tra lại và phương án đã sửa.
* Rút ra một kinh nghiệm nhỏ để người khác đọc vào có thể tránh vết xe đổ đó.

## Kết lại
Uy tín không được xây bằng hình ảnh bóng bẩy không tì vết, mà được xây từng chút một qua **sự trung thực và tinh thần chịu trách nhiệm** với từng sản phẩm mình đưa ra.`,
    comments: [
      {
        authorName: 'Quốc Đạt',
        authorEmail: 'quocdat.founder@gmail.com',
        content: 'Rất đồng tình! Mình luôn tin tưởng những người làm sản phẩm dám nhận lỗi và cập nhật cách họ sửa hơn là những bên lúc nào cũng quảng cáo hoàn hảo 100%.',
        adminReply: 'Cảm ơn Đạt nhé! Làm thật, sửa thật luôn giúp mình đi đường dài nhẹ đầu hơn nhiều.',
      },
      {
        authorName: 'Thúy An',
        authorEmail: 'thuyan.content@gmail.com',
        content: 'Đọc những bài chia sẻ hậu trường sửa lỗi của Hiếu thấy gần gũi và học được nhiều kinh nghiệm thực tế hơn hẳn.',
        adminReply: 'Cảm ơn An đã theo dõi đều đặn các bài viết trên HarryShare nhé!',
      },
    ],
  },
  {
    slug: 'cho-giao-vien-trai-nghiem-thu-ngay-khong-rao-can-demo-training-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2027-01-13T00:00:00.000Z'),
    title: 'Cho giáo viên trải nghiệm thử ngay không cần rào cản: Câu chuyện thiết kế luồng Demo Training trên Wiszy',
    description:
      'Giáo viên bận rộn không có thời gian điền hàng loạt biểu mẫu mới được xem phần mềm hoạt động ra sao. Chia sẻ cách mình xây luồng Demo Training trực quan trên Wiszy.',
    coverImage: '/images/wiszy/wiszy-demo-training-cover.webp',
    readTime: 5,
    views: 173,
    likes: 18,
    shares: 3,
    content: `Khi giới thiệu một phần mềm mới cho giáo viên tiểu học, rào cản lớn nhất hiếm khi là câu hỏi *"Phần mềm này có hay không?"*, mà thường là cảm giác ngại: *"Không biết cài đặt có rắc rối không, lỡ bấm nhầm có hỏng dữ liệu lớp thật không?"*.

Hiểu tâm lý đó, khi hoàn thiện [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình làm hẳn một luồng **Demo Training** để thầy cô có thể tạo nhanh một lớp thử nghiệm, thêm học sinh mẫu và bấm thử mọi tính năng một cách thoải mái nhất.

## 1. Thử nghiệm thoải mái mà không sợ ảnh hưởng lớp thật
Ở lớp Demo Training, thầy cô có thể tự tay tạo lớp, thêm vài học sinh thử nghiệm, giao bài trắc nghiệm, tặng sao, chạy trò chơi chiếu TV... để cảm nhận trực tiếp nhịp thao tác trước khi áp dụng cho cả lớp 40 học sinh.

![Giao diện học sinh đã vào lớp trong luồng Demo Training trên Wiszy](/images/wiszy/wiszy-demo-hoc-sinh-vao-lop.webp)

## 2. Trăm lời giới thiệu không bằng 3 phút tự tay bấm thử
Thay vì phải thuyết trình dài dòng về tính năng, mình chỉ cần gửi thầy cô đúng đường dẫn trải nghiệm. Khi tự tay thấy chỉ mất vài chục giây để tạo lớp và giao một bài luyện tập Tiếng Anh lớp 2, thầy cô sẽ tự đánh giá được phần mềm có hợp với cách dạy của mình hay không.

## Kết lại
Giảm bớt nỗi lo "sợ bấm sai" chính là cách tốt nhất để giúp người dùng mới tự tin làm quen với công nghệ.`,
    comments: [
      {
        authorName: 'Cô Ngọc Lan',
        authorEmail: 'ngoclan.gv@gmail.com',
        content: 'Đúng tâm lý mình luôn! Trước khi dùng cho lớp chính thức mình rất thích có một lớp nháp để tự bấm thử hết các nút cho quen tay trước.',
        adminReply: 'Dạ đúng rồi cô Lan! Có sẵn không gian thử nghiệm riêng giúp thầy cô hoàn toàn yên tâm khám phá mà không sợ ảnh hưởng tới lớp thật ạ.',
      },
      {
        authorName: 'Thầy Minh Trí',
        authorEmail: 'minhtri.th@gmail.com',
        content: 'Mình vừa thử tạo lớp mẫu để hướng dẫn tổ chuyên môn xem chung, thao tác trực quan dễ hiểu lắm.',
        adminReply: 'Cảm ơn thầy Trí đã chia sẻ cùng tổ chuyên môn nhé! Cần hỗ trợ thêm gì thầy cứ nhắn mình ạ.',
      },
    ],
  },
  {
    slug: 'nghe-10-gop-y-cua-nguoi-dung-khong-phai-gop-y-nao-cung-lam-ngay',
    categorySlug: 'tu-duy-san-pham',
    date: new Date('2027-01-15T00:00:00.000Z'),
    title: 'Nghe 10 góp ý của người dùng, nhưng không phải góp ý nào cũng nên làm ngay',
    description:
      'Lắng nghe người dùng là điều bắt buộc khi làm sản phẩm, nhưng làm theo mọi yêu cầu ngay lập tức lại là con đường nhanh nhất biến sản phẩm thành một mớ rối rắm. Cách mình phân loại phản hồi.',
    coverImage: '/images/tet2027/15-loc-gop-y-nguoi-dung.webp',
    readTime: 5,
    views: 177,
    likes: 19,
    shares: 3,
    content: `Hồi mới làm sản phẩm đầu tay, mỗi khi có ai nhắn góp ý *"Em ơi thêm nút này đi"*, *"Anh thấy nên có thêm bảng kia"*, mình đều mừng rơn và lao vào code ngay trong tối hôm đó.

Vài tháng sau nhìn lại giao diện sản phẩm, mình giật mình: màn hình chật kín nút bấm, cài đặt chồng chéo, và chính những người dùng mới lại phàn nàn là **khó dùng quá**.

Sau bài học đó, mình tập thói quen **lắng nghe 100% góp ý, nhưng chia chúng thành 3 giỏ rõ ràng** trước khi quyết định viết một dòng code nào:

## Giỏ 1: Lỗi cản trở trải nghiệm cốt lõi — Sửa ngay trong ngày
Ví dụ: file xuất ra bị mất định dạng, chữ bị che trên màn hình điện thoại, nút bấm bị lỗi. Đây là những thứ chạm trực tiếp tới niềm tin của người dùng, cần ưu tiên xử lý ngay lập tức.

## Giỏ 2: Nhu cầu lặp lại từ nhiều người — Đưa vào lộ trình gần
Nếu 1 người đề xuất một tính năng mới, mình ghi lại vào sổ và cảm ơn họ. Nếu trong 2–3 tuần có thêm 3–4 người nữa cùng nhắc tới đúng nỗi đau đó, đó là tín hiệu thật đáng để đầu tư thiết kế đàng hoàng.

## Giỏ 3: Yêu cầu quá đặc thù — Ghi nhận và khéo léo từ chối
Đôi khi một tính năng chỉ phục vụ đúng 1% tình huống cá biệt nhưng lại làm phức tạp giao diện cho 99% người dùng còn lại. Biết giữ sản phẩm tinh gọn cũng là một cách tôn trọng số đông người dùng.

## Kết lại
Lắng nghe người dùng không có nghĩa là trở thành người đi chắp vá mọi yêu cầu. Nhiệm vụ của người làm sản phẩm là **hiểu nỗi đau nằm sau lời góp ý** và chọn cách giải quyết gọn gàng nhất.`,
    comments: [
      {
        authorName: 'Đức Minh',
        authorEmail: 'ducminh.pm@gmail.com',
        content: 'Chia làm 3 giỏ rất dễ nhớ và thực tế. Nhiều team sản phẩm nhỏ hay bị cuốn theo yêu cầu của 1 khách hàng lớn mà làm rối trải nghiệm chung.',
        adminReply: 'Chuẩn luôn Minh ơi! Giữ kỷ luật phân loại phản hồi giúp sản phẩm luôn nhẹ và đúng trọng tâm.',
      },
      {
        authorName: 'Khánh Linh',
        authorEmail: 'khanhlinh.ba@gmail.com',
        content: 'Thích câu "hiểu nỗi đau nằm sau lời góp ý". Nhiều khi khách đề xuất thêm 1 nút mới nhưng thật ra chỉ cần chỉnh lại vị trí nút cũ là xong.',
        adminReply: 'Đúng ý mình hoàn toàn đó Linh!',
      },
    ],
  },
  {
    slug: 'giu-nhip-lam-viec-khi-xung-quanh-bat-dau-tat-bat-mua-can-tet',
    categorySlug: 'hanh-trinh-lam-nghe',
    date: new Date('2027-01-17T00:00:00.000Z'),
    title: 'Giữ nhịp làm việc khi xung quanh bắt đầu tất bật mùa cận Tết',
    description:
      'Giữa tháng 1, không khí cận Tết Đinh Mùi bắt đầu rộn ràng khắp nơi. Làm sao để vừa hoàn thành gọn những việc quan trọng trước Tết vừa không bị cuốn vào cảm giác vội vàng, quá tải?',
    coverImage: '/images/tet2027/16-giu-nhip-mua-can-tet.webp',
    readTime: 4,
    views: 191,
    likes: 22,
    shares: 4,
    content: `Càng gần cuối tháng Chạp, nhịp sống xung quanh càng hối hả hẳn lên. Ngoài đường bắt đầu có sắc hoa mai, hoa đào, trong hộp thư thì đầy những lời nhắn chốt việc gấp trước kỳ nghỉ Tết.

Những năm trước, tầm 2 tuần trước Tết là khoảng thời gian mình dễ kiệt sức nhất vì muốn ôm làm cho xong hết mọi thứ tồn đọng cả năm chỉ trong mười mấy ngày.

Năm nay mình chọn cách làm gọn gàng và bình tĩnh hơn:

## 1. Chỉ chọn tối đa 3 việc PHẢI xong trước Tết
Mở danh sách việc ra, mình khoanh tròn đúng 3 đầu việc quan trọng nhất có ảnh hưởng tới khách hàng, người dùng hoặc kế hoạch gia đình. Toàn bộ những ý tưởng mới hay nâng cấp chưa cấp bách, mình mạnh dạn ghi lịch hẹn sang **mùng 10 tháng Giêng**.

## 2. Hoàn thành phần việc sáng sớm, dành buổi tối cho gia đình
Mùa cận Tết buổi tối thường có nhiều việc nhà, gặp gỡ bạn bè hoặc chuẩn bị đồ Tết. Tranh thủ tập trung sâu 2–3 tiếng buổi sáng khi đầu óc tỉnh táo nhất giúp mình xong việc gọn gàng mà tối về vẫn thảnh thơi.

## 3. Không khởi động dự án mới sát ngày nghỉ
Bắt đầu một dự án lớn khi chỉ còn hơn 2 tuần nữa là nghỉ Tết rất dễ rơi vào cảnh làm dở dang rồi mang tâm trạng bồn chồn vào kỳ nghỉ. Đây là lúc tuyệt vời nhất để **hoàn thiện, dọn gọn và chăm chút những gì đã có**.

Chúc bạn có những ngày cận Tết thật bình tĩnh, việc nào xong gọn việc đó để còn đón xuân nhẹ nhõm nhé!`,
    comments: [
      {
        authorName: 'Chị Thanh Huyền',
        authorEmail: 'thanhhuyen.biz@gmail.com',
        content: 'Đúng thời điểm quá! Mình cũng vừa ngồi gạch bỏ bớt nửa danh sách việc định làm trước Tết để đỡ tự hành mình mấy tuần cuối năm.',
        adminReply: 'Chúc chị Huyền chốt việc cuối năm thật gọn gàng để đón Tết thong thả nhé!',
      },
      {
        authorName: 'Tấn Phát',
        authorEmail: 'tanphat.dev@gmail.com',
        content: 'Nguyên tắc không mở dự án mới sát Tết quá chuẩn, năm ngoái mình lỡ ôm thêm 1 job sát 25 Tết xong cả mấy ngày Tết đầu óc không yên.',
        adminReply: 'Bài học nhớ đời luôn Phát ha! Cứ để ra Giêng tinh thần tươi mới làm sẽ hiệu quả hơn nhiều.',
      },
    ],
  },
  {
    slug: 'bao-mat-du-lieu-ca-nhan-khi-dung-cong-cu-online-xu-ly-tren-trinh-duyet',
    categorySlug: 'cong-nghe-ai',
    date: new Date('2027-01-18T00:00:00.000Z'),
    title: 'Bảo mật dữ liệu cá nhân khi dùng công cụ online: Vì sao mình ưu tiên xử lý trực tiếp trên trình duyệt?',
    description:
      'Mỗi khi bạn tải một bản hợp đồng PDF hay giấy tờ cá nhân lên một trang web miễn phí lạ để chuyển đổi, file đó thực sự đi đâu? Giải thích dễ hiểu về lợi thế của xử lý cục bộ trên trình duyệt.',
    coverImage: '/images/tet2027/17-bao-mat-du-lieu-trinh-duyet.webp',
    readTime: 5,
    views: 196,
    likes: 21,
    shares: 5,
    content: `Hằng ngày chúng ta dùng rất nhiều công cụ web miễn phí: gộp file PDF, đổi PDF sang Word, nén ảnh chụp giấy tờ, tách nền ảnh thẻ... Nhưng ít ai dừng lại hỏi một câu rất quan trọng: **khi bấm "Tải lên" ở một trang web lạ, tập tin chứa thông tin cá nhân của mình đang được gửi đi đâu và lưu trong bao lâu?**

## 1. Khác biệt giữa "xử lý trên máy chủ" và "xử lý ngay trên trình duyệt"
* **Xử lý trên máy chủ (Server-side):** File của bạn được gửi qua mạng internet lên máy chủ của trang web đó. Nếu đó là hợp đồng kinh doanh, căn cước hay bảng lương, bạn hoàn toàn phải đặt niềm tin vào việc họ sẽ xóa file ngay sau khi xử lý.
* **Xử lý cục bộ trên trình duyệt (Client-side):** Nhờ công nghệ web hiện đại (Canvas, Web Audio API, PDF.js, WebAssembly), chính trình duyệt Chrome/Edge/Safari trên máy tính của bạn tự đảm nhiệm việc chuyển đổi. **Tập tin không hề rời khỏi thiết bị của bạn.**

## 2. Cách mình áp dụng trên HarryShare
Khi xây dựng loạt công cụ miễn phí như [Chuyển đổi File & Media](/du-an-tai-nguyen/chuyen-doi-file), Nén ảnh, Đổi WebP hay Tách nền ảnh trên HarryShare, mình đặt ưu tiên hàng đầu là **chạy cục bộ ngay trên trình duyệt** cho mọi tác vụ có thể làm được (PDF ↔ Word, Gộp/Tách PDF, Ảnh ↔ PDF, Tách âm thanh WAV từ video, CSV/JSON).

Nhờ vậy:
1. **An tâm về quyền riêng tư:** Hợp đồng, tài liệu nội bộ không bị tải lên máy chủ ngoài.
2. **Tốc độ nhanh hơn:** Không mất thời gian chờ upload và download file dung lượng lớn.
3. **Miễn phí bền vững:** Không tốn chi phí máy chủ nặng nên công cụ có thể duy trì miễn phí lâu dài mà không cần nhồi quảng cáo.

## Kết lại
Lần tới khi cần xử lý một tài liệu quan trọng trên web, hãy tập thói quen kiểm tra xem công cụ đó có xử lý trực tiếp trên trình duyệt hay không. Bảo vệ dữ liệu cá nhân luôn bắt đầu từ những thói quen nhỏ như vậy.`,
    comments: [
      {
        authorName: 'Anh Khoa',
        authorEmail: 'anhkhoa.legal@gmail.com',
        content: 'Làm bên pháp chế mình rất ngại mấy trang gộp PDF miễn phí trên mạng vì toàn tài liệu hợp đồng bảo mật. Biết HarryShare xử lý ngay trên trình duyệt thấy yên tâm dùng hẳn.',
        adminReply: 'Cảm ơn anh Khoa nhé! Với tài liệu hợp đồng và giấy tờ công việc thì xử lý cục bộ trên trình duyệt là tiêu chuẩn mình luôn cố gắng giữ.',
      },
      {
        authorName: 'Hương Giang',
        authorEmail: 'huonggiang.hr@gmail.com',
        content: 'Bài viết giải thích dễ hiểu quá, trước giờ mình cứ tưởng web nào cũng phải gửi file lên server của họ hết.',
        adminReply: 'Công nghệ trình duyệt giờ mạnh lắm Giang ơi, rất nhiều việc văn phòng xử lý gọn ngay trên máy luôn.',
      },
    ],
  },
  {
    slug: 'tinh-than-to-doi-trong-lop-hoc-truc-tuyen-tren-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2027-01-20T00:00:00.000Z'),
    title: 'Tinh thần Tổ đội trong lớp học trực tuyến: Giúp học sinh rụt rè cũng thấy mình có đóng góp',
    description:
      'Không phải học sinh nào cũng thích đứng đầu bảng xếp hạng cá nhân. Câu chuyện thiết kế tính năng Tổ đội trên Wiszy để mỗi ngôi sao nhỏ của từng bạn đều góp vào niềm vui chung của cả nhóm.',
    coverImage: '/images/wiszy/wiszy-to-doi-hoc-sinh-cover.webp',
    readTime: 4,
    views: 169,
    likes: 18,
    shares: 3,
    content: `Trong mỗi lớp tiểu học đều có những bạn rất nhanh nhẹn, luôn đứng top đầu, nhưng cũng có nhiều bạn tính cách trầm lặng, học chắc từng bước và hơi rụt rè trước đám đông.

Nếu một ứng dụng học tập chỉ có duy nhất **bảng xếp hạng cá nhân**, nhóm 3–5 bạn đứng đầu sẽ rất vui, nhưng phần đông các bạn ở nhóm giữa rất dễ mất hứng thú vì cảm thấy mình khó lòng vượt lên trên.

Đó là lý do mình đưa tính năng **Tổ đội** vào [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac) — nối liền từ cách chia tổ quen thuộc trên lớp học thật.

## 1. Mỗi nỗ lực nhỏ đều có giá trị với cả tổ
Khi các con hoàn thành bài học hay bài tập ở nhà, số sao kiếm được không chỉ thuộc về cá nhân mà còn cộng dồn vào thành tích chung của tổ. Một bạn vốn hơi nhút nhát, chỉ cần chăm chỉ hoàn thành bài đúng hạn mỗi tối là đã trực tiếp giúp tổ mình tiến lên.

## 2. Xếp hạng lành mạnh ở nhiều góc nhìn
Bên cạnh mục Tổ đội, màn hình **Xếp hạng** cũng được chia thành nhiều góc nhìn rõ ràng theo lớp, khối và tiến bộ rèn luyện để thầy cô có thêm cơ sở khích lệ nhiều đối tượng học sinh khác nhau, không bỏ sót sự cố gắng thầm lặng của bất kỳ bạn nào.

![Màn hình Xếp hạng đa chiều trên Wiszy](/images/wiszy/wiszy-xep-hang-lop.webp)

## Kết lại
Giáo dục đẹp nhất là khi trẻ nhận ra niềm vui không chỉ nằm ở việc thắng một mình, mà còn ở cảm giác **mình là một mảnh ghép có ích trong tập thể nhỏ của mình**.`,
    comments: [
      {
        authorName: 'Cô Mai Phương',
        authorEmail: 'maiphuong.th@gmail.com',
        content: 'Rất thích góc nhìn về các bạn học sinh trầm lặng. Khi tính điểm chung theo tổ, mấy bạn ít nói trong lớp lại cực kỳ chăm làm bài ở nhà để đóng góp cho tổ mình.',
        adminReply: 'Dạ đúng rồi cô Phương, cảm giác mình giúp được cả nhóm luôn tiếp thêm sự tự tin rất lớn cho các bạn nhỏ ạ!',
      },
      {
        authorName: 'Chị Kim Oanh',
        authorEmail: 'kimoanh.ph@gmail.com',
        content: 'Bé nhà mình tính hơi nhút nhát nhưng tối nào cũng nhắc mẹ mở máy làm bài để không làm tổ bị tụt sao, dễ thương lắm.',
        adminReply: 'Nghe chị Oanh kể thấy ấm lòng quá ạ! Chúc bé luôn giữ được sự chăm chỉ đáng yêu này nhé chị.',
      },
    ],
  },
  {
    slug: 'thiet-ke-cho-nguoi-ban-ron-quy-tac-3-giay-dau-tien',
    categorySlug: 'tu-duy-san-pham',
    date: new Date('2027-01-22T00:00:00.000Z'),
    title: 'Thiết kế cho người bận rộn: Quy tắc "3 giây đầu tiên" trên mọi màn hình mình làm',
    description:
      'Người dùng ngày nay mở một trang web hay ứng dụng khi đang rất bận. Nếu trong 3 giây đầu tiên họ chưa biết phải bấm vào đâu để giải quyết việc của mình, gần như chắc chắn họ sẽ rời đi.',
    coverImage: '/images/tet2027/19-quy-tac-3-giay-dau-tien.webp',
    readTime: 5,
    views: 183,
    likes: 20,
    shares: 4,
    content: `Mỗi khi tự thiết kế một trang mới cho [HarryShare](/du-an-tai-nguyen) hay một màn hình mới cho [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình luôn tự thử nghiệm một bài test rất đơn giản gọi là **quy tắc 3 giây đầu tiên**.

Cách test như sau: mở màn hình đó lên, nhìn đúng 3 giây rồi tự hỏi — **nếu là người lần đầu ghé vào, mình có lập tức biết trang này làm được gì và nút nào là nút cần bấm đầu tiên không?**

## 1. Một màn hình chỉ nên có 1 hành động chính nổi bật nhất
Lỗi mình từng mắc khá nhiều hồi mới làm web là nút nào cũng tô màu đậm giống nhau. Kết quả là cả 5 nút cùng tranh nhau sự chú ý, khiến mắt người dùng bị rối. Giờ mình luôn giữ đúng 1 nút hành động chính nổi bật bằng màu xanh olive, còn các nút phụ để viền mảnh nhẹ nhàng.

## 2. Đặt tên nút bấm bằng đúng ngôn ngữ đời thường
Thay vì viết những từ kỹ thuật khô khan hay tiếng Anh nửa mùa, hãy viết đúng điều sẽ xảy ra khi họ bấm vào: *"Chuyển sang Word (.docx)"*, *"Tách & Tải file PDF mới"*, *"Thêm học sinh từ Excel"*. Đọc xong hiểu ngay, không cần đoán.

## 3. Đưa công cụ lên trước, lời giới thiệu xuống sau
Người bận rộn vào một trang công cụ để làm xong việc ngay. Vì vậy khung thao tác chính luôn phải xuất hiện ngay tầm mắt đầu tiên, không bắt họ phải cuộn qua 3 màn hình quảng cáo dài dòng mới thấy chỗ tải file.

## Kết lại
Thiết kế tốt không phải là làm cho màn hình trông thật cầu kỳ, mà là **tôn trọng thời gian quý giá của người đang dùng sản phẩm của bạn**.`,
    comments: [
      {
        authorName: 'Minh Khôi',
        authorEmail: 'minhkhoi.ui@gmail.com',
        content: 'Quy tắc 3 giây và 1 nút chính duy nhất nghe đơn giản nhưng áp dụng vào mới thấy giảm độ rối của trang web đi hẳn.',
        adminReply: 'Chuẩn luôn Khôi ơi! Cứ bớt đi một nút màu đậm là người dùng quyết định nhanh hơn hẳn.',
      },
      {
        authorName: 'Nhật Hạ',
        authorEmail: 'nhatha.mkt@gmail.com',
        content: 'Mình rất thích mấy trang công cụ mở lên thấy ngay ô tải file, không bị bắt kéo qua cả bài SEO dài ngoằng phía trên.',
        adminReply: 'Đúng trải nghiệm mình cũng khó chịu nhất khi dùng web khác đó Hạ, nên trên HarryShare luôn đưa khung công cụ lên đầu tiên!',
      },
    ],
  },
  {
    slug: 'lam-noi-dung-truoc-mua-ban-chuan-bi-kho-bai-chat-luong-dip-tet',
    categorySlug: 'thuong-hieu-ca-nhan',
    date: new Date('2027-01-24T00:00:00.000Z'),
    title: 'Làm nội dung trước mùa bận: Cách chuẩn bị sẵn kho bài chất lượng để website vẫn "thở" đều khi bạn nghỉ Tết',
    description:
      'Làm sao để những tuần cận Tết bận rộn nhất mà blog cá nhân vẫn đều đặn lên bài đúng chất, không bị đứt quãng mà mình vẫn thảnh thơi lo việc gia đình? Chia sẻ cách làm nội dung theo đợt.',
    coverImage: '/images/tet2027/20-lam-noi-dung-truoc-mua-ban.webp',
    readTime: 5,
    views: 199,
    likes: 23,
    shares: 5,
    content: `Gần Tết là thời điểm ai cũng bận gấp đôi ngày thường: chốt công việc cuối năm, dọn dẹp nhà cửa, chuẩn bị quà cáp và dành thời gian cho gia đình. Nếu cứ đợi "tới ngày đăng mới ngồi viết" thì gần như chắc chắn blog cá nhân sẽ im ắng suốt cả tháng Chạp lẫn tháng Giêng.

Chính vì vậy, từ cuối tháng 12 mình đã áp dụng cách **làm nội dung theo đợt (content batching)** để chuẩn bị sẵn lịch bài chất lượng kéo dài đến hết tháng 1.

## 1. Gom chủ đề từ chính những việc thật mình vừa làm
Để viết trước nhiều tuần mà bài không bị sáo rỗng, bí quyết của mình là **không ngồi bịa chủ đề trên trời**. Toàn bộ danh sách bài đều được rút ra từ ghi chép thật trong quá trình làm việc: một tính năng vừa hoàn thiện trên Wiszy, một lỗi vừa sửa trên HarryShare, hay một thói quen làm việc mình đang áp dụng.

## 2. Tách rõ 3 công đoạn thay vì làm lẫn lộn
Thay vì vừa nghĩ chủ đề, vừa tìm ảnh, vừa viết, vừa chỉnh định dạng cho từng bài một, mình tách thành 3 nhịp riêng:
* **Nhịp 1:** Lên khung toàn bộ chủ đề và sắp xếp lịch đăng cân bằng giữa các chuyên mục.
* **Nhịp 2:** Chuẩn bị toàn bộ hình ảnh thật, tối ưu dung lượng WebP đồng bộ một lượt.
* **Nhịp 3:** Tập trung viết trọn vẹn từng bài với tâm trí yên tĩnh rồi hẹn lịch tự động xuất bản.

## 3. Lợi ích lớn nhất: Sự thảnh thơi trọn vẹn
Khi hệ thống đã được chuẩn bị chu đáo từ trước, mình không phải vừa đi chợ Tết vừa lo "chết rồi hôm nay chưa có bài đăng". Website vẫn đều đặn đón người đọc bằng những nội dung tử tế, còn mình thì có trọn vẹn sự bình tâm cho những ngày cuối năm.`,
    comments: [
      {
        authorName: 'Thu Thủy',
        authorEmail: 'thuthuy.solo@gmail.com',
        content: 'Cách tách 3 nhịp rõ ràng hay quá! Trước giờ mình hay làm từng bài lẻ nên cứ tới đợt bận là bỏ bẵng cả tháng trời.',
        adminReply: 'Thủy thử gom làm theo đợt 2–4 tuần một lần xem sao nhé, đỡ áp lực hơn rất nhiều luôn!',
      },
      {
        authorName: 'Gia Bảo',
        authorEmail: 'giabao.creator@gmail.com',
        content: 'Nhất là ý lấy chủ đề từ chính việc thật vừa làm — viết theo đợt mà không bị cảm giác "công nghiệp".',
        adminReply: 'Chuẩn luôn Bảo! Có chất liệu thật từ công việc hằng ngày thì viết trước 1 tháng đọc vẫn thấy gần gũi như mới hôm qua.',
      },
    ],
  },
  {
    slug: '3-thoi-quen-nho-dung-ai-an-toan-va-hieu-qua-cho-nguoi-lam-van-phong',
    categorySlug: 'cong-nghe-ai',
    date: new Date('2027-01-25T00:00:00.000Z'),
    title: '3 thói quen nhỏ dùng AI an toàn và hiệu quả cho người làm văn phòng trong năm mới',
    description:
      'Dùng AI để tăng tốc công việc văn phòng rất tiện, nhưng chỉ cần bất cẩn một chút là dễ rò rỉ dữ liệu hoặc gửi đi thông tin sai lệch. Ba nguyên tắc đơn giản ai cũng áp dụng được ngay.',
    coverImage: '/images/tet2027/21-3-thoi-quen-dung-ai-an-toan.webp',
    readTime: 5,
    views: 194,
    likes: 21,
    shares: 4,
    content: `Bước sang năm 2027, việc dùng AI để tóm tắt biên bản họp, soạn nháp email hay kiểm tra văn bản đã trở nên quen thuộc với hầu hết người làm văn phòng. Tuy nhiên, càng dùng nhiều thì mình càng thấy có 3 thói quen nhỏ nhưng cực kỳ quan trọng để dùng AI vừa **nhanh** vừa **an toàn**.

## 1. Luôn ẩn danh thông tin nhạy cảm trước khi dán vào khung chat
Tuyệt đối không dán nguyên bảng lương có số tài khoản, số căn cước, mật khẩu hay điều khoản bảo mật tuyệt đối của khách hàng vào các công cụ AI công cộng. Trước khi nhờ AI tóm tắt hoặc chỉnh câu chữ, hãy thay tên công ty, tên khách hàng và con số nhạy cảm bằng ký hiệu như *[Công ty A]*, *[Khách hàng B]*. Chỉ mất 10 giây nhưng tránh được rủi ro rất lớn.

## 2. Luôn kiểm chứng lại số liệu, ngày tháng và trích dẫn luật
AI viết rất mượt và tự tin — kể cả khi nó đang nhớ nhầm một con số hoặc một điều khoản cũ. Với mọi văn bản quan trọng gửi ra ngoài, hãy coi bản AI viết là **bản nháp thô**, còn khâu kiểm tra số liệu và tên riêng bắt buộc phải qua mắt mình một lượt.

## 3. Dùng AI làm "biên tập viên", đừng để AI ký tên thay mình
Thay vì gõ *"Viết cho tôi một báo cáo hoàn chỉnh"*, hãy tự gạch nhanh 4–5 ý chính thật của bạn rồi nhờ AI sắp xếp lại cho mạch lạc, gọn gàng và soát lỗi chính tả. Khi đó, văn bản vẫn mang đúng tư duy và trách nhiệm của bạn, chỉ là được trau chuốt nhanh hơn nhiều.

## Kết lại
AI là một trợ lý rất đắc lực nếu mình giữ vững tay lái. Giữ 3 thói quen nhỏ này sẽ giúp bạn tận dụng tối đa sức mạnh công nghệ trong năm mới mà vẫn hoàn toàn chủ động và an toàn.`,
    comments: [
      {
        authorName: 'Ngọc Diệp',
        authorEmail: 'ngocdiep.office@gmail.com',
        content: 'Mục số 1 cực kỳ cần nhắc đi nhắc lại! Ở công ty mình nhiều bạn vẫn hay copy nguyên bảng dữ liệu khách hàng dán thẳng vào AI cho nhanh mà không để ý chuyện bảo mật.',
        adminReply: 'Đúng rồi Diệp ơi, chỉ cần đổi tên thành Khách hàng A/B trước khi dán là an toàn hơn rất nhiều rồi.',
      },
      {
        authorName: 'Hoàng Nam',
        authorEmail: 'hoangnam.sales@gmail.com',
        content: 'Mình đang áp dụng cách số 3 — tự gạch 5 ý chính rồi nhờ AI biên tập lại cho mượt, vừa nhanh vừa giữ được giọng của mình.',
        adminReply: 'Cách đó là hiệu quả và tự nhiên nhất luôn đó Nam!',
      },
    ],
  },
  {
    slug: 'lam-sao-de-thay-co-lon-tuoi-cung-tu-tin-dung-phan-mem-day-hoc-wiszy',
    categorySlug: 'wiszy',
    date: new Date('2027-01-27T00:00:00.000Z'),
    title: 'Làm sao để thầy cô lớn tuổi cũng tự tin dùng phần mềm dạy học? Những điều chỉnh nhỏ về cỡ chữ và nút bấm trên Wiszy',
    description:
      'Công nghệ giáo dục chỉ thực sự có ý nghĩa khi không bỏ lại phía sau những thầy cô ít quen thao tác máy tính. Câu chuyện tinh chỉnh cỡ chữ, độ tương phản và mục Hướng dẫn chính thức trên Wiszy.',
    coverImage: '/images/wiszy/wiszy-huong-dan-gv-cover.webp',
    readTime: 5,
    views: 179,
    likes: 21,
    shares: 4,
    content: `Khi làm phần mềm công nghệ, những người trẻ như mình rất hay vô tình thiết kế theo thói quen của chính mình: chữ nhỏ cho "sang", nút bấm ẩn sau nhiều biểu tượng lạ, màu chữ xám nhạt cho tinh tế...

Nhưng chỉ cần một lần ngồi cạnh một cô giáo tiểu học ngoài 50 tuổi thử mở ứng dụng lên, mình mới thấy ngay những chỗ cần sửa: cô phải nheo mắt nhìn dòng chữ chú thích, ngần ngại không biết biểu tượng 3 chấm kia bấm vào có làm mất bài không.

## 1. Chữ đủ lớn, nhãn rõ ràng bằng tiếng Việt dễ hiểu
Trên [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), mình điều chỉnh lại độ tương phản chữ cho rõ ràng hơn, hạn chế tối đa việc chỉ để biểu tượng mà không có chữ giải thích đi kèm. Nút nào dùng để *Tạo lớp*, nút nào để *Giao bài*, nút nào để *In sơ đồ* đều ghi rõ ràng bằng tiếng Việt quen thuộc.

## 2. Tích hợp sẵn mục Hướng dẫn sử dụng trực quan ngay trong ứng dụng
Ngay trên thanh điều hướng của giáo viên có sẵn mục **Hướng dẫn sử dụng** được chia gọn thành từng phần rõ ràng (*Quản lý lớp học & Thư viện*, *Wiszy công cụ*...), thầy cô cần tra lại bước nào chỉ cần bấm mở xem ngay mà không phải đi tìm tài liệu PDF bên ngoài.

![Mục Hướng dẫn chính thức cho Wiszy Công cụ ngay trong phần mềm](/images/wiszy/wiszy-huong-dan-cong-cu.webp)

## Kết lại
Một sản phẩm giáo dục tử tế không đo bằng độ "hiện đại" trên màn hình của lập trình viên, mà đo bằng việc **một cô giáo lớn tuổi ít dùng máy tính vẫn có thể tự tin mở lên và dùng được ngay trong tiết học của mình**.`,
    comments: [
      {
        authorName: 'Cô Bích Thủy',
        authorEmail: 'bichthuy.th@gmail.com',
        content: 'Mình năm nay 52 tuổi, rất cảm ơn sự tinh tế của tác giả. Nhiều phần mềm chữ nhỏ xíu lại toàn ký hiệu tiếng Anh nhìn rất ngại bấm, còn giao diện có chữ tiếng Việt rõ ràng thế này dễ dùng hơn hẳn.',
        adminReply: 'Dạ cảm ơn cô Thủy rất nhiều ạ! Nếu trong quá trình sử dụng có chỗ nào chữ còn nhỏ hay khó tìm, cô cứ nhắn để cháu điều chỉnh thêm nhé ạ.',
      },
      {
        authorName: 'Thầy Văn Hùng',
        authorEmail: 'vanhung.edu@gmail.com',
        content: 'Nhất trí với quan điểm không bỏ lại phía sau giáo viên lớn tuổi — các cô có kinh nghiệm giảng dạy cực kỳ quý, chỉ cần công cụ đủ thân thiện để hỗ trợ thôi.',
        adminReply: 'Dạ hoàn toàn chính xác luôn thầy Hùng ạ!',
      },
    ],
  },
  {
    slug: 'on-bai-nhe-nhang-10-phut-dip-nghi-tet-de-ra-gieng-con-khong-quen-chu',
    categorySlug: 'wiszy',
    date: new Date('2027-01-29T00:00:00.000Z'),
    title: 'Ôn bài nhẹ nhàng 10 phút dịp nghỉ Tết để ra Giêng con không "quên sạch chữ"',
    description:
      'Kỳ nghỉ Tết Nguyên Đán là lúc để trẻ vui chơi trọn vẹn bên gia đình, nhưng nghỉ hẳn gần hai tuần nhiều bé ra Giêng lại hơi "khớp" khi vào lớp. Gợi ý cách ôn nhẹ 10 phút vui vẻ cùng Wiszy.',
    coverImage: '/images/wiszy/wiszy-on-bai-dip-tet-cover.webp',
    readTime: 4,
    views: 184,
    likes: 20,
    shares: 4,
    content: `Còn khoảng một tuần nữa là tới Tết Nguyên Đán Đinh Mùi 2027. Với các bạn nhỏ tiểu học, đây chắc chắn là khoảng thời gian mong chờ nhất trong năm: được mặc áo mới, đi chúc Tết ông bà, nhận lì xì và ngủ nướng không lo chuông báo thức.

Nhưng có một chuyện vui mà năm nào thầy cô và phụ huynh cũng hay nhắc lại sau mùng 10 Tết: nghỉ liền gần hai tuần không đụng tới sách vở, nhiều bé vào học buổi đầu tiên lại ngơ ngác quên sạch cả bảng cửu chương lẫn từ vựng Tiếng Anh vừa học.

## 1. Đừng giao bài tập Tết dày cộp gây mất vui
Mình hoàn toàn không ủng hộ việc bắt trẻ ngồi chép hàng chục trang bài tập trong những ngày Tết. Tết là để con tận hưởng trọn vẹn không khí sum vầy cùng gia đình.

## 2. Chỉ cần 10 phút "khởi động nhẹ" cách ngày trên Wiszy
Thay vì ép học dài, bố mẹ có thể cùng con chọn một khung giờ rảnh rỗi buổi sáng (2–3 ngày một lần), mở [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac) làm nhẹ một đề ngắn trong mục **Thi thử** hoặc đi 1 chặng nhỏ ở *Vương quốc cửu chương* trong khoảng 10 phút.

![Màn hình Theo dõi rèn luyện của học sinh trên Wiszy](/images/wiszy/wiszy-theo-doi-hoc-sinh.webp)

Nhẹ nhàng như một trò đố vui đầu năm, không đặt nặng điểm số, làm xong là cả nhà lại đi chơi Tết tiếp. Chỉ cần giữ "nhịp ấm" ngắn như vậy thôi, ra Giêng quay lại trường con sẽ bắt nhịp cực nhanh mà chẳng hề bỡ ngỡ.

Chúc các gia đình và các bạn nhỏ chuẩn bị đón một mùa xuân mới thật vui tươi và ấm áp!`,
    comments: [
      {
        authorName: 'Chị Phương Anh',
        authorEmail: 'phuonganh.mom@gmail.com',
        content: 'Quá hợp lý luôn! Năm ngoái nghỉ Tết xong bé nhà mình vào lớp quên mất tiêu phép nhân 7, năm nay cho con chơi nhẹ 10 phút trên Wiszy cách ngày là vừa đẹp.',
        adminReply: 'Dạ chúc chị Phương Anh và bé đón Tết thật vui, ra Giêng vào học nhẹ nhàng như không nhé chị!',
      },
      {
        authorName: 'Cô Diệu Linh',
        authorEmail: 'dieulinh.gv@gmail.com',
        content: 'Cảm ơn gợi ý rất nhẹ nhàng cho phụ huynh, đúng tinh thần "vui Tết trọn vẹn mà không quên nhịp học".',
        adminReply: 'Dạ cảm ơn cô Linh! Chúc cô một mùa nghỉ Tết thật nhiều sức khỏe và bình an ạ.',
      },
    ],
  },
  {
    slug: 'khep-lai-thang-chap-gap-laptop-don-nha-don-tet-dinh-mui-2027',
    categorySlug: 'hanh-trinh-lam-nghe',
    date: new Date('2027-01-31T00:00:00.000Z'),
    title: 'Khép lại tháng Chạp: Gấp laptop lại, dọn nhà đón Tết và hẹn gặp lại sau kỳ nghỉ',
    description:
      'Ngày cuối cùng của tháng 1 cũng là lúc sát thềm Tết Nguyên Đán Đinh Mùi 2027. Vài lời cảm ơn chân thành gửi tới độc giả, thầy cô và những người bạn đã đồng hành cùng HarryShare suốt một năm qua.',
    coverImage: '/images/tet2027/24-khep-lai-thang-chap-don-tet.webp',
    readTime: 4,
    views: 228,
    likes: 31,
    shares: 7,
    content: `Vậy là đã đến ngày cuối cùng của tháng 1 — chỉ còn chưa đầy một tuần nữa là bước sang Tết Nguyên Đán Đinh Mùi 2027.

Nhìn lại một chặng đường dài từ những ngày đầu đặt nền móng cho [HarryShare](/ve-harry), xây dựng từng công cụ miễn phí nho nhỏ, cho tới lúc cùng các thầy cô và phụ huynh chăm chút từng tính năng của [Wiszy](/san-pham/wiszy-phan-mem-giao-duc-tuong-tac), cảm giác lớn nhất trong mình lúc này chỉ gói gọn trong hai chữ: **biết ơn**.

Biết ơn từng độc giả đã kiên nhẫn đọc hết những bài viết dài giữa thời đại vội vã. Biết ơn những thầy cô, phụ huynh đã gửi góp ý chân thành để sản phẩm ngày một gọn gàng, tử tế hơn. Và biết ơn cả những lần vấp váp nhỏ trong năm qua đã dạy mình biết làm chậm lại, chắc tay hơn và trung thực hơn với chính mình.

Hôm nay, mình xin phép **gấp laptop lại** để phụ gia đình dọn dẹp nhà cửa, cắm một bình hoa mai, pha một ấm trà thơm và tận hưởng trọn vẹn những ngày Tết đoàn viên.

Chúc bạn và gia đình một năm mới **Đinh Mùi 2027** thật nhiều sức khỏe, tâm an trí sáng, công việc hanh thông và luôn giữ được niềm vui giản dị mỗi ngày. Hẹn gặp lại bạn sau kỳ nghỉ Tết với thật nhiều năng lượng mới nhé!`,
    comments: [
      {
        authorName: 'Minh Hoàng',
        authorEmail: 'minhhoang.reader@gmail.com',
        content: 'Chúc Hiếu và gia đình đón Tết Đinh Mùi 2027 thật ấm áp, an khang thịnh vượng! Cảm ơn những bài viết chân thành suốt cả năm qua.',
        adminReply: 'Cảm ơn Hoàng rất nhiều! Chúc Hoàng và gia đình một mùa xuân mới thật bình an và rực rỡ nhé!',
      },
      {
        authorName: 'Cô Thanh Hương',
        authorEmail: 'thanhhuong.gv@gmail.com',
        content: 'Chúc em năm mới thật nhiều sức khỏe và tiếp tục mang tới nhiều công cụ hữu ích cho giáo viên và học sinh nhé!',
        adminReply: 'Dạ cháu cảm ơn cô Hương ạ! Kính chúc cô và gia đình năm mới Đinh Mùi vạn sự như ý, thật nhiều sức khỏe ạ!',
      },
    ],
  },
];

async function main() {
  const categories = await prisma.category.findMany({ where: { type: 'post' } });
  const catMap = new Map(categories.map((c) => [c.slug, c.id]));

  for (const item of POSTS_BATCH_2) {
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

    console.log('Batch2 Scheduled:', post.date.toISOString().slice(0, 10), '|', item.categorySlug, '|', post.slug);
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
