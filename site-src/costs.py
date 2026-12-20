"""What women members pay and what the agency pays, stage by stage (ja, ko). Used on the flow page; a short version is on the top page.

Row kinds: co = paid by the agency, me = paid by the woman member, two = the couple decides, men = paid by the male member, how = explanation.
"""
LABEL = {
    'ja': {'co': '会社が負担', 'me': 'ご本人の負担', 'two': 'おふたりで相談', 'men': '男性会員が負担', 'how': 'お見合い場所'},
    'ko': {'co': '회사 부담', 'me': '여성 회원 부담', 'two': '두 분이 상의', 'men': '남성 회원 부담', 'how': '맞선 장소'},
}
COSTS = {
    'ja': {
        'h': '女性会員の<span class="hl">費用</span>について',
        'sub': '会社が負担するものと、ご本人にお願いするものを、段階ごとにまとめました。',
        'stages': [
            ('会員登録からオンラインお見合いまで', '<strong>女性会員のご負担はありません。</strong>',
             [('', [('co', '会員登録、プロフィールの作成、オンライン（ビデオ通話）でのお見合い、通訳')])]),
            ('対面でのお見合いの前の、書類の準備', '韓国の結婚仲介業に関する法律に基づき、対面でのお見合いの前に、おふたりの身上に関する書類を交換します。',
             [('', [('co', '書類の公証、翻訳、お相手への提供'), ('me', '書類の発行費用（戸籍謄本、独身証明書、健康診断書など）')])]),
            ('対面でのお見合い', 'ほとんどの場合、韓国人男性の会員が日本へ伺います。',
             [('日本で会う場合', [
                 ('how', 'お住まいの近くへ韓国からの直行便がある場合は、男性会員とスタッフがその地域へ伺います。直行便がない場合は、東京でお見合いをします。'),
                 ('co', '<strong>お見合い場所までの往復交通費</strong>（新幹線は普通車、国内線はエコノミークラス）。会社が直接予約するか、領収書をご提出いただき実費で精算します。'),
                 ('co', '<strong>東京でのお見合いで宿泊が必要な場合の、宿泊1泊</strong>'),
                 ('men', '男性会員の移動にかかる費用'),
                 ('me', '2泊目からの宿泊、お見合いの日程と関係のない移動、個人的な出費')]),
              ('韓国へお越しになる場合', [
                 ('co', '<strong>往復航空券（エコノミークラス）と宿泊1泊</strong>。事前のご相談が必要です。航空券と宿は、会社が直接予約します。'),
                 ('me', '2泊目からの宿泊、個人的な観光、買い物、パスポートの発行費用')])]),
            ('交際', 'お見合いのあと、おふたりとも交際を希望されたら連絡先を交換し、その後は自由にご交際いただきます。',
             [('', [('two', 'お互いを訪ねるときの費用')])]),
            ('結婚と、結婚移民（F-6）ビザ', '日本国籍の方は、ビザなしで90日まで韓国に滞在できますが、これは観光や訪問などの短期滞在のためのものです。結婚後に韓国で一緒に暮らすには、<strong>結婚移民（F-6）ビザ</strong>が必要です。',
             [('', [('two', '婚姻の届け出とビザ申請に必要な書類の発行費、翻訳費、公証費、ビザの手数料。<strong>会社は負担しません。</strong>')])]),
        ],
        'short_sub': 'ご利用料金のほかに、どんな費用がかかるのか。先にお伝えします。',
        'short': [('0円', '会員登録からオンラインお見合いまで', 'プロフィールの作成や通訳も含みます。'),
                  ('交通費は会社が負担', '日本での対面のお見合い', 'お見合い場所までの往復の新幹線代、または国内線の航空券代です。'),
                  ('ご本人の負担', '書類の発行費用など', '戸籍謄本や独身証明書などの発行費用です。公証と翻訳は会社が負担します。')],
        'more': '費用のくわしい内容を見る',
    },
    'ko': {
        'h': '여성 회원의 <span class="hl">비용</span> 안내',
        'sub': '회사가 부담하는 것과 여성 회원이 직접 내는 것을 단계별로 정리했습니다.',
        'stages': [
            ('회원 등록 ~ 온라인 맞선', '<strong>여성 회원의 비용 부담은 없습니다.</strong>',
             [('', [('co', '회원 등록, 프로필 작성, 온라인(화상) 맞선, 통역')])]),
            ('대면 맞선 전 서류 준비', '한국의 결혼중개업법에 따라 대면 맞선 전에 두 분의 신상정보 서류를 교환합니다.',
             [('', [('co', '서류 공증, 번역, 상대방 제공'), ('me', '서류 발급 비용(호적등본, 독신증명서, 건강진단서 등)')])]),
            ('대면 맞선', '대부분 한국 남성 회원이 일본을 방문해 맞선을 봅니다.',
             [('일본에서 만날 때', [
                 ('how', '한국에서 여성 회원 거주지 근처로 가는 직항편이 있으면 남성 회원과 담당자가 그 지역으로 갑니다. 직항편이 없으면 도쿄에서 만납니다.'),
                 ('co', '<strong>여성 회원의 맞선 장소까지 왕복 교통비</strong>(신칸센 보통석, 국내선 이코노미). 회사가 직접 예약하거나 영수증을 받아 실비로 정산합니다.'),
                 ('co', '<strong>도쿄 맞선으로 숙박이 필요할 때의 숙박 1박</strong>'),
                 ('men', '남성 회원의 이동 비용'),
                 ('me', '2박째부터의 숙박, 맞선 일정과 관계없는 이동, 개인 경비')]),
              ('여성 회원이 한국에 올 때', [
                 ('co', '<strong>왕복 항공권(이코노미)과 숙박 1박</strong>. 사전 협의가 필요하며, 항공권과 숙소는 회사가 직접 예약합니다.'),
                 ('me', '2박째부터의 숙박, 개인 관광, 쇼핑, 여권 발급 비용')])]),
            ('교제', '맞선 후 두 분 모두 교제를 원하시면 연락처를 교환하고, 이후에는 자유롭게 교제하십니다.',
             [('', [('two', '서로 방문할 때 드는 비용')])]),
            ('결혼과 결혼이민(F-6) 비자', '일본 국적자는 무비자로 90일까지 한국에 머무를 수 있지만, 관광이나 방문 같은 단기 체류용입니다. 결혼 후 한국에서 함께 생활하시려면 <strong>결혼이민(F-6) 비자</strong>가 필요합니다.',
             [('', [('two', '혼인신고와 비자 신청에 필요한 서류 발급비, 번역비, 공증비, 비자 수수료. <strong>회사는 지급하지 않습니다.</strong>')])]),
        ],
        'short_sub': '누가 어떤 비용을 부담하는지 미리 알려 드립니다.',
        'short': [('0원', '회원 등록 ~ 온라인 맞선', '프로필 작성과 통역도 포함됩니다.'),
                  ('교통비는 회사 부담', '일본에서의 대면 맞선', '여성 회원이 맞선 장소까지 오가는 신칸센 또는 국내선 항공 요금입니다.'),
                  ('여성 회원 부담', '서류 발급 비용 등', '호적등본, 독신증명서 등의 발급 비용입니다. 공증과 번역은 회사가 부담합니다.')],
        'more': '비용 자세히 보기',
    },
}


def _rows(lang: str, rows) -> str:
    return '<dl class="pay">' + ''.join(f'<div><dt class="{k}">{LABEL[lang][k]}</dt><dd>{v}</dd></div>' for k, v in rows) + '</dl>'


def full(lang: str) -> str:
    """Stage-by-stage section for the flow page; empty for languages without data."""
    if lang not in COSTS:
        return ''
    c = COSTS[lang]
    body = ''
    for i, (h, intro, groups) in enumerate(c['stages'], 1):
        inner = ''.join((f'<h4>{g}</h4>' if g else '') + _rows(lang, rows) for g, rows in groups)
        body += f'<li class="card"><h3><span class="num">{i}</span><span class="t">{h}</span></h3><p>{intro}</p>{inner}</li>'
    return f'<section class="sec costs" id="costs"><div class="wrap"><h2>{c["h"]}</h2><p class="lead">{c["sub"]}</p><ol class="cost-list">{body}</ol></div></section>'


def short(lang: str) -> str:
    """Three cards for the top page, linking to the full section."""
    if lang not in COSTS:
        return ''
    c = COSTS[lang]
    cards = ''.join(f'<div class="card"><p class="big">{b}</p><h3>{h}</h3><p>{p}</p></div>' for b, h, p in c['short'])
    return (f'<section class="sec costs"><div class="wrap"><h2>{c["h"]}</h2><p class="lead">{c["short_sub"]}</p>'
            f'<div class="cards three">{cards}</div><a class="more" href="/{lang}/flow.html#costs">{c["more"]}</a></div></section>')
