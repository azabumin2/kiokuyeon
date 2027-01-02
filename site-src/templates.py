"""Page bodies for the Kiokuyeon homepage. Text comes from text_<lang>.py (dict T).

Elements with data-setting="..." are filled or hidden by site/site.js from Firestore site/settings.
"""
from html import escape

import costs
import emphasis

# Facts from the registration documents (same in every language).
FACTS = {
    'company': '미래결혼정보 서울',
    'rep': '김동윤',
    'bizno': '434-04-03213',
    'regno': '서울-종로-국제-26-0001호',
    'regdate': '2026-11-02',
    'addr_ko': '서울특별시 종로구 새문안로5가길 11, 501호(내수동)',
    'insurer': '서울보증보험(주)',
    'ins_amount': '50,000,000',
    'ins_from': '2026-08-26',
    'ins_to': '2027-08-25',
}


def e(s: str) -> str:
    return escape(s, quote=True)


def para(text: str) -> str:
    """Text with blank-line separated paragraphs → <p> elements (text is trusted, may contain <br>)."""
    return ''.join(f'<p>{p.strip()}</p>' for p in text.split('\n\n') if p.strip())


def photo(src: str, alt: str, t: dict, cls: str = '', note: str = '') -> str:
    """note: caption for real photos; stock/AI images get the default 「イメージ写真」."""
    return (f'<figure class="photo {cls}"><img src="/site/img/{src}" alt="{e(alt)}" loading="lazy" decoding="async">'
            f'<figcaption>{e(note or t["img_note"])}</figcaption></figure>')


def office_block(t: dict) -> str:
    """Real photos of the Seoul office (made by img-src/office/prepare_office.py)."""
    return (f'<div class="office">{photo("office-main.webp", t["office_alt"], t, note=t["office_cap"])}'
            f'{photo("office-consult.webp", t["office_consult_alt"], t, note=t["office_consult_cap"])}'
            f'{photo("office-certs.webp", t["office_certs_alt"], t, "wide", note=t["office_certs_cap"])}</div>')


def section(cls: str, title: str, inner: str, sub: str = '', anchor: str = '') -> str:
    a = f' id="{anchor}"' if anchor else ''
    s = f'<p class="lead">{sub}</p>' if sub else ''
    return f'<section class="sec {cls}"{a}><div class="wrap"><h2>{title}</h2>{s}{inner}</div></section>'


def cards(items: list[tuple[str, str]], cls: str = 'cards') -> str:
    return f'<div class="{cls}">' + ''.join(f'<div class="card"><h3>{h}</h3><p>{b}</p></div>' for h, b in items) + '</div>'


def steps(t: dict) -> str:
    return '<ol class="steps">' + ''.join(
        f'<li><span class="num">{i}</span><div><h3>{t[f"step{i}_h"]}</h3><p>{t[f"step{i}_b"]}</p></div></li>' for i in range(1, 7)) + '</ol>'


def faq_items(t: dict, keys: list[int]) -> str:
    return '<div class="faq">' + ''.join(
        f'<details><summary>{t[f"faq{i}_q"]}</summary><div>{para(t[f"faq{i}_a"])}</div></details>' for i in keys) + '</div>'


def eligibility(t: dict) -> str:
    """Who can join: Japanese and Korean nationals only (owner's decision, 2027-01-02)."""
    return f'<div class="eligible" role="note"><h3>{t["elig_h"]}</h3><p>{t["elig_b"]}</p></div>'


def company_table(t: dict) -> str:
    rows = [
        (t['co_name'], FACTS['company']),
        (t['co_rep'], FACTS['rep']),
        (t['co_bizno'], FACTS['bizno']),
        (t['co_regno'], f'{FACTS["regno"]}<br><small>{t["co_regdate"]} {FACTS["regdate"]}</small>'),
        (t['co_addr'], f'{FACTS["addr_ko"]}<br><small>{t["co_addr_note"]}</small>'),
    ]
    trs = ''.join(f'<tr><th>{h}</th><td>{v}</td></tr>' for h, v in rows)
    return f'<table class="info">{trs}</table>'


def docs_gallery(t: dict) -> str:
    """Registration / business / insurance certificates (personal details covered by tools/mask_docs.py)."""
    items = [('doc-registration', 'doc_reg'), ('doc-business', 'doc_biz'), ('doc-insurance', 'doc_ins')]
    figs = ''.join(
        f'<figure class="doc"{" data-ins-doc" if k == "doc_ins" else ""}><a href="/site/img/{f}.webp" target="_blank" rel="noopener">'
        f'<img src="/site/img/{f}.webp" alt="{e(t[k])}" loading="lazy" decoding="async" width="990" height="1400"></a>'
        f'<figcaption>{t[k]}</figcaption></figure>' for f, k in items)
    return f'<div class="docs">{figs}</div><p class="note center">{t["docs_note"]}</p>'


def insurance_card(t: dict) -> str:
    # Shown only while the period in settings (or the default below) has not ended — see site.js.
    return (f'<div class="card insurance" data-setting="insurance" data-to="{FACTS["ins_to"]}">'
            f'<h3>{t["ins_h"]}</h3>'
            f'<p>{t["ins_b"]}</p>'
            f'<table class="info"><tr><th>{t["ins_amount"]}</th><td><span data-ins="amount">{FACTS["ins_amount"]}</span> {t["won"]}</td></tr>'
            f'<tr><th>{t["ins_period"]}</th><td><span data-ins="from">{FACTS["ins_from"]}</span> – <span data-ins="to">{FACTS["ins_to"]}</span></td></tr>'
            f'<tr><th>{t["ins_insurer"]}</th><td>{FACTS["insurer"]}</td></tr></table>'
            f'<p class="note">{t["ins_note"]}</p></div>')


def contact_buttons(t: dict, lang: str) -> str:
    line = (f'<a class="btn line" data-setting="lineUrl" hidden target="_blank" rel="noopener">{t["btn_line"]}</a>' if lang == 'ja' else '')
    kakao = (f'<a class="btn kakao" data-setting="kakaoUrl" hidden target="_blank" rel="noopener">{t["btn_kakao"]}</a>' if lang == 'ko' else '')
    return f'<div class="btns">{line}{kakao}<a class="btn" href="/{lang}/contact.html#form">{t["btn_form"]}</a></div>'


def video_block(t: dict, limit: int) -> str:
    return (f'<div class="videos" data-videos data-limit="{limit}" data-play="{e(t["video_play"])}" data-country="{e(t["video_country"])}" hidden></div>'
            f'<div class="card empty" data-videos-empty>{para(t["videos_empty"])}</div>')


# Korean pages only: Korean men can also meet women from Laos and Indonesia.
COUNTRIES = [('japan', '일본'), ('laos', '라오스'), ('indonesia', '인도네시아')]
KO_COUNTRY = {
    'chip': '맞선 대응 국가　일본 · 라오스 · 인도네시아',
    'h': '일본·라오스·인도네시아 여성과의 만남',
    'sub': '한국 남성 회원은 일본 여성뿐 아니라 라오스, 인도네시아 여성과의 맞선도 진행합니다.',
    'cards': [('일본', '일본 여성과의 맞선을 진행합니다. 온라인·대면 맞선 모두 일정을 조율합니다.'),
              ('라오스', '라오스 여성과의 맞선을 진행합니다. 진행 방법과 일정은 개별 상담에서 안내합니다.'),
              ('인도네시아', '인도네시아 여성과의 맞선을 진행합니다. 진행 방법과 일정은 개별 상담에서 안내합니다.')],
    'note': '원하시는 상대 국가는 개별 상담 신청서에서 고르실 수 있습니다(여러 나라 선택 가능).',
    'f_label': '희망 상대 국가(여러 개 선택 가능)',
}


def country_section(lang: str) -> str:
    if lang != 'ko':
        return ''
    k = KO_COUNTRY
    return section('countries', k['h'], cards(k['cards'], 'cards three')
                   + f'<p class="note center">{k["note"]}</p>'
                   + f'<div class="btns center"><a class="btn primary" href="/{lang}/contact.html#form">개별 상담 예약하기</a></div>', k['sub'])


def japan_block(t: dict) -> str:
    return (f'<div class="card" data-setting="japanOffice">'
            f'<h3>{t["jp_h"]}</h3>'
            f'<p data-jp="none">{t["jp_none"]}</p>'
            f'<p data-jp="preparing" hidden>{t["jp_preparing"]}</p>'
            f'<p data-jp="open" hidden>{t["jp_open"]} <span data-jp-addr></span></p></div>')


# ---------------------------------------------------------------- pages

# Banner links on the top page of each language (images supplied by the owner, 2026-12-10).
# All go to that language's contact form.
BANNERS = {
    'ja': [('banner-omiai.webp', 'オンラインお見合い実施中！自宅で婚活'),
           ('banner-consult-red.webp', 'オンライン個別相談 予約受付中'),
           ('banner-consult-green.webp', 'オンライン個別相談 予約受付中'),
           ('banner-consult-blue.webp', 'オンライン個別相談 予約受付中')],
    'ko': [('banner-omiai-ko.webp', '온라인 맞선 진행 중! 집에서 시작하는 인연'),
           ('banner-consult-red-ko.webp', '온라인 1:1 상담 예약 접수 중'),
           ('banner-consult-green-ko.webp', '온라인 1:1 상담 예약 접수 중'),
           ('banner-consult-blue-ko.webp', '온라인 1:1 상담 예약 접수 중')],
    'en': [('banner-omiai-en.webp', 'Online Matchmaking Now! Meet from Home'),
           ('banner-consult-red-en.webp', 'Online 1-on-1 consultation: book now'),
           ('banner-consult-green-en.webp', 'Online 1-on-1 consultation: book now'),
           ('banner-consult-blue-en.webp', 'Online 1-on-1 consultation: book now')],
}
BANNER_LABEL = {'ja': 'ご案内', 'ko': '안내', 'en': 'Information'}


def banner_rail(lang: str) -> str:
    """Wide screens: fixed column on the right edge. Narrow screens: 2-column grid under the hero."""
    links = ''.join(f'<a href="/{lang}/contact.html#form"><img src="/site/img/{src}" alt="{e(alt)}" width="360" height="180" loading="lazy"></a>'
                    for src, alt in BANNERS[lang])
    return f'<aside class="banner-rail" aria-label="{BANNER_LABEL[lang]}">{links}</aside>'


# Japanese top page (landing page order, 2026-12-19). Every claim here was confirmed by the owner:
# documents are collected from every Korean man; a professional interpreter joins every online meeting free;
# 13 years is the owner's own statement — keep proof on file.
JA_LP = {
    'h': 'もう、<span class="hl">アプリの不安</span>に<br>悩まない。',
    'sub': '<strong>独身・在職・所得の証明書を、全員分確認。</strong><br>身元の確かな韓国人男性と出会う、日韓専門の結婚相談です。',
    'badges': ['韓国人男性は全員、独身・在職・所得の証明書を提出', 'オンラインお見合いは、毎回プロの通訳が無料で同席', '国際結婚のサポート実績13年'],
    'line': 'LINEで無料相談する',
    'form': 'フォームで相談する',
    'assure': '話を聞くだけでも大丈夫です。無理な勧誘はいたしません。',
    'worry_h': '<span class="hl">こんな不安</span>、ありませんか？',
    'worry': ['マッチングアプリだと、<b>既婚者やロマンス詐欺</b>が心配', '韓国人男性と出会いたいけれど、<b>韓国語が話せない</b>', '結婚したら、<b>必ず韓国へ移住</b>しないといけないの？', '<b>結婚を真剣に考えている人</b>と出会いたい'],
    'worry_end': 'ひとつずつ、Kiokuyeonのスタッフと一緒に確かめていきましょう。',
    'why_h': '選ばれる<span class="hl">4つの理由</span>',
    'why': [('書類で確認した方だけをご紹介', '自己申告ではなく、<strong>独身・在職・所得の証明書を全員に提出</strong>していただきます。犯罪経歴証明書と健康診断書も確認してから、ご紹介します。'),
            ('韓国語が話せなくても大丈夫', 'オンラインお見合いには、<strong>毎回プロの通訳が無料で同席</strong>します。交際中も、届いたメッセージの意味や返し方をご相談いただけます。'),
            ('暮らす国は、ふたりで決める', '<strong>「結婚後も日本で暮らしたい」</strong>というご希望も、最初にお聞かせください。住む場所についての考えを踏まえて、お相手をご紹介します。'),
            ('国際結婚のサポート実績13年', '出会いから交際中のご相談、<strong>両国への婚姻届や配偶者ビザ（F-6）の準備</strong>まで。必要に応じて、専門家へのご相談もご案内します。')],
    'cmp_h': 'マッチングアプリとの<span class="hl">違い</span>',
    'cmp_head': ('', 'マッチングアプリ', 'Kiokuyeon'),
    'cmp': [('身元の確認', '年齢確認が中心。独身証明は任意のことが多い', '<b>独身・在職・所得の証明書が必須</b>'),
            ('出会いの目的', '友達探しから結婚まで、さまざま', '<b>結婚を考えて登録した方</b>'),
            ('言葉のサポート', '翻訳アプリなどを使って自分で', '<b>毎回プロの通訳が無料で同席</b>'),
            ('手続き・ビザ', '自分で調べて進める', '<b>準備のご案内と専門家のご紹介</b>')],
    'cmp_note': 'マッチングアプリの内容は一般的な例です。サービスによって異なります。',
    'final_h': '言葉や距離を越えて、<br><span class="hl">あなたを大切にしてくれる人</span>と。',
}


def ja_buttons(t: dict) -> str:
    k = JA_LP
    return (f'<div class="btns"><a class="btn line big" data-setting="lineUrl" hidden target="_blank" rel="noopener">{k["line"]}</a>'
            f'<a class="btn" href="/ja/contact.html#form">{k["form"]}</a></div><p class="assure">{k["assure"]}</p>')


def page_index_ja(t: dict) -> str:
    k = JA_LP
    hero = (f'<section class="hero lp"><div class="hero-img"><img src="/site/img/hero.webp" alt="{e(t["hero_alt"])}" fetchpriority="high"></div>'
            f'<div class="hero-text wrap"><p class="eyebrow">{t["brand_line"]}</p><h1>{k["h"]}</h1><p class="sub">{k["sub"]}</p>'
            f'<ul class="badges">{"".join(f"<li>{b}</li>" for b in k["badges"])}</ul>'
            f'<p class="women-free"><strong>{t["women_free"]}</strong><span>{t["women_free_sub"]}</span></p>{ja_buttons(t)}'
            f'<p class="img-note">{t["img_note"]}</p></div></section>')
    worry = section('worry', k['worry_h'], f'<ul class="worries">{"".join(f"<li>{w}</li>" for w in k["worry"])}</ul><p class="worry-end">{k["worry_end"]}</p>')
    why = section('why', k['why_h'], '<ol class="reasons">' + ''.join(
        f'<li><h3>{h}</h3><p>{b}</p></li>' for h, b in k['why']) + '</ol>' + ja_buttons(t))
    cmp_ = section('compare', k['cmp_h'], '<table class="cmp"><thead><tr>' + ''.join(f'<th scope="col">{h}</th>' for h in k['cmp_head'])
                   + '</tr></thead><tbody>' + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>' for a, b, c in k['cmp'])
                   + f'</tbody></table><p class="note center">{k["cmp_note"]}</p>')
    flow = section('flow', t['flow_h'], steps(t) + f'<a class="more" href="/ja/flow.html">{t["more_flow"]}</a>', t['flow_sub'])
    trust = section('trust', t['trust_h'], cards([
        (t['trust1_h'], t['trust1_b']), (t['trust2_h'], t['trust2_b']), (t['trust4_h'], t['trust4_b'])])
        + f'<div class="cert-head"><p class="cert-badge">KOREA CERTIFIED</p><h3>{t["docs_h"]}</h3></div>' + docs_gallery(t), t['trust_sub'])
    base = section('base', t['base_h'],
                   f'<div class="split">{photo("office-main.webp", t["office_alt"], t, note=t["office_cap"])}<div><div class="card"><h3>{t["hq_h"]}</h3><p>{t["hq_b"]}</p></div>{japan_block(t)}</div></div>')
    # The video section stays out of sight until at least one approved video is set (site.js).
    videos = section('videos hide-empty', t['videos_h'], video_block(t, 4), t['videos_sub']).replace('<section ', '<section hidden ', 1)
    faq = section('faqs', t['faq_h'], faq_items(t, [1, 13, 5, 3, 4, 14, 15]) + f'<a class="more" href="/ja/faq.html">{t["more_faq"]}</a>'
                  f'<a class="more tight" href="/ja/column.html">{t["more_column"]}</a>')
    cta = section('cta final', k['final_h'], f'<p>{t["cta_b"]}</p>' + ja_buttons(t) + join_link(t, 'ja'))
    co = section('company', t['co_h'], f'<div class="split2">{company_table(t)}{insurance_card(t)}</div>'
                 f'<a class="more" href="/ja/company.html">{t["more_company"]}</a>')
    return hero + facts3('ja') + f'<div class="wrap">{eligibility(t)}</div>' + worry + why + cmp_ + flow + costs.short('ja') + trust + banner_rail('ja') + base + videos + faq + cta + co


def facts3(lang: str) -> str:
    """Three large facts right under the hero (numbers and words from emphasis.FACTS3)."""
    return '<div class="facts"><ul class="wrap">' + ''.join(
        f'<li><p class="big">{n}<small>{u}</small></p><p class="what">{w}</p><p class="more-info">{m}</p></li>'
        for n, u, w, m in emphasis.FACTS3[lang]) + '</ul></div>'


def join_link(t: dict, lang: str) -> str:
    return f'<p class="join-link">{t["join_note"]}<br><a href="/join/?new=1&amp;lang={lang}">{t["btn_join"]}</a></p>'


def page_index(t: dict, lang: str) -> str:
    if lang == 'ja':
        return page_index_ja(t)
    hero = (f'<section class="hero"><div class="hero-img"><img src="/site/img/hero.webp" alt="{e(t["hero_alt"])}" fetchpriority="high"></div>'
            f'<div class="hero-text wrap"><p class="eyebrow">{t["brand_line"]}</p><h1>{t["hero_h"]}</h1><p class="sub">{t["hero_sub"]}</p>'
            f'<p class="women-free"><strong>{t["women_free"]}</strong><span>{t["women_free_sub"]}</span></p>'
            + (f'<p class="country-chip">{KO_COUNTRY["chip"]}</p>' if lang == 'ko' else '')
            + f'<p class="free" data-setting="freeConsult" hidden>{t["free_badge"]}</p>'
            f'<div class="btns">'
            + (f'<a class="btn line" data-setting="lineUrl" hidden target="_blank" rel="noopener">{t["btn_line"]}</a>' if lang == 'ja' else '')
            + f'<a class="btn primary" href="/{lang}/contact.html#form">{t["cta_book"]}</a>'
            f'<a class="btn ghost" href="/{lang}/stories.html">{t["cta_stories"]}</a></div>'
            f'<p class="img-note">{t["img_note"]}</p></div></section>')
    videos = section('videos', t['videos_h'], video_block(t, 4), t['videos_sub'])
    trust = section('trust', t['trust_h'], cards([
        (t['trust1_h'], t['trust1_b']), (t['trust2_h'], t['trust2_b']), (t['trust3_h'], t['trust3_b']), (t['trust4_h'], t['trust4_b'])])
        + f'<div class="cert-head"><p class="cert-badge">KOREA CERTIFIED</p><h3>{t["docs_h"]}</h3></div>' + docs_gallery(t),
        t['trust_sub'])
    support = section('support', t['sup_h'],
                      f'<div class="split">{photo("walk.webp", t["walk_alt"], t)}<div>{para(t["sup_body"])}'
                      f'<ul class="ticks"><li>{t["sup_li1"]}</li><li>{t["sup_li2"]}</li><li>{t["sup_li3"]}</li><li>{t["sup_li4"]}</li></ul>'
                      f'<a class="more" href="/{lang}/service.html">{t["more_service"]}</a><a class="more tight" href="/{lang}/column.html">{t["more_column"]}</a></div></div>', t['sup_sub'])
    flow = section('flow', t['flow_h'], steps(t) + f'<a class="more" href="/{lang}/flow.html">{t["more_flow"]}</a>', t['flow_sub'])
    base = section('base', t['base_h'],
                   f'<div class="split">{photo("office-main.webp", t["office_alt"], t, note=t["office_cap"])}<div><div class="card"><h3>{t["hq_h"]}</h3><p>{t["hq_b"]}</p></div>{japan_block(t)}</div></div>')
    faq = section('faqs', t['faq_h'], faq_items(t, [1, 15, 2, 3, 4]) + f'<a class="more" href="/{lang}/faq.html">{t["more_faq"]}</a>')
    cta = section('cta', t['cta_h'], f'<p>{t["cta_b"]}</p>' + contact_buttons(t, lang))
    co = section('company', t['co_h'], f'<div class="split2">{company_table(t)}{insurance_card(t)}</div>'
                 f'<a class="more" href="/{lang}/company.html">{t["more_company"]}</a>')
    rail = banner_rail(lang)
    return hero + facts3(lang) + f'<div class="wrap">{eligibility(t)}</div>' + rail + country_section(lang) + videos + trust + support + flow + costs.short(lang) + base + faq + cta + co


def page_about(t: dict, lang: str) -> str:
    return (section('about', t['about_h'],
                    f'<div class="split">{photo("cook.webp", t["cook_alt"], t)}<div class="prose">{para(t["about_body"])}</div></div>', t['about_sub'])
            + section('values', t['values_h'], cards([(t['val1_h'], t['val1_b']), (t['val2_h'], t['val2_b']), (t['val3_h'], t['val3_b'])])))


def page_service(t: dict, lang: str) -> str:
    items = [(t[f'svc{i}_h'], t[f'svc{i}_b']) for i in range(1, 8)]
    staff = f'<div class="card" data-setting="staffInfo" hidden><h3>{t["staff_h"]}</h3><p data-text></p></div>'
    return (section('service', t['svc_h'], cards(items), t['svc_sub']) + country_section(lang)
            + section('culture', t['culture_h'],
                      f'<div class="split">{photo("consult.webp", t["consult_alt"], t)}<div class="prose">{para(t["culture_body"])}</div></div>{staff}'))


def page_flow(t: dict, lang: str) -> str:
    fees = (f'<div class="card fees"><h3>{t["fees_h"]}</h3><p data-setting="fees" data-empty="{e(t["fees_empty"])}">{t["fees_empty"]}</p>'
            f'<p class="free" data-setting="freeConsult" hidden>{t["free_badge"]}</p></div>')
    parties = (f'<table class="info"><tr><th>{t["party_contract"]}</th><td>{FACTS["company"]}</td></tr>'
               f'<tr><th>{t["party_pay"]}</th><td>{t["party_pay_v"]}</td></tr>'
               f'<tr><th>{t["party_privacy"]}</th><td>{FACTS["company"]}（{t["co_rep"]} {FACTS["rep"]}）</td></tr>'
               f'<tr><th>{t["party_contact"]}</th><td><a href="/{lang}/contact.html">{t["party_contact_v"]}</a></td></tr></table>')
    return (section('flow', t['flow_h'], steps(t), t['flow_sub'])
            + costs.full(lang) + section('fees', t['fees_sec_h'], fees + f'<h3 class="mt">{t["party_h"]}</h3>' + parties))


def page_stories(t: dict, lang: str) -> str:
    return section('videos', t['stories_h'], video_block(t, 12) + f'<p class="note">{t["stories_note"]}</p>', t['stories_sub'])


def page_column(t: dict, lang: str) -> str:
    toc = '<ul class="toc">' + ''.join(f'<li><a href="#c{i}">{t[f"col{i}_h"]}</a></li>' for i in range(1, 8)) + '</ul>'
    arts = ''.join(f'<article class="column" id="c{i}"><h3>{t[f"col{i}_h"]}</h3>{para(t[f"col{i}_b"])}</article>' for i in range(1, 8))
    return section('columns', t['col_h'], toc + arts, t['col_sub'])


def page_faq(t: dict, lang: str) -> str:
    return section('faqs', t['faq_h'], faq_items(t, [1, 15, *range(2, 15)]))


def page_company(t: dict, lang: str) -> str:
    return (section('company', t['co_h'], company_table(t) + f'<p class="note">{t["co_note"]}</p>')
            + section('office', t['office_h'], office_block(t), t['office_sub'])
            + section('certs', t['docs_h'], docs_gallery(t), t['docs_sub'])
            + section('insurance', t['ins_sec_h'], insurance_card(t))
            + section('base', t['base_h'], f'<div class="card"><h3>{t["hq_h"]}</h3><p>{t["hq_b"]}</p></div>{japan_block(t)}'))


def page_contact(t: dict, lang: str) -> str:
    opt = lambda name, pairs: ''.join(f'<option value="{v}">{t[k]}</option>' for v, k in pairs)
    methods = [('email', 'm_email'), ('phone', 'm_phone')]
    methods = ([('line', 'm_line')] if lang == 'ja' else [('kakao', 'm_kakao')] if lang == 'ko' else []) + methods
    form = (f'<form class="consult card" id="form" novalidate data-lang="{lang}">'
            f'<label><span>{t["f_nick"]}<em>{t["req"]}</em></span><input name="nickname" maxlength="40" required autocomplete="nickname"></label>'
            f'<label><span>{t["f_nat"]}<em>{t["req"]}</em></span><select name="nationality" required><option value=""></option>'
            + opt('nat', [('japan', 'nat_japan'), ('korea', 'nat_korea'), ('other', 'nat_other')]) + '</select></label>'
            f'<label><span>{t["f_region"]}<em class="opt">{t["opt"]}</em></span><input name="region" maxlength="60" placeholder="{e(t["f_region_ph"])}"></label>'
            f'<label><span>{t["f_age"]}<em>{t["req"]}</em></span><select name="age" required><option value=""></option>'
            + opt('age', [('20s', 'age20'), ('30s', 'age30'), ('40s', 'age40'), ('50s', 'age50'), ('60s+', 'age60')]) + '</select></label>'
            + (f'<fieldset class="countries wide"><legend>{KO_COUNTRY["f_label"]}<em>{t["req"]}</em></legend>'
               + ''.join(f'<label class="check"><input type="checkbox" name="country" value="{v}"> <span>{n}</span></label>' for v, n in COUNTRIES)
               + '</fieldset>' if lang == 'ko' else '')
            + f'<label><span>{t["f_method"]}<em>{t["req"]}</em></span><select name="method" required><option value=""></option>' + opt('m', methods) + '</select></label>'
            f'<label><span>{t["f_contact"]}<em>{t["req"]}</em></span><input name="contact" maxlength="120" required placeholder="{e(t["f_contact_ph"])}"'
            f' data-ph-line="{e(t["ph_line"])}" data-ph-kakao="{e(t["ph_kakao"])}" data-ph-email="{e(t["ph_email"])}" data-ph-phone="{e(t["ph_phone"])}">'
            + (f'<small class="hint" data-hint-line hidden>{t["f_line_hint"]}</small>' if t['f_line_hint'] else '') + '</label>'
            f'<label class="wide"><span>{t["f_body"]}<em class="opt">{t["opt"]}</em></span><textarea name="body" rows="4" maxlength="2000" placeholder="{e(t["f_body_ph"])}"></textarea></label>'
            f'<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>'
            f'<label class="check wide"><input type="checkbox" name="consent" required> <span>{t["f_consent"]} <a href="/{lang}/privacy.html" target="_blank">{t["privacy_link"]}</a></span></label>'
            f'<p class="note wide">{t["f_note"]}</p>'
            f'<div class="wide"><button class="btn primary" type="submit">{t["f_submit"]}</button></div>'
            f'<p class="result wide" role="status" hidden></p></form>')
    msgs = (f'<div hidden data-msg-sent="{e(t["f_sent"])}" data-msg-missing="{e(t["f_missing"])}" '
            f'data-msg-err="{e(t["f_err"])}" data-msg-err-sel="{e(t["f_err_sel"])}" data-msg-err-consent="{e(t["f_err_consent"])}" '
            f'data-msg-err-nat="{e(t["f_err_nat"])}" data-msg-wait="{e(t["f_wait"])}" data-msg-error="{e(t["f_error"])}"></div>')
    return section('contact', t['contact_h'], eligibility(t) + f'<p>{t["contact_b"]}</p>' + contact_buttons(t, lang).replace(
        f'<a class="btn" href="/{lang}/contact.html#form">{t["btn_form"]}</a>', '') + form + msgs + join_link(t, lang), t['contact_sub'])


def page_privacy(t: dict, lang: str) -> str:
    return section('privacy prose', t['pp_h'], para(t['pp_body']) + f'<h2 class="mt">{t["tos_h"]}</h2>' + para(t['tos_body']))


PAGES = {
    'index': page_index, 'about': page_about, 'service': page_service, 'flow': page_flow, 'stories': page_stories,
    'column': page_column, 'faq': page_faq, 'company': page_company, 'contact': page_contact, 'privacy': page_privacy,
}
