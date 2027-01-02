// Field definitions shared by the member registration screen and the admin screen.
// Each value is stored as a stable code; labels are shown in Japanese or Korean.
(function () {
  'use strict';
  const o = (code, ja, ko) => ({ code, ja, ko });
  const YESNO_CHECK = [o('unchecked', '未確認', '미확인'), o('checking', '確認中', '확인 중'), o('ok', '確認済み', '확인 완료'), o('recheck', '要再確認', '재확인 필요'), o('na', '対象外', '해당 없음')];
  const HABIT = [o('no', 'しない', '안 함'), o('sometimes', 'ときどき', '가끔'), o('daily', '日常的', '자주')];
  const PARENT = [o('alive', '健在', '생존'), o('deceased', '死別', '사별'), o('unknown', '不明', '모름'), o('noanswer', '回答しない', '응답 안 함')];

  const DISCUSS = o('discuss', '相談して決めたい', '상의해서 결정');
  const DAYS = [o('mon', '月', '월'), o('tue', '火', '화'), o('wed', '水', '수'), o('thu', '木', '목'), o('fri', '金', '금'), o('sat', '土', '토'), o('sun', '日', '일'), o('hol', '祝日', '공휴일'), o('irregular', '不定休', '비정기')];

  // One row per family member (type 'family').
  const FAMILY = [
    { k: 'rel', ja: '続柄', ko: '관계', type: 'select', opts: [o('father', '父', '아버지'), o('mother', '母', '어머니'), o('ob', '兄', '형·오빠'), o('os', '姉', '누나·언니'), o('yb', '弟', '남동생'), o('ys', '妹', '여동생'), o('gf', '祖父', '할아버지'), o('gm', '祖母', '할머니'), o('child', '子', '자녀'), o('other', 'その他', '기타')] },
    { k: 'year', ja: '生年（西暦）', ko: '출생 연도', type: 'number', min: 1900, max: 2100 },
    { k: 'job', ja: '職業', ko: '직업', type: 'text', max: 60 },
    { k: 'edu', ja: '最終学歴', ko: '최종 학력', type: 'text', max: 60 },
    { k: 'place', ja: '居住地', ko: '거주지', type: 'text', max: 60 },
    { k: 'living', ja: '状況', ko: '상황', type: 'select', opts: [o('together', '同居', '동거'), o('apart', '別居', '별거（따로 삶）'), o('deceased', '他界', '작고')] },
    { k: 'married', ja: '既婚/未婚', ko: '기혼/미혼', type: 'select', opts: [o('yes', '既婚', '기혼'), o('no', '未婚', '미혼'), o('engaged', '婚約中', '약혼 중')] },
    { k: 'note', ja: '親権・その他', ko: '친권·기타', type: 'text', max: 100 },
  ];

  // Interest topics, each graded high / some / none (type 'grades').
  const LEVELS = [o('high', '大いに興味がある', '매우 관심 있음'), o('some', '多少興味がある', '조금 관심 있음'), o('none', '興味がない', '관심 없음')];
  const TOPICS = [
    o('pc', 'パソコン・インターネット', '컴퓨터·인터넷'), o('travel', '旅行', '여행'), o('gourmet', 'グルメ', '맛집'), o('shopping', 'ショッピング', '쇼핑'),
    o('festival', 'お祭り', '축제'), o('movie', '映画鑑賞', '영화 감상'), o('camera', 'カメラ', '카메라'), o('theater', '演劇', '연극'),
    o('art', '絵画・彫刻', '그림·조각'), o('garden', 'ガーデニング', '원예'), o('tennis', 'テニス', '테니스'), o('ski', 'スキー・スノーボード', '스키·스노보드'),
    o('soccer', 'サッカー', '축구'), o('drive', 'ドライブ', '드라이브'), o('invest', '投資・資産運用', '투자·자산 운용'), o('music', '楽器演奏', '악기 연주'),
    o('karaoke', 'カラオケ', '노래방'), o('baseball', '野球', '야구'), o('golf', 'ゴルフ', '골프'), o('fishing', '釣り', '낚시'),
    o('camp', 'キャンプ・バーベキュー', '캠핑·바비큐'), o('gamble', '賭け事', '내기·도박'),
  ];

  // Question and answer list (type 'qa').
  const q = (code, ja, ko, ...a) => ({ code, ja, ko, a });
  const LIKE = [o('1', '大好き', '아주 좋아함'), o('2', '好きでも嫌いでもない', '좋지도 싫지도 않음'), o('3', '嫌い', '싫어함')];
  const QA = [
    q('luck', '運勢や占い、縁起についてあなたは', '운세나 점, 길흉에 대해 나는', o('1', '非常に気にする', '매우 신경 씀'), o('2', '多少気にする', '조금 신경 씀'), o('3', '全く気にしない', '전혀 신경 쓰지 않음')),
    q('tears', '映画やドラマ、演劇を見たり、小説を読んだりすると', '영화·드라마·연극을 보거나 소설을 읽으면', o('1', 'よく涙が出る', '자주 눈물이 남'), o('2', 'たまに涙の出ることもある', '가끔 눈물이 날 때도 있음'), o('3', '涙が出ることはない', '눈물이 나는 일은 없음')),
    q('hard', '言いづらいことを人に伝えるときあなたは', '말하기 어려운 것을 전할 때 나는', o('1', '直接話す', '직접 말함'), o('2', '他人に仲介を頼む', '다른 사람에게 부탁함'), o('3', '手紙やメールで伝える', '편지나 메일로 전함')),
    q('queue', 'お気に入りのレストランに行ったところ行列が、さてあなたは', '좋아하는 식당에 갔는데 줄이 길다면 나는', o('1', '行列に並んで気長に待つ', '줄을 서서 느긋하게 기다림'), o('2', '少々の時間だったら並ぶ', '잠깐이면 기다림'), o('3', '並ぶのは好きではないのであきらめる', '줄 서기가 싫어서 포기함')),
    q('buy', '買い物をするとき', '물건을 살 때', o('1', '慎重に選ぶ', '신중하게 고름'), o('2', '多少考える', '조금 생각함'), o('3', '衝動買いをしがちだ', '충동구매를 하는 편')),
    q('clothes', '服装は', '옷차림은', o('1', 'どちらかというと派手好き', '화려한 편을 좋아함'), o('2', 'どちらかというと地味好き', '수수한 편을 좋아함'), o('3', '一般的', '보통')),
    q('fashion', 'オシャレに', '멋 내기에', o('1', '大変気をつかう', '매우 신경 씀'), o('2', 'ある程度気をつかう', '어느 정도 신경 씀'), o('3', '無頓着なほうだ', '무관심한 편')),
    q('pet', 'ペットを飼うのは', '반려동물을 키우는 것은', ...LIKE),
    q('temple', '寺社や名所・旧跡を観て歩くことが', '절이나 명소·유적을 둘러보는 것이', ...LIKE),
    q('anniv', '結婚記念日や誕生日などの記念日を', '결혼기념일이나 생일 같은 기념일을', o('1', '大変重視する', '매우 중시함'), o('2', 'ある程度重視する', '어느 정도 중시함'), o('3', 'あまり気にしない', '별로 신경 쓰지 않음')),
    q('women', '女性は', '여성은', o('1', 'おおいに社会に出るべきである', '적극적으로 사회에 나가야 한다'), o('2', 'できるだけ家庭を守るべきである', '되도록 가정을 지켜야 한다'), o('3', '相手しだいである', '상대에 따라 다르다')),
    q('men', '男性は', '남성은', o('1', '仕事中心に取り組むべきである', '일을 중심으로 해야 한다'), o('2', '家族や家庭を大事にすべきである', '가족과 가정을 소중히 해야 한다'), o('3', '仕事と家庭を両立させるよう努力すべきである', '일과 가정을 함께 지키도록 노력해야 한다')),
  ];

  // Two entries may share one key when the choices differ by gender (g: 'm' / 'f').
  // legacy: shown in the form only when it already has a value (replaced by a newer field).
  // hint: guide text under the label; rows: height of a text area.
  // g: 'f' = women only, 'm' = men only. lab: per-gender label override.
  // Older profiles hold the nationality as typed text, e.g. 日本 / 대한민국 / Korean.
  function nationCode(v) {
    const s = String(v).trim().toLowerCase();
    if (/^(日本(国|人|国籍|籍)?|일본(인|국적)?|japan(ese)?)$/.test(s)) return 'japan';
    if (/^((大韓民国|韓国)(人|国籍|籍)?|(대한민국|한국)(인|국적)?|(south |republic of )?korean?)$/.test(s)) return 'korea';
    return v;
  }
  const SECTIONS = [
    { id: 'basic', ja: '基本情報', ko: '기본 정보', fields: [
      { k: 'name', ja: '氏名', ko: '성명', type: 'text', max: 100, req: true },
      { k: 'latinSurname', ja: '英文氏名（姓）', ko: '영문 성명（성）', type: 'text', max: 80 },
      { k: 'latinGivenName', ja: '英文氏名（名）', ko: '영문 성명（이름）', type: 'text', max: 80 },
      { k: 'birth', ja: '生年月日', ko: '생년월일', type: 'date', req: true },
      { k: 'region', ja: 'お住まいの地域（都道府県・市区町村）', ko: '거주 지역（시·도, 시·군·구）', type: 'text', max: 80, req: true },
      { k: 'birthOrder', g: 'm', ja: '続柄', ko: '형제 순서', type: 'select', opts: [o('1', '長男', '장남'), o('2', '次男', '차남'), o('3', '三男', '삼남'), o('4', '四男以降', '사남 이하')] },
      { k: 'birthOrder', g: 'f', ja: '続柄', ko: '자매 순서', type: 'select', opts: [o('1', '長女', '장녀'), o('2', '次女', '차녀'), o('3', '三女', '삼녀'), o('4', '四女以降', '사녀 이하')] },
      { k: 'birthplace', ja: '出身地', ko: '출신지', type: 'text', max: 80 },
      // Only Japanese and Korean nationals may register (member.js and firestore.rules refuse the rest). Was free text until 2027-01-02.
      { k: 'nationality', ja: '国籍', ko: '국적', type: 'select', req: true, parse: nationCode, opts: [o('japan', '日本', '일본'), o('korea', '韓国', '한국'), o('other', 'その他の国籍', '그 밖의 국적')] },
    ]},
    { id: 'contact', ja: '連絡先', ko: '연락처', fields: [
      { k: 'email', ja: 'メールアドレス', ko: '이메일', type: 'email', max: 254, req: true },
      { k: 'phone', ja: '電話番号', ko: '전화번호', type: 'tel', max: 40 },
      { k: 'line', ja: 'LINE ID', ko: 'LINE ID', type: 'text', max: 100 },
      { k: 'kakao', ja: 'カカオトークID', ko: '카카오톡 ID', type: 'text', max: 100, g: 'm' },
      { k: 'contactChannel', ja: '希望する連絡手段', ko: '희망 연락 방법', type: 'select', opts: [o('line', 'LINE', 'LINE'), o('kakao', 'カカオトーク', '카카오톡'), o('email', 'メール', '이메일'), o('phone', '電話', '전화'), o('other', 'その他', '기타')] },
    ]},
    { id: 'profile', ja: 'プロフィール', ko: '프로필', fields: [
      { k: 'height', ja: '身長（cm）', ko: '키（cm）', type: 'number', min: 100, max: 250, req: true },
      { k: 'weightKg', ja: '体重（kg）', ko: '체중（kg）', type: 'number', min: 20, max: 300 },
      { k: 'bloodType', ja: '血液型', ko: '혈액형', type: 'select', opts: [o('A', 'A', 'A'), o('B', 'B', 'B'), o('AB', 'AB', 'AB'), o('O', 'O', 'O'), o('unknown', '不明', '모름')] },
      { k: 'vision', ja: '視力（例：矯正 右1.0 左1.0）', ko: '시력（예: 교정 우 1.0 좌 1.0）', type: 'text', max: 60 },
      { k: 'highestEducation', ja: '最終学歴', ko: '최종 학력', type: 'text', max: 80 },
      { k: 'licenses', ja: '免許・資格', ko: '면허·자격', type: 'text', max: 200 },
      { k: 'employer', ja: '勤め先', ko: '근무처', type: 'text', max: 100 },
      { k: 'employmentStatus', ja: '就業状況', ko: '취업 상황', type: 'select', req: true, opts: [o('employed', '会社員・公務員', '회사원·공무원'), o('self', '自営業', '자영업'), o('parttime', 'パート・アルバイト', '파트타임·아르바이트'), o('none', '就業していない', '무직'), o('other', 'その他', '기타')] },
      { k: 'jobDetails', ja: '職種・仕事内容', ko: '직종·업무 내용', type: 'text', max: 180 },
      { k: 'contractType', ja: '雇用形態', ko: '고용 형태', type: 'select', opts: [o('regular', '正社員', '정규직'), o('public', '公務員', '공무원'), o('contract', '契約社員', '계약직'), o('dispatch', '派遣社員', '파견직'), o('part', 'パート・アルバイト', '파트타임·아르바이트'), o('owner', '経営者・役員', '경영자·임원'), o('self', '個人事業主', '개인사업자'), o('other', 'その他', '기타')] },
      { k: 'workplace', ja: '勤務地', ko: '근무지', type: 'text', max: 80 },
      { k: 'daysOff', ja: '休日', ko: '쉬는 날', type: 'checks', opts: DAYS },
      { k: 'income', type: 'number', min: 0, max: 1000000,
        lab: { f: { ja: '年収（万円）', ko: '연소득（만 엔）' }, m: { ja: '年収（万ウォン）', ko: '연소득（만 원）' } } },
      { k: 'marital', ja: '婚姻歴', ko: '혼인 이력', type: 'select', opts: [o('none', 'なし', '없음'), o('divorced', '離婚', '이혼'), o('bereaved', '死別', '사별')] },
      { k: 'marriagePeriod', ja: '婚姻期間（婚姻歴がある場合）', ko: '혼인 기간（혼인 이력이 있는 경우）', type: 'text', max: 80 },
      { k: 'children', ja: '子ども', ko: '자녀', type: 'select', opts: [o('none', 'なし', '없음'), o('yes', 'あり', '있음')] },
      { k: 'childrenCount', ja: '子どもの人数（いる場合）', ko: '자녀 수（있는 경우）', type: 'number', min: 1, max: 10 },
      { k: 'childrenAges', ja: '子どもの年齢（いる場合。例：12歳・8歳）', ko: '자녀 나이（있는 경우. 예: 12세·8세）', type: 'text', max: 60 },
      { k: 'childrenLiving', ja: '子どもとの同居（いる場合）', ko: '자녀와의 동거（있는 경우）', type: 'select', opts: [o('together', '同居している', '함께 살고 있음'), o('apart', '別居している', '따로 살고 있음'), o('some', '一部の子どもと同居', '일부 자녀와 동거')] },
      { k: 'smoking', ja: '喫煙', ko: '흡연', type: 'select', opts: HABIT },
      { k: 'drinking', ja: '飲酒', ko: '음주', type: 'select', opts: HABIT },
      { k: 'faith', ja: '本人の信仰（任意）', ko: '본인 종교（선택）', type: 'text', max: 60 },
      { k: 'parentsFaith', ja: '親の信仰（任意）', ko: '부모님 종교（선택）', type: 'text', max: 60 },
      { k: 'assets', ja: '本人の資産（例：家屋あり）', ko: '본인 자산（예: 자가 있음）', type: 'text', max: 100 },
      { k: 'familyAssets', ja: '家族の資産（例：家屋あり）', ko: '가족 자산（예: 자가 있음）', type: 'text', max: 100 },
      { k: 'onlineMeeting', ja: 'オンラインお見合い', ko: '온라인 맞선', type: 'select', opts: [o('ok', '可能', '가능'), o('discuss', '要相談', '상담 필요'), o('no', '不可', '불가')] },
      { k: 'selfPersonality', ja: 'ご本人の性格（ひとこと）', ko: '본인 성격（한마디）', type: 'text', max: 160 },
      { k: 'hobbies', ja: '趣味', ko: '취미', type: 'text', max: 300, wide: true },
    ]},
    { id: 'pr', ja: '自己PR', ko: '자기 PR', fields: [
      { k: 'prPersonality', ja: '【性格】', ko: '【성격】', type: 'textarea', max: 1500, rows: 7,
        hint: { ja: '周りの人からどんな性格と言われますか？大切にしていることもお書きください。', ko: '주변에서 어떤 성격이라고 하나요? 소중히 여기는 것도 적어 주세요.' } },
      { k: 'prWork', ja: '【仕事】', ko: '【일】', type: 'textarea', max: 1500, rows: 7,
        hint: { ja: 'お仕事の内容、やりがい、これからの目標など。', ko: '하시는 일, 보람, 앞으로의 목표 등.' } },
      { k: 'prHobby', ja: '【趣味・休日】', ko: '【취미·휴일】', type: 'textarea', max: 1500, rows: 7,
        hint: { ja: '好きなこと、休日の過ごし方、お相手と一緒にしたいことなど。', ko: '좋아하는 것, 쉬는 날을 보내는 방법, 상대와 함께하고 싶은 일 등.' } },
      { k: 'prMarriage', ja: '【結婚観】', ko: '【결혼관】', type: 'textarea', max: 1500, rows: 7,
        hint: { ja: '理想の夫婦・家庭、家事や仕事の分担、子どもについての考えなど。', ko: '바라는 부부·가정의 모습, 집안일과 일의 분담, 자녀에 대한 생각 등.' } },
      { k: 'message', ja: 'そのほか・スタッフへの伝言', ko: '그 밖의 내용·담당자에게 전할 말', type: 'textarea', max: 1000, rows: 4 },
    ]},
    { id: 'family', ja: '家族構成', ko: '가족 구성', fields: [
      { k: 'familyMembers', ja: 'ご家族', ko: '가족', type: 'family', max: 10,
        hint: { ja: '「家族を追加」を押して、お一人ずつご入力ください。お名前は不要です。', ko: '「가족 추가」를 눌러 한 분씩 입력해 주세요. 이름은 적지 않으셔도 됩니다.' } },
      { k: 'fatherStatus', ja: '父親の状況', ko: '아버지', type: 'select', opts: PARENT, legacy: true },
      { k: 'motherStatus', ja: '母親の状況', ko: '어머니', type: 'select', opts: PARENT, legacy: true },
      { k: 'siblings', ja: 'きょうだい構成（例：姉1人、弟1人）', ko: '형제 관계（예: 누나 1명, 남동생 1명）', type: 'text', max: 120, legacy: true },
    ]},
    { id: 'marriage', ja: '結婚・お相手に関する希望', ko: '결혼·상대에 대한 희망', fields: [
      { k: 'timing', ja: '希望する結婚時期', ko: '희망 결혼 시기', type: 'text', max: 80 },
      { k: 'outlook', ja: '国際結婚についての考え', ko: '국제결혼에 대한 생각', type: 'textarea', max: 400 },
      { k: 'partnerPersonality', ja: '希望する相手の性格・価値観', ko: '희망하는 상대의 성격·가치관', type: 'text', max: 160 },
      { k: 'prefMinAge', ja: '希望する相手の年齢（下限）', ko: '희망 상대 나이（하한）', type: 'number', min: 18, max: 99 },
      { k: 'prefMaxAge', ja: '希望する相手の年齢（上限）', ko: '희망 상대 나이（상한）', type: 'number', min: 18, max: 99 },
      { k: 'prefMinHeight', ja: '希望する相手の身長（cm以上）', ko: '희망 상대 키（cm 이상）', type: 'number', min: 100, max: 250 },
      { k: 'prefPartnerMarital', ja: '相手の婚姻歴（離婚・死別）', ko: '상대의 혼인 이력（이혼·사별）', type: 'select', opts: [o('ok', 'あっても可', '있어도 괜찮음'), o('no', 'ない方を希望', '없는 분 희망')] },
      { k: 'prefPartnerChildren', ja: '相手に子どもがいる場合', ko: '상대에게 자녀가 있는 경우', type: 'select', opts: [o('ok', '子どもがいても可', '자녀가 있어도 괜찮음'), o('apart', '別居している子どもなら可', '따로 사는 자녀라면 괜찮음'), o('no', '子どもがいない方を希望', '자녀가 없는 분 희망')] },
      { k: 'prefChildMaxAge', ja: '相手の子どもの年齢（何歳まで可）', ko: '상대 자녀의 나이（몇 세까지 가능）', type: 'number', min: 0, max: 40 },
      { k: 'prefIncome', ja: '希望する相手の年収（例：400万円以上）', ko: '희망 상대 연소득（예: 4,000만 원 이상）', type: 'text', max: 60 },
      { k: 'prefEducation', ja: '希望する相手の学歴', ko: '희망 상대 학력', type: 'select', opts: [o('any', '特に希望なし', '특별한 희망 없음'), o('high', '高校卒以上', '고졸 이상'), o('college', '専門・短大卒以上', '전문대졸 이상'), o('univ', '大学卒以上', '대졸 이상'), o('grad', '大学院卒', '대학원졸')] },
      { k: 'prefRegion', ja: '希望する相手の地域', ko: '희망 상대 지역', type: 'text', max: 120 },
      { k: 'prefSmoking', ja: '相手のたばこ', ko: '상대의 흡연', type: 'select', opts: [o('no', '不可', '불가'), o('any', '特に希望なし', '특별한 희망 없음')] },
      { k: 'wantChildren', ja: '子ども（結婚後の希望）', ko: '자녀（결혼 후 희망）', type: 'select', opts: [o('want', '欲しい', '원함'), o('either', 'どちらでもよい', '어느 쪽이든'), o('no', '希望しない', '원하지 않음'), DISCUSS] },
      { k: 'liveWithInlaws', ja: '相手の家族との同居', ko: '상대 가족과의 동거', type: 'select', opts: [o('any', 'こだわらない', '상관없음'), o('future', '将来的には考えてもよい', '나중에는 생각할 수 있음'), o('no', '難しい', '어려움')] },
      { k: 'liveWithOwn', ja: '結婚後の自分の親との同居', ko: '결혼 후 본인 부모님과 동거', type: 'select', opts: [o('no', '無', '없음'), o('yes', '有', '있음'), DISCUSS] },
      { k: 'dualIncome', g: 'm', ja: '共働き', ko: '맞벌이', type: 'select', opts: [o('want', '働いてほしい', '일하기를 바람'), o('either', 'どちらでもよい', '어느 쪽이든'), o('no', '家庭に入ってほしい', '가정에 전념하기를 바람')] },
      { k: 'dualIncome', g: 'f', ja: '共働き', ko: '맞벌이', type: 'select', opts: [o('want', '働きたい', '일하고 싶음'), o('either', 'どちらでもよい', '어느 쪽이든'), o('no', '家庭に入りたい', '가정에 전념하고 싶음')] },
      { k: 'sonInLaw', g: 'm', ja: '婿養子', ko: '데릴사위（처가 입적）', type: 'select', opts: [o('no', '拒否', '거부'), o('ok', '可', '가능'), DISCUSS] },
      { k: 'sonInLaw', g: 'f', ja: '婿養子', ko: '데릴사위（처가 입적）', type: 'select', opts: [o('no', '不要', '필요 없음'), o('ok', '希望', '희망'), DISCUSS] },
      { k: 'residenceAfter', ja: '結婚後の居住希望', ko: '결혼 후 희망 거주지', type: 'select', opts: [o('jp', '日本', '일본'), o('kr', '韓国', '한국'), o('other', 'その他', '기타'), o('discuss', '相談して決めたい', '상의해서 결정')] },
      { k: 'relocationPlan', ja: '結婚後の移住', ko: '결혼 후 이주', type: 'select', opts: [o('yes', '移住を希望', '이주 희망'), o('depends', '条件次第', '조건에 따라'), o('no', '移住の予定なし', '이주 예정 없음'), o('undecided', '未定', '미정')] },
      { k: 'accommodation', ja: '生活習慣・宗教行事で配慮してほしいこと（任意）', ko: '생활 습관·종교 행사 관련 배려 사항（선택）', type: 'text', max: 120 },
    ]},
    { id: 'interests', ja: '興味・一問一答', ko: '관심사·일문일답', fields: [
      { k: 'interests', ja: '興味', ko: '관심사', type: 'grades', topics: TOPICS, levels: LEVELS,
        hint: { ja: '当てはまるものを押してください。もう一度押すと取り消せます。', ko: '해당하는 것을 눌러 주세요. 한 번 더 누르면 취소됩니다.' } },
      { k: 'qa', ja: '一問一答', ko: '일문일답', type: 'qa', items: QA },
    ]},
    { id: 'language', ja: '言語', ko: '언어', fields: [
      { k: 'langLevel', type: 'select', lab: { f: { ja: '韓国語のレベル', ko: '한국어 수준' }, m: { ja: '日本語のレベル', ko: '일본어 수준' } },
        opts: [o('none', '未学習', '배운 적 없음'), o('basic', '初級', '초급'), o('middle', '中級', '중급'), o('advanced', '上級', '고급')] },
      { k: 'translation', ja: '翻訳アプリの利用', ko: '번역 앱 사용', type: 'select', opts: [o('need', '必要', '필요'), o('sometimes', '必要に応じて', '필요에 따라'), o('no', '不要', '불필요')] },
    ]},
  ];

  // Admin-only fields stored on the managed member record.
  const ADMIN = [
    { k: 'status', ja: '会員ステータス', ko: '회원 상태', type: 'select', opts: [o('active', '活動中', '활동 중'), o('paused', '休会', '휴회'), o('closed', '退会', '탈퇴'), o('suspended', '利用停止', '이용 정지')] },
    { k: 'scrumId', ja: 'SCRUM ID', ko: 'SCRUM ID', type: 'text', max: 40, legacy: true },
    { k: 'assigned', ja: '担当者', ko: '담당자', type: 'text', max: 60 },
    { k: 'identity', ja: '本人確認', ko: '본인 확인', type: 'select', opts: YESNO_CHECK },
    { k: 'single', ja: '独身・婚姻関係書類', ko: '독신·혼인관계 서류', type: 'select', opts: YESNO_CHECK },
    { k: 'work', ja: '職業・在職証明', ko: '직업·재직 증명', type: 'select', opts: YESNO_CHECK },
    { k: 'incomeCheck', ja: '所得証明', ko: '소득 증명', type: 'select', opts: YESNO_CHECK },
    { k: 'criminalCheck', ja: '犯罪経歴証明', ko: '범죄경력 증명', type: 'select', opts: YESNO_CHECK },
    { k: 'healthCheck', ja: '健康診断書', ko: '건강진단서', type: 'select', opts: YESNO_CHECK },
    { k: 'interviewCheck', ja: '面談', ko: '면담', type: 'select', opts: YESNO_CHECK },
    { k: 'interviewOutcome', ja: '面談評価', ko: '면담 평가', type: 'select', opts: [o('continue', '継続可', '진행 가능'), o('more', '追加確認', '추가 확인'), o('hold', '保留', '보류')] },
    { k: 'inquiryItems', ja: 'お問い合わせ項目', ko: '문의 사항', type: 'text', max: 200 },
    { k: 'adminMemo', ja: '管理メモ（会員には表示されません）', ko: '관리 메모（회원에게 표시되지 않음）', type: 'textarea', max: 2000 },
  ];

  // Written by staff about the member; stored in members/{id}.admin and shown right after the member's own PR.
  const AGENCY = [
    { k: 'agencyPr', ja: '相談所からのPR', ko: '상담소에서 드리는 PR', type: 'textarea', max: 3000, rows: 12,
      hint: { ja: '第一印象、人柄、お仕事への姿勢、結婚観、どんな方におすすめかなど。', ko: '첫인상, 인품, 일에 대한 자세, 결혼관, 어떤 분께 추천하는지 등.' } },
  ];

  const RECORD_TYPES = {
    support: { ja: '相談・フォロー', ko: '상담·팔로우', fields: [
      { k: 'channel', ja: '相談経路', ko: '상담 경로', type: 'select', opts: [o('line', 'LINE', 'LINE'), o('phone', '電話', '전화'), o('face', '対面', '대면'), o('online', 'オンライン', '온라인'), o('other', 'その他', '기타')] },
      { k: 'followup', ja: 'フォロー状況', ko: '팔로우 상황', type: 'select', opts: [o('continue', '継続フォロー', '계속 팔로우'), o('soon', '早めの連絡を希望', '빠른 연락 희망'), o('none', '現時点で追加支援なし', '현재 추가 지원 없음')] },
      { k: 'need', ja: '本人が希望する支援・フィードバック', ko: '본인이 희망하는 지원·피드백', type: 'textarea', max: 600 },
      { k: 'next', ja: '次の対応', ko: '다음 조치', type: 'text', max: 180 },
    ]},
    match: { ja: '交際・マッチング', ko: '교제·매칭', fields: [
      { k: 'partner', ja: 'お相手（会員名・番号）', ko: '상대（회원명·번호）', type: 'text', max: 100 },
      { k: 'stage', ja: '進捗', ko: '진행 상황', type: 'select', opts: [o('review', 'マッチング審査中', '매칭 심사 중'), o('online', 'オンラインデート中', '온라인 데이트 중'), o('meetKr', '対面中（韓国）', '대면 중（한국）'), o('meetJp', '対面中（日本）', '대면 중（일본）'), o('dating', '交際中', '교제 중'), o('ended', '終了', '종료')] },
      { k: 'satisfaction', ja: '満足度（5が最高）', ko: '만족도（5가 최고）', type: 'select', opts: ['1', '2', '3', '4', '5'].map((n) => o(n, n, n)) },
      { k: 'feedback', ja: '本人の感想・希望', ko: '본인 소감·희망', type: 'textarea', max: 600 },
      { k: 'next', ja: '次の対応', ko: '다음 조치', type: 'text', max: 180 },
    ]},
  };

  // Inquiries from members to staff.
  const INQUIRY_KINDS = [o('question', '1対1のお問い合わせ', '1:1 문의'), o('booking', '相談の予約', '상담 예약'), o('report', '通報（不適切な連絡など）', '신고（부적절한 연락 등）')];
  const BOOKING_METHODS = [o('visit', '来店', '방문'), o('phone', '電話', '전화'), o('video', 'ビデオ通話', '화상 통화')];
  const INQUIRY_STATUS = [o('new', '未確認', '미확인'), o('open', '対応中', '처리 중'), o('done', '完了', '완료')];
  // Introduction responses and outcomes.
  const RESP = [o('pending', '回答待ち', '응답 대기'), o('yes', '会ってみたい', '만나 보고 싶음'), o('no', '見送り', '사양'), o('na', 'スタッフが確認', '직원 확인')];
  const INTRO_OUTCOMES = [o('meeting', 'お見合い・面会へ', '맞선·만남 진행'), o('dating', '交際へ', '교제로 진행'), o('declined', '不成立', '불성립'), o('suspended', '利用停止により終了', '이용 정지로 종료'), o('other', 'その他', '기타')];
  // Profile fields copied to the partner's introduction card (never name, contact details,
  // or the free-text message, which members also use for private notes to staff).
  const INTRO_CARD_FIELDS = ['height', 'employmentStatus', 'jobDetails', 'hobbies', 'selfPersonality', 'langLevel', 'residenceAfter'];

  function forGender(fields, g) { return fields.filter((f) => !f.g || f.g === g); }
  function label(f, g, lang) {
    if (f.lab) return (f.lab[g] || f.lab.f)[lang];
    return f[lang];
  }
  function optionLabel(f, code, lang) {
    const hit = (f.opts || []).find((x) => x.code === code);
    return hit ? hit[lang] : (code == null ? '' : String(code));
  }
  function field(k) { for (const s of SECTIONS) { const f = s.fields.find((x) => x.k === k); if (f) return f; } return null; }
  function opt(list, code, lang) { const hit = list.find((x) => x.code === code); return hit ? hit[lang] : (code || ''); }
  window.KF = { SECTIONS, ADMIN, AGENCY, FAMILY, RECORD_TYPES, INQUIRY_KINDS, BOOKING_METHODS, INQUIRY_STATUS, RESP, INTRO_OUTCOMES, INTRO_CARD_FIELDS,
    forGender, label, optionLabel, field, opt };
})();
