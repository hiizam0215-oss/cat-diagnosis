'use strict';

const userNameInput = document.getElementById('user-name');
const assessmentButton = document.getElementById('assessment');
const resultDivision = document.getElementById('result-area');
const tweetDivision = document.getElementById('tweet-area');

assessmentButton.addEventListener('click', () => {
    const userName = userNameInput.value;

    if (userName.length === 0) {
        return;
    }

    resultDivision.innerText = '';

    const headerDivision = document.createElement('div');
    headerDivision.setAttribute('class', 'card-header text-bg-warning fw-bold');
    headerDivision.innerText = '🐾 診断結果';

    const bodyDivision = document.createElement('div');
    bodyDivision.setAttribute('class', 'card-body');

    const paragraph = document.createElement('p');
    paragraph.setAttribute('class', 'card-text');

    const result = assessment(userName);
    paragraph.innerText = result;

    bodyDivision.appendChild(paragraph);

    resultDivision.setAttribute('class', 'card');
    resultDivision.appendChild(headerDivision);
    resultDivision.appendChild(bodyDivision);

    tweetDivision.innerText = '';

    const anchor = document.createElement('a');

    const hrefValue =
        'https://x.com/intent/tweet?button_hashtag=' +
        encodeURIComponent('もしあなたが猫だったら診断') +
        '&ref_src=twsrc%5Etfw';

    anchor.setAttribute('href', hrefValue);
    anchor.setAttribute('class', 'twitter-hashtag-button');
    anchor.setAttribute('data-text', result);
    anchor.innerText = 'Tweet #もしあなたが猫だったら診断';

    tweetDivision.appendChild(anchor);

    const script = document.createElement('script');
    script.setAttribute('src', 'https://platform.twitter.com/widgets.js');
    tweetDivision.appendChild(script);
});

userNameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        assessmentButton.dispatchEvent(new Event('click'));
    }
});

const answers = [
    '###userName###が猫になったら「こたつから絶対に出ない三毛猫」タイプです！冬の主役で、みかんと暖かい場所が大好き。マイペースな魅力で周囲を癒やします。',

    '###userName###が猫になったら「飼い主のキーボードの上で寝る黒猫」タイプです！かまってほしいときは作業を止めてでもアピールする、甘えん坊で賢い猫です。',

    '###userName###が猫になったら「段ボール箱を見たら入らずにはいられない茶トラ」タイプです！好奇心旺盛で、どんな狭い箱にもジャストフィットする特技を持っています。',

    '###userName###が猫になったら「窓辺で日向ぼっこしながら街を見守るキジトラ」タイプです！実はご近所の猫たちのまとめ役。落ち着いた雰囲気で頼りにされます。',

    '###userName###が猫になったら「おやつの袋の音だけは聞き逃さないハチワレ」タイプです！普段はクールに振る舞っていますが、美味しいものには目がありません。',

    '###userName###が猫になったら「深夜3時に突然ダッシュを始める白猫」タイプです！昼間はおとなしいのに、夜になると謎のエネルギーが爆発するタイプです。',

    '###userName###が猫になったら「初対面の人にもスリスリ寄っていく人懐っこいサビ猫」タイプです！誰とでもすぐに仲良くなれる、天性のアイドル気質を持っています。',

    '###userName###が猫になったら「高い棚の上から人間を観察する長毛猫」タイプです！マイペースでプライド高めですが、実は誰よりも周りのことをよく見ています。',

    '###userName###が猫になったら「おもちゃの猫じゃらしに全力で飛びつく子猫気質のスコティッシュ」タイプです！いつまでも無邪気さを忘れない、みんなのムードメーカーです。',

    '###userName###が猫になったら「お風呂のドアの前でずっと待っている心配性なロシアンブルー」タイプです！大切な人のことが気になって仕方ない、とても優しい性格です。'
];

function assessment(userName) {
    let sumOfCharCode = 0;

    for (let i = 0; i < userName.length; i++) {
        sumOfCharCode = sumOfCharCode + userName.charCodeAt(i);
    }

    const index = sumOfCharCode % answers.length;

    let result = answers[index];
    result = result.replaceAll('###userName###', userName);

    return result;
}
