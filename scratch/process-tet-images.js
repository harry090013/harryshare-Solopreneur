const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const ART_DIR = 'C:\\Users\\Harry\\.gemini\\antigravity\\brain\\46f49c42-3893-4c6f-8bb6-81e63fcaaf49';
const WISZY_SRC = path.join(process.cwd(), 'harryshare-data', 'wiszy-assets', 'Ảnh giao diện');
const TET_OUT = path.join(process.cwd(), 'public', 'images', 'tet2027');
const WISZY_OUT = path.join(process.cwd(), 'public', 'images', 'wiszy');

fs.mkdirSync(TET_OUT, { recursive: true });
fs.mkdirSync(WISZY_OUT, { recursive: true });

function makeEditorialSvg({ badge, line1, line2, subtitle, accent = '#14532D', bg2 = '#EFEAD8' }) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `
  <svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FCFBF9"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="675" fill="url(#g)"/>
    <circle cx="1050" cy="120" r="260" fill="${accent}" fill-opacity="0.06"/>
    <circle cx="140" cy="590" r="220" fill="${accent}" fill-opacity="0.05"/>
    <rect x="64" y="64" width="1072" height="547" rx="32" fill="#FFFFFF" fill-opacity="0.72" stroke="#E5E0D5" stroke-width="2"/>

    <rect x="116" y="122" width="320" height="44" rx="22" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-opacity="0.22"/>
    <text x="276" y="150" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="1.6" fill="${accent}">${esc(badge)}</text>

    <text x="116" y="275" font-family="Georgia, serif" font-size="54" font-weight="700" fill="#1C1917">${esc(line1)}</text>
    <text x="116" y="352" font-family="Georgia, serif" font-size="54" font-weight="700" fill="${accent}">${esc(line2)}</text>
    <text x="116" y="428" font-family="Segoe UI, Arial, sans-serif" font-size="25" fill="#57534E">${esc(subtitle)}</text>

    <line x1="116" y1="510" x2="1084" y2="510" stroke="#E7E5E4" stroke-width="2"/>
    <text x="116" y="556" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="1.2" fill="#78716C">HARRYSHARE.VN  •  SOLOPRENEUR JOURNAL</text>
  </svg>`;
}

async function main() {
  // 1. 10 AI-generated editorial covers -> WebP
  const aiCovers = [
    ['tet_cov_01_prompt_1797350637835.jpg', '01-viet-prompt-ai-4-cau-hoi.webp'],
    ['tet_cov_04_guide_1797350637301.jpg', '04-huong-dan-su-dung-ngan-gon.webp'],
    ['tet_cov_13_honest_1797350657746.jpg', '13-ke-ve-loi-sai-xay-uy-tin.webp'],
    ['tet_cov_15_feedback_1797350662794.jpg', '15-loc-gop-y-nguoi-dung.webp'],
    ['tet_cov_16_pretet_rhythm_1797350655431.jpg', '16-giu-nhip-mua-can-tet.webp'],
    ['tet_cov_17_privacy_1797350679227.jpg', '17-bao-mat-du-lieu-trinh-duyet.webp'],
    ['tet_cov_19_three_seconds_1797350657983.jpg', '19-quy-tac-3-giay-dau-tien.webp'],
    ['tet_cov_20_batching_1797350654916.jpg', '20-lam-noi-dung-truoc-mua-ban.webp'],
    ['tet_cov_21_safe_ai_1797350659228.jpg', '21-3-thoi-quen-dung-ai-an-toan.webp'],
    ['tet_cov_24_welcome_tet_1797350655687.jpg', '24-khep-lai-thang-chap-don-tet.webp'],
  ];

  for (const [srcName, outName] of aiCovers) {
    const src = path.join(ART_DIR, srcName);
    const dest = path.join(TET_OUT, outName);
    await sharp(src).resize(1200, 675, { fit: 'cover' }).webp({ quality: 86 }).toFile(dest);
    console.log('AI WebP:', outName);
  }

  // 2. 6 bespoke editorial typography covers -> WebP
  const svgCovers = [
    {
      out: '03-giang-sinh-nghi-ngoi-khong-ay-nay.webp',
      badge: 'HÀNH TRÌNH LÀM NGHỀ',
      line1: 'Một ngày Giáng Sinh chậm lại',
      line2: 'Nghỉ ngơi mà không áy náy',
      subtitle: 'Học cách giữ sức bền đường dài khi tự làm chủ một mình.',
      accent: '#14532D',
    },
    {
      out: '06-don-dep-ngoi-nha-so-cuoi-nam.webp',
      badge: 'THƯƠNG HIỆU CÁ NHÂN',
      line1: 'Dọn dẹp "ngôi nhà số"',
      line2: 'Trước thềm năm mới 2027',
      subtitle: '5 việc nhỏ giúp website và hồ sơ cá nhân sạch sẽ, đáng tin hơn.',
      accent: '#166534',
    },
    {
      out: '07-chao-2027-3-nhip-song-giu-vung.webp',
      badge: 'HÀNH TRÌNH LÀM NGHỀ',
      line1: 'Chào 2027: Bỏ 10 mục tiêu lớn',
      line2: 'Chỉ giữ 3 nhịp sống vững vàng',
      subtitle: 'Nhịp độ đều đặn mỗi ngày luôn đi xa hơn những cú bứt tốc nhất thời.',
      accent: '#14532D',
    },
    {
      out: '08-tu-dong-hoa-va-hoi-am-con-nguoi.webp',
      badge: 'CÔNG NGHỆ & AI',
      line1: 'Tự động hóa việc nhỏ năm 2027',
      line2: 'Việc gì để máy, việc gì giữ tay?',
      subtitle: 'Ranh giới thực tế giữa tối ưu hiệu suất và sự chân thành trong làm nghề.',
      accent: '#0F766E',
    },
    {
      out: '10-lam-cong-cu-mien-phi-co-lo-khong.webp',
      badge: 'TƯ DUY SẢN PHẨM',
      line1: 'Làm công cụ miễn phí trên web',
      line2: 'Có "lỗ" không? Góc nhìn thật',
      subtitle: 'Khi sự tử tế và giá trị cho đi trước trở thành tài sản niềm tin dài hạn.',
      accent: '#14532D',
    },
    {
      out: '11-ai-va-cong-cu-nho-ca-nhan.webp',
      badge: 'CÔNG NGHỆ & AI',
      line1: 'Dùng AI xây "Micro-tool" cá nhân',
      line2: 'Giải đúng 1 nỗi đau mỗi ngày',
      subtitle: 'Cơ hội lớn nhất không phải làm phần mềm bán cho cả thế giới.',
      accent: '#0F766E',
    },
  ];

  for (const cfg of svgCovers) {
    const dest = path.join(TET_OUT, cfg.out);
    await sharp(Buffer.from(makeEditorialSvg(cfg))).webp({ quality: 90 }).toFile(dest);
    console.log('SVG WebP:', cfg.out);
  }

  // 3. 8 Wiszy real screenshot covers + inline screenshots -> WebP
  const wiszyJobs = [
    // Post 2 (23/12): Cửa hàng đổi quà bằng sao
    ['2. Học sinh/06_Cửa hàng/02_Cửa hàng sau khi có Sao.png', 'wiszy-cua-hang-sao-cover.webp', true],
    ['2. Học sinh/06_Cửa hàng/03_Chọn vật phẩm.png', 'wiszy-cua-hang-chon-vat-pham.webp', false],
    // Post 5 (28/12): Đấu Solo & Đấu trường
    ['2. Học sinh/10_Đấu trường/01_Đấu Trường Wiszy.png', 'wiszy-dau-truong-cover.webp', true],
    ['2. Học sinh/11_Đấu Solo/03_Trận đấu bắt đầu.png', 'wiszy-dau-solo-tran-dau.webp', false],
    ['2. Học sinh/11_Đấu Solo/06_Kết quả trận.png', 'wiszy-dau-solo-ket-qua.webp', false],
    // Post 9 (04/01): Nhận bài giáo viên giao
    ['2. Học sinh/15_Nhận bài giáo viên giao/03_Bài được giao trong Trắc nghiệm.png', 'wiszy-nhan-bai-giao-cover.webp', true],
    ['2. Học sinh/15_Nhận bài giáo viên giao/05_Hoàn thành bài được giao.png', 'wiszy-hoan-thanh-bai-giao.webp', false],
    // Post 12 (10/01): Bài học trực quan
    ['2. Học sinh/04_Bài học/03_Mở bài học.png', 'wiszy-bai-hoc-truc-quan-cover.webp', true],
    ['2. Học sinh/04_Bài học/04_Hoàn thành bài học.png', 'wiszy-hoan-thanh-bai-hoc.webp', false],
    // Post 14 (13/01): Luồng Demo Training
    ['1. Giáo viên/08_Luồng Demo Training/01_Tạo lớp Demo Training.png', 'wiszy-demo-training-cover.webp', true],
    ['1. Giáo viên/08_Luồng Demo Training/04_Học sinh đã vào lớp.png', 'wiszy-demo-hoc-sinh-vao-lop.webp', false],
    // Post 18 (20/01): Tổ đội & Xếp hạng
    ['2. Học sinh/08_Tổ đội/01_Tổ đội.png', 'wiszy-to-doi-hoc-sinh-cover.webp', true],
    ['2. Học sinh/09_Xếp hạng/01_Xếp hạng.png', 'wiszy-xep-hang-lop.webp', false],
    // Post 22 (27/01): Hướng dẫn sử dụng cho giáo viên lớn tuổi
    ['1. Giáo viên/07_Hướng dẫn sử dụng/01_Hướng dẫn chính thức - Quản lý lớp học và Thư viện.png', 'wiszy-huong-dan-gv-cover.webp', true],
    ['1. Giáo viên/07_Hướng dẫn sử dụng/02_Hướng dẫn chính thức - Wiszy công cụ.png', 'wiszy-huong-dan-cong-cu.webp', false],
    // Post 23 (29/01): Ôn bài nhẹ dịp Tết (Thi thử & Theo dõi rèn luyện)
    ['2. Học sinh/12_Thi thử/01_Thi thử.png', 'wiszy-on-bai-dip-tet-cover.webp', true],
    ['2. Học sinh/14_Theo dõi rèn luyện/01_Theo dõi rèn luyện.png', 'wiszy-theo-doi-hoc-sinh.webp', false],
  ];

  for (const [relSrc, outName, isCover] of wiszyJobs) {
    const src = path.join(WISZY_SRC, ...relSrc.split('/'));
    const dest = path.join(WISZY_OUT, outName);
    let p = sharp(src);
    if (isCover) p = p.resize(1200, 675, { fit: 'cover', position: 'top' });
    else p = p.resize({ width: 1200, withoutEnlargement: true });
    await p.webp({ quality: 86 }).toFile(dest);
    console.log('Wiszy WebP:', outName);
  }

  console.log('ALL 33 WEBP IMAGES READY!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
