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
                        answers: ["换了工作以后我更轻松了。", "我换了工作以后更轻松了。"],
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
                        answers: ["姐姐结婚以后比以前更幸福了。", "结婚以后姐姐比以前更幸福了。"],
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
                        chunks: ["她", "现在", "比", "去年", "更喜欢", "学汉语了。"],
                        answers: ["她现在比去年更喜欢学汉语了。", "现在她比去年更喜欢学汉语了。"],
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
                subtitle: "Bổ ngữ xu hướng đơn giản (V + 来/去) chỉ hướng tiến lại gần (来) hoặc ra xa (去)",
                formula: "Động từ (上 / 下 / 进 / 回 / 出 / 拿...) + 来 / 去",
                note: "来 (lái) biểu thị hành động hướng về phía người nói; 去 (qù) biểu thị hành động hướng ra xa người nói. Kết hợp trực tiếp thành bổ ngữ xu hướng đơn giản: 上来, 上去, 下来, 下去, 进来, 进去, 回来, 回去, 出来, 出去, 拿来, 拿去...",
                exercises: [
                    {
                        chunks: ["大家", "在", "楼上", "等你，", "快", "上来吧！"],
                        answers: ["大家在楼上等你，快上来吧！"],
                        pinyin: "Dàjiā zài lóushàng děng nǐ, kuài shànglái ba!",
                        vi: "Mọi người đang đợi bạn trên lầu, mau lên đây đi!"
                    },
                    {
                        chunks: ["老师", "在", "楼下，", "我们", "快", "下去吧。"],
                        answers: ["老师在楼下，我们快下去吧。"],
                        pinyin: "Lǎoshī zài lóuxià, wǒmen kuài xiàqù ba.",
                        vi: "Cô giáo đang ở dưới lầu, chúng mình mau xuống đi."
                    },
                    {
                        chunks: ["外边", "正在", "刮大风，", "请", "快", "进来吧。"],
                        answers: ["外边正在刮大风，请快进来吧。"],
                        pinyin: "Wàibian zhèngzài guā dàfēng, qǐng kuài jìnlái ba.",
                        vi: "Bên ngoài đang gió to, mời nhanh vào đây đi."
                    },
                    {
                        chunks: ["现在", "上课了，", "同学们", "快", "进去", "吧。"],
                        answers: ["现在上课了，同学们快进去吧。"],
                        pinyin: "Xiànzài shàngkè le, tóngxuémen kuài jìnqù ba.",
                        vi: "Bây giờ vào học rồi, các em học sinh mau vào trong đi."
                    },
                    {
                        chunks: ["妈妈", "已经", "做好", "晚饭，", "快", "下来吃吧。"],
                        answers: ["妈妈已经做好晚饭，快下来吃吧。"],
                        pinyin: "Māma yǐjīng zuòhǎo wǎnfàn, kuài xiàlái chī ba.",
                        vi: "Mẹ đã nấu xong bữa tối rồi, mau xuống đây ăn đi."
                    },
                    {
                        chunks: ["爷爷", "从", "公园", "散步", "以后", "刚回来。"],
                        answers: ["爷爷从公园散步以后刚回来。"],
                        pinyin: "Yéye cóng gōngyuán sànbù yǐhòu gāng huílái.",
                        vi: "Ông nội sau khi đi dạo ở công viên về vừa mới về đến đây."
                    },
                    {
                        chunks: ["天", "已经", "黑了，", "我们", "快点儿", "回去吧。"],
                        answers: ["天已经黑了，我们快点儿回去吧。"],
                        pinyin: "Tiān yǐjīng hēi le, wǒmen kuàidiǎnr huíqù ba.",
                        vi: "Trời đã tối rồi, chúng mình mau về đi thôi."
                    },
                    {
                        chunks: ["我", "到", "门口了，", "请你", "快", "出来吧！"],
                        answers: ["我到门口了，请你快出来吧！"],
                        pinyin: "Wǒ dào ménkǒu le, qǐng nǐ kuài chūlái ba!",
                        vi: "Tôi đến cổng rồi, bạn mau ra đây đi!"
                    },
                    {
                        chunks: ["外边", "太冷了，", "我", "不想", "出去", "散步。"],
                        answers: ["外边太冷了，我不想出去散步。"],
                        pinyin: "Wàibian tài lěng le, wǒ bù xiǎng chūqù sànbù.",
                        vi: "Bên ngoài lạnh quá, tôi không muốn ra ngoài đi dạo."
                    },
                    {
                        chunks: ["姐姐", "把", "新衣服", "从", "衣柜里", "拿出来了。"],
                        answers: ["姐姐把新衣服从衣柜里拿出来了。"],
                        pinyin: "Jiějie bǎ xīn yīfu cóng yīguì lǐ ná chūlái le.",
                        vi: "Chị gái đã lấy bộ quần áo mới từ trong tủ ra rồi."
                    }
                ]
            }
        ],
        3: [
            {
                id: "resultative-complement",
                title: "1. 结果补语 (Bổ ngữ chỉ kết quả)",
                subtitle: "Diễn tả kết quả của hành động: 找到, 看见/到/懂, 听见/到/懂, 洗干净, 学会, 吃完/饱, 喝完/饱",
                formula: "<br>• Khẳng định: Chủ ngữ + V + Bổ ngữ kết quả + (了) + (Tân ngữ)<br>• Phủ định: Chủ ngữ + 没(有) + V + Bổ ngữ kết quả + (Tân ngữ)<br>• Nghi vấn: Chủ ngữ + V + Bổ ngữ kết quả + (Tân ngữ) + 了 + 吗？ / ... + 了没有？",
                note: "Bổ ngữ kết quả đặt ngay sau động từ để nói rõ kết quả hành động: 找 + 到 (tìm thấy), 看/听 + 见/到/懂 (nhìn/nghe thấy/hiểu), 洗 + 干净 (giặt/rửa sạch), 学 + 会 (học được), 吃/喝 + 完/饱 (ăn/uống xong/no). Phủ định dùng 没(有) và bỏ 了 cuối câu; nghi vấn thêm 了吗？ hoặc 了没有？.",
                exercises: [
                    {
                        chunks: ["我", "在房间里", "找到", "我的", "家门", "钥匙了。"],
                        answers: ["我在房间里找到我的家门钥匙了。"],
                        pinyin: "Wǒ zài fángjiān lǐ zhǎodào wǒ de jiāmén yàoshi le.",
                        vi: "Tôi đã tìm thấy chìa khóa nhà mình ở trong phòng rồi."
                    },
                    {
                        chunks: ["今天上午", "你", "在", "公园里", "看见", "他了吗？"],
                        answers: ["今天上午你在公园里看见他了吗？", "你今天上午在公园里看见他了吗？"],
                        pinyin: "Jīntiān shàngwǔ nǐ zài gōngyuán lǐ kànjiàn tā le ma?",
                        vi: "Sáng nay bạn có nhìn thấy anh ấy ở trong công viên không?"
                    },
                    {
                        chunks: ["我", "在楼上", "看到", "很多", "漂亮的", "花儿。"],
                        answers: ["我在楼上看到很多漂亮的花儿。"],
                        pinyin: "Wǒ zài lóushàng kàndào hěn duō piàoliang de huār.",
                        vi: "Tôi nhìn thấy trên lầu có rất nhiều bông hoa đẹp."
                    },
                    {
                        chunks: ["这本", "中文书", "太难，", "我", "没", "看懂。"],
                        answers: ["这本中文书太难，我没看懂。"],
                        pinyin: "Zhè běn Zhōngwén shū tài nán, wǒ méi kàndǒng.",
                        vi: "Quyển sách tiếng Trung này khó quá, tôi đọc không hiểu."
                    },
                    {
                        chunks: ["昨天", "晚上", "外边", "打雷，", "你听见", "了没有？"],
                        answers: ["昨天晚上外边打雷，你听见了没有？", "外边昨天晚上打雷，你听见了没有？"],
                        pinyin: "Zuótiān wǎnshang wàibian dǎléi, nǐ tīngjiàn le méiyǒu?",
                        vi: "Tối hôm qua bên ngoài có tiếng sấm, bạn có nghe thấy không?"
                    },
                    {
                        chunks: ["我", "听到", "李老师", "讲的话，", "可是", "没听懂。"],
                        answers: ["我听到李老师讲的话，可是没听懂。"],
                        pinyin: "Wǒ tīngdào Lǐ lǎoshī jiǎng de huà, kěshì méi tīngdǒng.",
                        vi: "Tôi có nghe thấy lời thầy Lý giảng, nhưng nghe không hiểu."
                    },
                    {
                        chunks: ["妹妹", "的手", "还没", "洗干净，", "不能", "吃饭。"],
                        answers: ["妹妹的手还没洗干净，不能吃饭。"],
                        pinyin: "Mèimei de shǒu hái méi xǐ gānjìng, bù néng chīfàn.",
                        vi: "Tay của em gái vẫn chưa rửa sạch, không thể ăn cơm."
                    },
                    {
                        chunks: ["我", "已经", "学会", "用筷子", "吃", "米饭了。"],
                        answers: ["我已经学会用筷子吃米饭了。"],
                        pinyin: "Wǒ yǐjīng xuéhuì yòng kuàizi chī mǐfàn le.",
                        vi: "Tôi đã học được cách dùng đũa ăn cơm rồi."
                    },
                    {
                        chunks: ["你", "吃完", "面条", "以后，", "现在", "吃饱了吗？"],
                        answers: ["你吃完面条以后，现在吃饱了吗？"],
                        pinyin: "Nǐ chīwán miàntiáo yǐhòu, xiànzài chībǎo le ma?",
                        vi: "Sau khi ăn xong mì rồi, bây giờ bạn đã ăn no chưa?"
                    },
                    {
                        chunks: ["妹妹", "喝完", "牛奶", "以后", "就已经", "喝饱了。"],
                        answers: ["妹妹喝完牛奶以后就已经喝饱了。"],
                        pinyin: "Mèimei hēwán niúnǎi yǐhòu jiù yǐjīng hēbǎo le.",
                        vi: "Em gái sau khi uống hết sữa thì cũng đã uống no rồi."
                    }
                ]
            },
            {
                id: "you-zai",
                title: "2. 又 / 再 (Phân biệt 又 và 再)",
                subtitle: "Phó từ biểu thị động tác lặp lại (đã xảy ra vs sẽ xảy ra)",
                formula: "S + 又 + V + (了) （Đã lặp lại） | S + 再 + V （Sẽ lặp lại trong tương lai）",
                note: "“又” dùng cho hành động hoặc trạng thái lặp lại ĐÃ xảy ra trong quá khứ hoặc hiện tại; “再” dùng cho hành động lặp lại CHƯA xảy ra (kế hoạch, dự định, lời khuyên, đề nghị trong tương lai).",
                exercises: [
                    {
                        chunks: ["昨天", "他", "来过，", "今天", "他又", "来了。"],
                        answers: ["昨天他来过，今天他又来了。", "他昨天来过，今天他又来了。"],
                        pinyin: "Zuótiān tā láiguo, jīntiān tā yòu lái le.",
                        vi: "Hôm qua anh ấy đến rồi, hôm nay anh ấy lại đến nữa."
                    },
                    {
                        chunks: ["哥哥", "昨天", "又", "忘记", "带家门", "钥匙了。"],
                        answers: ["哥哥昨天又忘记带家门钥匙了。", "昨天哥哥又忘记带家门钥匙了。"],
                        pinyin: "Gēge zuótiān yòu wàngjì dài jiāmén yàoshi le.",
                        vi: "Hôm qua anh trai lại quên mang chìa khóa cửa nhà nữa rồi."
                    },
                    {
                        chunks: ["因为", "今天", "堵车，", "我", "上课", "又迟到了。"],
                        answers: ["因为今天堵车，我上课又迟到了。"],
                        pinyin: "Yīnwèi jīntiān dǔchē, wǒ shàngkè yòu chídào le.",
                        vi: "Vì hôm nay tắc đường nên tôi đi học lại bị muộn nữa rồi."
                    },
                    {
                        chunks: ["我", "还没", "听懂，", "请", "老师", "再说一遍吧。"],
                        answers: ["我还没听懂，请老师再说一遍吧。"],
                        pinyin: "Wǒ hái méi tīngdǒng, qǐng lǎoshī zài shuō yí biàn ba.",
                        vi: "Tôi vẫn chưa nghe hiểu, xin thầy nói lại một lần nữa ạ."
                    },
                    {
                        chunks: ["这个", "蛋糕", "真好吃，", "我", "想", "再吃一块。"],
                        answers: ["这个蛋糕真好吃，我想再吃一块。"],
                        pinyin: "Zhège dàngāo zhēn hǎochī, wǒ xiǎng zài chī yí kuài.",
                        vi: "Cái bánh kem này ngon thật, tôi muốn ăn thêm một miếng nữa."
                    },
                    {
                        chunks: ["我", "今天", "又", "在图书馆", "看见", "李老师了。"],
                        answers: ["我今天又在图书馆看见李老师了。", "今天我又在图书馆看见李老师了。"],
                        pinyin: "Wǒ jīntiān yòu zài túshūguǎn kànjiàn Lǐ lǎoshī le.",
                        vi: "Hôm nay tôi lại nhìn thấy thầy Lý ở thư viện nữa rồi."
                    },
                    {
                        chunks: ["今天", "太晚了，", "我们", "明天", "再", "约会吧。"],
                        answers: ["今天太晚了，我们明天再约会吧。", "今天太晚了，明天我们再约会吧。"],
                        pinyin: "Jīntiān tài wǎn le, wǒmen míngtiān zài yuēhuì ba.",
                        vi: "Hôm nay muộn quá rồi, ngày mai chúng ta hẹn hò lại nhé."
                    },
                    {
                        chunks: ["等", "天气晴了，", "我们", "再去", "公园", "散步吧。"],
                        answers: ["等天气晴了，我们再去公园散步吧。"],
                        pinyin: "Děng tiānqì qíng le, wǒmen zài qù gōngyuán sànbù ba.",
                        vi: "Đợi trời nắng lên rồi chúng ta hẵng đi công viên tản bộ nhé."
                    },
                    {
                        chunks: ["那部", "电影", "很有意思，", "我", "还想", "再看一次。"],
                        answers: ["那部电影很有意思，我还想再看一次。"],
                        pinyin: "Nà bù diànyǐng hěn yǒu yìsi, wǒ hái xiǎng zài kàn yí cì.",
                        vi: "Bộ phim đó rất hay, tôi vẫn muốn xem lại một lần nữa."
                    },
                    {
                        chunks: ["明天", "有空儿的话，", "请你", "再来", "我家", "玩吧。"],
                        answers: ["明天有空儿的话，请你再来我家玩吧。"],
                        pinyin: "Míngtiān yǒu kòngr de huà, qǐng nǐ zài lái wǒ jiā wán ba.",
                        vi: "Ngày mai nếu rảnh thì mời bạn lại đến nhà mình chơi nhé."
                    }
                ]
            },
            {
                id: "zhengzai-ne",
                title: "3. 正在......呢",
                subtitle: "Thể tiếp diễn — hành động đang diễn ra (Khẳng định, Phủ định, Nghi vấn)",
                formula: "<br>• Khẳng định: Chủ ngữ + 正在 / 在 / 正 + V + (O) + 呢<br>• Phủ định: Chủ ngữ + 没(在) + V + (O)  （không dùng 正在, không dùng 呢）<br>• Nghi vấn: Chủ ngữ + (正)在 + V + (O) + 吗？ / ... + (正)在 + 做什么/干什么 + 呢？",
                note: "“正在......呢” nhấn mạnh hành động đang diễn ra tại thời điểm nói. Dạng phủ định dùng 没(在) + V + (O) (lưu ý KHÔNG dùng 不, 正在 hay 呢). Dạng nghi vấn có thể thêm 吗？ vào cuối câu hoặc kết hợp đại từ nghi vấn (做什么呢？).",
                exercises: [
                    {
                        chunks: ["妈妈", "正在", "厨房", "里", "准备", "晚饭呢。"],
                        answers: ["妈妈正在厨房里准备晚饭呢。"],
                        pinyin: "Māma zhèngzài chúfáng lǐ zhǔnbèi wǎnfàn ne.",
                        vi: "Mẹ đang chuẩn bị bữa tối ở trong bếp."
                    },
                    {
                        chunks: ["我", "正在", "用手机", "给朋友", "发", "微信呢。"],
                        answers: ["我正在用手机给朋友发微信呢。"],
                        pinyin: "Wǒ zhèngzài yòng shǒujī gěi péngyou fā Wēixìn ne.",
                        vi: "Tôi đang dùng điện thoại nhắn WeChat cho bạn."
                    },
                    {
                        chunks: ["妹妹", "和弟弟", "正在", "房间里", "做什么", "呢？"],
                        answers: ["妹妹和弟弟正在房间里做什么呢？"],
                        pinyin: "Mèimei hé dìdi zhèngzài fángjiān lǐ zuò shénme ne?",
                        vi: "Em gái và em trai đang làm gì ở trong phòng thế?"
                    },
                    {
                        chunks: ["李老师", "正在", "教室里", "给", "同学们", "上课呢。"],
                        answers: ["李老师正在教室里给同学们上课呢。"],
                        pinyin: "Lǐ lǎoshī zhèngzài jiàoshì lǐ gěi tóngxuémen shàngkè ne.",
                        vi: "Thầy Lý đang giảng bài cho các bạn học sinh trong lớp học."
                    },
                    {
                        chunks: ["姐姐", "没在", "洗衣服，", "她在", "客厅", "喝茶呢。"],
                        answers: ["姐姐没在洗衣服，她在客厅喝茶呢。"],
                        pinyin: "Jiějie méi zài xǐ yīfu, tā zài kètīng hēchá ne.",
                        vi: "Chị gái không đang giặt quần áo, chị ấy đang uống trà ở phòng khách."
                    },
                    {
                        chunks: ["爷爷", "和奶奶", "正在", "客厅里", "看电视", "吗？"],
                        answers: ["爷爷和奶奶正在客厅里看电视吗？"],
                        pinyin: "Yéye hé nǎinai zhèngzài kètīng lǐ kàn diànshì ma?",
                        vi: "Ông và bà đang xem tivi ở trong phòng khách phải không?"
                    },
                    {
                        chunks: ["外边", "正在", "刮大风", "下大雨", "呢，", "别出去了。"],
                        answers: ["外边正在刮大风下大雨呢，别出去了。"],
                        pinyin: "Wàibian zhèngzài guā dàfēng xià dàyǔ ne, bié chūqù le.",
                        vi: "Bên ngoài đang nổi gió to mưa lớn đấy, đừng ra ngoài nữa."
                    },
                    {
                        chunks: ["哥哥", "今天", "没在", "公司", "办公室里", "加班。"],
                        answers: ["哥哥今天没在公司办公室里加班。", "今天哥哥没在公司办公室里加班。"],
                        pinyin: "Gēge jīntiān méi zài gōngsī bàngōngshì lǐ jiābān.",
                        vi: "Hôm nay anh trai không tăng ca ở văn phòng công ty."
                    },
                    {
                        chunks: ["王老师", "现在", "正在", "办公室", "里", "工作吗？"],
                        answers: ["王老师现在正在办公室里工作吗？", "现在王老师正在办公室里工作吗？"],
                        pinyin: "Wáng lǎoshī xiànzài zhèngzài bàngōngshì lǐ gōngzuò ma?",
                        vi: "Bây giờ thầy Vương đang làm việc ở trong văn phòng phải không?"
                    },
                    {
                        chunks: ["他们", "今天", "没在", "图书馆", "学习，", "都回家了。"],
                        answers: ["他们今天没在图书馆学习，都回家了。", "今天他们没在图书馆学习，都回家了。"],
                        pinyin: "Tāmen jīntiān méi zài túshūguǎn xuéxí, dōu huíjiā le.",
                        vi: "Hôm nay họ không đang học ở thư viện, đều về nhà cả rồi."
                    }
                ]
            },
            {
                id: "cuxian-zhe",
                title: "4. 处所 + V + 着 + O",
                subtitle: "Câu tồn hiện — diễn tả ở một nơi chốn có người/vật đang tồn tại ở trạng thái nào đó",
                formula: "<br>• Khẳng định: Từ chỉ nơi chốn (处所) + V + 着 + Tân ngữ (O)<br>• Phủ định: Từ chỉ nơi chốn (处所) + 没(有) + V + 着 + Tân ngữ (O)<br>• Nghi vấn: Từ chỉ nơi chốn (处所) + V + 着 + O + 吗？ / ... + V + 着 + 什么...？",
                note: "Thường dùng các động từ chỉ sự đặt để, vị trí tĩnh (放, 挂, 插, 贴, 停, 住, 坐, 站, 写...) kết hợp với 着 để miêu tả sự vật đang đặt, treo, đỗ, cắm, sống tại một nơi chốn. Tân ngữ O thường là danh từ không xác định (kèm số lượng từ như 一幅画, 两盆花...). Phủ định dùng 没(有).",
                exercises: [
                    {
                        chunks: ["阳台上", "放着", "两盆", "很漂亮的", "鲜花", "呢。"],
                        answers: ["阳台上放着两盆很漂亮的鲜花呢。"],
                        pinyin: "Yángtái shang fàng zhe liǎng pén hěn piàoliang de xiānhuā ne.",
                        vi: "Trên ban công đang đặt hai chậu hoa tươi rất đẹp."
                    },
                    {
                        chunks: ["客厅的", "白墙上", "挂着", "一幅", "好看的", "画。"],
                        answers: ["客厅的白墙上挂着一幅好看的画。"],
                        pinyin: "Kètīng de bái qiáng shang guà zhe yì fú hǎokàn de huà.",
                        vi: "Trên bức tường trắng ở phòng khách có treo một bức tranh đẹp."
                    },
                    {
                        chunks: ["桌上的", "花瓶里", "插着", "几朵", "白色的", "花儿。"],
                        answers: ["桌上的花瓶里插着几朵白色的花儿。"],
                        pinyin: "Zhuō shang de huāpíng lǐ chā zhe jǐ duǒ báisè de huār.",
                        vi: "Trong bình hoa trên bàn có cắm mấy bông hoa màu trắng."
                    },
                    {
                        chunks: ["公寓", "楼下", "停着", "很多", "自行车和", "汽车。"],
                        answers: ["公寓楼下停着很多自行车和汽车。"],
                        pinyin: "Gōngyù lóuxià tíng zhe hěn duō zìxíngchē hé qìchē.",
                        vi: "Dưới lầu khu chung cư đang đỗ rất nhiều xe đạp và ô tô."
                    },
                    {
                        chunks: ["卧室的", "门上", "贴着", "几张", "可爱的", "宠物画。"],
                        answers: ["卧室的门上贴着几张可爱的宠物画。"],
                        pinyin: "Wòshì de mén shang tiē zhe jǐ zhāng kě'ài de chǒngwù huà.",
                        vi: "Trên cửa phòng ngủ có dán mấy bức tranh thú cưng đáng yêu."
                    },
                    {
                        chunks: ["我的", "楼上", "住着", "一位", "热情的", "新邻居。"],
                        answers: ["我的楼上住着一位热情的新邻居。"],
                        pinyin: "Wǒ de lóushàng zhù zhe yí wèi rèqíng de xīn línjū.",
                        vi: "Tầng trên nhà tôi có một người hàng xóm mới rất nhiệt tình đang ở."
                    },
                    {
                        chunks: ["茶几上", "没放着", "报纸，", "只放着", "两本", "杂志。"],
                        answers: ["茶几上没放着报纸，只放着两本杂志。"],
                        pinyin: "Chájī shang méi fàng zhe bàozhǐ, zhǐ fàng zhe liǎng běn zázhì.",
                        vi: "Trên bàn trà không có đặt báo, chỉ đặt hai cuốn tạp chí."
                    },
                    {
                        chunks: ["客厅的", "墙上", "没挂着", "大电视机", "和", "新画。"],
                        answers: ["客厅的墙上没挂着大电视机和新画。"],
                        pinyin: "Kètīng de qiáng shang méi guà zhe dà diànshìjī hé xīn huà.",
                        vi: "Trên tường phòng khách không có treo chiếc tivi lớn và bức tranh mới."
                    },
                    {
                        chunks: ["桌子", "上", "放着", "一封", "朋友的", "信吗？"],
                        answers: ["桌子上放着一封朋友的信吗？"],
                        pinyin: "Zhuōzi shang fàng zhe yì fēng péngyou de xìn ma?",
                        vi: "Trên bàn có đang đặt một bức thư của bạn phải không?"
                    },
                    {
                        chunks: ["公寓", "花园", "门口", "停着", "什么", "车呢？"],
                        answers: ["公寓花园门口停着什么车呢？"],
                        pinyin: "Gōngyù huāyuán ménkǒu tíng zhe shénme chē ne?",
                        vi: "Trước cổng vườn hoa khu chung cư đang đỗ xe gì thế?"
                    }
                ]
            }
        ]
    }
};
