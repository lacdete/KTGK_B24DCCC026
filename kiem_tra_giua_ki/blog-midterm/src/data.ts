import type { Post } from "./types";

export const seedPosts: Post[] = [
  {
    id: "1",
    title: "Lập trình TypeScript: Mẹo cho người mới",
    author: "Duc Anh",
    thumbnail: "https://picsum.photos/seed/ts/600/400",
    content:
      "TypeScript giúp tăng độ an toàn khi code. Bài viết này tổng hợp các mẹo cơ bản để bạn bắt đầu nhanh chóng với TS trong dự án React...",
    category: "Công nghệ",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "3 ngày ở Đà Lạt: Lịch trình gợi ý",
    author: "Minh Tam",
    thumbnail: "https://picsum.photos/seed/dalat/600/400",
    content:
      "Đà Lạt luôn đáng để quay lại. Đây là lịch trình tối ưu cho 3 ngày 2 đêm, đủ ăn chơi sống ảo mà vẫn thong thả...",
    category: "Du lịch",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Cách nấu phở bò đậm vị tại nhà",
    author: "Bao Tran",
    thumbnail: "https://picsum.photos/seed/pho/600/400",
    content:
      "Phở bò ngon nằm ở nước dùng trong, ngọt xương. Công thức này hướng dẫn bạn ninh xương, xử lý gia vị và trụng bánh đúng cách...",
    category: "Ẩm thực",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Tối ưu hóa ảnh trong React cho hiệu năng",
    author: "Thu Ha",
    thumbnail: "https://picsum.photos/seed/opt/600/400",
    content:
      "Ảnh chiếm phần lớn dung lượng web. Hãy dùng lazy-loading, định dạng modern và responsive để tăng điểm hiệu năng...",
    category: "Công nghệ",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Thói quen buổi sáng giúp tập trung hơn",
    author: "An Nguyen",
    thumbnail: "https://picsum.photos/seed/morning/600/400",
    content:
      "Chỉ 20 phút buổi sáng để hít thở, ghi chú việc quan trọng và vận động nhẹ sẽ giúp bạn tập trung cả ngày...",
    category: "Đời sống",
    createdAt: new Date().toISOString(),
  },
  {
    id: "6",
    title: "Review nhanh: Bàn phím cơ cho lập trình",
    author: "Hoang Long",
    thumbnail: "https://picsum.photos/seed/keys/600/400",
    content:
      "Bàn phím cơ switch linear vs tactile? Hành trình phím, keycap và layout ảnh hưởng đáng kể đến năng suất code...",
    category: "Khác",
    createdAt: new Date().toISOString(),
  },
];