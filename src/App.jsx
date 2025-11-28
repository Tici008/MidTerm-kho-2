import "./App.css";
import NavBar from "./components/NavBar/NavBar.jsx";
import Text from "./components/Text/Text.jsx";
import Banner from "./components/Banner/Banner.jsx";
import CardMovie from "./components/NewRelease/CardMovie/CardMovie.jsx";
import NewRelease from "./components/NewRelease/NewRelease.jsx";
import OnePiece from "./components/img/6ea28ccf1ea53edb90b65e5d33d48205a91a17a0.jpg";
import Boruto from "./components/img/14e96cd4177b17eb1ee85d84d09efcc0fa3e1b69.jpg";
import Spy from "./components/img/894ba9f656cb8d734f17921555e3af4d5fbfd914.jpg";
import Kyoujin from "./components/img/f04543fa554deceb9b7c888745b5f43729a208d3.png";
import Captain from "./components/img/e5abb83deb0371790de015fd2dc503be277bd97b.jpg";
import Aoashi from "./components/img/2fb67ff55e3abe50a16b45c46b38b61de4c3c1b2.jpg";

import { useState } from "react";

function App() {
  const [datas, setData] = useState({
    data: [
      {
        id: "1",
        movieName: "One Piece",
        description:
          "One Piece là bộ truyện tranh dành cho thiếu niên của tác giả nổi tiếng Oda Eiichiro. Bộ manga này được chuyển thể thành một series anime nhiều tập hài hước, đặc sắc. Phim Đảo Hải Tặc mở đầu câu chuyện bằng cảnh xử tử vua hải tặc Gol D. Roger. Trước khi chết ông đã tiết lộ rằng mình có một kho báu được giấu ngoài biển. Nếu ai tìm thấy kho báu thì chúng sẽ thuộc về người đó. Rất nhiều người gan dạ đã đổ xô ra biển để tìm kiếm kho báu bí ẩn của vua hải tặc Gol D. Roger.",
        image: OnePiece,
        episode: "1018",
      },
      {
        id: "2",
        movieName: "Boruto: Naruto Next Generations",
        description:
          "Boruto: Naruto Next Generations kể về thế hệ sau của Naruto. Bộ phim vẫn lấy bối cảnh là thế giới Ninja nhưng nhân vật chính lần này lại là Uzumaki Boruto, con trai của Uzumaki Naruto và Hyuga Hinata. Đồng hành cùng Naruto trong lần quay lại này là Sarada Uchiha là con gái của Sasuke Uchiha, Sakura Haruno và Mitsuki – “con” của Orochimaru.",
        image: Boruto,
        episode: "250",
      },
      {
        id: "3",
        movieName: "Spy X Family",
        description:
          "Bộ phim là phần phim điện ảnh của series anime nổi tiếng Spy x Family. Trong bộ phim lần này, sau khi nhận được yêu cầu thay thế mình trong Chiến dịch Strix, Loid Forger quyết định giúp con gái Anya chiến thắng trong cuộc thi nấu ăn tại Học viện Eden bằng cách nấu bữa ăn yêu thích của hiệu trưởng để tránh bị thay thế khỏi nhiệm vụ mật. Nhưng từ đây, gia đình Forger phát hiện ra bí mật kinh hoàng ảnh hưởng đến hòa bình thế giới",
        image: Spy,
        episode: "07",
      },
      {
        id: "4",
        movieName: "Shingeki no kyojin",
        description:
          "Câu chuyện của Đại chiến Titan tập trung vào một nền văn minh bên trong ba bức tường đồ sộ quây tròn đồng tâm, nơi được cho là duy nhất mà nhân loại còn tồn tại. Ba bức tường được đặt tên theo tên ba người con gái của vị vua đầu tiên có tên là Maria, Rose và Sina. Người dân ở đó, được gọi là dân tộc Eldia, đã tin rằng hơn một trăm năm trước, loài người đã bị đẩy đến bờ vực tuyệt chủng sau sự xuất hiện của những người khổng lồ hình dáng con người, được gọi là Titan.",
        image: Kyoujin,
        episode: "28",
      },
      {
        id: "5",
        movieName: "Captain Tsubasa",
        description:
          "Tsubasa Oozora là nhân vật chính trong bộ truyện này. Khi còn nhỏ, cậu đã thoát chết nhờ một quả bóng bất ngờ. Điều đó đã thúc đẩy cậu trở thành một fan hâm mộ bóng đá. Câu chuyện tập trung vào các trận đấu bóng đá hấp dẫn, đem lại những bất ngờ cho khán giả. Đây là bản làm lại của 'Tsubasa Giấc mơ sân cỏ', với những chi tiết được thêm hoặc bỏ, để cộng thêm nét đặc trưng vào bộ truyện. Bộ phim này đã làm vợi lên kí ức về tuổi thơ của biết bao người.",
        image: Captain,
        episode: "28",
      },
      {
        id: "6",
        movieName: "Aoashi",
        description:
          "Ashito Aoi là một cầu thủ bóng đá trẻ, đầy khát vọng đến từ một thị trấn vùng nông thôn ở Nhật Bản. Hy vọng vào được một trường trung học với một câu lạc bộ bóng đá giỏi đã tan thành mây khói khi anh gây ra một sự cố trong một trận đấu quan trọng cho đội của mình, dẫn đến việc họ bị loại khỏi giải đấu. Tuy nhiên, anh đã lọt vào mắt xanh của một người quan trọng tình cờ đến thăm từ Tokyo. Mọi chuyện sẽ diễn ra như thế nào đối với Ashito?",
        image: Aoashi,
        episode: "28",
      },
    ],
  });
  const [name, setName] = useState("Weather With You");
  const [description, setDescription] = useState(
    "Corrupt politicians, frenzied nationalists, and other warmongerinas  forces constantly jeopardize the thin veneer of peace between"
  );
  function handleClickMovie(a, b) {
    setName(a);
    setDescription(b);
  }

  return (
    <div style={{ backgroundColor: "#192026" }}>
      <NavBar />
      <Text />
      <Banner description={description} name={name} />
      <NewRelease>
        {datas.data.map((movie) => (
          <CardMovie
            key={movie.id}
            title={movie.movieName}
            description={movie.description}
            image={movie.image}
            episode={movie.episode}
            clickMovie={handleClickMovie}
          />
        ))}
      </NewRelease>
    </div>
  );
}

export default App;
