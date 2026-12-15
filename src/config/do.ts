// =============================================================================
//  LỊCH TRONG NGÀY, ẢNH VÀ LỜI OUR STORY CỦA THIỆP NHÀ GÁI
//  Tên, bố mẹ, ngày giờ, địa điểm, tài khoản, nhạc: sửa trong wedding.ts.
//  Ảnh lấy từ ../tai-nguyen/Ảnh Chính thức: HIE… là ảnh lẻ, A01–A26 là ảnh cắt từ trang album
//  (xem scripts/album-crops.json), BAN-1, BAN-2, PHONG-1, PHONG-2 là ảnh để bàn và ảnh phóng.
//  HAN00871, HAN00707 (bộ Rose) và CHU-RE là ảnh cắt gần. Ảnh "wide" phải có trong src/data/wide.json.
// =============================================================================

export const red = {
  strip: ['HAN00871', 'HAN00707'],
  hero: { photo: 'HIE03751' },
  where: { wide: 'HIE03237' },

  /** Lịch trong ngày cưới. Giờ để trống '' thì trên trang thật chỉ hiện tên mục. */
  timeline: [
    { icon: 'ic-camera', width: 71, time: '10:30', label: 'Đón khách' },
    { icon: 'ic-rings', width: 66, time: '11:00', label: 'Nghi lễ cưới' },
    { icon: 'ic-plate', width: 83, time: '11:30', label: 'Khai tiệc' },
  ],
  embrace: 'HIE02699',

  /** Màu trang phục gợi ý cho khách. Để mảng rỗng [] thì ẩn phần này. */
  dressCode: ['#eae6d7', '#e5d79e', '#dcb4be', '#aec0d2'],

  stamp: 'HIE02963',
  /** Đoạn văn dưới chữ "Our story". Xuống dòng bằng \n. */
  story:
    'Tình yêu của anh và em là một hành trình kỳ diệu, vượt qua bao thử thách để cùng nhau bước đến ngày trọng đại\n– đám cưới của chúng mình.\nĐám cưới này là lời cam kết chân thành, là sự bắt đầu của một chương mới – nơi chúng ta cùng vun đắp tổ ấm, cùng sẻ chia mọi vui buồn và cùng nắm tay nhau đi đến cuối con đường mang tên hạnh phúc.',
  bride: 'A04',
  groom: 'CHU-RE',

  gallery: ['HIE02512', 'A08', 'HIE03025', 'HIE02424', 'A24', 'HIE03253', 'A11', 'HIE02546', 'HIE03510', 'PHONG-1', 'HIE03698', 'HIE03072', 'A22', 'HIE03875'],
  thanks: 'HIE03917',
};
