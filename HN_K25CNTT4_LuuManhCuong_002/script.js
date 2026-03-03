let Movielist = [
  { id: 1, movieName: "phim nhat", time: 10, price: 20000 },
  { id: 2, movieName: "phim han", time: 13, price: 30000 },
  { id: 3, movieName: "phim tau", time: 17, price: 50000 },
  { id: 4, movieName: "phim my", time: 19, price: 70000 },
  { id: 5, movieName: "phim Việt ", time: 8, price: 990000 },
  { id: 6, movieName: "phim an do", time: 21, price: 10000 },
];

function addMovie(list) {
  let id = list.length + 1;
  let movieName = prompt("nhập tên phim:");
  //   if (list.some((Movielist) => Movielist.movieName) = 1) {
  //     alert("tên phim không được trùng!")
  //   }
  let time = prompt("nhập thời gian chiếu rạp:");
  let price = prompt("nhập giá vé: ");

  list.push({ id, movieName, time, price });
  console.log("thêm vào thành công");
  return;
}
function deleteMovie(list) {
  let findName = prompt(" nhập tên phim cần xóa: ");
  let find = Movielist.findIndex((t) => t.movieName === findName);
  if (find === -1) {
    alert("không tìm thấy phim có tên trên");
    return;
  } else {
    let dongtinh = prompt("bạn có muốn xóa không có/không: ");
    if ((dongtinh = "có")) {
      delete Movielist[t];
    }
  }
  return;
}
// function checkMovie(list) {
//   for (let i = 0; i < Movielist.length; i++) {
//     console.log(
//       `id: ${list[i].id}_ tên phim: ${list[i].movieName}_ thời gian chiếu: ${list[i].time}_ giá vé: ${list[i].price}`,
//     );
//     console.log("--------------------------------------------------------");
//     return;
//   }
// }
function checkMovie(list) {
  list.forEach((list) => {
    console.log(
      `id: ${list.id}_ tên phim: ${list.movieName}_ thời gian chiếu: ${list.time}_ giá vé: ${list.price}`,
    );
    console.log("------------------------------------------------------------");
  });
}
function totalMovie(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total += list[i].price;
  }
  console.log(`tổng số tiền của vé phim hiện tại là:${total} `);
  return;
}
function fixMovie(list) {
      let movieName = prompt("nhập tên phim bạn muốn sửa:");
    if (list.some((Movielist) => Movielist.movieName) = 0) {
      alert("không tìm thấy tên phim!")
    }
}

let choice;
do {
  choice = prompt(`     ---------- MENU PHIM -----------
        2. thêm phim mới
        3. xóa phim
        4. danh sách phim
        5. cập nhật thông tin phim
        6. tìm phim
        7. lọc phim theo thời gian chiếu
        8. tổng doanh thu 
        9. sắp xếp phim theo giá 
        1. thoát
        ---------------------------------
        nhập lựa chọn của bạn ( 2 - 9): 
        `);
  switch (choice) {
    case "1":
      alert1("xin chào và hẹn gặp lại! ");
      break;
    case "2":
      addMovie(Movielist);
      break;
    case "3":
      deleteMovie(Movielist);
      break;
    case "4":
      console.log("------------------- DANH SÁCH PHIM ---------------------");
      checkMovie(Movielist);
      break;
    case "5":
      console.log(" em chưa làm :(((");
      break;
    case "6":
      console.log(" em chưa làm :(((");
      break;
    case "7":
      console.log(" em chưa làm :(((");
      break;
    case "8":
      totalMovie(Movielist);
      break;
    case "9":
      console.log(" em chưa làm :(((");
      break;
    default:
      alert("không hợp lệ, vui lòng nhập lại !!");
      break;
  }
} while ((choice = !9));


















































































































































































































































console.log(" thầy giơ cao đánh khẽ iem ạ :_)");
