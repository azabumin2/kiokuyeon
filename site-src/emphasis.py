"""Key phrases shown large / bold. HL: coloured words in section titles. STRONG: bold words in body text.

Phrases must appear in text_<lang>.py; build.py stops when one no longer matches, so edits stay in sync.
"""
HL = {
    'ja': {'trust_h': '安心して', 'sup_h': 'ふたりの話題に', 'flow_h': '結婚まで', 'base_h': '韓国本社', 'faq_h': '質問',
           'cta_h': 'お話を聞かせて', 'videos_h': 'その先にある暮らし', 'docs_h': '「国際結婚仲介業者」として登録', 'svc_h': 'サポート',
           'culture_h': '言葉と文化', 'values_h': '大切にしていること', 'fees_sec_h': '料金', 'col_h': '言葉と文化', 'contact_h': '個別相談',
           'office_h': 'ソウル本社', 'about_h': '「縁」'},
    'ko': {'trust_h': '안심', 'sup_h': '문화', 'flow_h': '결혼까지', 'faq_h': '질문', 'cta_h': '이야기', 'docs_h': '국제결혼중개업',
           'contact_h': '상담', 'svc_h': '서비스', 'culture_h': '문화', 'fees_sec_h': '요금'},
    'en': {'trust_h': 'confidence', 'sup_h': 'things to talk about', 'docs_h': 'international marriage agency', 'flow_h': 'marriage', 'faq_h': 'questions', 'cta_h': 'conversation', 'contact_h': 'consultation', 'fees_sec_h': 'Fees'},
}
STRONG = {
    'ja': {
        'hero_sub': [], 'trust1_b': ['国際結婚仲介業者として登録'], 'trust2_b': ['保証保険に加入'],
        'trust3_b': ['韓国人男性の会員は全員'], 'trust4_b': ['ご本人とスタッフだけ'],
        'step1_b': ['不安に思っていること'], 'step2_b': ['必要な書類を確認'], 'step3_b': ['価値観や将来設計'],
        'step4_b': ['毎回プロの通訳が無料で同席'], 'step5_b': ['いつでもご相談ください'], 'step6_b': ['専門家へのご相談をご案内'],
        'svc1_b': ['丁寧にお聞きします'], 'svc2_b': ['全員に提出'], 'svc3_b': ['価値観や将来設計'], 'svc4_b': ['毎回プロの通訳が無料で同席'],
        'svc5_b': ['メッセージの意味に迷ったときも'], 'svc6_b': ['一緒に考えます'], 'svc7_b': ['専門家へのご相談'],
        'hq_b': ['本社スタッフが担当'], 'jp_none': ['日本にお住まいの方からのご相談'],
        'faq1_a': ['毎回プロの通訳が無料で同席'], 'faq2_a': ['国際結婚仲介業の登録をしている'], 'faq3_a': ['全員に提出'],
        'faq4_a': ['ご本人とスタッフだけ'], 'faq5_a': ['女性会員のご利用料金は、すべて無料'], 'faq10_a': ['3か月以内'],
        'faq11_a': ['「結婚移民（F-6）」のビザ'], 'faq12_a': ['自動的には変わりません', '結婚から6か月以内'],
        'faq13_a': ['おふたりで話し合って決める'], 'faq14_a': ['入会を決めていない段階でも', '無理な勧誘はいたしません'],
        'val1_b': ['価値観、誠実さ、将来の暮らし方'], 'val2_b': ['その奥にある気持ち'], 'val3_b': ['できることとできないこと'],
        'about_body': ['心に残る出会いの記憶が、ふたりの縁を少しずつ育てていく', '国籍で人柄や結婚観を決めつけることはしません'],
        'culture_body': ['小さなすれ違いの積み重ね', '相手を知るきっかけ'], 'cta_b': ['お気軽にご相談ください'],
        'contact_b': ['お話を聞くだけでもかまいません'], 'fees_empty': [],
        'col1_b': ['「返信が遅い＝気持ちが冷めた」と決めつけないこと'], 'col2_b': ['国よりも、それぞれの家庭によって大きく違います'],
        'col3_b': ['電話やビデオ通話で声を聞いてみて'], 'col4_b': ['次に顔を見て話す日、次に会う日'],
        'col6_b': ['自分の話をしてから聞くこと'], 'col7_b': ['早めに言葉にしておきましょう'],
    },
    'ko': {
        'trust1_b': ['국제결혼중개업자로 등록'], 'trust2_b': ['보증보험에 가입'], 'trust3_b': ['한국 남성 회원은 모두'],
        'trust4_b': ['본인과 담당 직원만'], 'step1_b': ['걱정되는 점'], 'step3_b': ['가치관과 앞으로의 계획'], 'svc1_b': ['정성껏 듣습니다'],
        'svc3_b': ['가치관과 앞으로의 계획'], 'svc5_b': ['메시지의 뜻이 헷갈릴 때도'], 'svc6_b': ['함께 고민합니다'], 'svc7_b': ['전문가 상담'], 'step2_b': ['모두 제출'], 'step4_b': ['매번 전문 통역사가 무료로'],
        'step5_b': ['언제든 상담'], 'svc2_b': ['모두 제출'], 'svc4_b': ['매번 전문 통역사가 무료로'], 'faq1_a': ['매번 전문 통역사가 무료로'],
        'faq3_a': ['모두 제출'], 'faq5_a': ['전액 무료'], 'faq13_a': ['두 분이 상의해서'], 'faq14_a': ['무리하게 권유하지 않습니다'],
        'contact_b': ['이야기만 들어 보셔도 괜찮습니다'], 'cta_b': ['편하게 상담해 주세요'],
        'about_body': [], 'culture_body': [],
    },
    'en': {
        'trust1_b': ['registered as an international marriage agency'], 'trust2_b': ['guarantee insurance'],
        'trust3_b': ['All Korean men members'], 'trust4_b': ['Only you and our staff'], 'step3_b': ['values and plans for the future'],
        'svc3_b': ['values and plans for the future'], 'faq5_a': ['completely free of charge for women members'], 'step2_b': ['All Korean men members'], 'step4_b': ['A professional interpreter'],
        'svc2_b': ['All Korean men members'], 'svc4_b': ['A professional interpreter'], 'faq1_a': ['A professional interpreter'],
        'faq3_a': ['All Korean men members'], 'faq13_a': ['for the two of you to decide'], 'contact_b': ['just ask questions'],
    },
}
# Three large facts under the hero. (big word, small unit, label, note)
FACTS3 = {
    'ja': [('0', '円', '女性会員のご利用料金', '登録からご結婚の準備まで'),
           ('全員', '', '独身・在職・所得の証明書を確認', '韓国人男性の会員'),
           ('無料', '', 'プロの通訳が同席', 'オンラインお見合いに毎回')],
    'ko': [('전원', '', '독신·재직·소득 서류 확인', '한국 남성 회원'),
           ('무료', '', '전문 통역사 동석', '온라인 맞선마다'),
           ('0', '원', '여성 회원 이용 요금', '등록부터 결혼 준비까지')],
    'en': [('All', '', 'Korean men verified by documents', 'Single status, job and income'),
           ('Free', '', 'Professional interpreter', 'At every online meeting'),
           ('¥0', '', 'For women members', 'From registration to marriage preparation')],
}


def apply(t: dict, lang: str) -> dict:
    t = dict(t)
    for k, phrase in HL[lang].items():
        hit = next((p for p in phrase.split('|') if p and p in t[k]), None)
        if phrase and not hit:
            raise SystemExit(f'emphasis.py: HL {lang}.{k} not found in "{t[k]}"')
        if hit:
            t[k] = t[k].replace(hit, f'<span class="hl">{hit}</span>', 1)
    for k, phrases in STRONG[lang].items():
        for p in phrases:
            if p not in t[k]:
                raise SystemExit(f'emphasis.py: STRONG {lang}.{k} "{p}" not found')
            t[k] = t[k].replace(p, f'<strong>{p}</strong>', 1)
    return t
