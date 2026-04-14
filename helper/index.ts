import he from "he";
import Swal from "sweetalert2";

export const translateText = async (text: string) => {
  // 1. Giải mã HTML Entities trước (biến &#039; thành ', &amp; thành &)
  const cleanText = he.decode(text);

  return cleanText; // Nếu lỗi thì trả về tiếng Anh gốc
};

export const getRandom = (number: number) => {
  return Math.floor(Math.random() * number);
};

export const shuffleArray = (array: any[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const translateWithLingva = async (text: string) => {
  const cleanText = he.decode(text);
  const encodedText = encodeURIComponent(cleanText);

  // Sử dụng một public instance của Lingva
  const url = `https://lingva.ml/api/v1/en/vi/${encodedText}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data.translation; // Lingva trả về kết quả rất gọn
  } catch (error) {
    console.error("Lingva error:", error);
    return cleanText;
  }
};

// helper/index.ts
export const notifySuccess = () => {
  return Swal.fire({
    title: "Chính xác!",
    text: "Bạn đã vượt qua câu hỏi này. Bạn có muốn tiếp tục chơi để kiếm thêm tiền thưởng không?",
    icon: "success",
    showCancelButton: true, // Thêm nút dừng lại
    confirmButtonText: "Tiếp tục chơi",
    cancelButtonText: "Dừng cuộc chơi",
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    allowOutsideClick: false,
    background: "#1a022d",
    color: "#fff",
  });
};

export const notifyError = () => {
  return Swal.fire({
    title: "Sai rồi!",
    text: "Rất tiếc, cuộc chơi dừng lại tại đây.",
    icon: "error",
    confirmButtonText: "Chơi lại",
    background: "#1a022d",
    color: "#fff",
    allowOutsideClick: false,
  });
};

export const notifyComfirm = () => {
  return Swal.fire({
    title: `Đây là câu trả lời cuối cùng của bạn?`,
    text: "Bạn có chắc chắn với lựa chọn này không?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Tôi chắc chắn!",
    cancelButtonText: "Để tôi nghĩ lại",
    background: "#1a022d",
    color: "#fff",
    allowOutsideClick: false,
  });
};

export const notifyWinner = (money: string) => {
  return Swal.fire({
    title: "Xuất sắc",
    text: `Chúc mừng bạn đã trở thành triệu phú mới của chương trình với số tiền thưởng ${money}`,
    icon: "success",
    confirmButtonText: "Chơi lại",
    background: "#1a022d",
    color: "#fff",
    allowOutsideClick: false,
  });
};

export const notifyQuit = (money: string) => {
  return Swal.fire({
    title: "Dừng cuộc chơi",
    text: `Quyết định rất thông minh! Chúc mừng bạn với số tiền thưởng ${money}`,
    icon: "success",
    confirmButtonText: "Chơi lại",
    background: "#1a022d",
    color: "#fff",
    allowOutsideClick: false,
  });
};

export const showGameHelp = (loadingTitle, finalTitle, finalMessage) => {
  Swal.fire({
    title: loadingTitle,
    html: "Vui lòng chờ trong giây lát...",
    timer: 3000,
    timerProgressBar: true,
    background: "#1a022d",
    allowOutsideClick: false,
    color: "#fff",
    didOpen: () => {
      Swal.showLoading();
    },
  });

  setTimeout(() => {
    Swal.fire({
      title: finalTitle,
      text: finalMessage,
      icon: "info",
      background: "#1a022d",
      allowOutsideClick: false,
      confirmButtonText: "Cảm ơn nhé!",
      color: "#fff",
    });
  }, 3000);
};
