// =============================================================================
//  LỊCH TRONG NGÀY, ẢNH VÀ LỜI OUR STORY CỦA THIỆP NHÀ GÁI
//  Tên, bố mẹ, ngày giờ, địa điểm, tài khoản, nhạc: sửa trong wedding.ts.
//  Ảnh tham chiếu theo tên file gốc. Ảnh "wide" phải có trong src/data/wide.json.
// =============================================================================

export const red = {
  strip: ['HIE02546', 'HIE02664'],
  hero: { photo: 'HIE02686' },
  where: { wide: 'HIE02424' },

  /** Lịch trong ngày cưới. Giờ để trống '' thì trên trang thật chỉ hiện tên mục. */
  timeline: [
    { icon: 'ic-camera', width: 71, time: '10:30', label: 'Đón khách' },
    { icon: 'ic-rings', width: 66, time: '11:00', label: 'Nghi lễ cưới' },
    { icon: 'ic-plate', width: 83, time: '11:30', label: 'Khai tiệc' },
  ],
  embrace: 'HIE03871',

  /** Màu trang phục gợi ý cho khách. Để mảng rỗng [] thì ẩn phần này. */
  dressCode: ['#eae6d7', '#e5d79e', '#dcb4be', '#aec0d2'],

  stamp: 'HIE02874',
  /** Đoạn văn dưới chữ "Our story". Xuống dòng bằng \n. */
  story:
    'Tình yêu của anh và em là một hành trình kỳ diệu, vượt qua bao thử thách để cùng nhau bước đến ngày trọng đại\n– đám cưới của chúng mình.\nĐám cưới này là lời cam kết chân thành, là sự bắt đầu của một chương mới – nơi chúng ta cùng vun đắp tổ ấm, cùng sẻ chia mọi vui buồn và cùng nắm tay nhau đi đến cuối con đường mang tên hạnh phúc.',
  bride: 'HIE02704',
  groom: 'HIE03109',

  gallery: ['HIE02342', 'HIE02512', 'HIE03025', 'HIE03253', 'HIE02874', 'HIE03072', 'HIE03558', 'HIE03510', 'HIE03729', 'HIE03875', 'HAN00422', 'HAN00888', 'HAN09538', 'HAN00707'],
  thanks: 'HIE03917',
};
