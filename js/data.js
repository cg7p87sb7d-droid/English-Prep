/* ============================================
   ENGLISHPREP — Banque de questions originales
   Exercices de type test d'anglais :
   Lecture, Vocabulaire, Grammaire.
   Contenu 100% original (non copié d'ETS).
   ============================================ */

"use strict";

const SECTIONS = [
  {
    id: "reading",
    icon: "📖",
    titre: "Lecture",
    sousTitre: "Compréhension de textes",
    couleur: "#4fd1ff",
    premium: true,
    passages: [
      {
        texte: "Every morning, Amina walks to the market before the sun rises. She sells fruits and vegetables that her family grows in their small garden. Business has been difficult this year because of heavy rains, but Amina remains optimistic. She hopes to save enough money to send her youngest daughter to secondary school next year.",
        questions: [
          { q: "What does Amina do every morning?", options: ["She goes to school", "She walks to the market", "She works in a factory", "She stays at home"], answer: 1, explanation: "Le texte dit : 'Every morning, Amina walks to the market before the sun rises.'" },
          { q: "Why has business been difficult this year?", options: ["High taxes", "Competition from other sellers", "Heavy rains", "Lack of customers"], answer: 2, explanation: "Le texte mentionne 'because of heavy rains' (à cause de pluies torrentielles)." },
          { q: "What does Amina hope to do?", options: ["Buy a new car", "Send her daughter to secondary school", "Move to the city", "Open a restaurant"], answer: 1, explanation: "Le texte dit : 'She hopes to save enough money to send her youngest daughter to secondary school next year.'" }
        ]
      },
      {
        texte: "Technology has changed the way students learn. In the past, learners had to rely only on textbooks and teachers. Today, online courses and educational apps give students access to thousands of resources from anywhere in the world. However, experts warn that too much screen time can reduce concentration and sleep quality.",
        questions: [
          { q: "According to the text, how have students learned in the past?", options: ["Only with textbooks and teachers", "Through online courses", "With educational apps", "By watching videos"], answer: 0, explanation: "Le texte dit : 'In the past, learners had to rely only on textbooks and teachers.'" },
          { q: "What is one advantage of online learning mentioned?", options: ["It is always free", "It replaces teachers completely", "It gives access to many resources worldwide", "It improves sleep"], answer: 2, explanation: "Le texte dit que les cours en ligne donnent accès à 'thousands of resources from anywhere in the world'." },
          { q: "What warning do experts give?", options: ["Screens are too expensive", "Too much screen time harms concentration and sleep", "Students should stop using apps", "Online courses are unreliable"], answer: 1, explanation: "Les experts avertissent que 'too much screen time can reduce concentration and sleep quality'." }
        ]
      },
      {
        texte: "The annual cultural festival in the capital attracted thousands of visitors last weekend. Traditional dances, music, and food stalls filled the main square. Organizers said the event was a great success and plan to make it bigger next year. Local artists performed alongside international guests, creating a joyful atmosphere for everyone.",
        questions: [
          { q: "Where did the festival take place?", options: ["In a stadium", "In the main square", "At the airport", "In a theater"], answer: 1, explanation: "Le texte dit : 'Traditional dances, music, and food stalls filled the main square.'" },
          { q: "Who performed at the festival?", options: ["Only local artists", "Only international guests", "Local artists and international guests", "Politicians"], answer: 2, explanation: "Le texte mentionne 'Local artists performed alongside international guests'." },
          { q: "What do the organizers plan to do?", options: ["Cancel the festival", "Move it to another city", "Make it bigger next year", "Charge an entrance fee"], answer: 2, explanation: "Le texte dit : 'plan to make it bigger next year'." }
        ]
      },
      {
        texte: "Water is one of the most precious resources on our planet. Although about 70% of the Earth's surface is covered by water, only a small fraction is fresh and safe to drink. Many communities still struggle to access clean water. Simple actions like fixing leaky taps and collecting rainwater can help conserve this vital resource.",
        questions: [
          { q: "What percentage of the Earth's surface is covered by water?", options: ["About 30%", "About 50%", "About 70%", "About 90%"], answer: 2, explanation: "Le texte dit : 'about 70% of the Earth's surface is covered by water'." },
          { q: "Why is fresh drinking water scarce?", options: ["It is too salty", "Only a small fraction is fresh and safe to drink", "People waste too much", "It is too expensive"], answer: 1, explanation: "Le texte précise que seule 'a small fraction is fresh and safe to drink'." },
          { q: "Which action helps conserve water?", options: ["Leaving taps running", "Fixing leaky taps", "Using more plastic bottles", "Boiling water"], answer: 1, explanation: "Le texte cite 'fixing leaky taps and collecting rainwater' comme actions utiles." }
        ]
      }
    ]
  },
  {
    id: "vocabulary",
    icon: "📚",
    titre: "Vocabulaire",
    sousTitre: "Mots et expressions",
    couleur: "#ffd700",
    premium: false,
    questions: [
      { q: "Choose the synonym of 'happy':", options: ["Sad", "Glad", "Angry", "Tired"], answer: 1, explanation: "'Glad' signifie la même chose que 'happy' (content, heureux)." },
      { q: "Choose the synonym of 'begin':", options: ["Finish", "Start", "Stop", "Wait"], answer: 1, explanation: "'Begin' = 'start' (commencer)." },
      { q: "Choose the synonym of 'difficult':", options: ["Easy", "Hard", "Fast", "Slow"], answer: 1, explanation: "'Difficult' = 'hard' (difficile)." },
      { q: "Choose the antonym of 'ancient':", options: ["Old", "Modern", "Historical", "Classic"], answer: 1, explanation: "'Ancient' = très vieux ; son contraire est 'modern' (moderne)." },
      { q: "Choose the antonym of 'expensive':", options: ["Costly", "Cheap", "Rich", "Dear"], answer: 1, explanation: "'Expensive' = cher ; son contraire est 'cheap' (bon marché)." },
      { q: "Complete: 'She ___ to school every day.' (go / goes / going / went)", options: ["go", "goes", "going", "went"], answer: 1, explanation: "Avec 'she' (3e personne du singulier), on utilise 'goes' au present simple." },
      { q: "Complete: 'I have ___ money than you.' (more / most / many / much)", options: ["more", "most", "many", "much"], answer: 0, explanation: "'More' est le comparatif de 'much' pour les notions non comptables." },
      { q: "Complete: 'We ___ watching TV when the phone rang.' (was / were / are / be)", options: ["was", "were", "are", "be"], answer: 1, explanation: "'We' prend 'were' au past continuous : 'were watching'." },
      { q: "What does 'to borrow' mean?", options: ["Prêter", "Emprunter", "Rendre", "Vendre"], answer: 1, explanation: "'Borrow' = emprunter (recevoir temporairement). Attention : 'lend' = prêter." },
      { q: "What does 'to lend' mean?", options: ["Emprunter", "Prêter", "Acheter", "Perdre"], answer: 1, explanation: "'Lend' = prêter (donner temporairement)." },
      { q: "Complete: 'If I ___ you, I would apologize.' (am / was / were / be)", options: ["am", "was", "were", "be"], answer: 2, explanation: "Au conditionnel, on utilise 'were' avec tous les sujets : 'If I were you'." },
      { q: "Choose the correct word: 'He is ___ than his brother.' (tall / tallest / taller / more tall)", options: ["tall", "tallest", "taller", "more tall"], answer: 2, explanation: "Comparatif de 'tall' : 'taller' (plus grand que)." },
      { q: "What does 'urgent' mean?", options: ["Tranquille", "Qui demande une action immédiate", "Facile", "Ancien"], answer: 1, explanation: "'Urgent' = urgent, qui ne peut pas attendre." },
      { q: "Choose the synonym of 'borrow'... actually choose 'rich':", options: ["Poor", "Wealthy", "Hungry", "Strong"], answer: 1, explanation: "'Rich' = riche ; synonyme : 'wealthy'." },
      { q: "Complete: 'There ___ a lot of people at the party.' (was / were / is / be)", options: ["was", "were", "is", "be"], answer: 1, explanation: "'A lot of people' est pluriel : 'were'." },
      { q: "What is the plural of 'child'?", options: ["Childs", "Children", "Childes", "Childs'"], answer: 1, explanation: "Le pluriel de 'child' est 'children' (irrégulier)." },
      { q: "Complete: 'I am looking forward ___ you.' (to see / to seeing / see / saw)", options: ["to see", "to seeing", "see", "saw"], answer: 1, explanation: "'Look forward to' est suivi du gérondif : 'looking forward to seeing'." },
      { q: "Choose the synonym of 'quick':", options: ["Slow", "Fast", "Late", "Early"], answer: 1, explanation: "'Quick' = 'fast' (rapide)." },
      { q: "Choose the antonym of 'arrive':", options: ["Come", "Leave", "Enter", "Reach"], answer: 1, explanation: "'Arrive' = arriver ; son contraire est 'leave' (partir)." },
      { q: "Complete: 'She has lived here ___ 2010.' (for / since / from / during)", options: ["for", "since", "from", "during"], answer: 1, explanation: "'Since' est utilisé avec un point de départ dans le temps (2010)." },
      { q: "What does 'to achieve' mean?", options: ["To fail", "To succeed in doing", "To abandon", "To forget"], answer: 1, explanation: "'Achieve' = réaliser, réussir à obtenir quelque chose." },
      { q: "Complete: 'He suggested that we ___ earlier.' (leave / leaving / leaves / left)", options: ["leave", "leaving", "leaves", "left"], answer: 0, explanation: "Après 'suggest that', on utilise le subjonctif : 'we leave' (sans -s)." },
      { q: "Choose the synonym of 'begin'... choose 'finish' instead — what is the antonym of 'finish'?", options: ["Start", "End", "Stop", "Complete"], answer: 0, explanation: "Le contraire de 'finish' (finir) est 'start' (commencer)." },
      { q: "Complete: 'This is the ___ movie I have ever seen.' (good / better / best / well)", options: ["good", "better", "best", "well"], answer: 2, explanation: "Superlatif avec 'the' + 'ever' : 'the best'." },
      { q: "What does 'to waste' mean?", options: ["Gagner", "Gaspiller", "Économiser", "Protéger"], answer: 1, explanation: "'Waste' = gaspiller (temps, argent, ressources)." },
      { q: "Complete: 'I ___ seen that film before.' (never / ever / yet / still)", options: ["never", "ever", "yet", "still"], answer: 0, explanation: "'Never' avec le present perfect : 'I have never seen'." },
      { q: "Choose the synonym of 'brave':", options: ["Fearful", "Courageous", "Shy", "Lazy"], answer: 1, explanation: "'Brave' = courageux ; synonyme : 'courageous'." },
      { q: "Complete: 'Neither of the answers ___ correct.' (are / is / were / be)", options: ["are", "is", "were", "be"], answer: 1, explanation: "'Neither of' prend le singulier : 'is'." },
      { q: "What does 'reliable' mean?", options: ["Qui ne marche pas", "Sur qui on peut compter", "Très rapide", "Très cher"], answer: 1, explanation: "'Reliable' = fiable, sur qui on peut compter." }
    ]
  },
  {
    id: "grammar",
    icon: "✏️",
    titre: "Grammaire",
    sousTitre: "Règles essentielles",
    couleur: "#b18cff",
    premium: true,
    questions: [
      { q: "Choose the correct sentence:", options: ["He don't like coffee", "He doesn't like coffee", "He doesnt like coffee", "He not like coffee"], answer: 1, explanation: "Avec 'he' (3e personne), la négation est 'doesn't'." },
      { q: "Choose the correct article: '___ umbrella is on the table.'", options: ["A", "An", "The", "No article"], answer: 2, explanation: "On utilise 'the' quand on parle d'un objet précis déjà connu." },
      { q: "Choose the correct preposition: 'I am good ___ mathematics.'", options: ["in", "at", "on", "for"], answer: 1, explanation: "On dit 'good at' + une matière ou activité." },
      { q: "Choose the correct tense: 'By next year, I ___ my degree.' (will finish / will have finished / finish / am finishing)", options: ["will finish", "will have finished", "finish", "am finishing"], answer: 1, explanation: "Avec 'by next year', on utilise le futur antérieur : 'will have finished'." },
      { q: "Choose the correct form: 'Each of the students ___ a book.'", options: ["have", "has", "are having", "were having"], answer: 1, explanation: "'Each of' prend le singulier : 'has'." },
      { q: "Choose the correct question: '___ you ever been to America?'", options: ["Did", "Have", "Are", "Do"], answer: 1, explanation: "Avec 'ever' + present perfect : 'Have you ever been...?'" },
      { q: "Choose the correct preposition: 'She is afraid ___ spiders.'", options: ["of", "from", "about", "with"], answer: 0, explanation: "On dit 'afraid of' (avoir peur de)." },
      { q: "Choose the correct form: 'I wish I ___ richer.' (am / was / were / be)", options: ["am", "was", "were", "be"], answer: 2, explanation: "Après 'I wish', on utilise 'were' avec tous les sujets." },
      { q: "Choose the correct sentence:", options: ["She suggested me to leave", "She suggested me leaving", "She suggested that I leave", "She suggested that I leaving"], answer: 2, explanation: "'Suggest that' + subjonctif : 'suggested that I leave'." },
      { q: "Choose the correct article: 'He plays ___ guitar every evening.'", options: ["a", "an", "the", "no article"], answer: 3, explanation: "Avec les instruments de musique, pas d'article : 'plays guitar'." },
      { q: "Choose the correct preposition: 'We waited ___ two hours.'", options: ["for", "since", "from", "at"], answer: 0, explanation: "On dit 'wait for' + une durée ou une personne." },
      { q: "Choose the correct tense: 'Look! It ___.' (rains / is raining / rained / will rain)", options: ["rains", "is raining", "rained", "will rain"], answer: 1, explanation: "'Look!' indique une action en cours : present continuous 'is raining'." },
      { q: "Choose the correct form: 'The information ___ very useful.'", options: ["are", "is", "were", "have been"], answer: 1, explanation: "'Information' est non dénombrable : singulier 'is'." },
      { q: "Choose the correct preposition: 'I am interested ___ music.'", options: ["in", "on", "at", "of"], answer: 0, explanation: "On dit 'interested in' (intéressé par)." },
      { q: "Choose the correct sentence:", options: ["I am agree with you", "I agree with you", "I am agreeing with you always", "I agree to with you"], answer: 1, explanation: "'Agree' est un verbe d'état : pas de forme continuous. 'Agree with' + personne." },
      { q: "Choose the correct question tag: 'You are coming, ___?'", options: ["aren't you", "isn't it", "don't you", "won't you"], answer: 0, explanation: "Question tag avec 'you are' → 'aren't you'." },
      { q: "Choose the correct preposition: 'He apologized ___ me.'", options: ["for", "to", "about", "with"], answer: 1, explanation: "On dit 'apologize to somebody' (s'excuser auprès de quelqu'un)." },
      { q: "Choose the correct form: 'If I had known, I ___ you.' (would help / would have helped / will help / help)", options: ["would help", "would have helped", "will help", "help"], answer: 1, explanation: "Conditionnel passé (3e conditionnel) : 'would have helped'." },
      { q: "Choose the correct article: 'She is ___ university student.'", options: ["a", "an", "the", "no article"], answer: 1, explanation: "'University' commence par un son /j/ (consonne) → 'a university student'." },
      { q: "Choose the correct preposition: 'I look forward ___ hearing from you.'", options: ["to", "for", "at", "of"], answer: 0, explanation: "'Look forward to' + gérondif : 'to hearing'." },
      { q: "Choose the correct tense: 'We ___ TV when the lights went out.' (watched / were watching / are watching / watch)", options: ["watched", "were watching", "are watching", "watch"], answer: 1, explanation: "Action en cours interrompue : past continuous 'were watching'." },
      { q: "Choose the correct sentence:", options: ["He is longer than me", "He is taller than me", "He is more tall than me", "He is tall than me"], answer: 1, explanation: "Comparatif de 'tall' : 'taller than'." },
      { q: "Choose the correct preposition: 'She is responsible ___ the team.'", options: ["for", "to", "with", "at"], answer: 0, explanation: "On dit 'responsible for' (responsable de)." },
      { q: "Choose the correct form: 'Neither John nor his friends ___ coming.'", options: ["is", "are", "was", "were"], answer: 1, explanation: "Avec 'nor', le verbe s'accorde avec le sujet le plus proche : 'friends' → 'are'." },
      { q: "Choose the correct question: '___ long does it take to get there?'", options: ["How", "What", "When", "Why"], answer: 0, explanation: "'How long' demande la durée." },
      { q: "Choose the correct sentence:", options: ["She said me that she was tired", "She told me that she was tired", "She said to me that she tired", "She tell me she was tired"], answer: 1, explanation: "On dit 'tell somebody' (dire à quelqu'un) : 'told me that...'." }
    ]
  }
];
