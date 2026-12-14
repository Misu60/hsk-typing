// সারাদিনের চীনা কথাবার্তা — সকালে ঘুম থেকে ওঠা থেকে রাতে ঘুমানো পর্যন্ত।
// এই প্রকল্পের নিজের লেখা (কোনো বই বা ওয়েবসাইট থেকে কপি নয়)। লাইসেন্স: রিপোজিটরির LICENSE।
// প্রতিটা দৃশ্য: { id, ic, time, zh, bn, en, lines: [[বক্তা, চীনা, পিনইন, বাংলা, English], ...], keys: [[চীনা, পিনইন, বাংলা, English], ...] }
// পিনইনে 一 আর 不-এর টোন বদল (sandhi) পাঠ্যবইয়ের মতো দেখানো হয়েছে।
window.HSK_DAILY = [
{ id: 'wake', ic: '⏰', time: '06:30', zh: '早上起床', bn: 'সকালে ঘুম থেকে ওঠা', en: 'Waking up', lines: [
  ['妈妈', '快起床吧，已经六点半了。', 'Kuài qǐchuáng ba, yǐjīng liù diǎn bàn le.', 'তাড়াতাড়ি ওঠো, সাড়ে ছটা বেজে গেছে।', 'Get up, it’s already half past six.'],
  ['我', '再让我睡五分钟。', 'Zài ràng wǒ shuì wǔ fēnzhōng.', 'আর পাঁচ মিনিট ঘুমাতে দাও।', 'Let me sleep five more minutes.'],
  ['妈妈', '不行，你今天有考试。', 'Bù xíng, nǐ jīntiān yǒu kǎoshì.', 'না, আজ তোমার পরীক্ষা আছে।', 'No, you have an exam today.'],
  ['我', '哎呀，我差点儿忘了！', 'Āiyā, wǒ chàdiǎnr wàng le!', 'আরে, প্রায় ভুলেই গিয়েছিলাম!', 'Oh no, I almost forgot!'],
  ['妈妈', '先去刷牙洗脸，早饭马上好。', 'Xiān qù shuāyá xǐliǎn, zǎofàn mǎshàng hǎo.', 'আগে দাঁত মেজে মুখ ধুয়ে নাও, নাশতা এখনই হয়ে যাবে।', 'Brush your teeth and wash your face first; breakfast is almost ready.'],
  ['我', '今天外面冷吗？', 'Jīntiān wàimiàn lěng ma?', 'আজ বাইরে কি ঠান্ডা?', 'Is it cold outside today?'],
  ['妈妈', '有点儿冷，多穿一件衣服。', 'Yǒudiǎnr lěng, duō chuān yí jiàn yīfu.', 'একটু ঠান্ডা, একটা কাপড় বেশি পরো।', 'A bit cold — put on an extra layer.'] ],
  keys: [['起床', 'qǐchuáng', 'ঘুম থেকে ওঠা', 'get up'], ['刷牙', 'shuāyá', 'দাঁত মাজা', 'brush teeth'], ['洗脸', 'xǐliǎn', 'মুখ ধোয়া', 'wash face'], ['差点儿', 'chàdiǎnr', 'প্রায়, অল্পের জন্য', 'almost']] },

{ id: 'breakfast', ic: '🥣', time: '07:00', zh: '吃早饭', bn: 'সকালের নাশতা', en: 'Breakfast', lines: [
  ['爸爸', '早上好！今天吃什么？', 'Zǎoshang hǎo! Jīntiān chī shénme?', 'সুপ্রভাত! আজ কী খাওয়া হবে?', 'Good morning! What’s for breakfast?'],
  ['妈妈', '有包子、鸡蛋和牛奶。', 'Yǒu bāozi, jīdàn hé niúnǎi.', 'বাওজি (ভাপা পিঠা), ডিম আর দুধ আছে।', 'There are steamed buns, eggs and milk.'],
  ['我', '我想喝一杯热茶。', 'Wǒ xiǎng hē yì bēi rè chá.', 'আমি এক কাপ গরম চা খেতে চাই।', 'I’d like a cup of hot tea.'],
  ['爸爸', '水刚开，我给你倒。', 'Shuǐ gāng kāi, wǒ gěi nǐ dào.', 'পানি এইমাত্র ফুটেছে, আমি ঢেলে দিচ্ছি।', 'The water just boiled — I’ll pour it for you.'],
  ['我', '谢谢爸爸。这个包子真好吃！', 'Xièxie bàba. Zhège bāozi zhēn hǎochī!', 'ধন্যবাদ বাবা। এই বাওজিটা দারুণ মজার!', 'Thanks, Dad. This bun is really tasty!'],
  ['妈妈', '慢点儿吃，别着急。', 'Màn diǎnr chī, bié zháojí.', 'আস্তে খাও, তাড়াহুড়ো কোরো না।', 'Eat slowly, don’t rush.'],
  ['我', '我吃饱了，我走了！', 'Wǒ chībǎo le, wǒ zǒu le!', 'আমার পেট ভরে গেছে, আমি যাচ্ছি!', 'I’m full — I’m off!'] ],
  keys: [['早饭', 'zǎofàn', 'সকালের নাশতা', 'breakfast'], ['包子', 'bāozi', 'বাওজি, ভাপা পুর-ভরা পিঠা', 'steamed bun'], ['吃饱', 'chībǎo', 'পেট ভরে খাওয়া', 'be full'], ['别着急', 'bié zháojí', 'তাড়াহুড়ো কোরো না', 'don’t rush']] },

{ id: 'metro', ic: '🚇', time: '07:40', zh: '坐地铁', bn: 'মেট্রোতে যাওয়া', en: 'Taking the metro', lines: [
  ['我', '请问，去北京大学坐几号线？', 'Qǐngwèn, qù Běijīng Dàxué zuò jǐ hào xiàn?', 'শুনছেন, পিকিং বিশ্ববিদ্যালয়ে যেতে কোন লাইনে উঠব?', 'Excuse me, which line goes to Peking University?'],
  ['工作人员', '坐四号线，在北京大学东门站下车。', 'Zuò sì hào xiàn, zài Běijīng Dàxué Dōngmén zhàn xià chē.', 'চার নম্বর লাইনে উঠুন, পিকিং বিশ্ববিদ্যালয় পূর্ব গেট স্টেশনে নামবেন।', 'Take Line 4 and get off at East Gate of Peking University.'],
  ['我', '要换车吗？', 'Yào huàn chē ma?', 'লাইন বদলাতে হবে?', 'Do I need to change trains?'],
  ['工作人员', '不用换，直接坐过去就行。', 'Búyòng huàn, zhíjiē zuò guòqu jiù xíng.', 'বদলাতে হবে না, সোজা চলে গেলেই হবে।', 'No need — it goes straight there.'],
  ['我', '大概要多长时间？', 'Dàgài yào duō cháng shíjiān?', 'মোটামুটি কতক্ষণ লাগবে?', 'About how long does it take?'],
  ['工作人员', '二十分钟左右。', 'Èrshí fēnzhōng zuǒyòu.', 'বিশ মিনিটের মতো।', 'About twenty minutes.'],
  ['广播', '下一站，北京大学东门。请从右边车门下车。', 'Xià yí zhàn, Běijīng Dàxué Dōngmén. Qǐng cóng yòubian chēmén xià chē.', 'পরের স্টেশন পিকিং বিশ্ববিদ্যালয় পূর্ব গেট। ডান দিকের দরজা দিয়ে নামুন।', 'Next stop: East Gate of Peking University. Please exit from the right-side doors.'] ],
  keys: [['几号线', 'jǐ hào xiàn', 'কত নম্বর লাইন', 'which line'], ['换车', 'huàn chē', 'গাড়ি/লাইন বদলানো', 'change trains'], ['下车', 'xià chē', 'গাড়ি থেকে নামা', 'get off'], ['下一站', 'xià yí zhàn', 'পরের স্টেশন', 'next stop']] },

{ id: 'taxi', ic: '🚕', time: '08:10', zh: '打车', bn: 'ট্যাক্সি নেওয়া', en: 'Taking a taxi', lines: [
  ['司机', '您好，去哪儿？', 'Nín hǎo, qù nǎr?', 'নমস্কার, কোথায় যাবেন?', 'Hello, where to?'],
  ['我', '师傅，去火车站，谢谢。', 'Shīfu, qù huǒchēzhàn, xièxie.', 'ভাই, রেলস্টেশনে যাব, ধন্যবাদ।', 'To the train station, please.'],
  ['司机', '现在有点儿堵车，可能要半个小时。', 'Xiànzài yǒudiǎnr dǔchē, kěnéng yào bàn ge xiǎoshí.', 'এখন একটু জ্যাম, হয়তো আধা ঘণ্টা লাগবে।', 'There’s some traffic now; it may take half an hour.'],
  ['我', '我九点的火车，来得及吗？', 'Wǒ jiǔ diǎn de huǒchē, láidejí ma?', 'আমার নটার ট্রেন, সময়মতো পৌঁছাতে পারব?', 'My train is at nine — will I make it?'],
  ['司机', '放心吧，我走小路。', 'Fàngxīn ba, wǒ zǒu xiǎolù.', 'নিশ্চিন্ত থাকুন, আমি ছোট রাস্তা দিয়ে যাচ্ছি।', 'Don’t worry, I’ll take the side roads.'],
  ['我', '到了，多少钱？可以用手机付吗？', 'Dào le, duōshao qián? Kěyǐ yòng shǒujī fù ma?', 'পৌঁছে গেছি, কত টাকা? মোবাইলে দেওয়া যাবে?', 'We’re here — how much? Can I pay by phone?'],
  ['司机', '三十五块，扫这个码就行。', 'Sānshíwǔ kuài, sǎo zhège mǎ jiù xíng.', 'পঁয়ত্রিশ ইউয়ান, এই কোডটা স্ক্যান করলেই হবে।', 'Thirty-five yuan — just scan this code.'] ],
  keys: [['师傅', 'shīfu', 'ভাই/ওস্তাদ (চালক বা কারিগরকে ডাকা)', 'driver/master (address)'], ['堵车', 'dǔchē', 'যানজট', 'traffic jam'], ['来得及', 'láidejí', 'সময়মতো পারা', 'be in time'], ['扫码', 'sǎo mǎ', 'কোড স্ক্যান করা', 'scan a code']] },

{ id: 'office', ic: '🏢', time: '09:00', zh: '到公司', bn: 'অফিসে পৌঁছে', en: 'Arriving at work', lines: [
  ['同事', '早！你今天来得很早啊。', 'Zǎo! Nǐ jīntiān lái de hěn zǎo a.', 'সুপ্রভাত! আজ তো বেশ আগেই এসেছ।', 'Morning! You’re early today.'],
  ['我', '早！今天上午有个会，我想先准备一下。', 'Zǎo! Jīntiān shàngwǔ yǒu ge huì, wǒ xiǎng xiān zhǔnbèi yíxià.', 'সুপ্রভাত! আজ সকালে একটা মিটিং আছে, আগে একটু প্রস্তুতি নিতে চাই।', 'Morning! There’s a meeting this morning; I want to prepare first.'],
  ['同事', '几点开会？在哪个会议室？', 'Jǐ diǎn kāihuì? Zài nǎge huìyìshì?', 'কটায় মিটিং? কোন সভাকক্ষে?', 'What time is the meeting? Which room?'],
  ['我', '十点，在三楼。经理也来。', 'Shí diǎn, zài sān lóu. Jīnglǐ yě lái.', 'দশটায়, তিনতলায়। ম্যানেজারও আসবেন।', 'At ten, on the third floor. The manager is coming too.'],
  ['同事', '打印机好像坏了，你要打印的话去二楼吧。', 'Dǎyìnjī hǎoxiàng huài le, nǐ yào dǎyìn de huà qù èr lóu ba.', 'প্রিন্টারটা মনে হয় নষ্ট, প্রিন্ট করতে চাইলে দোতলায় যাও।', 'The printer seems broken; go to the second floor if you need to print.'],
  ['我', '好的，谢谢提醒！', 'Hǎo de, xièxie tíxǐng!', 'আচ্ছা, মনে করিয়ে দেওয়ার জন্য ধন্যবাদ!', 'OK, thanks for the heads-up!'] ],
  keys: [['开会', 'kāihuì', 'মিটিং করা', 'have a meeting'], ['准备', 'zhǔnbèi', 'প্রস্তুতি নেওয়া', 'prepare'], ['打印', 'dǎyìn', 'প্রিন্ট করা', 'print'], ['提醒', 'tíxǐng', 'মনে করিয়ে দেওয়া', 'remind']] },

{ id: 'class', ic: '🎓', time: '10:00', zh: '上课', bn: 'ক্লাসে', en: 'In class', lines: [
  ['老师', '同学们好，我们开始上课。', 'Tóngxuémen hǎo, wǒmen kāishǐ shàngkè.', 'সবাইকে শুভেচ্ছা, ক্লাস শুরু করছি।', 'Hello everyone, let’s start the class.'],
  ['我', '老师，对不起，我迟到了。', 'Lǎoshī, duìbuqǐ, wǒ chídào le.', 'স্যার/ম্যাডাম, দুঃখিত, দেরি হয়ে গেছে।', 'Sorry, teacher, I’m late.'],
  ['老师', '没关系，快坐下吧。', 'Méi guānxi, kuài zuòxia ba.', 'ঠিক আছে, তাড়াতাড়ি বসো।', 'That’s fine, sit down quickly.'],
  ['我', '老师，这个字怎么读？', 'Lǎoshī, zhège zì zěnme dú?', 'এই অক্ষরটা কীভাবে পড়ে?', 'Teacher, how do you read this character?'],
  ['老师', '读“lǜ”，绿色的绿。', 'Dú “lǜ”, lǜsè de lǜ.', '“lǜ” পড়ে, সবুজ রঙের 绿।', 'It’s read “lǜ”, as in 绿色 (green).'],
  ['我', '我没听清楚，请您再说一遍。', 'Wǒ méi tīng qīngchu, qǐng nín zài shuō yí biàn.', 'আমি ঠিক শুনতে পাইনি, দয়া করে আরেকবার বলুন।', 'I didn’t catch that, please say it again.'],
  ['老师', '今天的作业是第五课的练习，明天交。', 'Jīntiān de zuòyè shì dì wǔ kè de liànxí, míngtiān jiāo.', 'আজকের বাড়ির কাজ পাঁচ নম্বর পাঠের অনুশীলন, কাল জমা দেবে।', 'Today’s homework is the Lesson 5 exercises, due tomorrow.'] ],
  keys: [['上课', 'shàngkè', 'ক্লাস করা', 'attend class'], ['迟到', 'chídào', 'দেরিতে আসা', 'be late'], ['再说一遍', 'zài shuō yí biàn', 'আরেকবার বলুন', 'say it again'], ['作业', 'zuòyè', 'বাড়ির কাজ', 'homework']] },

{ id: 'canteen', ic: '🍱', time: '12:00', zh: '食堂吃午饭', bn: 'ক্যান্টিনে দুপুরের খাবার', en: 'Lunch in the canteen', lines: [
  ['朋友', '饿死了，我们去食堂吃饭吧。', 'È sǐ le, wǒmen qù shítáng chīfàn ba.', 'খিদেয় মরে যাচ্ছি, চলো ক্যান্টিনে খাই।', 'I’m starving — let’s eat in the canteen.'],
  ['我', '好啊。今天人好多，要排队。', 'Hǎo a. Jīntiān rén hǎo duō, yào páiduì.', 'চলো। আজ অনেক ভিড়, লাইনে দাঁড়াতে হবে।', 'Sure. Lots of people today, we’ll have to queue.'],
  ['阿姨', '要什么菜？', 'Yào shénme cài?', 'কোন তরকারি নেবে?', 'Which dishes would you like?'],
  ['我', '要一份鸡肉，一份青菜，再要一碗米饭。', 'Yào yí fèn jīròu, yí fèn qīngcài, zài yào yì wǎn mǐfàn.', 'এক ভাগ মুরগির মাংস, এক ভাগ সবজি, আর এক বাটি ভাত।', 'One portion of chicken, one of greens, and a bowl of rice.'],
  ['阿姨', '有辣的，你能吃辣吗？', 'Yǒu là de, nǐ néng chī là ma?', 'এটা ঝাল, তুমি ঝাল খেতে পারো?', 'It’s spicy — can you eat spicy food?'],
  ['我', '一点点可以，太辣不行。', 'Yìdiǎndiǎn kěyǐ, tài là bù xíng.', 'অল্প পারি, বেশি ঝাল না।', 'A little is fine, not too spicy.'],
  ['朋友', '我不吃猪肉，这个菜里有没有猪肉？', 'Wǒ bù chī zhūròu, zhège cài li yǒu méiyǒu zhūròu?', 'আমি শূকরের মাংস খাই না, এই তরকারিতে কি শূকরের মাংস আছে?', 'I don’t eat pork — is there pork in this dish?'],
  ['阿姨', '没有，这是牛肉的。', 'Méiyǒu, zhè shì niúròu de.', 'না, এটা গরুর মাংসের।', 'No, this one is beef.'] ],
  keys: [['食堂', 'shítáng', 'ক্যান্টিন', 'canteen'], ['排队', 'páiduì', 'লাইনে দাঁড়ানো', 'queue'], ['辣', 'là', 'ঝাল', 'spicy'], ['不吃猪肉', 'bù chī zhūròu', 'শূকরের মাংস খাই না', 'don’t eat pork']] },

{ id: 'restaurant', ic: '🍜', time: '13:00', zh: '在饭馆点菜', bn: 'রেস্তোরাঁয় খাবার অর্ডার', en: 'Ordering at a restaurant', lines: [
  ['服务员', '欢迎光临！几位？', 'Huānyíng guānglín! Jǐ wèi?', 'স্বাগতম! কজন?', 'Welcome! How many?'],
  ['我', '两位。有靠窗的位子吗？', 'Liǎng wèi. Yǒu kào chuāng de wèizi ma?', 'দুজন। জানালার পাশে বসার জায়গা আছে?', 'Two. Is there a table by the window?'],
  ['服务员', '有，这边请。这是菜单。', 'Yǒu, zhèbiān qǐng. Zhè shì càidān.', 'আছে, এদিকে আসুন। এই যে মেনু।', 'Yes, this way please. Here’s the menu.'],
  ['我', '你们这儿什么菜最有名？', 'Nǐmen zhèr shénme cài zuì yǒumíng?', 'আপনাদের এখানে কোন খাবারটা সবচেয়ে বিখ্যাত?', 'What’s your most famous dish?'],
  ['服务员', '我们的牛肉面和西红柿炒鸡蛋都很受欢迎。', 'Wǒmen de niúròumiàn hé xīhóngshì chǎo jīdàn dōu hěn shòu huānyíng.', 'আমাদের গরুর মাংসের নুডলস আর টমেটো-ডিম ভাজা দুটোই খুব জনপ্রিয়।', 'Our beef noodles and tomato-and-egg stir-fry are both popular.'],
  ['我', '那就来一个牛肉面，一个西红柿炒鸡蛋。少放点儿盐。', 'Nà jiù lái yí ge niúròumiàn, yí ge xīhóngshì chǎo jīdàn. Shǎo fàng diǎnr yán.', 'তাহলে একটা গরুর মাংসের নুডলস আর একটা টমেটো-ডিম ভাজা দিন। লবণ একটু কম দেবেন।', 'Then one beef noodles and one tomato-and-egg. Go easy on the salt.'],
  ['我', '服务员，买单！', 'Fúwùyuán, mǎidān!', 'শুনছেন, বিলটা দিন!', 'Waiter, the bill please!'],
  ['服务员', '一共八十六块。要打包吗？', 'Yígòng bāshíliù kuài. Yào dǎbāo ma?', 'মোট ছিয়াশি ইউয়ান। প্যাক করে দেব?', 'That’s 86 yuan in total. Would you like a takeaway box?'] ],
  keys: [['几位', 'jǐ wèi', 'কজন (ভদ্রভাবে)', 'how many people'], ['菜单', 'càidān', 'মেনু', 'menu'], ['买单', 'mǎidān', 'বিল দেওয়া', 'pay the bill'], ['打包', 'dǎbāo', 'প্যাক করে নেওয়া', 'take away']] },

{ id: 'supermarket', ic: '🛒', time: '15:00', zh: '超市买东西', bn: 'সুপারমার্কেটে কেনাকাটা', en: 'At the supermarket', lines: [
  ['我', '请问，牛奶在哪儿？', 'Qǐngwèn, niúnǎi zài nǎr?', 'শুনছেন, দুধ কোথায়?', 'Excuse me, where is the milk?'],
  ['店员', '在最里边，冰箱旁边。', 'Zài zuì lǐbian, bīngxiāng pángbiān.', 'একেবারে ভেতরে, ফ্রিজের পাশে।', 'All the way in, next to the fridges.'],
  ['我', '这个苹果怎么卖？', 'Zhège píngguǒ zěnme mài?', 'এই আপেল কত করে?', 'How much are these apples?'],
  ['店员', '八块九一斤，今天买二送一。', 'Bā kuài jiǔ yì jīn, jīntiān mǎi èr sòng yī.', 'প্রতি জিন (আধা কেজি) ৮.৯ ইউয়ান, আজ দুটো কিনলে একটা ফ্রি।', '8.9 yuan per jin; buy two, get one free today.'],
  ['收银员', '要袋子吗？', 'Yào dàizi ma?', 'ব্যাগ লাগবে?', 'Do you need a bag?'],
  ['我', '不用，我自己带了。', 'Búyòng, wǒ zìjǐ dài le.', 'লাগবে না, নিজেই এনেছি।', 'No thanks, I brought my own.'],
  ['收银员', '一共五十二块三。微信还是支付宝？', 'Yígòng wǔshí’èr kuài sān. Wēixìn háishi Zhīfùbǎo?', 'মোট ৫২.৩ ইউয়ান। উইচ্যাট না আলিপে?', '52.3 in total. WeChat or Alipay?'],
  ['我', '微信。我扫你吧。', 'Wēixìn. Wǒ sǎo nǐ ba.', 'উইচ্যাট। আমি আপনারটা স্ক্যান করছি।', 'WeChat. I’ll scan yours.'] ],
  keys: [['怎么卖', 'zěnme mài', 'কত করে বিক্রি', 'how much is it sold for'], ['斤', 'jīn', 'চীনা ওজন, আধা কেজি', 'half a kilo'], ['袋子', 'dàizi', 'ব্যাগ', 'bag'], ['还是', 'háishi', 'নাকি (প্রশ্নে)', 'or (in questions)']] },

{ id: 'market', ic: '🥬', time: '16:00', zh: '菜市场讲价', bn: 'বাজারে দরদাম', en: 'Bargaining at the market', lines: [
  ['我', '老板，这个西瓜多少钱？', 'Lǎobǎn, zhège xīguā duōshao qián?', 'ভাই, এই তরমুজটার দাম কত?', 'Boss, how much is this watermelon?'],
  ['老板', '二十块。很甜的，不甜不要钱。', 'Èrshí kuài. Hěn tián de, bù tián bú yào qián.', 'বিশ ইউয়ান। খুব মিষ্টি, মিষ্টি না হলে টাকা লাগবে না।', '20 yuan. Very sweet — if it’s not, it’s free.'],
  ['我', '太贵了，便宜一点儿吧。', 'Tài guì le, piányi yìdiǎnr ba.', 'খুব দাম, একটু কমান।', 'Too expensive, a bit cheaper please.'],
  ['老板', '那十八块，不能再少了。', 'Nà shíbā kuài, bù néng zài shǎo le.', 'তাহলে আঠারো, এর কমে হবে না।', 'Then 18, can’t go lower.'],
  ['我', '十五块吧，我常来买。', 'Shíwǔ kuài ba, wǒ cháng lái mǎi.', 'পনেরো দিন, আমি তো প্রায়ই কিনতে আসি।', '15 — I come here often.'],
  ['老板', '好吧好吧，给你。再送你一把葱。', 'Hǎo ba hǎo ba, gěi nǐ. Zài sòng nǐ yì bǎ cōng.', 'আচ্ছা, নাও। সাথে এক আঁটি পেঁয়াজকলি ফ্রি।', 'Fine, fine, here you go. And a bunch of scallions on the house.'] ],
  keys: [['老板', 'lǎobǎn', 'মালিক/দোকানদার (ডাকার সময়)', 'boss (to a shopkeeper)'], ['便宜一点儿', 'piányi yìdiǎnr', 'একটু কম দামে', 'a bit cheaper'], ['不能再少了', 'bù néng zài shǎo le', 'এর কমে হবে না', 'can’t go lower'], ['送', 'sòng', 'ফ্রি দেওয়া, উপহার দেওয়া', 'give for free']] },

{ id: 'directions', ic: '🧭', time: '16:30', zh: '问路', bn: 'পথ জিজ্ঞেস করা', en: 'Asking the way', lines: [
  ['我', '你好，请问附近有银行吗？', 'Nǐ hǎo, qǐngwèn fùjìn yǒu yínháng ma?', 'শুনছেন, কাছাকাছি কোনো ব্যাংক আছে?', 'Hi, is there a bank nearby?'],
  ['路人', '有，一直往前走，到红绿灯往左拐。', 'Yǒu, yìzhí wǎng qián zǒu, dào hónglǜdēng wǎng zuǒ guǎi.', 'আছে, সোজা সামনে যান, সিগন্যালে গিয়ে বাঁয়ে ঘুরুন।', 'Yes, go straight and turn left at the traffic lights.'],
  ['我', '远不远？走路要多久？', 'Yuǎn bu yuǎn? Zǒulù yào duō jiǔ?', 'দূর কি? হেঁটে কতক্ষণ লাগবে?', 'Is it far? How long on foot?'],
  ['路人', '不远，走五分钟就到，在一家咖啡店对面。', 'Bù yuǎn, zǒu wǔ fēnzhōng jiù dào, zài yì jiā kāfēidiàn duìmiàn.', 'দূর না, পাঁচ মিনিট হাঁটলেই পৌঁছে যাবেন, একটা কফির দোকানের উল্টো দিকে।', 'Not far, five minutes’ walk, opposite a café.'],
  ['我', '我是外国人，听不太懂，您能说慢一点儿吗？', 'Wǒ shì wàiguórén, tīng bú tài dǒng, nín néng shuō màn yìdiǎnr ma?', 'আমি বিদেশি, ঠিকমতো বুঝতে পারছি না, একটু আস্তে বলবেন?', 'I’m a foreigner and don’t understand well — could you speak more slowly?'],
  ['路人', '没问题。我带你过去吧，正好顺路。', 'Méi wèntí. Wǒ dài nǐ guòqu ba, zhènghǎo shùnlù.', 'কোনো সমস্যা নেই। আমি নিয়ে যাচ্ছি, আমার পথেই পড়ে।', 'No problem. I’ll take you there — it’s on my way.'] ],
  keys: [['附近', 'fùjìn', 'কাছাকাছি', 'nearby'], ['往左拐', 'wǎng zuǒ guǎi', 'বাঁয়ে ঘোরা', 'turn left'], ['红绿灯', 'hónglǜdēng', 'ট্রাফিক সিগন্যাল', 'traffic lights'], ['对面', 'duìmiàn', 'উল্টো দিকে', 'opposite']] },

{ id: 'bank', ic: '🏦', time: '17:00', zh: '在银行', bn: 'ব্যাংকে', en: 'At the bank', lines: [
  ['我', '你好，我想换钱。', 'Nǐ hǎo, wǒ xiǎng huàn qián.', 'নমস্কার, আমি টাকা ভাঙাতে (মুদ্রা বদল) চাই।', 'Hello, I’d like to exchange money.'],
  ['职员', '请先取个号，在那边等一下。', 'Qǐng xiān qǔ ge hào, zài nàbiān děng yíxià.', 'আগে একটা নম্বর নিন, ওখানে একটু অপেক্ষা করুন।', 'Please take a number first and wait over there.'],
  ['职员', '请问您带护照了吗？换多少？', 'Qǐngwèn nín dài hùzhào le ma? Huàn duōshao?', 'পাসপোর্ট এনেছেন? কত বদলাবেন?', 'Did you bring your passport? How much?'],
  ['我', '带了。我想把一百美元换成人民币。', 'Dài le. Wǒ xiǎng bǎ yìbǎi měiyuán huànchéng rénmínbì.', 'এনেছি। একশো ডলার রেনমিনবিতে বদলাতে চাই।', 'Yes. I’d like to change 100 US dollars into RMB.'],
  ['我', '另外，我的银行卡不能用了，怎么办？', 'Lìngwài, wǒ de yínhángkǎ bù néng yòng le, zěnme bàn?', 'তাছাড়া আমার ব্যাংক কার্ড চলছে না, কী করব?', 'Also, my bank card stopped working — what should I do?'],
  ['职员', '可能过期了，我帮您看看。请输入密码。', 'Kěnéng guòqī le, wǒ bāng nín kànkan. Qǐng shūrù mìmǎ.', 'হয়তো মেয়াদ শেষ, আমি দেখে দিচ্ছি। দয়া করে নিজে পিন দিন।', 'It may have expired; let me check. Please enter your PIN.'] ],
  keys: [['换钱', 'huàn qián', 'মুদ্রা বদল', 'exchange money'], ['取号', 'qǔ hào', 'নম্বর নেওয়া', 'take a number'], ['护照', 'hùzhào', 'পাসপোর্ট', 'passport'], ['密码', 'mìmǎ', 'পাসওয়ার্ড/পিন (কাউকে বলবে না!)', 'password/PIN (never share)']] },

{ id: 'doctor', ic: '🩺', time: '17:40', zh: '看病', bn: 'ডাক্তার দেখানো', en: 'Seeing a doctor', lines: [
  ['医生', '你哪儿不舒服？', 'Nǐ nǎr bù shūfu?', 'তোমার কোথায় অসুবিধা?', 'What’s bothering you?'],
  ['我', '我头疼，嗓子也疼，还有点儿发烧。', 'Wǒ tóuténg, sǎngzi yě téng, hái yǒudiǎnr fāshāo.', 'মাথাব্যথা, গলাও ব্যথা, আর একটু জ্বরও আছে।', 'I have a headache, a sore throat and a slight fever.'],
  ['医生', '这样多长时间了？', 'Zhèyàng duō cháng shíjiān le?', 'কতদিন ধরে এমন?', 'How long has it been like this?'],
  ['我', '从昨天晚上开始的。', 'Cóng zuótiān wǎnshang kāishǐ de.', 'গতকাল রাত থেকে শুরু হয়েছে।', 'Since last night.'],
  ['医生', '你对什么药过敏吗？', 'Nǐ duì shénme yào guòmǐn ma?', 'কোনো ওষুধে অ্যালার্জি আছে?', 'Are you allergic to any medicine?'],
  ['我', '没有。', 'Méiyǒu.', 'না, নেই।', 'No.'],
  ['医生', '是感冒。多喝水，好好休息。这个药一天三次，饭后吃。', 'Shì gǎnmào. Duō hē shuǐ, hǎohǎo xiūxi. Zhège yào yì tiān sān cì, fàn hòu chī.', 'সর্দি-জ্বর। বেশি পানি খাও, ভালো করে বিশ্রাম নাও। এই ওষুধ দিনে তিনবার, খাওয়ার পরে।', 'It’s a cold. Drink plenty of water and rest. Take this three times a day after meals.'] ],
  keys: [['不舒服', 'bù shūfu', 'অসুস্থ বোধ', 'feel unwell'], ['发烧', 'fāshāo', 'জ্বর', 'have a fever'], ['过敏', 'guòmǐn', 'অ্যালার্জি', 'allergic'], ['感冒', 'gǎnmào', 'সর্দি-জ্বর', 'a cold']] },

{ id: 'delivery', ic: '📦', time: '18:30', zh: '取快递', bn: 'পার্সেল নেওয়া', en: 'Picking up a parcel', lines: [
  ['快递员', '喂，你好，你的快递到了。你在家吗？', 'Wéi, nǐ hǎo, nǐ de kuàidì dào le. Nǐ zài jiā ma?', 'হ্যালো, আপনার পার্সেল এসেছে। বাসায় আছেন?', 'Hello, your parcel has arrived. Are you home?'],
  ['我', '我还在路上，大概二十分钟到家。', 'Wǒ hái zài lùshang, dàgài èrshí fēnzhōng dào jiā.', 'আমি এখনো পথে, মোটামুটি বিশ মিনিটে বাসায় পৌঁছাব।', 'I’m still on the way, home in about twenty minutes.'],
  ['快递员', '那我放在门口的快递柜里，好吗？', 'Nà wǒ fàng zài ménkǒu de kuàidìguì li, hǎo ma?', 'তাহলে দরজার কাছের পার্সেল-লকারে রেখে দিই?', 'Then shall I put it in the parcel locker by the entrance?'],
  ['我', '好的，麻烦你了。', 'Hǎo de, máfan nǐ le.', 'ঠিক আছে, কষ্ট দিলাম।', 'OK, sorry for the trouble.'],
  ['快递员', '取件码发到你手机上了。', 'Qǔjiànmǎ fā dào nǐ shǒujī shang le.', 'পার্সেল তোলার কোড আপনার মোবাইলে পাঠিয়ে দিয়েছি।', 'The pickup code has been sent to your phone.'],
  ['我', '收到了，谢谢！', 'Shōudào le, xièxie!', 'পেয়েছি, ধন্যবাদ!', 'Got it, thanks!'] ],
  keys: [['快递', 'kuàidì', 'কুরিয়ার/পার্সেল', 'parcel/courier'], ['喂', 'wéi', 'হ্যালো (ফোনে)', 'hello (phone)'], ['麻烦你了', 'máfan nǐ le', 'কষ্ট দিলাম/ধন্যবাদ', 'sorry for the trouble'], ['收到', 'shōudào', 'পেয়েছি', 'received']] },

{ id: 'haircut', ic: '💈', time: '19:00', zh: '理发', bn: 'চুল কাটা', en: 'Getting a haircut', lines: [
  ['理发师', '您想怎么剪？', 'Nín xiǎng zěnme jiǎn?', 'কীভাবে কাটাতে চান?', 'How would you like it cut?'],
  ['我', '剪短一点儿，旁边短一些，上面不要太短。', 'Jiǎn duǎn yìdiǎnr, pángbiān duǎn yìxiē, shàngmiàn bú yào tài duǎn.', 'একটু ছোট করে দিন, দুই পাশে বেশি ছোট, ওপরে খুব ছোট না।', 'A bit shorter — shorter on the sides, not too short on top.'],
  ['理发师', '要洗头吗？', 'Yào xǐ tóu ma?', 'চুল ধুয়ে দেব?', 'Would you like a wash?'],
  ['我', '要。水别太热。', 'Yào. Shuǐ bié tài rè.', 'হ্যাঁ। পানি যেন বেশি গরম না হয়।', 'Yes. Not too hot, please.'],
  ['理发师', '您看看，这样可以吗？', 'Nín kànkan, zhèyàng kěyǐ ma?', 'দেখুন তো, এমন হলে চলবে?', 'Have a look — is this OK?'],
  ['我', '很好，比以前精神多了！', 'Hěn hǎo, bǐ yǐqián jīngshen duō le!', 'খুব ভালো, আগের চেয়ে অনেক ফিটফাট লাগছে!', 'Great — I look much sharper than before!'] ],
  keys: [['剪', 'jiǎn', 'কাটা (কাঁচি দিয়ে)', 'cut'], ['短', 'duǎn', 'ছোট', 'short'], ['洗头', 'xǐ tóu', 'চুল ধোয়া', 'wash hair'], ['精神', 'jīngshen', 'চনমনে, ফিটফাট', 'smart, lively']] },

{ id: 'evening', ic: '🏠', time: '20:00', zh: '晚上回家', bn: 'সন্ধ্যায় বাসায় ফেরা', en: 'Home in the evening', lines: [
  ['我', '我回来了！', 'Wǒ huílai le!', 'আমি ফিরেছি!', 'I’m home!'],
  ['妈妈', '回来啦！今天累不累？', 'Huílai la! Jīntiān lèi bu lèi?', 'ফিরেছ! আজ ক্লান্ত লাগছে?', 'Welcome back! Tired today?'],
  ['我', '有点儿累，不过考试考得不错。', 'Yǒudiǎnr lèi, búguò kǎoshì kǎo de búcuò.', 'একটু ক্লান্ত, তবে পরীক্ষা ভালো হয়েছে।', 'A little, but the exam went well.'],
  ['妈妈', '太好了！先洗手，马上吃晚饭。', 'Tài hǎo le! Xiān xǐ shǒu, mǎshàng chī wǎnfàn.', 'দারুণ! আগে হাত ধুয়ে নাও, এখনই রাতের খাবার।', 'Great! Wash your hands; dinner is ready soon.'],
  ['爸爸', '吃完饭我们一起看电视吧。', 'Chīwán fàn wǒmen yìqǐ kàn diànshì ba.', 'খাওয়ার পরে চলো একসাথে টিভি দেখি।', 'After dinner let’s watch TV together.'],
  ['我', '我得先写作业，写完再看。', 'Wǒ děi xiān xiě zuòyè, xiěwán zài kàn.', 'আমাকে আগে বাড়ির কাজ করতে হবে, শেষ করে দেখব।', 'I have to do my homework first, then I’ll watch.'] ],
  keys: [['回来', 'huílai', 'ফিরে আসা', 'come back'], ['累', 'lèi', 'ক্লান্ত', 'tired'], ['不过', 'búguò', 'তবে', 'but'], ['得', 'děi', 'করতেই হবে', 'have to']] },

{ id: 'bedtime', ic: '🌙', time: '22:30', zh: '睡觉前', bn: 'ঘুমানোর আগে', en: 'Before bed', lines: [
  ['妈妈', '十点半了，该睡觉了。', 'Shí diǎn bàn le, gāi shuìjiào le.', 'সাড়ে দশটা বেজে গেছে, এখন ঘুমানোর সময়।', 'It’s half past ten — time for bed.'],
  ['我', '我再看一会儿手机。', 'Wǒ zài kàn yíhuìr shǒujī.', 'আর একটু মোবাইল দেখি।', 'I’ll look at my phone a bit longer.'],
  ['妈妈', '别玩儿了，明天还要早起呢。', 'Bié wánr le, míngtiān hái yào zǎo qǐ ne.', 'আর খেলো না, কাল আবার ভোরে উঠতে হবে।', 'Stop playing, you need to get up early tomorrow.'],
  ['我', '好吧。请帮我把闹钟定到六点。', 'Hǎo ba. Qǐng bāng wǒ bǎ nàozhōng dìng dào liù diǎn.', 'আচ্ছা। অ্যালার্মটা ছটায় দিয়ে দাও তো।', 'OK. Please set my alarm for six.'],
  ['妈妈', '定好了。记得关灯。', 'Dìng hǎo le. Jìde guān dēng.', 'দিয়ে দিয়েছি। বাতি নেভাতে ভুলো না।', 'Done. Remember to turn off the light.'],
  ['我', '晚安，妈妈。', 'Wǎn’ān, māma.', 'শুভরাত্রি, মা।', 'Good night, Mom.'],
  ['妈妈', '晚安，做个好梦。', 'Wǎn’ān, zuò ge hǎo mèng.', 'শুভরাত্রি, ভালো স্বপ্ন দেখো।', 'Good night, sweet dreams.'] ],
  keys: [['该…了', 'gāi … le', 'এখন … করার সময়', 'it’s time to …'], ['闹钟', 'nàozhōng', 'অ্যালার্ম ঘড়ি', 'alarm clock'], ['关灯', 'guān dēng', 'বাতি নেভানো', 'turn off the light'], ['晚安', 'wǎn’ān', 'শুভরাত্রি', 'good night']] }
];
// সবসময় কাজে লাগে এমন ছোট বাক্য
window.HSK_DAILY_PHRASES = [
  ['🙏', 'ভদ্রতা', 'Politeness', [['谢谢！', 'Xièxie!', 'ধন্যবাদ!', 'Thank you!'], ['不客气。', 'Bú kèqi.', 'স্বাগতম/কিছু না।', 'You’re welcome.'], ['对不起。', 'Duìbuqǐ.', 'দুঃখিত।', 'Sorry.'], ['没关系。', 'Méi guānxi.', 'ঠিক আছে।', 'It’s OK.'], ['麻烦你了。', 'Máfan nǐ le.', 'কষ্ট দিলাম।', 'Sorry to trouble you.'], ['辛苦了！', 'Xīnkǔ le!', 'অনেক খাটলেন!', 'Thanks for your hard work!']]],
  ['❓', 'না বুঝলে', 'When you don’t understand', [['我听不懂。', 'Wǒ tīng bù dǒng.', 'আমি বুঝতে পারছি না।', 'I don’t understand.'], ['请说慢一点儿。', 'Qǐng shuō màn yìdiǎnr.', 'দয়া করে আস্তে বলুন।', 'Please speak slowly.'], ['请再说一遍。', 'Qǐng zài shuō yí biàn.', 'আরেকবার বলুন।', 'Please say it again.'], ['这个用中文怎么说？', 'Zhège yòng Zhōngwén zěnme shuō?', 'এটা চীনা ভাষায় কীভাবে বলে?', 'How do you say this in Chinese?'], ['你能写下来吗？', 'Nǐ néng xiě xialai ma?', 'লিখে দিতে পারবেন?', 'Can you write it down?']]],
  ['🤝', 'পরিচয়', 'Introductions', [['我叫……', 'Wǒ jiào …', 'আমার নাম …', 'My name is …'], ['我是孟加拉国人。', 'Wǒ shì Mèngjiālāguó rén.', 'আমি বাংলাদেশি।', 'I’m from Bangladesh.'], ['认识你很高兴。', 'Rènshi nǐ hěn gāoxìng.', 'তোমার সাথে পরিচিত হয়ে ভালো লাগল।', 'Nice to meet you.'], ['我在学中文。', 'Wǒ zài xué Zhōngwén.', 'আমি চীনা ভাষা শিখছি।', 'I’m learning Chinese.'], ['加个微信吧。', 'Jiā ge Wēixìn ba.', 'চলো উইচ্যাটে যুক্ত হই।', 'Let’s add each other on WeChat.']]],
  ['🆘', 'জরুরি অবস্থা', 'Emergencies', [['救命！', 'Jiùmìng!', 'বাঁচাও!', 'Help!'], ['我迷路了。', 'Wǒ mílù le.', 'আমি পথ হারিয়ে ফেলেছি।', 'I’m lost.'], ['我的钱包丢了。', 'Wǒ de qiánbāo diū le.', 'আমার মানিব্যাগ হারিয়ে গেছে।', 'I lost my wallet.'], ['请叫救护车！', 'Qǐng jiào jiùhùchē!', 'অ্যাম্বুলেন্স ডাকুন!', 'Call an ambulance!'], ['厕所在哪儿？', 'Cèsuǒ zài nǎr?', 'টয়লেট কোথায়?', 'Where’s the toilet?']]]
];
