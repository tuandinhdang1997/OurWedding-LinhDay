// =============================================================================
//  THÔNG TIN THIỆP CƯỚI NHÀ GÁI. Thiệp nhà trai là dự án riêng (../wedding-app).
//  Lịch trong ngày, ảnh và lời Our story: sửa trong do.ts.
//
//  • Ô nào để chuỗi rỗng "" sẽ hiện thành  [CẦN ĐIỀN: …]  trên trang
//    (khi chạy `npm run dev` các ô này được tô vàng cho dễ thấy).
//  • Ngày giờ ghi theo giờ Việt Nam, dạng "2026-12-20T10:00:00+07:00".
//    Ngày âm lịch và thứ trong tuần được tính tự động, không cần gõ.
//  • Ảnh tham chiếu theo tên file gốc (ví dụ "HAN00791", "HIE02424").
// =============================================================================

export type WeddingEvent = {
  id: string;
  title: string;
  /** Dòng nhỏ dưới tiêu đề, ví dụ "Tại tư gia Nhà Gái" */
  host: string;
  /** "2026-12-20T10:00:00+07:00" */
  start: string;
  durationHours: number;
  venue: string;
  address: string;
  /** Link Google Maps (bấm "Chia sẻ" → "Sao chép đường liên kết") */
  mapUrl: string;
  /** Sự kiện dùng cho phần Hero và đếm ngược */
  main?: boolean;
  // Lễ đã qua (giờ bắt đầu + thời lượng < hiện tại) vẫn hiện trên thiệp, kèm nhãn "Đã diễn ra".
};

export type GiftAccount = {
  label: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  /** Mã ngân hàng VietQR (vd "vcb", "tcb", "mb", "acb") — để tự sinh mã QR. Bỏ trống nếu dùng qrImage. */
  vietqrBankId: string;
  /** Hoặc đặt ảnh QR riêng vào thư mục public/qr/ rồi ghi "/qr/ten-file.png" */
  qrImage: string;
};

export const wedding = {
  couple: {
    groom: {
      name: 'Đăng Tuấn',
      fullName: 'Đinh Đăng Tuấn',
      title: '', // không dùng — để trống thì không hiện
      photo: 'HAN00791',
    },
    bride: {
      name: 'Khánh Linh',
      fullName: 'Nguyễn Thị Khánh Linh',
      title: '', // không dùng — để trống thì không hiện
      photo: 'HAN00205',
    },
    short: 'Linh & Tuấn',
  },

  // address để trống thì dòng "Tư gia" không hiện trên trang.
  families: [
    { side: 'Nhà Gái', father: 'Nguyễn Văn Nam', mother: 'Hồ Thị Hòa', address: '' },
    { side: 'Nhà Trai', father: 'Đinh Hữu Dũng', mother: 'Nguyễn Thị Thu Hương', address: '' },
  ],

  events: [
    {
      id: 'an-hoi',
      title: 'Lễ Ăn Hỏi & Xin Dâu',
      host: 'Trân trọng kính mời',
      // Giờ làm lễ. Khách được đón từ 10:30, xem timeline trong do.ts.
      start: '2026-12-27T11:00:00+07:00',
      durationHours: 4,
      venue: 'Trung tâm Tổ chức Sự kiện Thành Lộc',
      address: 'Đường Phạm Văn Đồng, phường Hoàng Mai, Nghệ An',
      mapUrl: 'https://www.google.com/maps/place/Trung+t%C3%A2m+h%E1%BB%99i+ngh%E1%BB%8B+v%C3%A0+s%E1%BB%B1+ki%E1%BB%87n+Th%C3%A0nh+L%E1%BB%99c/@19.2580514,105.7162124,774m/data=!3m1!1e3!4m10!1m2!2m1!1zdHJ1bmcgdMOibSB04buVIGNo4bupYyBz4buxIGtp4buHbiB0aMOgbmggbOG7mWM!3m6!1s0x3137750c7021561f:0xd37d35f3c3dbcf8d!8m2!3d19.257471!4d105.7167571!15sCi90cnVuZyB0w6JtIHThu5UgY2jhu6ljIHPhu7Ega2nhu4duIHRow6BuaCBs4buZY1oxIi90cnVuZyB0w6JtIHThu5UgY2jhu6ljIHPhu7Ega2nhu4duIHRow6BuaCBs4buZY5IBCnJlc3RhdXJhbnSaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMnhuTlU1WGRGRlZWa3BXVjBWYU5GZHJaSEJVUjFJMldqSTFUbHB1WXhBQuABAPoBBAgAEB0!16s%2Fg%2F11qld_4n06!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D',
      main: true,
    },
  ] satisfies WeddingEvent[] as WeddingEvent[],

  gifts: [
    { label: 'Mừng cưới cô dâu', bankName: '', accountName: '', accountNumber: '', vietqrBankId: '', qrImage: '' },
    { label: 'Mừng cưới chú rể', bankName: '', accountName: '', accountNumber: '', vietqrBankId: '', qrImage: '' },
  ] satisfies GiftAccount[] as GiftAccount[],

  rsvp: {
    /** URL Web App của Google Apps Script (xem README, mục "Kết nối Google Sheet") */
    endpoint: 'https://script.google.com/macros/s/AKfycby2n2MMRy8IU2Ovph8pEbry5S3lbOdPpFWg6B5LrXjqnJoAxjdcCtgLRXT6-Y2zb_84VA/exec',
    /** Hạn phản hồi, ví dụ "15.12.2026". Bỏ trống thì không hiện dòng này. */
    deadline: '',
  },

  music: [
    { title: 'A Thousand Years', artist: 'Christina Perri', src: '/music/a-thousand-years.mp3' },
    { title: 'Beauty and the Beast', artist: 'Ariana Grande & John Legend', src: '/music/beauty-and-the-beast.mp3' },
    { title: 'So Close', artist: 'Jon McLaughlin — Enchanted', src: '/music/so-close.mp3' },
  ],
};

/** Hộp mừng cưới chỉ hiện khi có ít nhất một tài khoản đã điền số tài khoản hoặc ảnh QR. */
export const hasGifts = () => wedding.gifts.some((g) => g.accountNumber.trim() || g.qrImage.trim());

export const mainEvent = () => wedding.events.find((e) => e.main) ?? wedding.events[0];
