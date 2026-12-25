// shared/gamesLocalization.ts
import { GameInfo, SupportedLanguage } from './types';

interface GameTranslation {
  title: string;
  subtitle: string;
  description: string;
  rulesOverview: string[];
  tags: string[];
}

export const GAME_TRANSLATIONS: Record<string, Partial<Record<SupportedLanguage, GameTranslation>>> = {
  'liar-game': {
    en: {
      title: '🤫 The Liar Game',
      subtitle: 'Find the Liar who does not know the secret word.',
      description: 'Find the Liar who does not know the secret word. The host sets 1–10 rounds (default 2). Each round has one nomination per player count, with no speaking time limit. The Liar may guess during discussion or voting: correct wins, incorrect loses. A tied vote or accusing a citizen lets the Liar win; catching the Liar grants one final guess.',
      rulesOverview: [
        'The host sets 1–10 rounds (default 2). Each round has one nomination per player count, with no speaking time limit.',
        'The Liar may guess during discussion or voting: correct wins, incorrect loses. A tied vote or accusing a citizen lets the Liar win; catching the Liar grants one final guess.'
      ],
      tags: ['Social Deduction', 'Bluffing', 'Must-Play', 'Voice Chat']
    },
    ja: {
      title: '🤫 ライアーゲーム',
      subtitle: '秘密のお題を知らないライアーを見つけよう。',
      description: '秘密のお題を知らないライアーを見つけよう。 初期設定は2ラウンド。ホストが1〜10に変更できます。各ラウンドの指名回数は参加人数分で、発言時間の制限はありません。 ライアーは討論・投票中も回答可能。正解なら勝ち、不正解なら負け。同票・市民への最多票はライアーの勝ち。ライアーを指名すると最後の回答チャンスがあります。',
      rulesOverview: [
        '初期設定は2ラウンド。ホストが1〜10に変更できます。各ラウンドの指名回数は参加人数分で、発言時間の制限はありません。',
        'ライアーは討論・投票中も回答可能。正解なら勝ち、不正解なら負け。同票・市民への最多票はライアーの勝ち。ライアーを指名すると最後の回答チャンスがあります。'
      ],
      tags: ['人狼', '心理戦', '定番', 'ボイス推奨']
    },
    'zh-TW': {
      title: '🤫 誰是臥底 (Liar Game)',
      subtitle: '找出不知道秘密題目的說謊者。',
      description: '找出不知道秘密題目的說謊者。 預設2輪，房主可設1～10輪。每輪指名次數等於人數，發言不限時。 說謊者可在討論或投票時猜答案：猜對獲勝，猜錯落敗。同票或指認平民時說謊者獲勝；被指認後還有最後一次猜題機會。',
      rulesOverview: [
        '預設2輪，房主可設1～10輪。每輪指名次數等於人數，發言不限時。',
        '說謊者可在討論或投票時猜答案：猜對獲勝，猜錯落敗。同票或指認平民時說謊者獲勝；被指認後還有最後一次猜題機會。'
      ],
      tags: ['陣營推理解謎', '心理戰', '派對必備', '語音推薦']
    },
    de: {
      title: '🤫 Das Lügner-Spiel',
      subtitle: 'Findet den Lügner, der das geheime Wort nicht kennt.',
      description: 'Findet den Lügner, der das geheime Wort nicht kennt. Standard: 2 Runden, vom Host auf 1–10 einstellbar. Pro Runde gibt es so viele Wortmeldungen wie Spieler, ohne Zeitlimit. Der Lügner darf während Diskussion und Abstimmung raten: richtig gewinnt, falsch verliert. Gleichstand oder ein beschuldigter Bürger bedeutet Sieg des Lügners; wird er erkannt, darf er zuletzt noch einmal raten.',
      rulesOverview: [
        'Standard: 2 Runden, vom Host auf 1–10 einstellbar. Pro Runde gibt es so viele Wortmeldungen wie Spieler, ohne Zeitlimit.',
        'Der Lügner darf während Diskussion und Abstimmung raten: richtig gewinnt, falsch verliert. Gleichstand oder ein beschuldigter Bürger bedeutet Sieg des Lügners; wird er erkannt, darf er zuletzt noch einmal raten.'
      ],
      tags: ['Deduktion', 'Bluffen', 'Party', 'Voice-Chat']
    },
    pt: {
      title: '🤫 O Jogo do Mentiroso',
      subtitle: 'Encontrem o mentiroso que não conhece a palavra secreta.',
      description: 'Encontrem o mentiroso que não conhece a palavra secreta. São 2 rodadas por padrão, ajustáveis de 1 a 10. Cada rodada tem tantas indicações quanto jogadores, sem limite de fala. O mentiroso pode adivinhar durante a discussão ou votação: acerto vence, erro perde. Empate ou acusação de um cidadão dá vitória ao mentiroso; se descoberto, ele tem uma última tentativa.',
      rulesOverview: [
        'São 2 rodadas por padrão, ajustáveis de 1 a 10. Cada rodada tem tantas indicações quanto jogadores, sem limite de fala.',
        'O mentiroso pode adivinhar durante a discussão ou votação: acerto vence, erro perde. Empate ou acusação de um cidadão dá vitória ao mentiroso; se descoberto, ele tem uma última tentativa.'
      ],
      tags: ['Dedução Social', 'Blefe', 'Festa', 'Chat de Voz']
    },
    es: {
      title: '🤫 El Juego del Mentiroso',
      subtitle: 'Encuentra al mentiroso que desconoce la palabra secreta.',
      description: 'Encuentra al mentiroso que desconoce la palabra secreta. 2 rondas por defecto, configurables de 1 a 10. Cada ronda tiene tantas intervenciones como jugadores, sin límite de tiempo. El mentiroso puede responder durante el debate o la votación: acertar gana, fallar pierde. Un empate o acusar a un ciudadano le da la victoria; si es descubierto, tiene un último intento.',
      rulesOverview: [
        '2 rondas por defecto, configurables de 1 a 10. Cada ronda tiene tantas intervenciones como jugadores, sin límite de tiempo.',
        'El mentiroso puede responder durante el debate o la votación: acertar gana, fallar pierde. Un empate o acusar a un ciudadano le da la victoria; si es descubierto, tiene un último intento.'
      ],
      tags: ['Deducción', 'Engaño', 'Fiesta', 'Voz Recomendada']
    },
    fr: {
      title: '🤫 Le Jeu du Menteur',
      subtitle: 'Trouvez le menteur qui ignore le mot secret.',
      description: 'Trouvez le menteur qui ignore le mot secret. 2 manches par défaut, réglables de 1 à 10. Chaque manche comporte autant de prises de parole que de joueurs, sans limite de temps. Le menteur peut répondre pendant le débat ou le vote : bonne réponse, victoire ; mauvaise réponse, défaite. Égalité ou accusation d’un citoyen : victoire du menteur. S’il est découvert, il dispose d’un dernier essai.',
      rulesOverview: [
        '2 manches par défaut, réglables de 1 à 10. Chaque manche comporte autant de prises de parole que de joueurs, sans limite de temps.',
        'Le menteur peut répondre pendant le débat ou le vote : bonne réponse, victoire ; mauvaise réponse, défaite. Égalité ou accusation d’un citoyen : victoire du menteur. S’il est découvert, il dispose d’un dernier essai.'
      ],
      tags: ['Déduction Sociale', 'Bluff', 'Soirée', 'Vocal']
    }
  },

  'chosung-quiz': {
    en: {
      title: '⏱️ Initial Consonant Speed Quiz',
      subtitle: 'Take turns hosting! Guess words before anyone else',
      description: 'One player hosts and inputs a secret keyword. Guess the word in real-time chat as hints and initials are revealed!',
      rulesOverview: [
        'Each round, one player hosts and sets a category with the target word.',
        'First player to guess the correct word in chat scores points.',
        'The host scores maximum points when around 50% of players guess correctly.',
        'If everyone votes to pass, the round is skipped.'
      ],
      tags: ['Speed Quiz', 'Word Game', 'Host Battle', 'Party']
    },
    ja: {
      title: '⏱️ スピード頭文字クイズ',
      subtitle: '順番に出題者！早押し単語当てバトル',
      description: '出題者がヒントとお題を出題！チャットで誰よりも早く正解を入力してポイントを獲得しよう。',
      rulesOverview: [
        '順番に1人が出題者となりカテゴリーと正解ワードを入力します。',
        'チャット欄に正解を素早く打ち込んでスコアを獲得します。',
        '参加者の約50%が正解した際に出題者に最高得点が入ります。'
      ],
      tags: ['クイズ', '早押し', '対戦', 'パーティー']
    },
    'zh-TW': {
      title: '⏱️ 開頭字母極速猜詞',
      subtitle: '輪流擔任出題者！搶先一步猜出關鍵詞',
      description: '出題者給出分類與提示，全場在聊天室中極速競猜！誰能最快搶答奪冠？',
      rulesOverview: [
        '每輪輪流由一人擔任出題者並設定答案。',
        '玩家在聊天框中搶先輸入正確單字得分。',
        '當約一半的玩家答對時，出題者獲得最高獎勵積分。'
      ],
      tags: ['益智猜謎', '極速搶答', '派對聚會', '熱門']
    },
    'de': {
      title: "💡 Hangul-Konsonanten-Quiz",
      subtitle: "Der Raumleiter moderiert! Wer tippt das Wort am schnellsten?",
      description: "Errate die Wörter anhand der Anfangsbuchstaben! Rasante Wortduelle mit Echtzeit-Tastatureingabe.",
      rulesOverview: [
        "Der Moderator gibt Anfangsbuchstaben und Kategorien vor.",
        "Alle Spieler tippen ihre Antworten schnellstmöglich in den Chat.",
        "Wer als Erster das richtige Wort nennt, sichert sich den Punkt."
      ],
      tags: ["Worträtsel", "Schnelligkeit", "Wortschatz", "Moderation"]
    },
    'pt': {
      title: "💡 Quiz de Consoantes Iniciais",
      subtitle: "O anfitrião comanda a rodada! Digite rápido para pontuar",
      description: "Adivinhe palavras através das iniciais! Batalha rápida de vocabulário e digitação em tempo real.",
      rulesOverview: [
        "O anfitrião define as letras iniciais e a dica temática.",
        "Os participantes digitam palpites no chat em tempo real.",
        "A resposta correta mais rápida ganha a pontuação máxima."
      ],
      tags: ["Quiz de Palavras", "Reflexo", "Vocabulário", "Competitivo"]
    },
    'es': {
      title: "💡 Quiz de Consonantes Rápidas",
      subtitle: "¡El anfitrión modera! Adivina la palabra antes que nadie",
      description: "¡Descifra términos a través de las consonantes iniciales! Duelo veloz de vocabulario y reflejos.",
      rulesOverview: [
        "El anfitrión presenta las siglas o consonantes con una pista.",
        "Los jugadores escriben sus respuestas a toda velocidad.",
        "El primer jugador en acertar se lleva los puntos de la ronda."
      ],
      tags: ["Juego de Palabras", "Agilidad Mental", "Vocabulario", "Competitivo"]
    },
    'fr': {
      title: "💡 Quiz des Consonnes Éclair",
      subtitle: "L'hôte anime la manche ! Tapez le bon mot en premier",
      description: "Devinez le mot à partir de ses consonnes initiales ! Un défi ultra-rapide de vocabulaire et de réflexes.",
      rulesOverview: [
        "L'hôte propose des lettres initiales et un thème indice.",
        "Tous les joueurs écrivent leur proposition en direct.",
        "La réponse exacte la plus rapide remporte le point."
      ],
      tags: ["Jeu de Mots", "Rapidité", "Vocabulaire", "Compétition"]
    }
  },

  'worldcup': {
    en: {
      title: '🏆 Ideal Matchup World Cup',
      subtitle: 'A majority-vote favorites tournament.',
      description: 'A majority-vote favorites tournament. Choose 4, 8, 16, 32, 64 or 128 entries; the bracket shrinks if the pack is smaller. No voting time limit. After everyone votes, the host confirms the majority winner and chooses only in a tie.',
      rulesOverview: [
        'Choose 4, 8, 16, 32, 64 or 128 entries; the bracket shrinks if the pack is smaller.',
        'No voting time limit. After everyone votes, the host confirms the majority winner and chooses only in a tie.'
      ],
      tags: ['Voting', 'Tournament', 'World Cup', 'Custom Packs']
    },
    ja: {
      title: '🏆 理想の選択！トーナメントワールドカップ',
      subtitle: '多数決で進出する理想のワールドカップ！',
      description: '多数決で進出する理想のワールドカップ！ 4・8・16・32・64・128枠から選択。候補不足なら規模を縮小します。 投票時間は無制限。全員の投票後にホストが確定し、最多票が進出。同票時のみホストが選びます。',
      rulesOverview: [
        '4・8・16・32・64・128枠から選択。候補不足なら規模を縮小します。',
        '投票時間は無制限。全員の投票後にホストが確定し、最多票が進出。同票時のみホストが選びます。'
      ],
      tags: ['投票', 'ワールドカップ', 'トーナメント', 'カスタムパック']
    },
    'zh-TW': {
      title: '🏆 即時二選一 理想盃大賽',
      subtitle: '多數票晉級的理想世界盃！',
      description: '多數票晉級的理想世界盃！ 可選4、8、16、32、64、128強，候選不足時縮小規模。 投票不限時。全員投票後由房主確認，多數票晉級，僅同票時由房主選擇。',
      rulesOverview: [
        '可選4、8、16、32、64、128強，候選不足時縮小規模。',
        '投票不限時。全員投票後由房主確認，多數票晉級，僅同票時由房主選擇。'
      ],
      tags: ['即時投票', '理想盃', '錦標賽', '自訂題庫']
    },
    'de': {
      title: "🏆 Ultimativer Matchup-Worldcup",
      subtitle: 'Favoritenturnier mit Mehrheitsentscheid.',
      description: 'Favoritenturnier mit Mehrheitsentscheid. 4, 8, 16, 32, 64 oder 128 Kandidaten; bei weniger Kandidaten wird das Feld verkleinert. Kein Zeitlimit. Nach allen Stimmen bestätigt der Host den Mehrheitssieger; nur bei Gleichstand entscheidet er selbst.',
      rulesOverview: [
        '4, 8, 16, 32, 64 oder 128 Kandidaten; bei weniger Kandidaten wird das Feld verkleinert.',
        'Kein Zeitlimit. Nach allen Stimmen bestätigt der Host den Mehrheitssieger; nur bei Gleichstand entscheidet er selbst.'
      ],
      tags: ["Turnier", "Voting", "Diskussion", "Party"]
    },
    'pt': {
      title: "🏆 Copa do Mundo de Confrontos",
      subtitle: 'Torneio de favoritos por maioria.',
      description: 'Torneio de favoritos por maioria. Escolha 4, 8, 16, 32, 64 ou 128 candidatos; a chave diminui se faltarem opções. Sem limite de votação. Após todos votarem, o anfitrião confirma a maioria e só escolhe em caso de empate.',
      rulesOverview: [
        'Escolha 4, 8, 16, 32, 64 ou 128 candidatos; a chave diminui se faltarem opções.',
        'Sem limite de votação. Após todos votarem, o anfitrião confirma a maioria e só escolhe em caso de empate.'
      ],
      tags: ["Torneio", "Votação", "Debate", "Competitivo"]
    },
    'es': {
      title: "🏆 Mundial de Elecciones Definitivo",
      subtitle: 'Torneo de favoritos por mayoría.',
      description: 'Torneo de favoritos por mayoría. Elige 4, 8, 16, 32, 64 o 128 candidatos; el cuadro se reduce si faltan opciones. Sin límite de votación. Tras votar todos, el anfitrión confirma la mayoría y solo decide en caso de empate.',
      rulesOverview: [
        'Elige 4, 8, 16, 32, 64 o 128 candidatos; el cuadro se reduce si faltan opciones.',
        'Sin límite de votación. Tras votar todos, el anfitrión confirma la mayoría y solo decide en caso de empate.'
      ],
      tags: ["Torneo", "Votación", "Debate", "Fiesta"]
    },
    'fr': {
      title: "🏆 Coupe du Monde des Duels",
      subtitle: 'Tournoi de favoris à la majorité.',
      description: 'Tournoi de favoris à la majorité. Choisissez 4, 8, 16, 32, 64 ou 128 candidats ; le tableau diminue si nécessaire. Vote sans limite de temps. Après tous les votes, l’hôte confirme la majorité et ne choisit lui-même qu’en cas d’égalité.',
      rulesOverview: [
        'Choisissez 4, 8, 16, 32, 64 ou 128 candidats ; le tableau diminue si nécessaire.',
        'Vote sans limite de temps. Après tous les votes, l’hôte confirme la majorité et ne choisit lui-même qu’en cas d’égalité.'
      ],
      tags: ["Tournoi", "Votes", "Débat", "Ambiance"]
    }
  },

  'snake-royale': {
    en: {
      title: '🐍 Snake Royale Arena',
      subtitle: 'Survive the shrinking arena.',
      description: 'Survive the shrinking arena. Maps scale with players: 2–4: 22×22; 5–8: 30×30; 9–12: 38×38. Apples grow your snake; dead bodies drop no apples. After 20 seconds, the safe zone shrinks one cell every 8 seconds. A head hitting a wall, body or danger zone is eliminated. One match; last survivor wins, simultaneous extinction is a draw.',
      rulesOverview: [
        'Maps scale with players: 2–4: 22×22; 5–8: 30×30; 9–12: 38×38. Apples grow your snake; dead bodies drop no apples.',
        'After 20 seconds, the safe zone shrinks one cell every 8 seconds. A head hitting a wall, body or danger zone is eliminated. One match; last survivor wins, simultaneous extinction is a draw.'
      ],
      tags: ['Survival', 'Battle Royale', 'Action', 'Skill']
    },
    ja: {
      title: '🐍 スネーク・バトルロイヤル',
      subtitle: '縮小するエリアで最後まで生き残ろう。',
      description: '縮小するエリアで最後まで生き残ろう。 2〜4人は22×22、5〜8人は30×30、9〜12人は38×38。リンゴで成長し、死んだ体からリンゴは出ません。 20秒後から8秒ごとに安全地帯が1マス縮小。頭が壁・体・危険地帯に触れると脱落。1試合制で最後の生存者が勝利、同時全滅は引き分けです。',
      rulesOverview: [
        '2〜4人は22×22、5〜8人は30×30、9〜12人は38×38。リンゴで成長し、死んだ体からリンゴは出ません。',
        '20秒後から8秒ごとに安全地帯が1マス縮小。頭が壁・体・危険地帯に触れると脱落。1試合制で最後の生存者が勝利、同時全滅は引き分けです。'
      ],
      tags: ['スネーク', 'アクション', 'サバイバル', '白熱']
    },
    'zh-TW': {
      title: '🐍 貪食蛇大逃殺',
      subtitle: '在逐漸縮小的場地中生存。',
      description: '在逐漸縮小的場地中生存。 2～4人：22×22；5～8人：30×30；9～12人：38×38。吃蘋果可變長，死亡身體不掉蘋果。 20秒後開始，每8秒安全區縮小一格。頭碰牆、身體或危險區即淘汰。單局最後生存者獲勝，同時全滅則平手。',
      rulesOverview: [
        '2～4人：22×22；5～8人：30×30；9～12人：38×38。吃蘋果可變長，死亡身體不掉蘋果。',
        '20秒後開始，每8秒安全區縮小一格。頭碰牆、身體或危險區即淘汰。單局最後生存者獲勝，同時全滅則平手。'
      ],
      tags: ['大逃殺', '極限生存', '動作競技', '技巧']
    },
    'de': {
      title: "🐍 Schlangen-Battle-Royale",
      subtitle: 'Überlebt die schrumpfende Arena.',
      description: 'Überlebt die schrumpfende Arena. Kartengröße: 2–4 Spieler: 22×22; 5–8: 30×30; 9–12: 38×38. Äpfel verlängern die Schlange; tote Körper lassen keine Äpfel fallen. Nach 20 Sekunden schrumpft die sichere Zone alle 8 Sekunden um ein Feld. Kopfkontakt mit Wand, Körper oder Gefahrenzone eliminiert. Eine Partie; letzter Überlebender gewinnt, gleichzeitiges Aus bedeutet Unentschieden.',
      rulesOverview: [
        'Kartengröße: 2–4 Spieler: 22×22; 5–8: 30×30; 9–12: 38×38. Äpfel verlängern die Schlange; tote Körper lassen keine Äpfel fallen.',
        'Nach 20 Sekunden schrumpft die sichere Zone alle 8 Sekunden um ein Feld. Kopfkontakt mit Wand, Körper oder Gefahrenzone eliminiert. Eine Partie; letzter Überlebender gewinnt, gleichzeitiges Aus bedeutet Unentschieden.'
      ],
      tags: ["Battle Royale", "Retro", "Reflexe", "Arcade"]
    },
    'pt': {
      title: "🐍 Arena Snake Battle Royale",
      subtitle: 'Sobreviva à arena que encolhe.',
      description: 'Sobreviva à arena que encolhe. Mapas: 2–4 jogadores: 22×22; 5–8: 30×30; 9–12: 38×38. Maçãs aumentam a cobra; corpos mortos não deixam maçãs. Após 20 segundos, a zona segura encolhe uma célula a cada 8 segundos. Bater a cabeça na parede, corpo ou zona perigosa elimina. Partida única; último sobrevivente vence, eliminação simultânea de todos é empate.',
      rulesOverview: [
        'Mapas: 2–4 jogadores: 22×22; 5–8: 30×30; 9–12: 38×38. Maçãs aumentam a cobra; corpos mortos não deixam maçãs.',
        'Após 20 segundos, a zona segura encolhe uma célula a cada 8 segundos. Bater a cabeça na parede, corpo ou zona perigosa elimina. Partida única; último sobrevivente vence, eliminação simultânea de todos é empate.'
      ],
      tags: ["Battle Royale", "Cobrinha", "Reflexos", "Competitivo"]
    },
    'es': {
      title: "🐍 Arena Snake Battle Royale",
      subtitle: 'Sobrevive en la arena que se encoge.',
      description: 'Sobrevive en la arena que se encoge. Mapas: 2–4 jugadores: 22×22; 5–8: 30×30; 9–12: 38×38. Las manzanas alargan la serpiente; los cuerpos muertos no dejan manzanas. Tras 20 segundos, la zona segura se reduce una casilla cada 8 segundos. Chocar de cabeza con pared, cuerpo o zona peligrosa elimina. Partida única: gana el último superviviente; eliminación simultánea de todos es empate.',
      rulesOverview: [
        'Mapas: 2–4 jugadores: 22×22; 5–8: 30×30; 9–12: 38×38. Las manzanas alargan la serpiente; los cuerpos muertos no dejan manzanas.',
        'Tras 20 segundos, la zona segura se reduce una casilla cada 8 segundos. Chocar de cabeza con pared, cuerpo o zona peligrosa elimina. Partida única: gana el último superviviente; eliminación simultánea de todos es empate.'
      ],
      tags: ["Battle Royale", "Retro", "Reflejos", "Multijugador"]
    },
    'fr': {
      title: "🐍 Snake Battle Royale Arena",
      subtitle: 'Survivez dans une arène qui rétrécit.',
      description: 'Survivez dans une arène qui rétrécit. Cartes : 2–4 joueurs : 22×22 ; 5–8 : 30×30 ; 9–12 : 38×38. Les pommes allongent le serpent ; les corps morts ne laissent aucune pomme. Après 20 secondes, la zone sûre rétrécit d’une case toutes les 8 secondes. Un choc de tête contre un mur, un corps ou la zone dangereuse élimine. Partie unique ; dernier survivant gagnant, élimination simultanée de tous : égalité.',
      rulesOverview: [
        'Cartes : 2–4 joueurs : 22×22 ; 5–8 : 30×30 ; 9–12 : 38×38. Les pommes allongent le serpent ; les corps morts ne laissent aucune pomme.',
        'Après 20 secondes, la zone sûre rétrécit d’une case toutes les 8 secondes. Un choc de tête contre un mur, un corps ou la zone dangereuse élimine. Partie unique ; dernier survivant gagnant, élimination simultanée de tous : égalité.'
      ],
      tags: ["Battle Royale", "Rétro", "Reflexes", "Survie"]
    }
  },

  'balance-debate': {
    en: {
      title: '⚖️ Extreme Balance Debate',
      subtitle: 'Pick the lesser evil in hilarious impossible choices!',
      description: 'Debate ridiculous life-or-death dilemmas! Vote secretly, defend your choice on voice, and see where the party stands.',
      rulesOverview: [
        'Two extreme and absurd scenarios are presented.',
        'Vote for your choice within the time limit.',
        'Defend your pick on microphone and view the group breakdown.'
      ],
      tags: ['Debate', 'Hilarious', 'Icebreaker', 'Voice Chat']
    },
    ja: {
      title: '⚖️ 究極の2択！バランスディベート',
      subtitle: 'どっちを選んでも地獄！？究極の選択討論ゲーム',
      description: '恋愛・友情・日常の極端な2択！制限時間内に選択し、マイクで自分の意見を熱く語り合おう。',
      rulesOverview: [
        '極端でユーモラスな2つのシチュエーションが提示されます。',
        '制限時間内に自分の選ぶ選択肢に投票します。',
        'なぜそちらを選んだのかボイスチャットで白熱トーク！'
      ],
      tags: ['究極の2択', '討論', 'ディベート', '盛り上がる']
    },
    'zh-TW': {
      title: '⚖️ 極限二選一 辯論修羅場',
      subtitle: '怎麼選都超崩潰！考驗人性的終極靈魂選擇',
      description: '愛情、友情與人生荒謬二選一！時限內做出選擇，開麥互相辯論誰的理由更合理。',
      rulesOverview: [
        '系統呈現兩種極端又荒謬的世紀難題。',
        '所有人在倒數計時結束前做出投票。',
        '透過語音發表自己的觀點，展開歡樂辯論！'
      ],
      tags: ['二選一', '即時辯論', '靈魂拷問', '破冰必備']
    },
    'de': {
      title: "⚖️ Extremes Entscheidungs-Duell",
      subtitle: "Wähle das geringere Übel bei verrückten Dilemmas!",
      description: "Zwei unmögliche Optionen! Stimme geheim ab, diskutiere hitzig und ändere deine Meinung in Runde 2.",
      rulesOverview: [
        "Wähle in Phase 1 heimlich deine bevorzugte Option.",
        "Diskutiere per Mikrofon und überzeuge die Gegenseite.",
        "In Phase 2 können Spieler ihre Stimmen wechseln."
      ],
      tags: ["Debatte", "Dilemma", "Entscheidung", "Diskussion"]
    },
    'pt': {
      title: "⚖️ Debate de Escolhas Extremas",
      subtitle: "Escolha o menor dos males em dilemas hilários!",
      description: "Duas opções impossíveis! Vote secretamente, defenda seu ponto de vista e mude de lado na fase 2.",
      rulesOverview: [
        "Vote secretamente na opção que achar menos pior na fase 1.",
        "Abra seu microfone no Discord e tente convencer o grupo.",
        "Na fase 2, qualquer jogador pode mudar de lado antes do resultado."
      ],
      tags: ["Debate", "Dilema", "Votação", "Amizade"]
    },
    'es': {
      title: "⚖️ Debate de Dilemas Extremos",
      subtitle: "¡Elige el mal menor en situaciones imposibles y divertidas!",
      description: "Dos alternativas extremas. Vota en secreto, defiende tu postura en voz alta y cambia de bando al final.",
      rulesOverview: [
        "Selecciona en secreto tu opción favorita en la primera fase.",
        "Debate por micrófono intentando convencer al bando opuesto.",
        "En la fase final, los indecisos pueden cambiar de equipo."
      ],
      tags: ["Debate", "Dilemas", "Opinión", "Polémica"]
    },
    'fr': {
      title: "⚖️ Débat des Choix Impossibles",
      subtitle: "Choisissez le moindre mal face à des dilemmes insolites !",
      description: "Deux choix déchirants ! Votez en secret, débattez en vocal et retournez votre veste en phase 2.",
      rulesOverview: [
        "Votez secrètement pour votre option préférée en phase 1.",
        "Prenez la parole au micro pour convaincre l'équipe adverse.",
        "En phase 2, changez de camp si les arguments vous ont convaincu."
      ],
      tags: ["Débat", "Dilemmes", "Discussion", "Convivial"]
    }
  },

  'smart-mafia': {
    en: {
      title: '🕵️ Smart Mafia',
      subtitle: 'Psychological warfare! Mafia vs Citizens',
      description: 'The ultimate social deduction classic. Deceive during daytime trials and assassinate targets in the shadows of night.',
      rulesOverview: [
        'Roles are secretly assigned: Mafia, Police, Doctor, and Citizens.',
        'Discuss and vote to execute suspects during daytime.',
        'Special roles perform secret nighttime operations.',
        'Citizens win by eliminating all Mafia suspects.'
      ],
      tags: ['Mafia', 'Social Deduction', 'Strategy', 'Voice Chat']
    },
    ja: {
      title: '🕵️ スマート人狼 (Smart Mafia)',
      subtitle: '昼の舌戦と夜の暗殺！究極の心理サスペンス',
      description: '心理戦の金字塔！昼の処刑裁判と夜の特殊役職アクションで市民とマフィアが雌雄を決する。',
      rulesOverview: [
        'マフィア、警察、医者、市民の役職が秘密裏に割り振られます。',
        '昼の議論で怪しいプレイヤーを多数決で処刑。',
        '夜フェーズでは各役職が秘密裏に行動を起こします。'
      ],
      tags: ['人狼', '心理戦', '戦略', 'ボイス推奨']
    },
    'zh-TW': {
      title: '🕵️ 智慧狼人殺 (Smart Mafia)',
      subtitle: '白天的唇槍舌戰與黑夜暗殺！經典心理博弈',
      description: '經典陣營對決！透過白天的辯論審判與夜晚的特殊能力行動，村民與黑手黨殊死一戰。',
      rulesOverview: [
        '黑手黨、警察、醫生與平民等身分隨機秘密分發。',
        '白天透過語音展開討論，投票處決可疑嫌疑犯。',
        '夜晚特殊角色執行秘密搜查、保護或暗殺。'
      ],
      tags: ['狼人殺', '心理戰', '陣營對抗', '語音必備']
    },
    'de': {
      title: "🤵 Intelligente Mafia",
      subtitle: "Psychologische Kriegsführung! Mafia gegen Bürger",
      description: "Tag- und Nachtphasen mit geheimen Rollen. Entlarve die Mafia oder eliminiere die Bürger im Schutz der Dunkelheit.",
      rulesOverview: [
        "Geheime Rollen (Mafia, Arzt, Detektiv, Bürger) werden verteilt.",
        "Nachts agieren die Spezialrollen im Geheimen.",
        "Tagsüber debattieren die Bürger und stimmen über Hinrichtungen ab."
      ],
      tags: ["Mafia", "Deduktion", "Rollen", "Psychologie"]
    },
    'pt': {
      title: "🤵 Máfia Inteligente",
      subtitle: "Guerra psicológica! Máfia versus Cidadãos",
      description: "Ciclos de dia e noite com papéis secretos. Descubra os mafiosos ou elimine os inocentes nas sombras.",
      rulesOverview: [
        "Papéis secretos (Máfia, Médico, Policial, Cidadão) são atribuídos.",
        "À noite, habilidades especiais são ativadas em segredo.",
        "De dia, o vilarejo debate e vota para levar suspeitos ao julgamento."
      ],
      tags: ["Máfia", "Dedução", "Estratégia", "Suspense"]
    },
    'es': {
      title: "🤵 Mafia Inteligente",
      subtitle: "¡Guerra psicológica! Mafia contra Ciudadanos",
      description: "Ciclos de día y noche con roles secretos. Atrapa a los mafiosos o domina la ciudad bajo las sombras.",
      rulesOverview: [
        "Se asignan roles secretos (Mafia, Médico, Policía, Ciudadano).",
        "Por la noche, las habilidades especiales se ejecutan en secreto.",
        "Durante el día, el pueblo debate y vota quién será ejecutado."
      ],
      tags: ["Mafia", "Deducción", "Engaño", "Estrategia"]
    },
    'fr': {
      title: "🤵 Mafia Stratégique",
      subtitle: "Guerre psychologique ! La Mafia contre les Citoyens",
      description: "Alternance de jour et de nuit avec des rôles secrets. Démasquez les mafieux ou éliminez les innocents.",
      rulesOverview: [
        "Des rôles secrets (Mafia, Docteur, Enquêteur, Citoyen) sont attribués.",
        "La nuit, les rôles spéciaux utilisent leurs capacités en secret.",
        "Le jour, les citoyens débattent et votent pour envoyer un suspect au procès."
      ],
      tags: ["Mafia", "Déduction", "Psychologie", "Suspense"]
    }
  },

  'story-roulette': {
    en: {
      title: '🎡 Story Roulette & Penalties',
      subtitle: 'Spin the wheel, tell hilarious true stories!',
      description: 'A roulette spins to select the speaker and topic! Share unforgettable memories while the audience votes FUNNY or BORING with funny penalties!',
      rulesOverview: [
        'Spin the roulette wheel to select speaker and topic.',
        'Share a compelling, funny real-life story on voice mic.',
        'Audience votes whether it was entertaining (+50 pts) or boring (penalty roulette).'
      ],
      tags: ['Storytelling', 'Icebreaker', 'Hilarious', 'Party']
    },
    ja: {
      title: '🎡 ぶっちゃけルーレット＆罰ゲーム',
      subtitle: 'ルーレットでお題決定！爆笑トークフェスティバル',
      description: 'ルーレットで語り手とお題を抽選！面白い実話エピソードを語り、観客が「面白い」「つまらない」を判定。',
      rulesOverview: [
        'ルーレットで語り手とお題をルーレット抽選。',
        'マイクをオンにして臨場感たっぷりにエピソードを披露。',
        '聴衆が「大爆笑」か「イマイチ（罰ゲーム）」をリアルタイム判定！'
      ],
      tags: ['トーク', '雑談', '罰ゲーム', '爆笑']
    },
    'zh-TW': {
      title: '🎡 故事大輪盤與大冒險',
      subtitle: '轉動輪盤抽出主角！爆笑真實故事大公開',
      description: '轉動大輪盤選出說書人與主題！在麥克風前分享真實趣事，全體聽眾評分，失敗者接受大冒險！',
      rulesOverview: [
        '旋轉輪盤隨機抽出說書人與故事主題。',
        '說書人開啟麥克風，生動分享親身真實故事。',
        '聽眾即時投票評判是「超好笑」還是「無聊（大冒險處罰）」。'
      ],
      tags: ['真實故事', '歡樂破冰', '大冒險', '聚會狂歡']
    },
    'de': {
      title: "🎡 Beichten-Roulette & Strafen",
      subtitle: "Dreh am Rad und erzähle die wildesten Geschichten!",
      description: "Wer wird vom Glücksrad ausgewählt? Teile peinliche Erlebnisse oder erfülle lustige Strafaufgaben.",
      rulesOverview: [
        "Das Roulette wählt den nächsten Sprecher und das Thema.",
        "Der ausgewählte Spieler erzählt seine Story am Mikrofon.",
        "Die Gruppe stimmt ab, wie witzig und unterhaltsam die Beichte war."
      ],
      tags: ["Erzählen", "Roulette", "Partyspaß", "Eisbrecher"]
    },
    'pt': {
      title: "🎡 Roleta de Histórias & Desafios",
      subtitle: "Gire a roleta e conte suas histórias mais hilárias!",
      description: "Quem a roleta escolherá? Compartilhe segredos embaraçosos ou enfrente punições divertidas.",
      rulesOverview: [
        "A roleta sorteia o contador da vez e o tema da história.",
        "O jogador sorteado abre o microfone e compartilha seu relato.",
        "Todos os outros avaliam com votos de aprovação ou risadas."
      ],
      tags: ["Histórias", "Desafios", "Roleta", "Descontração"]
    },
    'es': {
      title: "🎡 Ruleta de Anécdotas y Retos",
      subtitle: "¡Gira la ruleta y comparte tus historias más locas!",
      description: "¿A quién elegirá la ruleta? Confiesa tus anécdotas más cómicas o cumple retos desternillantes.",
      rulesOverview: [
        "La ruleta selecciona al orador y el tema de la confesión.",
        "El jugador elegido cuenta su vivencia por micrófono.",
        "El público vota y califica el nivel de diversión de la historia."
      ],
      tags: ["Anécdotas", "Retos", "Charla", "Risas"]
    },
    'fr': {
      title: "🎡 Roulette des Anecdotes & Défis",
      subtitle: "Faites tourner la roue et racontez vos pires dossiers !",
      description: "Qui sera désigné par la roue ? Racontez vos anecdotes les plus croustillantes ou relevez des gages.",
      rulesOverview: [
        "La roulette sélectionne le conteur et le thème imposé.",
        "Le joueur désigné active son micro et raconte son anecdote.",
        "Les spectateurs votent en direct pour juger la prestation."
      ],
      tags: ["Anecdotes", "Défis", "Gages", "Ambiance"]
    }
  },

  'voice-battle': {
    en: {
      title: '🎙️ Voice Mimic 1v1 Battle',
      subtitle: 'Voice impressions in a knockout tournament.',
      description: 'Voice impressions in a knockout tournament. View the full bracket before starting. Byes fill uneven brackets. Two players perform in turn; everyone else votes. Winners advance, losers spectate and vote. Ties replay with a new mission; three consecutive ties or no audience are decided by lot. Leaving is a forfeit. The final winner is champion.',
      rulesOverview: [
        'View the full bracket before starting. Byes fill uneven brackets.',
        'Two players perform in turn; everyone else votes. Winners advance, losers spectate and vote. Ties replay with a new mission; three consecutive ties or no audience are decided by lot. Leaving is a forfeit. The final winner is champion.'
      ],
      tags: ['Voice Battle', 'Audition', 'Anime & Games', 'Hilarious']
    },
    ja: {
      title: '🎙️ 声真似 1v1 トーナメント',
      subtitle: 'トーナメントで声まね対決！',
      description: 'トーナメントで声まね対決！ 開始前に全対戦表を公開し、人数が合わない場合は不戦勝を設けます。 2人が順番に披露し、他の参加者が投票。勝者は進出、敗者は観戦・投票。同票は新ミッションで再戦し、3回連続同票や観客不在は抽選。退出は棄権、決勝勝者が優勝です。',
      rulesOverview: [
        '開始前に全対戦表を公開し、人数が合わない場合は不戦勝を設けます。',
        '2人が順番に披露し、他の参加者が投票。勝者は進出、敗者は観戦・投票。同票は新ミッションで再戦し、3回連続同票や観客不在は抽選。退出は棄権、決勝勝者が優勝です。'
      ],
      tags: ['声真似', 'オーディション', 'ボイスバトル', '爆笑']
    },
    'zh-TW': {
      title: '🎙️ 聲優模仿 1v1 錦標賽',
      subtitle: '依淘汰賽對戰表進行聲音模仿對決。',
      description: '依淘汰賽對戰表進行聲音模仿對決。 開賽前公開完整對戰表，人數不足的席位採輪空晉級。 兩人依序表演，其餘玩家投票。勝者晉級，敗者觀戰投票。同票換題重賽，連續3次同票或無觀眾時抽籤。離場視為棄權，決賽勝者奪冠。',
      rulesOverview: [
        '開賽前公開完整對戰表，人數不足的席位採輪空晉級。',
        '兩人依序表演，其餘玩家投票。勝者晉級，敗者觀戰投票。同票換題重賽，連續3次同票或無觀眾時抽籤。離場視為棄權，決賽勝者奪冠。'
      ],
      tags: ['聲音模仿', '海選對決', '聲優挑戰', '派對爆笑']
    },
    'de': {
      title: "🎙️ Stimmen-Imitations-Duell 1v1",
      subtitle: 'Stimmenimitationen im K.-o.-Turnier.',
      description: 'Stimmenimitationen im K.-o.-Turnier. Der gesamte Turnierbaum wird vorab gezeigt; Freilose gleichen die Teilnehmerzahl aus. Zwei Spieler treten nacheinander an, alle anderen stimmen ab. Sieger kommen weiter, Verlierer schauen zu und stimmen mit. Gleichstand: neue Aufgabe; dreimal Gleichstand oder kein Publikum: Losentscheid. Verlassen gilt als Aufgabe. Der Finalsieger gewinnt.',
      rulesOverview: [
        'Der gesamte Turnierbaum wird vorab gezeigt; Freilose gleichen die Teilnehmerzahl aus.',
        'Zwei Spieler treten nacheinander an, alle anderen stimmen ab. Sieger kommen weiter, Verlierer schauen zu und stimmen mit. Gleichstand: neue Aufgabe; dreimal Gleichstand oder kein Publikum: Losentscheid. Verlassen gilt als Aufgabe. Der Finalsieger gewinnt.'
      ],
      tags: ["Parodie", "Stimmen", "Duell", "Lachen"]
    },
    'pt': {
      title: "🎙️ Batalha de Imitação de Voz 1v1",
      subtitle: 'Imitações de voz em um torneio eliminatório.',
      description: 'Imitações de voz em um torneio eliminatório. Veja a chave completa antes de começar; vagas vazias dão avanço automático. Dois jogadores se apresentam e os demais votam. Vencedores avançam, perdedores assistem e votam. Empates repetem com nova missão; três empates seguidos ou ausência de público levam a sorteio. Sair é desistir. O vencedor da final é campeão.',
      rulesOverview: [
        'Veja a chave completa antes de começar; vagas vazias dão avanço automático.',
        'Dois jogadores se apresentam e os demais votam. Vencedores avançam, perdedores assistem e votam. Empates repetem com nova missão; três empates seguidos ou ausência de público levam a sorteio. Sair é desistir. O vencedor da final é campeão.'
      ],
      tags: ["Imitação", "Voz", "Duelo 1v1", "Humor"]
    },
    'es': {
      title: "🎙️ Duelo de Imitación de Voces 1v1",
      subtitle: 'Imitaciones de voz en un torneo eliminatorio.',
      description: 'Imitaciones de voz en un torneo eliminatorio. Consulta el cuadro completo antes de empezar; las plazas vacías dan pase automático. Dos jugadores actúan por turnos y los demás votan. El ganador avanza y el perdedor observa y vota. Empate: nueva misión; tres empates seguidos o ausencia de público: sorteo. Salir es abandonar. El ganador de la final es campeón.',
      rulesOverview: [
        'Consulta el cuadro completo antes de empezar; las plazas vacías dan pase automático.',
        'Dos jugadores actúan por turnos y los demás votan. El ganador avanza y el perdedor observa y vota. Empate: nueva misión; tres empates seguidos o ausencia de público: sorteo. Salir es abandonar. El ganador de la final es campeón.'
      ],
      tags: ["Imitación", "Doblaje", "Duelo", "Cómico"]
    },
    'fr': {
      title: "🎙️ Duel d'Imitation Vocale 1v1",
      subtitle: 'Imitations vocales en tournoi à élimination directe.',
      description: 'Imitations vocales en tournoi à élimination directe. Consultez tout le tableau avant de commencer ; les places vides donnent une qualification automatique. Deux joueurs passent à tour de rôle, les autres votent. Les gagnants avancent ; les perdants regardent et votent. Égalité : nouvelle mission ; trois égalités de suite ou aucun public : tirage au sort. Quitter vaut abandon. Le gagnant de la finale est champion.',
      rulesOverview: [
        'Consultez tout le tableau avant de commencer ; les places vides donnent une qualification automatique.',
        'Deux joueurs passent à tour de rôle, les autres votent. Les gagnants avancent ; les perdants regardent et votent. Égalité : nouvelle mission ; trois égalités de suite ou aucun public : tirage au sort. Quitter vaut abandon. Le gagnant de la finale est champion.'
      ],
      tags: ["Imitation", "Doublage", "Tournoi", "Fou rire"]
    }
  },

  'relay-novel': {
    en: {
      title: '📖 Relay Story Crafter',
      subtitle: 'One sentence at a time! Create crazy collective stories',
      description: 'Each player writes the next sentence without seeing the full story! Read out the bizarre, unpredictable collective masterpiece together.',
      rulesOverview: [
        'Players take turns adding a sentence to the evolving plot.',
        'Only the most recent prompt or hint is visible to you.',
        'Once all rounds end, the full hilarious tale is unveiled.'
      ],
      tags: ['Creative', 'Writing', 'Comedy', 'Casual']
    },
    ja: {
      title: '📖 リレー小説メーカー',
      subtitle: '1行ずつ書き足して完成させる爆笑共同小説！',
      description: '前の人の最後の一言だけを見て次の文を創作！予想の斜め上を行く奇想天外な大作小説が誕生。',
      rulesOverview: [
        '順番に文章を1文ずつ書き足していきます。',
        '前の人が書いた最後のフレーズだけをヒントに執筆。',
        '全ラウンド終了後、完成した名作小説をみんなで朗読！'
      ],
      tags: ['リレー小説', '創作', '文章', '爆笑']
    },
    'zh-TW': {
      title: '📖 接龍故事創作社',
      subtitle: '一人一句寫出腦洞大開的驚世奇作！',
      description: '每個人只能看見前一位玩家的最後一句話，接著往下創作！結尾全篇朗讀，保證全場笑翻。',
      rulesOverview: [
        '玩家依序在時限內為小說接續下一句話。',
        '你只能看見前一名玩家留下的提示片段。',
        '全部回合結束後，展示令人捧腹大笑的完整故事！'
      ],
      tags: ['故事接龍', '創意寫作', '腦洞大開', '休閒']
    },
    'de': {
      title: "📖 Staffel-Geschichten-Werkstatt",
      subtitle: "Ein Satz nach dem anderen! Kreiere verrückte Meisterwerke",
      description: "Jeder Spieler fügt einen Satz hinzu, ohne die gesamte Geschichte zu kennen! Lest am Ende das bizarre Meisterwerk vor.",
      rulesOverview: [
        "Spieler fügen reihum einen Satz zur Handlung hinzu.",
        "Nur der allerletzte Satz des Vorredners ist für dich sichtbar.",
        "Am Ende wird die vollendete, urkomische Geschichte enthüllt."
      ],
      tags: ["Kreativ", "Schreiben", "Staffel", "Lustig"]
    },
    'pt': {
      title: "📖 Construtor de Histórias em Revezamento",
      subtitle: "Uma frase de cada vez! Crie histórias coletivas insanas",
      description: "Cada jogador escreve a frase seguinte vendo apenas a última linha! Leiam juntos o resultado inacreditável.",
      rulesOverview: [
        "Os participantes se revezam adicionando uma frase ao enredo.",
        "Você só consegue ver a última frase escrita pelo jogador anterior.",
        "Ao final de todas as rodadas, a história completa é revelada."
      ],
      tags: ["Escrita Criativa", "Humor", "Revezamento", "Casual"]
    },
    'es': {
      title: "📖 Novela Encadenada Colectiva",
      subtitle: "¡Una frase por turno! Crea historias delirantes con amigos",
      description: "Cada jugador escribe la siguiente frase viendo solo la anterior. Al terminar, leed la obra maestra en voz alta.",
      rulesOverview: [
        "Los jugadores añaden una frase a la trama en su turno.",
        "Solo puedes ver la última línea dejada por el compañero anterior.",
        "Al completarse los turnos, se desvela el relato entero para reír."
      ],
      tags: ["Escritura", "Creatividad", "Humor", "Relato"]
    },
    'fr': {
      title: "📖 Créateur de Roman Relais",
      subtitle: "Une phrase à la fois ! Inventez des récits collectifs délirants",
      description: "Chaque joueur écrit la suite en ne voyant que la dernière phrase ! Lisez ensemble le chef-d'œuvre final.",
      rulesOverview: [
        "Les joueurs ajoutent à tour de rôle une phrase à l'intrigue.",
        "Seule la dernière phrase du joueur précédent vous est visible.",
        "À la fin des manches, l'histoire complète hilarante est dévoilée."
      ],
      tags: ["Écriture", "Créativité", "Relais", "Divertissant"]
    }
  },

  'bomb-party': {
    en: {
      title: '💣 Word Bomb Party',
      subtitle: 'A word bomb that gets faster every turn.',
      description: 'A word bomb that gets faster every turn. Enter an unused word of at least two characters containing the given syllable to pass the bomb. Starts at 10 seconds, decreasing by 0.5 each turn to a 0.5-second minimum. Each pass resets the timer. Explosion eliminates immediately; a majority challenge from other players eliminates the last submitter. Last survivor wins.',
      rulesOverview: [
        'Enter an unused word of at least two characters containing the given syllable to pass the bomb.',
        'Starts at 10 seconds, decreasing by 0.5 each turn to a 0.5-second minimum. Each pass resets the timer. Explosion eliminates immediately; a majority challenge from other players eliminates the last submitter. Last survivor wins.'
      ],
      tags: ['Quick Thinking', 'Vocabulary', 'Panic', 'Action']
    },
    ja: {
      title: '💣 ワード爆弾パニック',
      subtitle: 'ターンごとに速くなる単語爆弾！',
      description: 'ターンごとに速くなる単語爆弾！ 指定文字を含む未使用の2文字以上の単語で爆弾を渡します。 最初は10秒、毎ターン0.5秒ずつ短くなり最低0.5秒。渡すたびタイマーを再設定。爆発で即脱落、他の参加者の過半数が単語を不正と判定しても脱落。最後の生存者が勝利。',
      rulesOverview: [
        '指定文字を含む未使用の2文字以上の単語で爆弾を渡します。',
        '最初は10秒、毎ターン0.5秒ずつ短くなり最低0.5秒。渡すたびタイマーを再設定。爆発で即脱落、他の参加者の過半数が単語を不正と判定しても脱落。最後の生存者が勝利。'
      ],
      tags: ['爆弾ゲーム', '語彙力', 'パニック', '早押し']
    },
    'zh-TW': {
      title: '💣 單字炸彈接力',
      subtitle: '每回合加速的文字炸彈！',
      description: '每回合加速的文字炸彈！ 輸入含指定字、至少兩字且未用過的詞即可傳遞炸彈。 首回合10秒，每回合減0.5秒，最低0.5秒。傳遞後重新計時。爆炸即淘汰；其他玩家過半數質疑詞語時，提交者淘汰。最後生存者獲勝。',
      rulesOverview: [
        '輸入含指定字、至少兩字且未用過的詞即可傳遞炸彈。',
        '首回合10秒，每回合減0.5秒，最低0.5秒。傳遞後重新計時。爆炸即淘汰；其他玩家過半數質疑詞語時，提交者淘汰。最後生存者獲勝。'
      ],
      tags: ['炸彈接力', '詞彙挑戰', '極速反應', '緊張刺激']
    },
    'de': {
      title: "💣 Wort-Bomben-Party",
      subtitle: 'Eine Wortbombe, die jede Runde schneller wird.',
      description: 'Eine Wortbombe, die jede Runde schneller wird. Ein unbenutztes Wort mit mindestens zwei Zeichen und der vorgegebenen Silbe gibt die Bombe weiter. Start bei 10 Sekunden, pro Zug 0,5 weniger bis mindestens 0,5. Jede Weitergabe startet die Uhr neu. Explosion eliminiert sofort; eine Mehrheit der anderen kann ein ungültiges Wort ahnden. Letzter Überlebender gewinnt.',
      rulesOverview: [
        'Ein unbenutztes Wort mit mindestens zwei Zeichen und der vorgegebenen Silbe gibt die Bombe weiter.',
        'Start bei 10 Sekunden, pro Zug 0,5 weniger bis mindestens 0,5. Jede Weitergabe startet die Uhr neu. Explosion eliminiert sofort; eine Mehrheit der anderen kann ein ungültiges Wort ahnden. Letzter Überlebender gewinnt.'
      ],
      tags: ["Schnelligkeit", "Wortschatz", "Panik", "Action"]
    },
    'pt': {
      title: "💣 Festa da Bomba de Palavras",
      subtitle: 'Uma bomba de palavras cada vez mais rápida.',
      description: 'Uma bomba de palavras cada vez mais rápida. Digite uma palavra inédita de ao menos dois caracteres contendo a sílaba indicada para passar a bomba. Começa em 10 segundos e diminui 0,5 por turno até 0,5. Cada passe reinicia o cronômetro. Explosão elimina; contestação pela maioria dos demais elimina quem enviou a palavra. Último sobrevivente vence.',
      rulesOverview: [
        'Digite uma palavra inédita de ao menos dois caracteres contendo a sílaba indicada para passar a bomba.',
        'Começa em 10 segundos e diminui 0,5 por turno até 0,5. Cada passe reinicia o cronômetro. Explosão elimina; contestação pela maioria dos demais elimina quem enviou a palavra. Último sobrevivente vence.'
      ],
      tags: ["Bomba", "Vocabulário", "Pânico", "Agilidade"]
    },
    'es': {
      title: "💣 Bomba de Palabras Contrarreloj",
      subtitle: 'Una bomba de palabras cada vez más rápida.',
      description: 'Una bomba de palabras cada vez más rápida. Escribe una palabra no usada de al menos dos caracteres con la sílaba indicada para pasar la bomba. Empieza en 10 segundos y baja 0,5 por turno hasta 0,5. Cada pase reinicia el reloj. La explosión elimina; una impugnación mayoritaria de los demás elimina al autor de la palabra. Gana el último superviviente.',
      rulesOverview: [
        'Escribe una palabra no usada de al menos dos caracteres con la sílaba indicada para pasar la bomba.',
        'Empieza en 10 segundos y baja 0,5 por turno hasta 0,5. Cada pase reinicia el reloj. La explosión elimina; una impugnación mayoritaria de los demás elimina al autor de la palabra. Gana el último superviviente.'
      ],
      tags: ["Bomba", "Vocabulario", "Tensión", "Reflejos"]
    },
    'fr': {
      title: "💣 Passe la Bombe de Mots",
      subtitle: 'Une bombe de mots toujours plus rapide.',
      description: 'Une bombe de mots toujours plus rapide. Saisissez un mot inédit d’au moins deux caractères contenant la syllabe indiquée pour passer la bombe. Départ à 10 secondes, puis 0,5 de moins par tour jusqu’à 0,5. Chaque passe relance le chrono. Explosion : élimination immédiate ; contestation majoritaire des autres : élimination de l’auteur. Le dernier survivant gagne.',
      rulesOverview: [
        'Saisissez un mot inédit d’au moins deux caractères contenant la syllabe indiquée pour passer la bombe.',
        'Départ à 10 secondes, puis 0,5 de moins par tour jusqu’à 0,5. Chaque passe relance le chrono. Explosion : élimination immédiate ; contestation majoritaire des autres : élimination de l’auteur. Le dernier survivant gagne.'
      ],
      tags: ["Bombe", "Vocabulaire", "Panique", "Réflexes"]
    }
  },

  'anonymous-exposed': {
    en: {
      title: '🎭 Anonymous Confession Booth',
      subtitle: 'Secret questions answered anonymously by everyone',
      description: 'Vote anonymously on spicy and scandalous questions about the group! Guess who voted what while hilarious secrets are revealed.',
      rulesOverview: [
        'Spicy questions are prompted to all players.',
        'Everyone answers anonymously and honestly.',
        'Guess who voted for what and discuss the shocking results.'
      ],
      tags: ['Truth', 'Icebreaker', 'Spicy', 'Social']
    },
    ja: {
      title: '🎭 匿名アンケート暴露室',
      subtitle: '誰が回答した！？匿名だから言える本音調査',
      description: 'きわどい質問にみんなが匿名で本音投票！驚きの集計結果を見て誰が投票したかを推理し合おう。',
      rulesOverview: [
        '刺激的なアンケート質問が全員に提示されます。',
        '誰が押したか分からない完全匿名で正直に回答。',
        '衝撃の投票結果を肴にみんなで盛り上がろう！'
      ],
      tags: ['本音アンケート', '匿名', '暴露', '親睦']
    },
    'zh-TW': {
      title: '🎭 匿名真心話告白室',
      subtitle: '完全匿名！揭露朋友們最深處的秘密與真心話',
      description: '大膽辛辣的匿名問卷調查！看著全場不可思議的投票結果，推測到底是誰投下了關鍵的一票。',
      rulesOverview: [
        '系統隨機發布引人入勝的靈魂拷問題目。',
        '所有人在百分之百匿名保護下如實作答。',
        '揭曉全體統計數據，展開爆笑的追問與審判！'
      ],
      tags: ['真心話', '匿名問卷', '靈魂拷問', '社交破冰']
    },
    'de': {
      title: "🎭 Anonyme Beichtkabine",
      subtitle: "Geheime Fragen, vollkommen anonym beantwortet",
      description: "Stimme anonym über pikante und schonungslose Fragen über die Gruppe ab! Wer hat wohl für wen gestimmt?",
      rulesOverview: [
        "Pikante Fragen werden allen Spielern gestellt.",
        "Jeder antwortet vollkommen anonym und ehrlich.",
        "Entdecke die schockierenden Ergebnisse und spekuliert gemeinsam."
      ],
      tags: ["Wahrheit", "Eisbrecher", "Pikant", "Sozial"]
    },
    'pt': {
      title: "🎭 Cabine de Confissão Anônima",
      subtitle: "Perguntas picantes respondidas em total anonimato",
      description: "Vote anonimamente em questões polêmicas sobre o grupo! Tente adivinhar quem votou em quem com revelações hilárias.",
      rulesOverview: [
        "Perguntas instigantes são feitas a todos os jogadores.",
        "Todos respondem com total garantia de anonimato.",
        "Descubra os resultados surpreendentes e debata com os amigos."
      ],
      tags: ["Verdades", "Quebra-Gelo", "Picante", "Social"]
    },
    'es': {
      title: "🎭 Confesionario Anónimo",
      subtitle: "Preguntas comprometidas respondidas en anonimato total",
      description: "¡Vota en secreto preguntas picantes sobre tus amigos! Analiza los porcentajes e intenta adivinar las respuestas.",
      rulesOverview: [
        "Se formulan preguntas atrevidas y directas a todo el grupo.",
        "Cada jugador vota con total anonimato y sinceridad.",
        "Descubre las estadísticas resultantes y abre el debate cómico."
      ],
      tags: ["Sinceridad", "Picante", "Risas", "Social"]
    },
    'fr': {
      title: "🎭 Confessions Anonymes Entre Amis",
      subtitle: "Des questions piquantes répondues en secret absolu",
      description: "Votez anonymement sur des questions indiscrètes sur le groupe ! Devinez qui a voté quoi lors des révélations.",
      rulesOverview: [
        "Des questions épicées sont posées à l'ensemble des joueurs.",
        "Tout le monde répond en toute franchise sous anonymat complet.",
        "Découvrez les statistiques surprenantes et tentez de deviner les coupables."
      ],
      tags: ["Vérité", "Soirée", "Piquant", "Convivial"]
    }
  },

  'high-noon-duel': {
    en: {
      title: '🤠 High Noon Quick Draw Duel',
      subtitle: '0.001s reflex duel! Fire the moment the bell chimes',
      description: 'Stare down your opponent at high noon. Wait for the bell to toll, then draw your weapon with split-second reflexes!',
      rulesOverview: [
        'Keep your finger steady while the tense clock ticks.',
        'At 12:00 sharp, click immediately to shoot.',
        'Firing too early results in a misfire and instant loss!'
      ],
      tags: ['Reflex', 'Western', '1v1 Duel', 'Arcade']
    },
    ja: {
      title: '🤠 荒野の早撃ち決闘 (High Noon)',
      subtitle: '0.001秒の反射神経対決！鐘が鳴った瞬間に撃て！',
      description: '荒野の真昼、静寂を切り裂く鐘の音！合図が出た瞬間に誰よりも速くクリックして相手を撃ち倒せ。',
      rulesOverview: [
        '静まり返る緊張感の中、時計の針を凝視。',
        '合図が出た瞬間に素早くクリックして発砲。',
        'フライングはお手つきで即敗北！'
      ],
      tags: ['早撃ち', '反射神経', '1対1決闘', 'ウエスタン']
    },
    'zh-TW': {
      title: '🤠 正午西部快槍手對決',
      subtitle: '0.001秒神經反射！鐘聲響起的瞬間精準拔槍',
      description: '西部正午烈日當空！死盯著時鐘指針，在鐘聲響起的剎那極速拔槍，擊倒對決強敵。',
      rulesOverview: [
        '屏氣凝神等待倒數，指針指向正午12點。',
        '鐘聲與信號出現的瞬間立刻點擊開火。',
        '搶先開槍視同走火，直接判定失敗！'
      ],
      tags: ['快槍手', '反應速度', '1v1對決', '西部狂野']
    },
    'de': {
      title: "🤠 High Noon Schnellzieh-Duell",
      subtitle: "0,001s-Reflexduell! Feuere im Moment des Glockenschlags",
      description: "Blicke deinem Rivalen um 12:00 Uhr mittags in die Augen. Wenn die Glocke läutet, ziehe blitzschnell deine Waffe!",
      rulesOverview: [
        "Halte deinen Finger ruhig, während die Uhr tickt.",
        "Klicke oder drücke Leertaste exakt im Moment des 12:00-Glockenschlags.",
        "Ein Frühstart gilt als Fehlschuss und führt zur Niederlage!"
      ],
      tags: ["Reflexe", "Western", "1v1 Duell", "Arcade"]
    },
    'pt': {
      title: "🤠 Duelo de Saque Rápido High Noon",
      subtitle: "Reflexo de 0,001s! Atire no instante em que o sino tocar",
      description: "Encare seu oponente sob o sol do meio-dia. Espere o relógio bater 12:00 e puxe o gatilho com reflexos relâmpago!",
      rulesOverview: [
        "Mantenha o foco absoluto enquanto o relógio avança.",
        "Atire imediatamente no instante exato do sino das 12:00.",
        "Atirar antes do sinal resulta em tiro no pé e derrota imediata!"
      ],
      tags: ["Reflexo", "Faroeste", "Duelo 1v1", "Agilidade"]
    },
    'es': {
      title: "🤠 Duelo al Mediodía (High Noon)",
      subtitle: "¡Reflejos de 0,001s! Dispara justo al sonar la campana",
      description: "Mide a tu oponente al mediodía. Espera a que el reloj marque las 12:00 y desenfunda a la velocidad del rayo.",
      rulesOverview: [
        "Mantén la calma y la tensión mientras el reloj corre.",
        "Dispara inmediatamente al sonar la campana de las 12:00 en punto.",
        "¡Disparar antes de tiempo se penaliza con derrota automática!"
      ],
      tags: ["Reflejos", "Western", "Duelo 1v1", "Reacción"]
    },
    'fr': {
      title: "🤠 Duel de Tir Express (High Noon)",
      subtitle: "0,001s de réflexe ! Tirez à la seconde où sonne midi",
      description: "Fixez votre adversaire en plein soleil. Quand la cloche retentit, dégainez à la vitesse de l'éclair !",
      rulesOverview: [
        "Gardez votre calme tandis que l'horloge s'approche de midi.",
        "Cliquez à la seconde précise du gong de 12:00 pour faire feu.",
        "Tout tir anticipé est sanctionné par une défaite instantanée !"
      ],
      tags: ["Réflexes", "Western", "Duel 1v1", "Vitesse"]
    }
  },

  'clicker-clash': {
    en: {
      title: '⚡ Clicker Tug-of-War Clash',
      subtitle: 'Pure CPS speed! Rapid tap tug-of-war battle',
      description: 'Mash your mouse or screen as fast as humanly possible! Pull the rope to your side in 10 intense seconds of pure clicking adrenaline.',
      rulesOverview: [
        'Click repeatedly as fast as you can.',
        'Each tap pulls the tug-of-war bar toward your side.',
        'Highest clicks per second (CPS) wins the match!'
      ],
      tags: ['CPS', 'Tug of War', 'Clicker', 'Competitive']
    },
    ja: {
      title: '⚡ 連打スピード綱引き',
      subtitle: '圧倒的CPS力！指先が燃え尽きる極限の連打対決',
      description: '10秒間の限界連打！マウスやタップを限界速度で連打し、綱を自分の陣地に引き寄せろ。',
      rulesOverview: [
        'スタートの合図とともに全力でクリック連打！',
        'タップするたびに綱引きのゲージが自分側に移動。',
        '制限時間終了時に陣地を奪っていた方の勝利！'
      ],
      tags: ['連打', '綱引き', 'CPS対決', 'フィジカル']
    },
    'zh-TW': {
      title: '⚡ 極速連點拔河對決',
      subtitle: '純粹的CPS手速！在10秒內將拔河繩拽向己方',
      description: '燃燒你的指尖！以最快速度瘋狂連擊滑鼠或螢幕，在純粹的手速與耐力碰撞中奪取勝利。',
      rulesOverview: [
        '比賽開始後以超越極限的手速連續點擊。',
        '每次點擊都會將拔河能量條拉向己方陣營。',
        '時限倒數結束時，能量條偏向的一方獲勝！'
      ],
      tags: ['極速連點', '拔河對決', '手速競技', '熱血']
    },
    'de': {
      title: "⚡ Klicker-Tauziehen-Schlacht",
      subtitle: "Reine CPS-Geschwindigkeit! 10 Sekunden Klick-Wahnsinn",
      description: "Klicke so schnell du kannst! Ziehe das Tau innerhalb von 10 hochspannenden Sekunden auf deine Seite.",
      rulesOverview: [
        "Klicke wiederholt so schnell du menschlich kannst.",
        "Jeder Klick zieht die Seilanzeige in deine Richtung.",
        "Die höchste Klickrate pro Sekunde (CPS) gewinnt den Kampf!"
      ],
      tags: ["CPS", "Tauziehen", "Klicker", "Wettkampf"]
    },
    'pt': {
      title: "⚡ Cabo de Guerra de Cliques Rápidos",
      subtitle: "Velocidade pura de CPS! Disputa de cliques em 10 segundos",
      description: "Clique com toda a força e velocidade! Puxe a corda para o seu lado em 10 segundos de adrenalina pura.",
      rulesOverview: [
        "Clique o mais rápido possível no botão ou na tela.",
        "Cada clique puxa a barra de força para o seu lado.",
        "Quem mantiver o maior CPS ao final do tempo é o vencedor!"
      ],
      tags: ["CPS", "Cabo de Guerra", "Velocidade", "Competitivo"]
    },
    'es': {
      title: "⚡ Duelo de Clics y Cuerda Rápida",
      subtitle: "¡Puro CPS! Tira de la cuerda con clics frenéticos en 10s",
      description: "¡Machaca el ratón a máxima velocidad! Arrastra la cuerda hacia tu territorio en 10 segundos de pura adrenalina.",
      rulesOverview: [
        "Haz clic repetidamente con toda la velocidad que alcances.",
        "Cada clic desplaza la cuerda hacia tu lado de la arena.",
        "El jugador con mayor cantidad de clics por segundo gana el duelo."
      ],
      tags: ["CPS", "Clics", "Tirar Cuerda", "Competición"]
    },
    'fr': {
      title: "⚡ Tir à la Corde de Clics Express",
      subtitle: "Vitesse de CPS pure ! 10 secondes de clics intenses",
      description: "Cliquez à une vitesse folle ! Tirez la corde dans votre camp pendant 10 secondes d'adrénaline totale.",
      rulesOverview: [
        "Cliquez aussi vite que possible sur l'écran ou la barre d'espace.",
        "Chaque clic attire la jauge de traction vers votre camp.",
        "Le joueur affichant le meilleur nombre de clics/seconde l'emporte !"
      ],
      tags: ["CPS", "Tir à la Corde", "Clics", "Rapidité"]
    }
  },

  'zoom-quiz': {
    en: {
      title: '🔍 Extreme Close-Up Zoom Quiz',
      subtitle: 'Guess everyday items from extreme 1500% macro view!',
      description: 'An object starts at 1500% extreme magnification and slowly zooms out! Guess the object before your friends to score highest.',
      rulesOverview: [
        'The quiz image begins at extreme microscopic zoom.',
        'Camera gradually zooms out over 20 seconds.',
        'Type your answer as early as possible for bonus points.'
      ],
      tags: ['Macro Zoom', 'Trivia', 'Observation', 'Competitive']
    },
    ja: {
      title: '🔍 超拡大ズームクイズ',
      subtitle: '1500%拡大から徐々に引く！これ一体なーんだ？',
      description: '超接写された画像がゆっくりズームアウト！一瞬の閃きで正解を当ててライバルに差をつけよう。',
      rulesOverview: [
        '身近な物の超近接写真からスタート。',
        '徐々にズームアウトして全体像が見えてきます。',
        '早く正解するほど高得点を獲得できます！'
      ],
      tags: ['ズームクイズ', 'ひらめき', '観察力', '早押し']
    },
    'zh-TW': {
      title: '🔍 極限微距放大特寫猜謎',
      subtitle: '從 1500% 極限特寫漸漸拉遠！猜猜這是什麼？',
      description: '微觀視角下的日常物品！鏡頭緩緩拉遠露出全貌，誰能憑藉觀察力搶先猜出正解？',
      rulesOverview: [
        '題目以極限顯微放大特寫呈現。',
        '隨時間流逝，鏡頭在20秒內緩慢拉遠。',
        '越早搶答出正確物品名稱，獲得的分數越高！'
      ],
      tags: ['特寫猜謎', '觀察力', '眼力大考驗', '趣味']
    },
    'de': {
      title: "🔍 Extrem-Nahaufnahme Zoom-Quiz",
      subtitle: "Errate Alltagsgegenstände aus extremer 1500%-Makroansicht!",
      description: "Das Bild beginnt bei 1500% extremer Vergrößerung und zoomt langsam heraus! Errate das Objekt zuerst.",
      rulesOverview: [
        "Das Bild startet in extremer mikroskopischer Nahaufnahme.",
        "Die Kamera zoomt über 20 Sekunden hinweg langsam heraus.",
        "Tippe deine Antwort so früh wie möglich für maximale Bonuspunkte."
      ],
      tags: ["Makro-Zoom", "Quiz", "Beobachtung", "Wettkampf"]
    },
    'pt': {
      title: "🔍 Quiz de Zoom Macro Extremo",
      subtitle: "Adivinhe objetos do cotidiano a partir de um zoom de 1500%!",
      description: "A imagem começa com uma aproximação microscópica e vai se afastando lentamente! Adivinhe antes de todos.",
      rulesOverview: [
        "A imagem do quiz inicia com ampliação máxima de 1500%.",
        "A câmera se afasta gradualmente ao longo de 20 segundos.",
        "Digite sua resposta o mais rápido possível para pontuar alto."
      ],
      tags: ["Zoom Macro", "Quiz", "Observação", "Adivinhação"]
    },
    'es': {
      title: "🔍 Quiz de Zoom Extremo en Macro",
      subtitle: "¡Adivina objetos cotidianos desde un aumento del 1500%!",
      description: "La imagen empieza a 1500% de aumento y se aleja poco a poco. ¡Adivina el objeto antes que tus amigos!",
      rulesOverview: [
        "La imagen comienza en un enfoque microscópico.",
        "La cámara se aleja progresivamente durante 20 segundos.",
        "Acierta lo antes posible para ganar la máxima puntuación."
      ],
      tags: ["Zoom Macro", "Trivia", "Observación", "Ojo Clínico"]
    },
    'fr': {
      title: "🔍 Quiz Zoom Macro Extrême",
      subtitle: "Devinez des objets du quotidien grossis à 1500% !",
      description: "L'image démarre en zoom macro extrême et dézoome lentement ! Devinez l'objet avant les autres pour triompher.",
      rulesOverview: [
        "L'image commence avec un grossissement maximal de 1500%.",
        "La caméra recule progressivement sur une durée de 20 secondes.",
        "Tapez votre réponse le plus tôt possible pour rafler les points."
      ],
      tags: ["Zoom Macro", "Quiz", "Observation", "Rapidité"]
    }
  },

  'black-and-white': {
    en: {
      title: '🃏 Black & White Mind Duel',
      subtitle: 'The Genius mind game! Outwit your rival in 5 rounds',
      description: 'Inspired by The Genius! Secretly bid numbered black and white tiles. First player to score 5 wins takes the match.',
      rulesOverview: [
        'Players receive secret numbered tiles (0 to 8).',
        'Each turn, both secretly play a tile.',
        'Higher number wins the point; first to 5 wins takes the crown.'
      ],
      tags: ['Mind Game', 'Strategy', 'The Genius', '1v1']
    },
    ja: {
      title: '🃏 ブラック＆ホワイト頭脳戦',
      subtitle: '天才たちの心理戦！数字タイルを読み合え',
      description: '人気頭脳番組から着想！0〜8の白黒タイルを隠し持ち、相手の手の内を読み切って先に5勝をもぎ取れ。',
      rulesOverview: [
        '各プレイヤーに0から8までの数字タイルが配布。',
        '毎ターン裏向きでタイルを1枚提示。',
        'より大きい数字を出した方が1勝、先に5勝した方の勝利！'
      ],
      tags: ['頭脳戦', '心理戦', 'カードゲーム', '1対1']
    },
    'zh-TW': {
      title: '🃏 黑白心理卡牌博弈',
      subtitle: '天才大腦的巔峰心理對決！搶先贏得5勝',
      description: '源自經典智力博弈！手握 0~8 號黑白號碼牌，精確計算對手出牌規律並率先斬獲5勝奪冠。',
      rulesOverview: [
        '雙方各自持有 0 到 8 號的黑白卡牌。',
        '每輪暗出牌，數字較大者贏下該局。',
        '率先取得 5 場勝利的玩家榮獲大腦王者稱號！'
      ],
      tags: ['智力博弈', '心理卡牌', '策略計算', '1v1']
    },
    'de': {
      title: "🃏 Schwarz & Weiß Denkduell",
      subtitle: "Das Genius-Strategiespiel! Überliste deinen Rivalen",
      description: "Inspiriert von The Genius! Biete verdeckt nummerierte Kacheln von 0 bis 8. Wer zuerst 5 Siege erzielt, gewinnt.",
      rulesOverview: [
        "Die Spieler erhalten nummerierte Kacheln von 0 bis 8.",
        "In jeder Runde legen beide verdeckt eine Kachel aus.",
        "Die höhere Zahl siegt; wer zuerst 5 Runden gewinnt, holt die Krone."
      ],
      tags: ["Denkspiel", "Strategie", "The Genius", "1v1"]
    },
    'pt': {
      title: "🃏 Duelo Mental Preto & Branco",
      subtitle: "O jogo mental estilo The Genius! Conquiste 5 vitórias primeiro",
      description: "Inspirado em The Genius! Aposte peças numeradas de 0 a 8 em segredo. O primeiro a somar 5 vitórias é o campeão.",
      rulesOverview: [
        "Os jogadores recebem peças numeradas secretas de 0 a 8.",
        "A cada turno, ambos jogam uma peça simultaneamente.",
        "O maior número vence o ponto; o primeiro a atingir 5 vitórias vence."
      ],
      tags: ["Jogo Mental", "Estratégia", "The Genius", "Duelo 1v1"]
    },
    'es': {
      title: "🃏 Duelo Mental Blanco y Negro",
      subtitle: "¡Estrategia al estilo The Genius! Sé el primero en lograr 5 victorias",
      description: "Inspirado en The Genius. Juega fichas numeradas del 0 al 8 en secreto. El primero en sumar 5 puntos gana el encuentro.",
      rulesOverview: [
        "Cada jugador dispone de fichas numeradas del 0 al 8.",
        "En cada turno, ambos revelan una ficha simultáneamente.",
        "El número mayor anota el punto; el primero con 5 victorias gana."
      ],
      tags: ["Estrategia", "Juego Mental", "The Genius", "1v1"]
    },
    'fr': {
      title: "🃏 Duel Cérébral Noir & Blanc",
      subtitle: "Le jeu d'esprit The Genius ! Soyez le premier à remporter 5 manches",
      description: "Inspiré de The Genius ! Misez secrètement des tuiles numérotées de 0 à 8. Le premier à 5 victoires l'emporte.",
      rulesOverview: [
        "Les joueurs reçoivent des tuiles numérotées de 0 à 8.",
        "À chaque manche, les deux joueurs jouent une tuile face cachée.",
        "Le chiffre le plus élevé marque; le premier à 5 points gagne la partie."
      ],
      tags: ["Esprit", "Stratégie", "The Genius", "1v1"]
    }
  },

  'blind-drawing': {
    en: {
      title: '🎨 Blind Sketch & Guess',
      subtitle: 'Draw without seeing your canvas, guess the sketch!',
      description: 'You cannot see what you are drawing! Create chaotic masterpieces blindly on canvas while friends race to decipher the prompt.',
      rulesOverview: [
        'A secret prompt is given to the artist.',
        'Canvas strokes are hidden from the artist while drawing.',
        'Spectators attempt to guess the bizarre artwork in real-time.'
      ],
      tags: ['Drawing', 'Art', 'Hilarious', 'Creativity']
    },
    ja: {
      title: '🎨 見ないで描くお絵かきクイズ',
      subtitle: '画面を見ずに描いたカオスな絵をみんなで推理！',
      description: '自分の描いた線が見えないブラインド状態でお絵かき！崩壊していく絵から何を描いたかを当てろ！',
      rulesOverview: [
        '描き手にお題が配られます。',
        'キャンバスの線が見えない状態で手探りお絵描き。',
        '出来上がったカオスな絵を見てみんなでチャット回答！'
      ],
      tags: ['お絵かき', 'カオス', '爆笑', '創造力']
    },
    'zh-TW': {
      title: '🎨 盲畫猜圖挑戰',
      subtitle: '看不見畫布的盲畫體驗！猜測靈魂畫手的畫作',
      description: '作畫者完全看不見自己繪製的筆觸！在失控的混亂線條中，全體好友競猜真正的題目。',
      rulesOverview: [
        '繪畫者獲得指定題目單字。',
        '在畫筆軌跡完全隱藏的盲畫模式下作畫。',
        '觀眾與好友即時競猜這幅靈魂傑作到底是什麼！'
      ],
      tags: ['靈魂畫手', '繪畫猜謎', '歡樂爆笑', '創意']
    },
    'de': {
      title: "🎨 Blindes Skizzieren & Raten",
      subtitle: "Zeichne, ohne deine Leinwand zu sehen, und erratet das Kunstwerk!",
      description: "Du siehst nicht, was du zeichnest! Erschaffe herrlich chaotische Kunstwerke, während Freunde den Begriff erraten.",
      rulesOverview: [
        "Der Zeichner erhält einen geheimen Begriff.",
        "Pinselstriche bleiben für den Zeichner während des Malens unsichtbar.",
        "Zuschauer versuchen in Echtzeit, das Kunstwerk im Chat zu erraten."
      ],
      tags: ["Zeichnen", "Kunst", "Herrlich", "Kreativität"]
    },
    'pt': {
      title: "🎨 Desenho às Cegas & Adivinhação",
      subtitle: "Desenhe sem ver a tela e deixe seus amigos adivinharem!",
      description: "Você não pode ver os próprios traços! Crie obras caóticas e hilárias enquanto os participantes tentam decifrar o tema.",
      rulesOverview: [
        "O artista recebe uma palavra-chave secreta.",
        "Os traços permanecem invisíveis para o desenhista na tela.",
        "Os amigos tentam adivinhar a obra no chat em tempo real."
      ],
      tags: ["Desenho", "Arte", "Hilário", "Criatividade"]
    },
    'es': {
      title: "🎨 Dibujo a Ciegas y Adivinanza",
      subtitle: "¡Dibuja sin ver tu lienzo y adivinad el resultado!",
      description: "¡No puedes ver lo que estás dibujando! Crea desastres artísticos divertidos mientras los demás intentan adivinar.",
      rulesOverview: [
        "El dibujante recibe una palabra temática secreta.",
        "Los trazos permanecen ocultos a los ojos del artista.",
        "El público intenta descifrar la obra en tiempo real."
      ],
      tags: ["Dibujo", "Creatividad", "Risas", "Adivina"]
    },
    'fr': {
      title: "🎨 Dessin à l'Aveugle & Devinette",
      subtitle: "Dessinez sans voir votre toile et faites deviner l'esquisse !",
      description: "Vos traits sont invisibles à vos propres yeux ! Créez des chefs-d'œuvre chaotiques que vos amis doivent deviner.",
      rulesOverview: [
        "Un thème secret est attribué au dessinateur.",
        "Les coups de pinceau sont masqués aux yeux de l'artiste.",
        "Les spectateurs tentent de deviner le mot en direct."
      ],
      tags: ["Dessin", "Art", "Fou rire", "Créativité"]
    }
  },

  'fake-artist': {
    en: {
      title: '🎭 A Fake Artist Goes to New York',
      subtitle: 'One stroke each! Unmask the faker without giving away the word',
      description: 'Everyone contributes one single stroke to a communal drawing. The Fake Artist has no idea what the word is—can you catch them?',
      rulesOverview: [
        'All artists know the secret topic except the Fake Artist.',
        'Everyone adds exactly one continuous stroke in turn.',
        'Vote to unmask the Fake Artist at the end of round 2.'
      ],
      tags: ['Drawing', 'Social Deduction', 'Bluffing', 'Party']
    },
    ja: {
      title: '🎭 エセ芸術家ニューヨークへ行く',
      subtitle: '1筆ずつ描き足せ！偽物のエセ画伯を暴き出せ',
      description: '1人1筆ずつリレー描画！お題を知らないエセ芸術家が紛れ込んでいる。お題を悟られずにエセを検挙できるか？',
      rulesOverview: [
        'エセ芸術家以外の全員にお題が配られます。',
        '順番に1人1筆ずつ同じキャンバスに線を加えます。',
        '描き終わったら投票でエセ芸術家を指名検挙！'
      ],
      tags: ['エセ芸術家', 'お絵かき', '人狼', '心理戦']
    },
    'zh-TW': {
      title: '🎭 偽藝術家遊紐約',
      subtitle: '每人畫下一筆！在不洩漏謎底的情況下揪出冒牌畫家',
      description: '所有人輪流在一張畫布上添上一筆！偽畫家根本不知道題目是什麼，市民能否成功識破偽畫家？',
      rulesOverview: [
        '除了偽畫家之外，所有人都知道真正的繪畫主題。',
        '每位玩家輪流在共同畫布上畫下連續的一筆。',
        '繪製兩輪後全員投票，抓出混在其中的偽藝術家！'
      ],
      tags: ['偽藝術家', '繪圖推理', '社交陣營', '派對爆笑']
    },
    'de': {
      title: "🎭 Ein falscher Künstler geht nach New York",
      subtitle: "Ein Strich pro Zug! Entlarve den Schwindler ohne das Wort zu verraten",
      description: "Jeder steuert einen einzigen Strich zu einer gemeinsamen Zeichnung bei. Der falsche Künstler kennt das Thema nicht!",
      rulesOverview: [
        "Alle kennen das geheime Wort, bis auf den falschen Künstler.",
        "Jeder fügt reihum genau einen durchgehenden Strich hinzu.",
        "Stimmt nach Runde 2 ab, um den Hochstapler zu entlarven."
      ],
      tags: ["Zeichnen", "Social Deduction", "Bluffen", "Party"]
    },
    'pt': {
      title: "🎭 O Falso Artista Vai a Nova York",
      subtitle: "Um traço por vez! Desmascare o impostor sem entregar a palavra",
      description: "Todos contribuem com um traço no mesmo desenho. O falso artista não faz ideia do tema—vocês conseguem pegá-lo?",
      rulesOverview: [
        "Todos os artistas sabem a palavra secreta, exceto o Falso Artista.",
        "Cada jogador adiciona exatamente um traço contínuo em seu turno.",
        "Votem para desmascarar o impostor ao término da rodada 2."
      ],
      tags: ["Desenho", "Dedução", "Blefe", "Party Game"]
    },
    'es': {
      title: "🎭 Un Falso Artista va a Nueva York",
      subtitle: "¡Un trazo por turno! Descubre al impostor sin delatar la palabra",
      description: "Todos colaboran en un dibujo común con un solo trazo. El Falso Artista no sabe el tema: ¿lograréis atraparlo?",
      rulesOverview: [
        "Todos conocen el tema secreto excepto el Falso Artista.",
        "Cada jugador aporta un único trazo continuo por turno.",
        "Al final de la segunda ronda, todos votan para cazar al impostor."
      ],
      tags: ["Dibujo", "Deducción", "Bluff", "Social"]
    },
    'fr': {
      title: "🎭 Un Faux Artiste à New York",
      subtitle: "Un trait chacun ! Démasquez l'imposteur sans révéler le mot",
      description: "Chacun ajoute un seul trait à un dessin commun. Le faux artiste ignore le thème secret : saurez-vous le démasquer ?",
      rulesOverview: [
        "Tous les artistes connaissent le mot secret, sauf le Faux Artiste.",
        "Chacun ajoute un trait unique et continu à tour de rôle.",
        "Votez pour démasquer l'imposteur à la fin de la 2e manche."
      ],
      tags: ["Dessin", "Déduction", "Bluff", "Ambiance"]
    }
  },

  'taboo-talk': {
    en: {
      title: '🤐 Forbidden Taboo Word Survival',
      subtitle: 'Your taboo word is floating over your head—never say it!',
      description: 'A taboo word is assigned to your forehead for everyone else to see! Bait your opponents into saying theirs while protecting your own.',
      rulesOverview: [
        'Everyone sees all players\' taboo words except their own.',
        'Engage in natural conversation and bait rivals into saying forbidden words.',
        'Click [EXPOSE 🚨] the instant someone utters their taboo word to eliminate them!'
      ],
      tags: ['Taboo', 'Survival', 'Conversation', 'Mind Game']
    },
    ja: {
      title: '🤐 絶対NGワードサバイバル',
      subtitle: '頭上に掲げられたNGワード！喋ったら即脱落！',
      description: '自分だけが見えないNGワードが頭上に！巧みなトーク誘導で相手にNGワードを言わせ、即座に指摘して脱落させろ。',
      rulesOverview: [
        '自分のNGワードは見えず、他人のNGワードは見えます。',
        '自然な会話の中で相手にNGワードを言わせるよう誘導。',
        '相手が言った瞬間に [指摘 🚨] ボタンを押して撃沈！'
      ],
      tags: ['NGワード', 'サバイバル', '雑談トーク', '心理戦']
    },
    'zh-TW': {
      title: '🤐 絕對禁忌詞生還戰',
      subtitle: '懸浮在頭頂的禁忌單字！一說出口立刻淘汰！',
      description: '唯獨自己看不見自己頭上的禁忌詞！巧妙透過對話誘使對方說出關鍵詞，抓包對手並成為最後生存者。',
      rulesOverview: [
        '每個人都可以看見所有其他人的禁忌詞，唯獨看不見自己的。',
        '自然聊天並設計圈套，誘使對手說出頭頂的禁忌詞。',
        '對方說出的瞬間立刻點擊 [抓包 🚨] 處決對手！'
      ],
      tags: ['禁忌詞', '極限生存', '語音聊天', '心理博弈']
    },
    'de': {
      title: "🤐 Verbotenes Tabu-Wort-Überleben",
      subtitle: "Dein Tabuwort schwebt über deinem Kopf – sag es niemals!",
      description: "Jeder sieht dein verbotenes Wort, nur du nicht! Verleite deine Freunde dazu, ihres auszusprechen, und schütze deins.",
      rulesOverview: [
        "Jeder sieht die Tabuwörter aller Mitspieler, aber nicht das eigene.",
        "Führe normale Gespräche und locke Rivalen in die Wortfalle.",
        "Klicke auf [ENTLARVT 🚨], sobald jemand sein Tabuwort ausspricht!"
      ],
      tags: ["Tabu", "Überleben", "Gespräch", "Psychologie"]
    },
    'pt': {
      title: "🤐 Sobrevivência à Palavra Tabu",
      subtitle: "Sua palavra proibida flutua na sua cabeça—nunca a diga!",
      description: "Uma palavra proibida fica visível para todos, menos para você! Induza seus oponentes a falarem as deles.",
      rulesOverview: [
        "Todos veem as palavras tabu dos outros, exceto a sua própria.",
        "Converse naturalmente e arme armadilhas para os adversários.",
        "Clique em [FLAGRANTE 🚨] no instante em que alguém disser a palavra proibida!"
      ],
      tags: ["Palavra Tabu", "Sobrevivência", "Conversa", "Estratégia"]
    },
    'es': {
      title: "🤐 Supervivencia a la Palabra Tabú",
      subtitle: "¡Tu palabra prohibida flota sobre tu cabeza: jamás la pronuncies!",
      description: "¡Todos ven tu palabra tabú excepto tú! Tiende trampas en la conversación y elimina a tus rivales.",
      rulesOverview: [
        "Todos ven las palabras prohibidas de los demás, menos la propia.",
        "Charla con naturalidad e incita a los demás a decir su palabra prohibida.",
        "¡Pulsa [ATRAPADO 🚨] en cuanto alguien pronuncie su término tabú!"
      ],
      tags: ["Tabú", "Supervivencia", "Conversación", "Ingenio"]
    },
    'fr': {
      title: "🤐 Survie au Mot Tabou",
      subtitle: "Votre mot interdit flotte au-dessus de vous : ne le dites jamais !",
      description: "Tout le monde voit votre mot interdit sauf vous ! Piégez vos adversaires pour qu'ils prononcent le leur.",
      rulesOverview: [
        "Chacun voit les mots tabous des autres mais pas le sien.",
        "Discutez naturellement et tendez des pièges dans la conversation.",
        "Cliquez sur [PIÉGÉ 🚨] dès qu'un joueur prononce son mot interdit !"
      ],
      tags: ["Mot Tabou", "Survie", "Conversation", "Esprit"]
    }
  },

  'five-sec-rule': {
    en: {
      title: '⏱️ 3-Second Rule Speed Challenge',
      subtitle: 'Type together for 3 seconds, then vote for 5 seconds.',
      description: 'Type together for 3 seconds, then vote for 5 seconds. Everyone has 3 seconds to type three answers. Only the first submission is judged; no answer skips the question. Other players vote for 5 seconds. At least one approval and approvals ≥ rejections awards 10 points; no votes awards 0. Questions advance automatically; total points determine ranking.',
      rulesOverview: [
        'Everyone has 3 seconds to type three answers. Only the first submission is judged; no answer skips the question.',
        'Other players vote for 5 seconds. At least one approval and approvals ≥ rejections awards 10 points; no votes awards 0. Questions advance automatically; total points determine ranking.'
      ],
      tags: ['Speed', 'Reflexes', 'Panic', 'Hilarious']
    },
    ja: {
      title: '⏱️ 3秒ルール・脳停止スピード',
      subtitle: '3秒で同時入力、その後5秒で判定！',
      description: '3秒で同時入力、その後5秒で判定！ 全員が3秒以内に3つの答えを入力。最初の回答だけを判定し、回答なしなら次の問題へ進みます。 回答者以外が5秒間投票。賛成1票以上かつ反対以上で10点、投票なしは0点。自動進行し合計点で順位を決めます。',
      rulesOverview: [
        '全員が3秒以内に3つの答えを入力。最初の回答だけを判定し、回答なしなら次の問題へ進みます。',
        '回答者以外が5秒間投票。賛成1票以上かつ反対以上で10点、投票なしは0点。自動進行し合計点で順位を決めます。'
      ],
      tags: ['3秒ルール', '早口', 'パニック', '爆笑']
    },
    'zh-TW': {
      title: '⏱️ 3秒極限腦力風暴',
      subtitle: '3秒同步輸入，接著5秒投票！',
      description: '3秒同步輸入，接著5秒投票！ 所有人須在3秒內輸入三個答案。只評判第一份提交；無人提交則跳至下一題。 答題者以外的玩家投票5秒。至少1票認可且認可不少於否決，得10分；無票得0分。自動進入下一題，以總分排名。',
      rulesOverview: [
        '所有人須在3秒內輸入三個答案。只評判第一份提交；無人提交則跳至下一題。',
        '答題者以外的玩家投票5秒。至少1票認可且認可不少於否決，得10分；無票得0分。自動進入下一題，以總分排名。'
      ],
      tags: ['3秒快問快答', '反應力', '緊張刺激', '派對爆笑']
    },
    'de': {
      title: "⏱️ 3-Sekunden-Regel Geschwindigkeits-Challenge",
      subtitle: '3 Sekunden gemeinsam tippen, danach 5 Sekunden abstimmen.',
      description: '3 Sekunden gemeinsam tippen, danach 5 Sekunden abstimmen. Alle haben 3 Sekunden für drei Antworten. Nur die erste Einsendung zählt; ohne Antwort folgt die nächste Frage. Die anderen stimmen 5 Sekunden ab. Mindestens eine Zustimmung und mindestens so viele Ja- wie Nein-Stimmen ergeben 10 Punkte; keine Stimmen: 0. Automatischer Fragenwechsel, Rangliste nach Gesamtpunkten.',
      rulesOverview: [
        'Alle haben 3 Sekunden für drei Antworten. Nur die erste Einsendung zählt; ohne Antwort folgt die nächste Frage.',
        'Die anderen stimmen 5 Sekunden ab. Mindestens eine Zustimmung und mindestens so viele Ja- wie Nein-Stimmen ergeben 10 Punkte; keine Stimmen: 0. Automatischer Fragenwechsel, Rangliste nach Gesamtpunkten.'
      ],
      tags: ["Schnelligkeit", "Reflexe", "Panik", "Lustig"]
    },
    'pt': {
      title: "⏱️ Desafio Relâmpago da Regra dos 3 Segundos",
      subtitle: '3 segundos para digitar, depois 5 segundos de votação.',
      description: '3 segundos para digitar, depois 5 segundos de votação. Todos têm 3 segundos para digitar três respostas. Só a primeira é julgada; sem resposta, a pergunta é pulada. Os demais votam por 5 segundos. Ao menos uma aprovação e aprovações ≥ rejeições rendem 10 pontos; sem votos: 0. Avanço automático e ranking por pontos totais.',
      rulesOverview: [
        'Todos têm 3 segundos para digitar três respostas. Só a primeira é julgada; sem resposta, a pergunta é pulada.',
        'Os demais votam por 5 segundos. Ao menos uma aprovação e aprovações ≥ rejeições rendem 10 pontos; sem votos: 0. Avanço automático e ranking por pontos totais.'
      ],
      tags: ["Velocidade", "Reflexos", "Pânico", "Diversão"]
    },
    'es': {
      title: "⏱️ Desafío de la Regla de los 3 Segundos",
      subtitle: '3 segundos para escribir y luego 5 para votar.',
      description: '3 segundos para escribir y luego 5 para votar. Todos tienen 3 segundos para escribir tres respuestas. Solo se evalúa la primera; sin respuesta se pasa a la siguiente pregunta. Los demás votan durante 5 segundos. Al menos una aprobación y aprobaciones ≥ rechazos otorgan 10 puntos; sin votos: 0. Avance automático y clasificación por puntos totales.',
      rulesOverview: [
        'Todos tienen 3 segundos para escribir tres respuestas. Solo se evalúa la primera; sin respuesta se pasa a la siguiente pregunta.',
        'Los demás votan durante 5 segundos. Al menos una aprobación y aprobaciones ≥ rechazos otorgan 10 puntos; sin votos: 0. Avance automático y clasificación por puntos totales.'
      ],
      tags: ["Rapidez", "Reflejos", "Pánico", "Risas"]
    },
    'fr': {
      title: "⏱️ Défi Express de la Règle des 3 Secondes",
      subtitle: '3 secondes pour saisir, puis 5 secondes pour voter.',
      description: '3 secondes pour saisir, puis 5 secondes pour voter. Tous ont 3 secondes pour saisir trois réponses. Seule la première est jugée ; sans réponse, on passe à la question suivante. Les autres votent pendant 5 secondes. Au moins une approbation et autant ou plus d’approbations que de refus rapportent 10 points ; aucun vote : 0. Progression automatique, classement au total des points.',
      rulesOverview: [
        'Tous ont 3 secondes pour saisir trois réponses. Seule la première est jugée ; sans réponse, on passe à la question suivante.',
        'Les autres votent pendant 5 secondes. Au moins une approbation et autant ou plus d’approbations que de refus rapportent 10 points ; aucun vote : 0. Progression automatique, classement au total des points.'
      ],
      tags: ["Rapidité", "Réflexes", "Panique", "Hilarant"]
    }
  },

  'trivia-quiz': {
    en: {
      title: '🎓 Survival Trivia Quiz Show',
      subtitle: 'Individual trivia with 10 seconds per question.',
      description: 'Individual trivia with 10 seconds per question. Choose one of four answers within 10 seconds. Results appear once everyone chooses. Correct answers earn 100 points plus 10 per second remaining. You may change answers before reveal; the last submission time counts. Individual cumulative ranking only, no teams.',
      rulesOverview: [
        'Choose one of four answers within 10 seconds. Results appear once everyone chooses.',
        'Correct answers earn 100 points plus 10 per second remaining. You may change answers before reveal; the last submission time counts. Individual cumulative ranking only, no teams.'
      ],
      tags: []
    },
    ja: {
      title: '🎓 サバイバル雑学クイズショー',
      subtitle: '1問10秒の個人戦クイズ！',
      description: '1問10秒の個人戦クイズ！ 10秒以内に4択から回答。全員が選ぶと結果を公開します。 正解100点に残り1秒あたり10点を加算。公開前は回答を変更でき、最後の送信時刻で採点。チーム戦はなく個人の合計点で順位を決めます。',
      rulesOverview: [
        '10秒以内に4択から回答。全員が選ぶと結果を公開します。',
        '正解100点に残り1秒あたり10点を加算。公開前は回答を変更でき、最後の送信時刻で採点。チーム戦はなく個人の合計点で順位を決めます。'
      ],
      tags: []
    },
    'zh-TW': {
      title: '🎓 終極生存百科問答秀',
      subtitle: '每題10秒的個人常識問答！',
      description: '每題10秒的個人常識問答！ 10秒內從四個選項作答，全員選好即公布結果。 答對得100分，加上每剩1秒10分。公布前可改答案，以最後提交時間計分。無隊伍模式，依個人累積分數排名。',
      rulesOverview: [
        '10秒內從四個選項作答，全員選好即公布結果。',
        '答對得100分，加上每剩1秒10分。公布前可改答案，以最後提交時間計分。無隊伍模式，依個人累積分數排名。'
      ],
      tags: []
    },
    'de': {
      title: "🎓 Überlebens-Wissens-Quizshow",
      subtitle: 'Einzelquiz mit 10 Sekunden pro Frage.',
      description: 'Einzelquiz mit 10 Sekunden pro Frage. Wählt innerhalb von 10 Sekunden eine von vier Antworten. Sobald alle gewählt haben, erscheint das Ergebnis. Richtig: 100 Punkte plus 10 pro verbleibender Sekunde. Änderungen vor Auflösung sind möglich; die letzte Abgabezeit zählt. Nur individuelle Gesamtwertung, keine Teams.',
      rulesOverview: [
        'Wählt innerhalb von 10 Sekunden eine von vier Antworten. Sobald alle gewählt haben, erscheint das Ergebnis.',
        'Richtig: 100 Punkte plus 10 pro verbleibender Sekunde. Änderungen vor Auflösung sind möglich; die letzte Abgabezeit zählt. Nur individuelle Gesamtwertung, keine Teams.'
      ],
      tags: []
    },
    'pt': {
      title: "🎓 Show de Quiz de Conhecimentos Gerais",
      subtitle: 'Quiz individual com 10 segundos por pergunta.',
      description: 'Quiz individual com 10 segundos por pergunta. Escolha uma de quatro respostas em 10 segundos. O resultado aparece quando todos escolhem. Acerto vale 100 pontos mais 10 por segundo restante. Pode mudar antes da revelação; vale o horário do último envio. Ranking individual acumulado, sem equipes.',
      rulesOverview: [
        'Escolha uma de quatro respostas em 10 segundos. O resultado aparece quando todos escolhem.',
        'Acerto vale 100 pontos mais 10 por segundo restante. Pode mudar antes da revelação; vale o horário do último envio. Ranking individual acumulado, sem equipes.'
      ],
      tags: []
    },
    'es': {
      title: "🎓 Show de Preguntas y Trivia de Supervivencia",
      subtitle: 'Trivia individual con 10 segundos por pregunta.',
      description: 'Trivia individual con 10 segundos por pregunta. Elige una de cuatro respuestas en 10 segundos. Los resultados aparecen cuando todos eligen. Acertar da 100 puntos más 10 por segundo restante. Puedes cambiar antes de la revelación; cuenta el último envío. Clasificación individual acumulada, sin equipos.',
      rulesOverview: [
        'Elige una de cuatro respuestas en 10 segundos. Los resultados aparecen cuando todos eligen.',
        'Acertar da 100 puntos más 10 por segundo restante. Puedes cambiar antes de la revelación; cuenta el último envío. Clasificación individual acumulada, sin equipos.'
      ],
      tags: []
    },
    'fr': {
      title: "🎓 Quiz Show de Culture Générale",
      subtitle: 'Quiz individuel avec 10 secondes par question.',
      description: 'Quiz individuel avec 10 secondes par question. Choisissez parmi quatre réponses en 10 secondes. Les résultats apparaissent quand tous ont choisi. Bonne réponse : 100 points plus 10 par seconde restante. Modifications possibles avant révélation ; l’heure du dernier envoi compte. Classement individuel cumulé, sans équipes.',
      rulesOverview: [
        'Choisissez parmi quatre réponses en 10 secondes. Les résultats apparaissent quand tous ont choisi.',
        'Bonne réponse : 100 points plus 10 par seconde restante. Modifications possibles avant révélation ; l’heure du dernier envoi compte. Classement individuel cumulé, sans équipes.'
      ],
      tags: []
    }
  },

  'memory-forgers': {
    en: {
      title: '🧠 Memory Forgers: Fake Memories Battle',
      subtitle: '1 real wild memory vs forged lies! Can your friends spot the truth?',
      description: 'Each round, one protagonist writes a real bizarre memory while everyone else forges convincing fake memories in 35 seconds. All stories reveal simultaneously for voice interrogation and voting!',
      rulesOverview: [
        'One player becomes the protagonist each round and submits a real memory matching the prompt.',
        'Everyone else has 35 seconds to forge a believable fake memory pretending to be the protagonist.',
        'All memories reveal together: interrogate the protagonist over voice, vote for the truth, and score points for fooling friends.'
      ],
      tags: ['Bluffing', 'Storytelling', 'Hidden Facets', 'Voice Chat']
    },
    ja: {
      title: '🧠 記憶操作団：ない思い出バトル',
      subtitle: '本物の黒歴史1つと偽造された思い出！どれが本物か見抜けるか？',
      description: '毎ラウンド1人の主人公が本当の不思議な思い出を書き、他のメンバーは35秒で主人公になりきって偽の思い出を捏造します。同時公開後のボイス尋問と投票で真実を暴こう！',
      rulesOverview: [
        '毎ラウンド1人が主人公になり、お題に合う本当の思い出を1つ入力します。',
        '他の全員は35秒以内に主人公になりきって本物らしい偽の思い出を作ります。',
        '全員の記憶が同時公開されたら、通話で追及して本物に投票し、騙した分だけ得点獲得！'
      ],
      tags: ['心理戦', 'ブラフ', '黒歴史', 'ボイス必須']
    },
    'zh-TW': {
      title: '🧠 記憶篡改團：假回憶對決',
      subtitle: '1 個真實糗事 vs 偽造的假回憶！誰能看穿真相？',
      description: '每輪 1 名主角寫下真實的離奇回憶，其他人要在 35 秒內假裝成主角編造超像真的假回憶。同步公開後開麥詰問並投票找出真相！',
      rulesOverview: [
        '每輪 1 名玩家擔任主角，依題目寫下 1 段真實經歷。',
        '其他玩家在 35 秒內假裝主角編造足以亂真的假回憶。',
        '所有回憶匿名同步公開後進行語音追問與投票，成功騙人或猜中真相皆可得分。'
      ],
      tags: ['心理戰', '吹牛', '黑歷史', '語音推薦']
    },
    de: {
      title: '🧠 Erinnerungsfälscher',
      subtitle: '1 echte Geschichte gegen erfundene Lügen! Wer erkennt die Wahrheit?',
      description: 'Jede Runde schreibt ein Protagonist eine echte verrückte Erinnerung, während alle anderen in 35 Sekunden glaubwürdige Fälschungen erfinden. Danach folgt gemeinsames Verhör und Voting!',
      rulesOverview: [
        'Ein Spieler ist Protagonist und reicht eine echte Erinnerung zum Thema ein.',
        'Alle anderen fälschen in 35 Sekunden eine glaubwürdige Erinnerung aus Sicht des Protagonisten.',
        'Nach der gleichzeitigen Enthüllung wird im Voice-Chat nachgehakt und abgestimmt.'
      ],
      tags: ['Bluffen', 'Storytelling', 'Party', 'Voice-Chat']
    },
    pt: {
      title: '🧠 Falsificadores de Memórias',
      subtitle: '1 história real contra memórias falsas! Quem descobre a verdade?',
      description: 'A cada rodada, um protagonista escreve uma memória real bizarra enquanto os amigos inventam lembranças falsas em 35 segundos. Depois todos interrogam por voz e votam!',
      rulesOverview: [
        'Um jogador é o protagonista e envia uma memória real para o tema.',
        'Os demais têm 35 segundos para forjar uma memória falsa fingindo ser o protagonista.',
        'Todas as histórias aparecem juntas: interrogue no chat de voz e vote na verdadeira.'
      ],
      tags: ['Blefe', 'Histórias', 'Festa', 'Chat de Voz']
    },
    es: {
      title: '🧠 Falsificadores de Recuerdos',
      subtitle: '¡1 recuerdo real contra mentiras inventadas! ¿Quién acierta?',
      description: 'En cada ronda un protagonista escribe un recuerdo real y los demás inventan recuerdos falsos creíbles en 35 segundos. ¡Se revelan juntos para interrogar por voz y votar!',
      rulesOverview: [
        'Un jugador es protagonista y escribe un recuerdo real según el tema.',
        'Los demás tienen 35 segundos para inventar un recuerdo falso haciéndose pasar por él.',
        'Todos los relatos se revelan a la vez: interroga en voz y vota el verdadero.'
      ],
      tags: ['Engaño', 'Historias', 'Fiesta', 'Voz Recomendada']
    },
    fr: {
      title: '🧠 Faussaires de Souvenirs',
      subtitle: '1 vrai souvenir contre des mensonges crédibles ! Qui verra clair ?',
      description: 'À chaque manche, un protagoniste écrit un vrai souvenir insolite tandis que les autres inventent de faux souvenirs en 35 secondes. Révélation simultanée, interrogatoire vocal et vote !',
      rulesOverview: [
        'Un joueur est le protagoniste et partage un vrai souvenir lié au thème.',
        'Les autres ont 35 secondes pour forger un faux souvenir en se faisant passer pour lui.',
        'Tous les textes s’affichent ensemble : interrogez en vocal et votez pour le vrai.'
      ],
      tags: ['Bluff', 'Anecdotes', 'Soirée', 'Vocal']
    }
  }
  
};

export function getLocalizedGame(game: GameInfo, lang: SupportedLanguage = 'ko'): GameInfo {
  if (lang === 'ko') return game;

  const trans = GAME_TRANSLATIONS[game.id]?.[lang] || GAME_TRANSLATIONS[game.id]?.['en'];
  if (!trans) return game;

  return {
    ...game,
    title: trans.title || game.title,
    subtitle: trans.subtitle || game.subtitle,
    description: trans.description || game.description,
    rulesOverview: trans.rulesOverview || game.rulesOverview,
    tags: trans.tags || game.tags,
  };
}
