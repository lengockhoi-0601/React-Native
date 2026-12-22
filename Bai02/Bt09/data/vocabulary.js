const createWords = (prefix, rows) => rows.map((row, i) => ({
  id: prefix + '-' + (i + 1), word:row[0], phonetic:row[1], meaning:row[2],
  type:row[3], example:row[4], translation:row[5],
}));

export const DECKS = [
  {id:'travel', title:'Travel', name:'Du lịch', emoji:'✈️', icon:'airplane-outline',
    color:'#DCE9F5', accent:'#466D90', difficulty:'Cơ bản', plant:'🌴',
    description:'Khám phá thế giới qua từng từ vựng.',
    words:createWords('travel', [
      ['Destination','/ˌdes.tɪˈneɪ.ʃən/','Điểm đến','Danh từ','Nha Trang is my favorite destination.','Nha Trang là điểm đến yêu thích của tôi.'],
      ['Journey','/ˈdʒɜː.ni/','Hành trình','Danh từ','Every journey begins with a step.','Mỗi hành trình bắt đầu bằng một bước chân.'],
      ['Adventure','/ədˈven.tʃər/','Cuộc phiêu lưu','Danh từ','Life is a wonderful adventure.','Cuộc sống là một chuyến phiêu lưu tuyệt vời.'],
      ['Passport','/ˈpɑːs.pɔːt/','Hộ chiếu','Danh từ','Do not forget your passport.','Đừng quên hộ chiếu của bạn.'],
      ['Luggage','/ˈlʌɡ.ɪdʒ/','Hành lý','Danh từ','My luggage is very light.','Hành lý của tôi rất nhẹ.'],
      ['Explore','/ɪkˈsplɔːr/','Khám phá','Động từ','I want to explore new places.','Tôi muốn khám phá những địa điểm mới.'],
      ['Accommodation','/əˌkɒm.əˈdeɪ.ʃən/','Chỗ ở','Danh từ','We booked our accommodation online.','Chúng tôi đã đặt chỗ ở trực tuyến.'],
      ['Landscape','/ˈlænd.skeɪp/','Phong cảnh','Danh từ','The landscape is beautiful.','Phong cảnh thật đẹp.'],
      ['Departure','/dɪˈpɑː.tʃər/','Sự khởi hành','Danh từ','Our departure is tomorrow morning.','Chúng tôi sẽ khởi hành vào sáng mai.'],
      ['Souvenir','/ˌsuː.vəˈnɪər/','Quà lưu niệm','Danh từ','I bought a souvenir for my friend.','Tôi đã mua một món quà lưu niệm cho bạn.'],
    ])},
  {id:'technology', title:'Technology', name:'Công nghệ', emoji:'💻', icon:'laptop-outline',
    color:'#E5E0F4', accent:'#695491', difficulty:'Trung bình', plant:'🌵',
    description:'Ươm mầm kiến thức công nghệ số.',
    words:createWords('technology', [
      ['Application','/ˌæp.lɪˈkeɪ.ʃən/','Ứng dụng','Danh từ','I am building a mobile application.','Tôi đang xây dựng một ứng dụng di động.'],
      ['Developer','/dɪˈvel.ə.pər/','Lập trình viên','Danh từ','Khoi wants to become a developer.','Khôi muốn trở thành một lập trình viên.'],
      ['Database','/ˈdeɪ.tə.beɪs/','Cơ sở dữ liệu','Danh từ','The database stores information.','Cơ sở dữ liệu lưu trữ thông tin.'],
      ['Interface','/ˈɪn.tə.feɪs/','Giao diện','Danh từ','The interface is easy to use.','Giao diện rất dễ sử dụng.'],
      ['Software','/ˈsɒft.weər/','Phần mềm','Danh từ','This software is useful.','Phần mềm này rất hữu ích.'],
      ['Algorithm','/ˈæl.ɡə.rɪ.ðəm/','Thuật toán','Danh từ','We are learning a new algorithm.','Chúng tôi đang học một thuật toán mới.'],
      ['Network','/ˈnet.wɜːk/','Mạng máy tính','Danh từ','The network is working well.','Mạng máy tính đang hoạt động tốt.'],
      ['Security','/sɪˈkjʊə.rə.ti/','Bảo mật','Danh từ','Security is very important.','Bảo mật rất quan trọng.'],
      ['Innovation','/ˌɪn.əˈveɪ.ʃən/','Sự đổi mới','Danh từ','Innovation changes the world.','Sự đổi mới thay đổi thế giới.'],
      ['Programming','/ˈprəʊ.ɡræm.ɪŋ/','Lập trình','Danh từ','I enjoy learning programming.','Tôi thích học lập trình.'],
    ])},
  {id:'education', title:'Education', name:'Học tập', emoji:'🎓', icon:'school-outline',
    color:'#F6E8C7', accent:'#866423', difficulty:'Cơ bản', plant:'🌻',
    description:'Gieo kiến thức, nuôi dưỡng tương lai.',
    words:createWords('education', [
      ['Knowledge','/ˈnɒl.ɪdʒ/','Kiến thức','Danh từ','Knowledge grows every day.','Kiến thức phát triển mỗi ngày.'],
      ['Assignment','/əˈsaɪn.mənt/','Bài tập','Danh từ','I finished my assignment.','Tôi đã hoàn thành bài tập.'],
      ['Research','/rɪˈsɜːtʃ/','Nghiên cứu','Danh từ','Research helps us learn more.','Nghiên cứu giúp chúng ta học hỏi nhiều hơn.'],
      ['Practice','/ˈpræk.tɪs/','Luyện tập','Động từ','I practice English every day.','Tôi luyện tập tiếng Anh mỗi ngày.'],
      ['Improve','/ɪmˈpruːv/','Cải thiện','Động từ','I want to improve my English.','Tôi muốn cải thiện tiếng Anh của mình.'],
      ['Achievement','/əˈtʃiːv.mənt/','Thành tựu','Danh từ','This project is a great achievement.','Dự án này là một thành tựu lớn.'],
      ['Student','/ˈstjuː.dənt/','Sinh viên','Danh từ','Khoi is an IT student.','Khôi là sinh viên công nghệ thông tin.'],
      ['Examination','/ɪɡˌzæm.ɪˈneɪ.ʃən/','Kỳ thi','Danh từ','I am preparing for an examination.','Tôi đang chuẩn bị cho một kỳ thi.'],
      ['Skill','/skɪl/','Kỹ năng','Danh từ','Communication is an important skill.','Giao tiếp là một kỹ năng quan trọng.'],
      ['Success','/səkˈses/','Thành công','Danh từ','Hard work leads to success.','Chăm chỉ dẫn đến thành công.'],
    ])},
  {id:'daily', title:'Daily Life', name:'Cuộc sống', emoji:'🏡', icon:'home-outline',
    color:'#DCECD5', accent:'#507744', difficulty:'Cơ bản', plant:'🌿',
    description:'Học từ những điều nhỏ bé mỗi ngày.',
    words:createWords('daily', [
      ['Routine','/ruːˈtiːn/','Thói quen hằng ngày','Danh từ','Exercise is part of my daily routine.','Tập thể dục là một phần thói quen của tôi.'],
      ['Healthy','/ˈhel.θi/','Khỏe mạnh','Tính từ','I want to stay healthy.','Tôi muốn luôn khỏe mạnh.'],
      ['Relax','/rɪˈlæks/','Thư giãn','Động từ','I relax after studying.','Tôi thư giãn sau khi học.'],
      ['Exercise','/ˈek.sə.saɪz/','Tập thể dục','Động từ','I exercise every morning.','Tôi tập thể dục mỗi sáng.'],
      ['Schedule','/ˈʃed.juːl/','Lịch trình','Danh từ','My schedule is busy today.','Lịch trình của tôi hôm nay rất bận.'],
      ['Habit','/ˈhæb.ɪt/','Thói quen','Danh từ','Reading is a good habit.','Đọc sách là một thói quen tốt.'],
      ['Comfortable','/ˈkʌm.fə.tə.bəl/','Thoải mái','Tính từ','This chair is comfortable.','Chiếc ghế này rất thoải mái.'],
      ['Balance','/ˈbæl.əns/','Sự cân bằng','Danh từ','Balance is important in life.','Sự cân bằng rất quan trọng trong cuộc sống.'],
      ['Happiness','/ˈhæp.i.nəs/','Hạnh phúc','Danh từ','Small things bring happiness.','Những điều nhỏ bé mang lại hạnh phúc.'],
      ['Grateful','/ˈɡreɪt.fəl/','Biết ơn','Tính từ','I am grateful for today.','Tôi biết ơn ngày hôm nay.'],
    ])},
  {id:'food', title:'Food & Drinks', name:'Ẩm thực', emoji:'🍜', icon:'restaurant-outline',
    color:'#F7E0D2', accent:'#9D5737', difficulty:'Cơ bản', plant:'🍊',
    description:'Thưởng thức hương vị của ngôn ngữ.',
    words:createWords('food', [
      ['Delicious','/dɪˈlɪʃ.əs/','Ngon','Tính từ','Vietnamese food is delicious.','Ẩm thực Việt Nam rất ngon.'],
      ['Ingredient','/ɪnˈɡriː.di.ənt/','Nguyên liệu','Danh từ','Fresh ingredients make good meals.','Nguyên liệu tươi tạo nên những bữa ăn ngon.'],
      ['Breakfast','/ˈbrek.fəst/','Bữa sáng','Danh từ','I have breakfast every morning.','Tôi ăn sáng mỗi ngày.'],
      ['Vegetable','/ˈvedʒ.tə.bəl/','Rau củ','Danh từ','Vegetables are good for you.','Rau củ tốt cho bạn.'],
      ['Dessert','/dɪˈzɜːt/','Món tráng miệng','Danh từ','Ice cream is my favorite dessert.','Kem là món tráng miệng yêu thích của tôi.'],
      ['Beverage','/ˈbev.ər.ɪdʒ/','Đồ uống','Danh từ','Tea is a popular beverage.','Trà là một loại đồ uống phổ biến.'],
      ['Recipe','/ˈres.ɪ.pi/','Công thức nấu ăn','Danh từ','This recipe is easy to follow.','Công thức này rất dễ thực hiện.'],
      ['Flavor','/ˈfleɪ.vər/','Hương vị','Danh từ','I love this flavor.','Tôi thích hương vị này.'],
      ['Seafood','/ˈsiː.fuːd/','Hải sản','Danh từ','Nha Trang is famous for seafood.','Nha Trang nổi tiếng với hải sản.'],
      ['Nutrition','/njuːˈtrɪʃ.ən/','Dinh dưỡng','Danh từ','Good nutrition supports health.','Dinh dưỡng tốt hỗ trợ sức khỏe.'],
    ])},
  {id:'career', title:'Career', name:'Nghề nghiệp', emoji:'💼', icon:'briefcase-outline',
    color:'#D6E9E5', accent:'#386F63', difficulty:'Trung bình', plant:'🌳',
    description:'Nuôi dưỡng ước mơ và sự nghiệp.',
    words:createWords('career', [
      ['Career','/kəˈrɪər/','Sự nghiệp','Danh từ','I want a career in technology.','Tôi muốn có sự nghiệp trong lĩnh vực công nghệ.'],
      ['Opportunity','/ˌɒp.əˈtʃuː.nə.ti/','Cơ hội','Danh từ','Every challenge is an opportunity.','Mỗi thử thách là một cơ hội.'],
      ['Experience','/ɪkˈspɪə.ri.əns/','Kinh nghiệm','Danh từ','Projects help me gain experience.','Các dự án giúp tôi tích lũy kinh nghiệm.'],
      ['Teamwork','/ˈtiːm.wɜːk/','Làm việc nhóm','Danh từ','Teamwork makes projects better.','Làm việc nhóm giúp dự án tốt hơn.'],
      ['Responsibility','/rɪˌspɒn.səˈbɪl.ə.ti/','Trách nhiệm','Danh từ','Everyone has a responsibility.','Mọi người đều có trách nhiệm.'],
      ['Interview','/ˈɪn.tə.vjuː/','Phỏng vấn','Danh từ','I am preparing for an interview.','Tôi đang chuẩn bị cho một cuộc phỏng vấn.'],
      ['Professional','/prəˈfeʃ.ən.əl/','Chuyên nghiệp','Tính từ','Always be professional at work.','Hãy luôn chuyên nghiệp trong công việc.'],
      ['Challenge','/ˈtʃæl.ɪndʒ/','Thử thách','Danh từ','I enjoy a new challenge.','Tôi thích một thử thách mới.'],
      ['Creativity','/ˌkriː.eɪˈtɪv.ə.ti/','Sự sáng tạo','Danh từ','Creativity inspires new ideas.','Sự sáng tạo truyền cảm hứng cho ý tưởng mới.'],
      ['Goal','/ɡəʊl/','Mục tiêu','Danh từ','My goal is to become a developer.','Mục tiêu của tôi là trở thành lập trình viên.'],
    ])},
];
export const ALL_WORDS = DECKS.flatMap(deck => deck.words);
export const TOTAL_WORDS = ALL_WORDS.length;
export const TOTAL_DECKS = DECKS.length;
export const getDeckById = id => DECKS.find(deck => deck.id === id);
export const shuffleWords = words => {
  const shuffled = [...words];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
export default DECKS;