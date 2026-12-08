// Grammar lessons and interactive sentence-rearrangement exercises (from Giao tiếp 3 onwards)
const LESSON_GRAMMAR = {
    "Giao tiếp 3": {
        1: [
            {
                id: "shi-de",
                title: "1. 是......的",
                subtitle: "Nhấn mạnh thời gian, địa điểm, cách thức của hành động đã xảy ra",
                formula: "Chủ ngữ + 是 + [Thời gian / Địa điểm / Cách thức...] + Động từ + (Tân ngữ) + 的",
                note: "Dùng khi hành động đã xảy ra trong quá khứ và người nói muốn nhấn mạnh vào chi tiết (khi nào, ở đâu, bằng cách nào, với ai...). Dạng phủ định dùng 不是......的.",
                exercises: [
                    {
                        chunks: ["我是", "在", "胡志明市", "出生", "和", "长大", "的。"],
                        answers: ["我是在胡志明市出生和长大的。"],
                        pinyin: "Wǒ shì zài Húzhìmíng shì chūshēng hé zhǎngdà de.",
                        vi: "Tôi sinh ra và lớn lên ở Thành phố Hồ Chí Minh."
                    },
                    {
                        chunks: ["你是", "什么", "时候", "来", "胡志明市", "的？"],
                        answers: ["你是什么时候来胡志明市的？"],
                        pinyin: "Nǐ shì shénme shíhou lái Húzhìmíng shì de?",
                        vi: "Bạn đến Thành phố Hồ Chí Minh vào lúc nào thế?"
                    },
                    {
                        chunks: ["我是", "2017年", "来", "这儿", "上大学", "的。"],
                        answers: ["我是2017年来这儿上大学的。"],
                        pinyin: "Wǒ shì èr-líng-yī-qī nián lái zhèr shàng dàxué de.",
                        vi: "Tôi đến đây học đại học vào năm 2017."
                    },
                    {
                        chunks: ["我姐姐", "是", "在", "英国", "上高中", "的。"],
                        answers: ["我姐姐是在英国上高中的。"],
                        pinyin: "Wǒ jiějie shì zài Yīngguó shàng gāozhōng de.",
                        vi: "Chị gái tôi học cấp 3 ở nước Anh."
                    },
                    {
                        chunks: ["我哥哥", "是", "去年", "六月", "大学毕业", "的。"],
                        answers: ["我哥哥是去年六月大学毕业的。"],
                        pinyin: "Wǒ gēge shì qùnián liù yuè dàxué bìyè de.",
                        vi: "Anh trai tôi tốt nghiệp đại học vào tháng 6 năm ngoái."
                    },
                    {
                        chunks: ["他是", "坐飞机", "去", "北京", "出差", "的。"],
                        answers: ["他是坐飞机去北京出差的。"],
                        pinyin: "Tā shì zuò fēijī qù Běijīng chūchāi de.",
                        vi: "Anh ấy đi máy bay đến Bắc Kinh công tác."
                    },
                    {
                        chunks: ["我们", "是", "在", "大学", "图书馆", "认识的。"],
                        answers: ["我们是在大学图书馆认识的。"],
                        pinyin: "Wǒmen shì zài dàxué túshūguǎn rènshi de.",
                        vi: "Chúng tôi quen nhau ở thư viện trường đại học."
                    },
                    {
                        chunks: ["你是", "在", "哪儿", "学", "新闻专业", "的？"],
                        answers: ["你是在哪儿学新闻专业的？"],
                        pinyin: "Nǐ shì zài nǎr xué xīnwén zhuānyè de?",
                        vi: "Bạn học chuyên ngành báo chí ở đâu thế?"
                    },
                    {
                        chunks: ["我是", "跟", "朋友", "一起", "去", "咖啡店", "约会的。"],
                        answers: ["我是跟朋友一起去咖啡店约会的。"],
                        pinyin: "Wǒ shì gēn péngyou yìqǐ qù kāfēidiàn yuēhuì de.",
                        vi: "Tôi đi hẹn hò ở quán cà phê cùng với bạn."
                    },
                    {
                        chunks: ["这件", "白色衬衫", "是", "我妈妈", "在", "网上", "买的。"],
                        answers: ["这件白色衬衫是我妈妈在网上买的。"],
                        pinyin: "Zhè jiàn báisè chènshān shì wǒ māma zài wǎngshang mǎi de.",
                        vi: "Chiếc áo sơ mi trắng này là mẹ tôi mua trên mạng."
                    }
                ]
            },
            {
                id: "time-duration",
                title: "2. 时量补语",
                subtitle: "Bổ ngữ thời lượng diễn tả khoảng thời gian hành động kéo dài",
                formula: "Chủ ngữ + Động từ + 了 + Khoảng thời gian + (的) + Tân ngữ",
                note: "Khi động từ mang tân ngữ, thường lặp lại động từ (V + O + V + 了 + Thời gian) hoặc đặt khoảng thời gian trước tân ngữ (V + 了 + Thời gian + 的 + O). Cuối câu có thể thêm 了 để chỉ hành động vẫn còn tiếp diễn.",
                exercises: [
                    {
                        chunks: ["我在", "英国", "上了", "三年", "的", "高中。"],
                        answers: ["我在英国上了三年的高中。"],
                        pinyin: "Wǒ zài Yīngguó shàng le sān nián de gāozhōng.",
                        vi: "Tôi đã học 3 năm cấp 3 ở Anh."
                    },
                    {
                        chunks: ["我在", "大医院", "当了", "三年", "的", "医生。"],
                        answers: ["我在大医院当了三年的医生。"],
                        pinyin: "Wǒ zài dà yīyuàn dāng le sān nián de yīshēng.",
                        vi: "Tôi đã làm bác sĩ ở bệnh viện lớn 3 năm."
                    },
                    {
                        chunks: ["我哥哥", "在", "银行", "工作了", "五年", "了。"],
                        answers: ["我哥哥在银行工作了五年了。"],
                        pinyin: "Wǒ gēge zài yínháng gōngzuò le wǔ nián le.",
                        vi: "Anh trai tôi đã làm việc ở ngân hàng được 5 năm rồi."
                    },
                    {
                        chunks: ["我", "学汉语", "已经", "学了", "两年", "多了。"],
                        answers: ["我学汉语已经学了两年多了。"],
                        pinyin: "Wǒ xué Hànyǔ yǐjīng xué le liǎng nián duō le.",
                        vi: "Tôi học tiếng Trung đã được hơn 2 năm rồi."
                    },
                    {
                        chunks: ["爸爸", "每天", "晚上", "看", "一个小时", "电视。"],
                        answers: ["爸爸每天晚上看一个小时电视。"],
                        pinyin: "Bàba měitiān wǎnshang kàn yí gè xiǎoshí diànshì.",
                        vi: "Bố tôi mỗi tối xem ti vi một tiếng đồng hồ."
                    },
                    {
                        chunks: ["我们", "昨天", "下午", "加班", "加了", "三个小时。"],
                        answers: ["我们昨天下午加班加了三个小时。"],
                        pinyin: "Wǒmen zuótiān xiàwǔ jiābān jiā le sān gè xiǎoshí.",
                        vi: "Chiều hôm qua chúng tôi tăng ca mất ba tiếng đồng hồ."
                    },
                    {
                        chunks: ["她和", "男朋友", "已经", "谈了", "三年", "恋爱", "了。"],
                        answers: ["她和男朋友已经谈了三年恋爱了。"],
                        pinyin: "Tā hé nánpéngyou yǐjīng tán le sān nián liàn'ài le.",
                        vi: "Cô ấy và bạn trai đã yêu nhau được 3 năm rồi."
                    },
                    {
                        chunks: ["弟弟", "上周", "感冒了，", "在家", "休息", "了", "两天。"],
                        answers: ["弟弟上周感冒了，在家休息了两天。"],
                        pinyin: "Dìdi shàngzhōu gǎnmào le, zài jiā xiūxi le liǎng tiān.",
                        vi: "Tuần trước em trai bị cảm, ở nhà nghỉ ngơi hai ngày."
                    },
                    {
                        chunks: ["姐姐", "以前", "在报社", "当过", "两年", "记者。"],
                        answers: ["姐姐以前在报社当过两年记者。"],
                        pinyin: "Jiějie yǐqián zài bàoshè dāng guo liǎng nián jìzhě.",
                        vi: "Trước đây chị gái từng làm phóng viên ở tòa soạn báo 2 năm."
                    },
                    {
                        chunks: ["我们", "每天", "早上", "在公园", "散步", "半小时。"],
                        answers: ["我们每天早上在公园散步半小时。"],
                        pinyin: "Wǒmen měitiān zǎoshang zài gōngyuán sànbù bàn xiǎoshí.",
                        vi: "Mỗi sáng chúng tôi đi dạo ở công viên nửa tiếng."
                    }
                ]
            },
            {
                id: "v-guo",
                title: "3. V + 过 / 没V过 / 过.....吗",
                subtitle: "Diễn tả trải nghiệm, kinh nghiệm từng làm việc gì đó trong quá khứ",
                formula: "Khẳng định: V + 过 | Phủ định: 没(有) + V + 过 | Nghi vấn: V + 过 + ... + 吗？",
                note: "Trợ từ động thái 过 (guo) đứng ngay sau động từ để nhấn mạnh người nói từng có kinh nghiệm làm việc đó trước đây. Lưu ý khi phủ định dùng 没/没有 và vẫn giữ nguyên 过.",
                exercises: [
                    {
                        chunks: ["我", "以前", "学过", "金融，", "可是", "没做过。"],
                        answers: ["我以前学过金融，可是没做过。"],
                        pinyin: "Wǒ yǐqián xué guo jīnróng, kěshì méi zuò guo.",
                        vi: "Trước đây tôi từng học tài chính, nhưng chưa từng làm."
                    },
                    {
                        chunks: ["请问，", "你", "以前", "当过", "小学老师", "吗？"],
                        answers: ["请问，你以前当过小学老师吗？"],
                        pinyin: "Qǐngwèn, nǐ yǐqián dāng guo xiǎoxué lǎoshī ma?",
                        vi: "Xin hỏi, trước đây bạn từng làm giáo viên tiểu học chưa?"
                    },
                    {
                        chunks: ["我", "从来", "没有", "去过", "中国", "哈尔滨。"],
                        answers: ["我从来没有去过中国哈尔滨。"],
                        pinyin: "Wǒ cónglái méiyǒu qù guo Zhōngguó Hā'ěrbīn.",
                        vi: "Tôi chưa từng bao giờ đến Cáp Nhĩ Tân, Trung Quốc."
                    },
                    {
                        chunks: ["你", "大学毕业", "以后", "去过", "公司", "面试吗？"],
                        answers: ["你大学毕业以后去过公司面试吗？"],
                        pinyin: "Nǐ dàxué bìyè yǐhòu qù guo gōngsī miànshì ma?",
                        vi: "Sau khi tốt nghiệp đại học bạn đã từng đi công ty phỏng vấn chưa?"
                    },
                    {
                        chunks: ["我", "没在", "星期天", "加过班", "和", "出过差。"],
                        answers: ["我没在星期天加过班和出过差。", "我没在星期天出过差和加过班。"],
                        pinyin: "Wǒ méi zài xīngqītiān jiā guo bān hé chū guo chāi.",
                        vi: "Tôi chưa từng tăng ca và đi công tác vào Chủ nhật."
                    },
                    {
                        chunks: ["你", "吃过", "正宗", "的", "北京烤鸭", "吗？"],
                        answers: ["你吃过正宗的北京烤鸭吗？"],
                        pinyin: "Nǐ chī guo zhèngzōng de Běijīng kǎoyā ma?",
                        vi: "Bạn đã từng ăn vịt quay Bắc Kinh chính gốc chưa?"
                    },
                    {
                        chunks: ["我姐姐", "以前", "在", "杂志社", "当过", "作家。"],
                        answers: ["我姐姐以前在杂志社当过作家。"],
                        pinyin: "Wǒ jiějie yǐqián zài zázhìshè dāng guo zuòjiā.",
                        vi: "Chị gái tôi trước đây từng làm nhà văn ở tòa soạn tạp chí."
                    },
                    {
                        chunks: ["他", "还没有", "在", "这么冷", "的地方", "住过。"],
                        answers: ["他还没有在这么冷的地方住过。"],
                        pinyin: "Tā hái méiyǒu zài zhème lěng de dìfang zhù guo.",
                        vi: "Anh ấy vẫn chưa từng sống ở nơi lạnh như thế này."
                    },
                    {
                        chunks: ["你", "跟", "外国朋友", "用", "汉语", "聊过天吗？"],
                        answers: ["你跟外国朋友用汉语聊过天吗？", "你用汉语跟外国朋友聊过天吗？"],
                        pinyin: "Nǐ gēn wàiguó péngyou yòng Hànyǔ liáo guo tiān ma?",
                        vi: "Bạn đã từng trò chuyện bằng tiếng Trung với bạn nước ngoài chưa?"
                    },
                    {
                        chunks: ["我", "大学", "的时候", "没有", "谈过", "恋爱。"],
                        answers: ["我大学的时候没有谈过恋爱。"],
                        pinyin: "Wǒ dàxué de shíhou méiyǒu tán guo liàn'ài.",
                        vi: "Hồi đại học tôi chưa từng yêu đương bao giờ."
                    }
                ]
            }
        ],
        2: [
            {
                id: "geng",
                title: "1. 更",
                subtitle: "Biểu thị mức độ cao hơn nữa (càng..., ...hơn nữa)",
                formula: "A + 比 + B + 更 + Tính từ / Động từ tâm lý   |   Chủ ngữ + 更 + Tính từ (+ 了)",
                note: "Phó từ 更 (gèng) đứng trước tính từ hoặc động từ chỉ tâm lý (喜欢, 爱, 希望, 紧张...) để nhấn mạnh mức độ tăng tiến. Thường dùng trong câu so sánh A 比 B 更 + Adj.",
                exercises: [
                    {
                        chunks: ["我", "觉得", "你", "比", "以前", "更漂亮了。"],
                        answers: ["我觉得你比以前更漂亮了。"],
                        pinyin: "Wǒ juéde nǐ bǐ yǐqián gèng piàoliang le.",
                        vi: "Tôi cảm thấy bạn xinh đẹp hơn trước đây nhiều rồi."
                    },
                    {
                        chunks: ["换了", "工作", "以后", "我", "更", "轻松了。"],
                        answers: ["换了工作以后我更轻松了。"],
                        pinyin: "Huàn le gōngzuò yǐhòu wǒ gèng qīngsōng le.",
                        vi: "Sau khi đổi việc tôi cảm thấy nhẹ nhàng hơn rồi."
                    },
                    {
                        chunks: ["今天的", "气温", "比", "昨天", "更冷", "一点儿。"],
                        answers: ["今天的气温比昨天更冷一点儿。"],
                        pinyin: "Jīntiān de qìwēn bǐ zuótiān gèng lěng yìdiǎnr.",
                        vi: "Nhiệt độ hôm nay còn lạnh hơn hôm qua một chút."
                    },
                    {
                        chunks: ["我觉得", "这套", "新公寓", "比", "原来", "更安静。"],
                        answers: ["我觉得这套新公寓比原来更安静。"],
                        pinyin: "Wǒ juéde zhè tào xīn gōngyù bǐ yuánlái gèng ānjìng.",
                        vi: "Tôi thấy căn hộ mới này yên tĩnh hơn chỗ cũ."
                    },
                    {
                        chunks: ["姐姐", "结婚", "以后", "比", "以前", "更幸福了。"],
                        answers: ["姐姐结婚以后比以前更幸福了。"],
                        pinyin: "Jiějie jiéhūn yǐhòu bǐ yǐqián gèng xìngfú le.",
                        vi: "Chị gái sau khi kết hôn còn hạnh phúc hơn trước đây."
                    },
                    {
                        chunks: ["多做", "运动", "能让", "我们的", "身体", "更健康。"],
                        answers: ["多做运动能让我们的身体更健康。"],
                        pinyin: "Duō zuò yùndòng néng ràng wǒmen de shēntǐ gèng jiànkāng.",
                        vi: "Tập thể thao nhiều giúp cơ thể chúng ta khỏe mạnh hơn."
                    },
                    {
                        chunks: ["她现在", "比", "去年", "更喜欢", "学汉语", "了。"],
                        answers: ["她现在比去年更喜欢学汉语了。"],
                        pinyin: "Tā xiànzài bǐ qùnián gèng xǐhuan xué Hànyǔ le.",
                        vi: "Bây giờ cô ấy thích học tiếng Trung hơn năm ngoái nữa."
                    },
                    {
                        chunks: ["这件", "白色衬衫", "比", "那件", "更合适", "你。"],
                        answers: ["这件白色衬衫比那件更合适你。"],
                        pinyin: "Zhè jiàn báisè chènshān bǐ nà jiàn gèng héshì nǐ.",
                        vi: "Chiếc áo sơ mi trắng này hợp với bạn hơn chiếc kia."
                    },
                    {
                        chunks: ["坐地铁", "去", "公司", "比", "坐汽车", "更方便。"],
                        answers: ["坐地铁去公司比坐汽车更方便。"],
                        pinyin: "Zuò dìtiě qù gōngsī bǐ zuò qìchē gèng fāngbiàn.",
                        vi: "Đi tàu điện ngầm đến công ty tiện lợi hơn đi ô tô."
                    },
                    {
                        chunks: ["这束", "鲜花", "插在", "花瓶", "里", "更好看了。"],
                        answers: ["这束鲜花插在花瓶里更好看了。"],
                        pinyin: "Zhè shù xiānhuā chā zài huāpíng lǐ gèng hǎokàn le.",
                        vi: "Bó hoa tươi này cắm vào trong bình trông càng đẹp hơn."
                    }
                ]
            },
            {
                id: "directional-complement",
                title: "2. 上、下、进、回、出 + 来/去",
                subtitle: "Bổ ngữ xu hướng đơn chỉ phương hướng tiến lại gần (来) hoặc ra xa (去)",
                formula: "Động từ (上 / 下 / 进 / 回 / 出) + 来 / 去   |   V + 上/下/进/回/出 + (Nơi chốn) + 来/去",
                note: "来 (lái) biểu thị hành động hướng về phía người nói; 去 (qù) biểu thị hành động hướng ra xa người nói. Nếu có tân ngữ chỉ nơi chốn thì đặt nơi chốn trước 来/去 (ví dụ: 上楼来, 走进教室去, 回家去).",
                exercises: [
                    {
                        chunks: ["朋友们", "已经", "上楼", "来", "参加", "晚会了。"],
                        answers: ["朋友们已经上楼来参加晚会了。"],
                        pinyin: "Péngyoumen yǐjīng shànglóu lái cānjiā wǎnhuì le.",
                        vi: "Các bạn đã lên lầu tham dự tiệc tối rồi."
                    },
                    {
                        chunks: ["六点半", "我", "下楼", "去", "接大家", "上来。"],
                        answers: ["六点半我下楼去接大家上来。"],
                        pinyin: "Liù diǎn bàn wǒ xiàlóu qù jiē dàjiā shànglái.",
                        vi: "Sáu giờ rưỡi tôi xuống lầu đón mọi người lên."
                    },
                    {
                        chunks: ["外边", "刮大风了，", "请快", "进来", "喝", "热茶吧。"],
                        answers: ["外边刮大风了，请快进来喝热茶吧。"],
                        pinyin: "Wàibian guā dàfēng le, qǐng kuài jìnlái hē rèchá ba.",
                        vi: "Bên ngoài gió to rồi, mời nhanh vào trong uống trà nóng đi."
                    },
                    {
                        chunks: ["老师", "刚才", "走进", "教室", "去", "开始上课了。"],
                        answers: ["老师刚才走进教室去开始上课了。"],
                        pinyin: "Lǎoshī gāngcái zǒujìn jiàoshì qù kāishǐ shàngkè le.",
                        vi: "Cô giáo vừa mới bước vào lớp học để bắt đầu lên lớp rồi."
                    },
                    {
                        chunks: ["下课", "以后", "同学们", "都", "走出", "教室去玩了。"],
                        answers: ["下课以后同学们都走出教室去玩了。"],
                        pinyin: "Xiàkè yǐhòu tóngxuémen dōu zǒuchū jiàoshì qù wán le.",
                        vi: "Sau khi tan học các bạn học sinh đều bước ra khỏi lớp chơi rồi."
                    },
                    {
                        chunks: ["外边", "太冷了，", "我", "不想", "出去", "散步。"],
                        answers: ["外边太冷了，我不想出去散步。"],
                        pinyin: "Wàibian tài lěng le, wǒ bù xiǎng chūqù sànbù.",
                        vi: "Bên ngoài lạnh quá, tôi không muốn ra ngoài đi dạo."
                    },
                    {
                        chunks: ["叔叔", "刚才", "从", "客厅", "里", "走出来了。"],
                        answers: ["叔叔刚才从客厅里走出来了。"],
                        pinyin: "Shūshu gāngcái cóng kètīng lǐ zǒu chūlái le.",
                        vi: "Chú vừa mới từ trong phòng khách bước ra."
                    },
                    {
                        chunks: ["天", "已经", "黑了，", "大家", "快点儿", "回去吧。"],
                        answers: ["天已经黑了，大家快点儿回去吧。"],
                        pinyin: "Tiān yǐjīng hēi le, dàjiā kuàidiǎnr huíqù ba.",
                        vi: "Trời đã tối rồi, mọi người mau về đi thôi."
                    },
                    {
                        chunks: ["妈妈", "从", "超市", "买了", "很多水果", "回来。"],
                        answers: ["妈妈从超市买了很多水果回来。"],
                        pinyin: "Māma cóng chāoshì mǎi le hěn duō shuǐguǒ huílái.",
                        vi: "Mẹ mua rất nhiều trái cây từ siêu thị mang về."
                    },
                    {
                        chunks: ["我们", "把", "桌子", "搬到", "楼上去", "放吧。"],
                        answers: ["我们把桌子搬到楼上去放吧。"],
                        pinyin: "Wǒmen bǎ zhuōzi bān dào lóushàng qù fàng ba.",
                        vi: "Chúng mình khiêng cái bàn lên trên lầu đặt nhé."
                    }
                ]
            }
        ]
    }
};
