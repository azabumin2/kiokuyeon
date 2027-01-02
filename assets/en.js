// English for the member registration page (join/index.html only; the admin screen stays Japanese / Korean).
// Load after fields.js and before common.js. tools/test_join_en.mjs fails when a text has no English.
(function () {
  'use strict';

  // ---------- Screen texts, by the keys used in common.js and member.js ----------
  const TEXT = {
    // common.js
    login: 'Sign up / log in with Google', logout: 'Log out', save: 'Save', cancel: 'Cancel', back: 'Back', edit: 'Edit', delete: 'Delete', search: 'Search',
    loading: 'Loading…', saved: 'Saved.', error: 'Something went wrong. Please try again in a little while.', denied: 'You do not have permission to do this.',
    notConfigured: 'Firebase settings (assets/firebase-config.js) have not been entered yet.',
    female: 'Woman', male: 'Man', age: 'Age', ageAuto: 'Age (calculated automatically)', required: 'Required', requiredMissing: 'Please fill in the required fields: ',
    photo: 'Photos', photoPick: 'Choose a photo (JPEG or PNG)', photoRemove: 'Remove photo', photo1: 'Photo 1 (main)', photo2: 'Photo 2', photoZoom: 'View larger photo',
    familyAdd: '+ Add a family member', familyRemove: 'Remove this row', close: 'Close', photoBad: 'Please choose a JPEG or PNG image (up to 20 MB).',
    confirmDelete: 'This cannot be undone. Delete it?',
    st_submitted: 'Received (waiting for review)', st_reviewing: 'Under review', st_returned: 'Changes requested', st_approved: 'Registration complete', st_rejected: 'Not accepted',
    loginMicrosoft: 'Log in with Microsoft / Outlook',
    authBadEmail: 'Please enter a valid email address.', authWrongPw: 'The email address or password is incorrect.',
    authInUse: 'This email address is already registered. Please log in or reset your password. (If you signed up with Google, use the Google button.)',
    authWeakPw: 'Your password must be at least 8 characters long.', authTooMany: 'Too many attempts. Please try again later.',
    authOtherMethod: 'This email address is registered with another sign-in method (Google, email, etc.). Please log in the way you first signed up.',
    authNotEnabled: 'This sign-in method is not available yet.', authNetwork: 'Connection failed. Please check your internet connection.',
    // member.js
    pageTitle: 'Member registration | 기억・연 Kiokuyeon (未来結婚情報)',
    brand: '기억・연 Kiokuyeon', tagline: 'Korea–Japan marriage consultation',
    heroTitle: 'Member registration & login', heroText: 'After you register, our staff will review your details and contact you.',
    pt1: 'Only seven fields are required. You can add the rest later', pt2: 'Our service is completely free of charge for women members', pt3: 'Your profile is never listed for other members to browse',
    nationOnly: 'We are sorry. Our service is currently open to Japanese and Korean nationals only, so we cannot accept your registration.',
    eligible: 'Our service is currently open to Japanese and Korean nationals only. We do not accept membership applications from people of other nationalities living outside Japan and Korea.',
    inApp: 'You cannot log in with Google inside this app’s built-in browser. Please register with your email address below, or open this page in Safari or Chrome.',
    openBrowser: 'Open in your usual browser',
    langAsk: '2. How well do you speak Korean? (optional)', langAskM: '2. How well do you speak Japanese? (optional)',
    interpNote: 'It is fine if you do not speak it. A professional interpreter joins every online meeting free of charge.',
    secNeed: '1. Required (6 fields)', secMore: '3. More about you (optional)',
    secMoreNote: 'You can register without filling these in, and add them later until our staff start their review.',
    draftNote: 'What you type is saved automatically on this device (except photos). It is kept for 7 days or until you log out.',
    draftBack: 'We have restored what you entered last time.', draftResume: 'Continue where you left off',
    fieldMissing: 'Please fill this in', fieldBad: 'Please check what you entered',
    moreLater: 'Adding more to your profile helps us introduce someone who suits you.', addMore: 'Add to my profile',
    orEmail: 'or with your email address', emailNote: 'You can use any email address, such as Gmail, Outlook or Yahoo.',
    emailLogin: 'Log in with email', emailSignUp: 'Sign up with email', emailAddr: 'Email address',
    pw: 'Password', pwNew: 'Password (at least 8 characters)', pwAgain: 'Password (again)', pwMismatch: 'The two passwords do not match.',
    pwForgot: 'Forgot your password?', pwForgotHint: 'Please enter your email address first, then press this again.',
    pwResetSent: 'If this address is registered, we have sent an email to reset your password. Please check your inbox.',
    toSignUp: 'New here? Sign up with email', toLogin: 'Already registered? Back to login',
    verifyTitle: 'Confirm your email address', verifyText1: 'We have sent a confirmation email to ', verifyText2: '. Open the link in that email, then press “I have confirmed it” below.',
    verifySpam: 'If you cannot find the email, please check your spam folder.', verifyDone: 'I have confirmed it', verifyResend: 'Send the email again',
    verifySent: 'We have sent the confirmation email again.', verifyNotYet: 'Your address is not confirmed yet. Please open the link in the email.',
    privacyNote: 'Only you and our staff can see your registration. It is never made public to other members.',
    chooseGender: 'Please choose your registration type', femaleReg: 'Register as a woman', maleReg: 'Register as a man',
    formTitle: 'Profile registration', formIntro: 'You can register with just the seven required fields.',
    consent: 'I agree that the personal information I enter will be used to provide the marriage consultation service (review by staff, contacting me, and introducing partners).',
    privacyTitle: 'Handling of personal information', consentMissing: 'Your consent to the handling of personal information is required.',
    submit: 'Register', resubmit: 'Save changes and submit again',
    myStatus: 'Registration status', submittedAt: 'Last updated', staffNote: 'Request from our staff', editMine: 'Edit my registration',
    lockedNote: 'To change your registration, please contact our staff.', thanks: 'Thank you for registering. Our staff will contact you.',
    adminLink: 'Staff page', siteHome: 'Home page', signedInAs: 'Logged in as: ',
    tabMine: 'My registration', tabAsk: 'Questions & consultation', tabIntros: 'Introductions',
    askTitle: 'Ask our staff / book a consultation',
    askIntro: 'Send us questions, book a consultation or report a problem here. Our staff will reply on this page.',
    newAsk: 'New message', kind: 'Type', subject: 'Subject', body: 'Message', bookDate: 'Preferred date', bookTime: 'Preferred time (Japan / Korea time)', bookMethod: 'How to meet',
    send: 'Send', sent: 'Sent. Please wait for a reply from our staff.', bodyMissing: 'Please enter your message.', bookingMissing: 'Please choose a preferred date and how to meet.',
    myAsks: 'Your messages so far', noAsks: 'You have not sent any messages yet.', staffReply: 'Reply from our staff', waitingReply: 'Our staff are looking into it.',
    reportAbout: 'Report this introduction',
    introsTitle: 'Introductions from our staff',
    introsIntro: 'Contact details are not shown. When both of you choose “I’d like to meet”, our staff will arrange the date and other details.',
    noIntros: 'There are no introductions at the moment.', introsAfterApproval: 'You can receive introductions once your registration is complete.',
    staffComment: 'From our staff', myAnswer: 'Your answer', sayYes: 'I’d like to meet', sayNo: 'Not this time',
    confirmYes: 'Answer “I’d like to meet”? You cannot change your answer afterwards.', confirmNo: 'Decline this introduction? You cannot change your answer afterwards.',
    answered: 'Your answer has been sent.', introClosed: 'This introduction has ended', introAt: 'Introduced on', partner: 'Partner',
    suspendedTitle: 'Your account is suspended', suspendedText: 'This account cannot be used at the moment. Please contact our staff for details.',
  };

  // ---------- Field labels and choices, by their Japanese label ----------
  // 'path/label' wins over 'label' where one Japanese word needs different English.
  const LABEL = {
    // sections
    '基本情報': 'Basic information', '連絡先': 'Contact details', 'プロフィール': 'Profile', '自己PR': 'About me', '家族構成': 'Family', '結婚・お相手に関する希望': 'Hopes for marriage and partner',
    '興味・一問一答': 'Interests and Q&A', '言語': 'Language',
    // basic
    '氏名': 'Full name', '英文氏名（姓）': 'Family name in English (as in passport)', '英文氏名（名）': 'Given name in English (as in passport)', '生年月日': 'Date of birth',
    'お住まいの地域（都道府県・市区町村）': 'Where you live (country, prefecture or state, city)', 'birthOrder/続柄': 'Birth order', '出身地': 'Place of birth', '国籍': 'Nationality', 'nationality/日本': 'Japanese', 'nationality/韓国': 'Korean', 'その他の国籍': 'Other nationality',
    '長男': 'Eldest son', '次男': 'Second son', '三男': 'Third son', '四男以降': 'Fourth son or later', '長女': 'Eldest daughter', '次女': 'Second daughter', '三女': 'Third daughter', '四女以降': 'Fourth daughter or later',
    // contact
    'メールアドレス': 'Email address', '電話番号': 'Phone number', 'LINE ID': 'LINE ID', 'カカオトークID': 'KakaoTalk ID', '希望する連絡手段': 'Preferred way to contact you',
    'LINE': 'LINE', 'カカオトーク': 'KakaoTalk', 'メール': 'Email', '電話': 'Phone', 'その他': 'Other',
    // profile
    '身長（cm）': 'Height (cm)', '体重（kg）': 'Weight (kg)', '血液型': 'Blood type', 'A': 'A', 'B': 'B', 'AB': 'AB', 'O': 'O', '不明': 'Unknown',
    '視力（例：矯正 右1.0 左1.0）': 'Eyesight (e.g. corrected, right 1.0, left 1.0)', '最終学歴': 'Highest education', '免許・資格': 'Licences and qualifications', '勤め先': 'Employer', '就業状況': 'Employment status',
    '会社員・公務員': 'Company employee / public servant', '自営業': 'Self-employed', 'パート・アルバイト': 'Part-time', '就業していない': 'Not working', '職種・仕事内容': 'Job and duties',
    '雇用形態': 'Type of employment', '正社員': 'Permanent employee', '公務員': 'Public servant', '契約社員': 'Contract employee', '派遣社員': 'Agency worker', '経営者・役員': 'Business owner / executive', '個人事業主': 'Sole proprietor',
    '勤務地': 'Place of work', '休日': 'Days off', '月': 'Mon', '火': 'Tue', '水': 'Wed', '木': 'Thu', '金': 'Fri', '土': 'Sat', '日': 'Sun', '祝日': 'Public holidays', '不定休': 'Irregular',
    '年収（万円）': 'Annual income (in units of 10,000 yen; e.g. 400 = ¥4,000,000)', '年収（万ウォン）': 'Annual income (in units of 10,000 won; e.g. 5000 = ₩50,000,000)',
    '婚姻歴': 'Previous marriage', 'marital/なし': 'Never married', '離婚': 'Divorced', '死別': 'Widowed', '婚姻期間（婚姻歴がある場合）': 'Length of marriage (if previously married)',
    '子ども': 'Children', 'children/なし': 'None', 'あり': 'Yes', '子どもの人数（いる場合）': 'Number of children (if any)', '子どもの年齢（いる場合。例：12歳・8歳）': 'Ages of children (if any; e.g. 12 and 8)',
    '子どもとの同居（いる場合）': 'Living with your children (if any)', '同居している': 'Living together', '別居している': 'Living apart', '一部の子どもと同居': 'Living with some of them',
    '喫煙': 'Smoking', '飲酒': 'Drinking', 'しない': 'No', 'ときどき': 'Sometimes', '日常的': 'Regularly', '本人の信仰（任意）': 'Your religion (optional)', '親の信仰（任意）': 'Your parents’ religion (optional)',
    '本人の資産（例：家屋あり）': 'Your assets (e.g. own a home)', '家族の資産（例：家屋あり）': 'Family assets (e.g. own a home)', 'オンラインお見合い': 'Online meeting', '可能': 'Possible', '要相談': 'Need to discuss', '不可': 'Not possible',
    'ご本人の性格（ひとこと）': 'Your personality (in a few words)', '趣味': 'Hobbies',
    // about me
    '【性格】': 'Personality', '【仕事】': 'Work', '【趣味・休日】': 'Hobbies and days off', '【結婚観】': 'Views on marriage', 'そのほか・スタッフへの伝言': 'Anything else / message to our staff',
    '周りの人からどんな性格と言われますか？大切にしていることもお書きください。': 'How do people around you describe you? Please also write what matters to you.',
    'お仕事の内容、やりがい、これからの目標など。': 'What you do, what you enjoy about it, and your goals.',
    '好きなこと、休日の過ごし方、お相手と一緒にしたいことなど。': 'What you like, how you spend days off, and what you would like to do with your partner.',
    '理想の夫婦・家庭、家事や仕事の分担、子どもについての考えなど。': 'The kind of marriage and home you hope for, sharing housework and work, and your thoughts on children.',
    // family
    'ご家族': 'Your family', '「家族を追加」を押して、お一人ずつご入力ください。お名前は不要です。': 'Press “Add a family member” and enter one person at a time. Names are not needed.',
    '父親の状況': 'Father', '母親の状況': 'Mother', '健在': 'Living', 'fatherStatus/死別': 'Deceased', 'motherStatus/死別': 'Deceased', '回答しない': 'Prefer not to say', 'きょうだい構成（例：姉1人、弟1人）': 'Siblings (e.g. one older sister, one younger brother)',
    'rel/続柄': 'Relationship', '父': 'Father', '母': 'Mother', '兄': 'Older brother', '姉': 'Older sister', '弟': 'Younger brother', '妹': 'Younger sister', '祖父': 'Grandfather', '祖母': 'Grandmother', '子': 'Child',
    '生年（西暦）': 'Year of birth', '職業': 'Occupation', '居住地': 'Where they live', '状況': 'Status', '同居': 'Living together', '別居': 'Living apart', '他界': 'Deceased',
    '既婚/未婚': 'Married / single', '既婚': 'Married', '未婚': 'Single', '婚約中': 'Engaged', '親権・その他': 'Custody / other notes',
    // marriage
    '希望する結婚時期': 'When you hope to marry', '国際結婚についての考え': 'Your thoughts on international marriage', '希望する相手の性格・価値観': 'Personality and values you hope for in a partner',
    '希望する相手の年齢（下限）': 'Partner’s age (from)', '希望する相手の年齢（上限）': 'Partner’s age (to)', '希望する相手の身長（cm以上）': 'Partner’s height (at least, cm)',
    '相手の婚姻歴（離婚・死別）': 'If your partner was married before', 'あっても可': 'That is fine', 'ない方を希望': 'Prefer never married',
    '相手に子どもがいる場合': 'If your partner has children', '子どもがいても可': 'That is fine', '別居している子どもなら可': 'Fine if the children live elsewhere', '子どもがいない方を希望': 'Prefer no children',
    '相手の子どもの年齢（何歳まで可）': 'Age of partner’s children (up to)', '希望する相手の年収（例：400万円以上）': 'Partner’s annual income (e.g. ¥4,000,000 or more)',
    '希望する相手の学歴': 'Partner’s education', '特に希望なし': 'No preference', '高校卒以上': 'High school or above', '専門・短大卒以上': 'Vocational / junior college or above', '大学卒以上': 'University or above', '大学院卒': 'Graduate school',
    '希望する相手の地域': 'Where you would like your partner to live', '相手のたばこ': 'If your partner smokes', 'prefSmoking/不可': 'Prefer a non-smoker',
    '子ども（結婚後の希望）': 'Children after marriage', '欲しい': 'I would like children', 'どちらでもよい': 'Either is fine', '希望しない': 'I do not want children', '相談して決めたい': 'Decide together',
    '相手の家族との同居': 'Living with your partner’s family', 'こだわらない': 'No preference', '将来的には考えてもよい': 'Could consider it in the future', '難しい': 'Difficult',
    '結婚後の自分の親との同居': 'Living with your own parents after marriage', '無': 'No', '有': 'Yes',
    '共働き': 'Both working after marriage', '働いてほしい': 'I would like my partner to work', '家庭に入ってほしい': 'I would like my partner to stay at home', '働きたい': 'I would like to work', '家庭に入りたい': 'I would like to stay at home',
    '婿養子': 'Husband joining the wife’s family register (婿養子)', '拒否': 'No', '可': 'Possible', 'sonInLaw/不要': 'Not needed', '希望': 'Hoped for',
    '結婚後の居住希望': 'Where you hope to live after marriage', '日本': 'Japan', '韓国': 'South Korea', '結婚後の移住': 'Moving abroad after marriage', '移住を希望': 'I would like to move', '条件次第': 'Depends on the conditions',
    '移住の予定なし': 'No plans to move', '未定': 'Undecided', '生活習慣・宗教行事で配慮してほしいこと（任意）': 'Customs or religious practices to consider (optional)',
    // interests
    '興味': 'Interests', '当てはまるものを押してください。もう一度押すと取り消せます。': 'Tap the one that applies. Tap again to clear it.',
    '大いに興味がある': 'Very interested', '多少興味がある': 'Somewhat interested', '興味がない': 'Not interested',
    'パソコン・インターネット': 'Computers / internet', '旅行': 'Travel', 'グルメ': 'Good food', 'ショッピング': 'Shopping', 'お祭り': 'Festivals', '映画鑑賞': 'Movies', 'カメラ': 'Photography', '演劇': 'Theatre', '絵画・彫刻': 'Painting / sculpture',
    'ガーデニング': 'Gardening', 'テニス': 'Tennis', 'スキー・スノーボード': 'Skiing / snowboarding', 'サッカー': 'Football (soccer)', 'ドライブ': 'Driving', '投資・資産運用': 'Investing', '楽器演奏': 'Playing music', 'カラオケ': 'Karaoke', '野球': 'Baseball',
    'ゴルフ': 'Golf', '釣り': 'Fishing', 'キャンプ・バーベキュー': 'Camping / barbecue', '賭け事': 'Gambling',
    '一問一答': 'Questions and answers', '大好き': 'Love it', '好きでも嫌いでもない': 'Neither like nor dislike it', '嫌い': 'Dislike it',
    '運勢や占い、縁起についてあなたは': 'When it comes to fortune-telling and luck, I', '非常に気にする': 'care a lot', '多少気にする': 'care a little', '全く気にしない': 'do not care at all',
    '映画やドラマ、演劇を見たり、小説を読んだりすると': 'When I watch a film, drama or play, or read a novel, I', 'よく涙が出る': 'often cry', 'たまに涙の出ることもある': 'sometimes cry', '涙が出ることはない': 'never cry',
    '言いづらいことを人に伝えるときあなたは': 'When I have something difficult to say, I', '直接話す': 'say it in person', '他人に仲介を頼む': 'ask someone to help pass it on', '手紙やメールで伝える': 'write a letter or message',
    'お気に入りのレストランに行ったところ行列が、さてあなたは': 'When there is a queue at my favourite restaurant, I', '行列に並んで気長に待つ': 'wait patiently', '少々の時間だったら並ぶ': 'wait if it is short', '並ぶのは好きではないのであきらめる': 'give up, as I do not like queuing',
    '買い物をするとき': 'When I shop, I', '慎重に選ぶ': 'choose carefully', '多少考える': 'think about it a little', '衝動買いをしがちだ': 'tend to buy on impulse',
    '服装は': 'My style of clothing is', 'どちらかというと派手好き': 'on the bright side', 'どちらかというと地味好き': 'on the quiet side', '一般的': 'ordinary',
    'オシャレに': 'As for dressing up, I', '大変気をつかう': 'pay a lot of attention', 'ある程度気をつかう': 'pay some attention', '無頓着なほうだ': 'do not mind much',
    'ペットを飼うのは': 'Having pets', '寺社や名所・旧跡を観て歩くことが': 'Visiting temples, shrines and historic places',
    '結婚記念日や誕生日などの記念日を': 'Wedding anniversaries, birthdays and other special days', '大変重視する': 'matter a lot to me', 'ある程度重視する': 'matter to some extent', 'あまり気にしない': 'do not matter much',
    '女性は': 'I think women', 'おおいに社会に出るべきである': 'should be active in society', 'できるだけ家庭を守るべきである': 'should take care of the home as much as possible', '相手しだいである': 'should decide with their partner',
    '男性は': 'I think men', '仕事中心に取り組むべきである': 'should focus on work', '家族や家庭を大事にすべきである': 'should put family and home first', '仕事と家庭を両立させるよう努力すべきである': 'should try to balance work and home',
    // language
    '韓国語のレベル': 'Korean level', '日本語のレベル': 'Japanese level', '未学習': 'Never studied', '初級': 'Beginner', '中級': 'Intermediate', '上級': 'Advanced',
    '翻訳アプリの利用': 'Using a translation app', '必要': 'Needed', '必要に応じて': 'When needed', 'translation/不要': 'Not needed',
    // messages and introductions
    '1対1のお問い合わせ': 'Question to our staff', '相談の予約': 'Book a consultation', '通報（不適切な連絡など）': 'Report (inappropriate contact, etc.)', '来店': 'Visit our office', 'ビデオ通話': 'Video call',
    '回答待ち': 'Waiting for your answer', '会ってみたい': 'I’d like to meet', '見送り': 'Not this time', 'スタッフが確認': 'Handled by staff',
  };

  // Adds .en next to every .ja below node; returns the labels that have no English.
  function apply(node, scope, missing) {
    if (!node || typeof node !== 'object') return missing;
    const at = node.k || scope;
    if (typeof node.ja === 'string') {
      const hit = LABEL[at + '/' + node.ja] || LABEL[node.ja];
      if (hit) node.en = hit; else { node.en = node.ja; missing.push(at + '/' + node.ja); }
    }
    Object.values(node).forEach((v) => apply(v, at, missing));
    return missing;
  }
  const K = window.KF;
  const missing = apply([K.SECTIONS, K.FAMILY, K.INQUIRY_KINDS, K.BOOKING_METHODS, K.RESP], '', []);
  window.KC_EN = { TEXT, missing };
})();
